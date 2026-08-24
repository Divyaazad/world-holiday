(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode('*{margin:0;padding:0;box-sizing:border-box}body{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Arial,sans-serif;background:#f6f7fb;color:#172033;min-height:100vh}button,input,select{font:inherit}button{cursor:pointer}.app{min-height:100vh;background:radial-gradient(circle at 80% 0%,rgba(124,58,237,.08),transparent 30%),#f6f7fb}.navbar{height:72px;padding:0 6%;background:#ffffffeb;border-bottom:1px solid #e9eaf0;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.brand{display:flex;align-items:center;gap:11px}.brand-icon{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:23px;background:linear-gradient(135deg,#4f46e5,#7c3aed);box-shadow:0 5px 15px #4f46e540}.brand h2{font-size:18px;color:#111827;line-height:1.1}.brand span{display:block;margin-top:3px;font-size:10px;color:#8b93a7;letter-spacing:.5px}.nav-right{color:#16a34a;font-size:12px;font-weight:600}.nav-status{background:#ecfdf3;padding:8px 12px;border-radius:20px}.hero{min-height:340px;padding:55px 8%;position:relative;overflow:hidden;background:linear-gradient(135deg,#312e81,#4f46e5 45%,#7c3aed);color:#fff;display:flex;align-items:center;justify-content:space-between}.hero:before{content:"";position:absolute;width:400px;height:400px;border-radius:50%;background:#ffffff0d;top:-200px;right:20%}.hero:after{content:"";position:absolute;width:300px;height:300px;border-radius:50%;background:#ffffff0d;bottom:-180px;left:15%}.hero-content{position:relative;z-index:2;max-width:650px}.hero-badge{display:inline-block;padding:7px 12px;border-radius:20px;background:#ffffff21;border:1px solid rgba(255,255,255,.2);font-size:11px;font-weight:700;letter-spacing:1px;margin-bottom:18px}.hero h1{font-size:clamp(38px,5vw,64px);line-height:1.04;letter-spacing:-2px;margin-bottom:18px}.hero h1 span{color:#c4b5fd}.hero p{max-width:520px;color:#ddd6fe;font-size:17px;line-height:1.6}.hero-globe{width:300px;height:260px;position:relative;display:flex;align-items:center;justify-content:center;z-index:2}.globe{font-size:130px;filter:drop-shadow(0 20px 35px rgba(0,0,0,.25));animation:floating 4s ease-in-out infinite}.orbit{position:absolute;border:1px solid rgba(255,255,255,.22);border-radius:50%}.orbit-one{width:260px;height:100px;transform:rotate(-25deg)}.orbit-two{width:230px;height:160px;transform:rotate(35deg)}@keyframes floating{0%,to{transform:translateY(0)}50%{transform:translateY(-12px)}}.main-container{width:min(1200px,92%);margin:-35px auto 0;position:relative;z-index:10}.explorer-card{background:#fff;border-radius:18px;padding:28px;border:1px solid #e9eaf0;box-shadow:0 15px 40px #1f293714}.explorer-title{display:flex;align-items:center;gap:14px;margin-bottom:22px}.explorer-icon{width:50px;height:50px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:#eef2ff;font-size:25px}.explorer-title h2{font-size:21px;color:#172033;margin-bottom:3px}.explorer-title p{color:#8b93a7;font-size:13px}.country-search{width:100%;height:48px;border:1px solid #e2e5ec;border-radius:10px;display:flex;align-items:center;gap:10px;padding:0 15px;background:#fafbfc;transition:.2s}.country-search:focus-within{border-color:#6366f1;background:#fff;box-shadow:0 0 0 3px #6366f11a}.country-search span{color:#9299aa}.country-search input{border:none;outline:none;background:transparent;width:100%;color:#172033}.country-search input::placeholder{color:#a2a8b6}.country-list{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.country-pill{border:1px solid #e4e6ed;background:#fff;color:#454d60;border-radius:9px;padding:9px 13px;display:flex;align-items:center;gap:7px;font-size:13px;transition:.2s}.country-pill:hover{border-color:#a5b4fc;background:#f5f3ff;transform:translateY(-1px)}.country-pill.active{background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:transparent;color:#fff;box-shadow:0 5px 15px #4f46e533}.country-flag{font-size:18px}.check{margin-left:3px}.filter-panel{margin-top:20px;padding:20px;background:#fff;border:1px solid #e9eaf0;border-radius:16px;display:flex;justify-content:space-between;align-items:center;gap:25px;box-shadow:0 5px 20px #1f29370a}.selected-country{display:flex;align-items:center;gap:13px;min-width:220px}.big-flag{width:55px;height:55px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:#f3f4ff;font-size:30px}.selected-country span{font-size:9px;font-weight:700;color:#9299aa;letter-spacing:.8px}.selected-country h2{font-size:18px;color:#172033;margin:2px 0}.selected-country small{color:#8b93a7;font-size:11px}.selected-country small strong{color:#4f46e5}.filters{display:flex;gap:10px;flex-wrap:wrap}.filter-group{display:flex;flex-direction:column;gap:5px}.filter-group label{color:#8b93a7;font-size:9px;font-weight:700;letter-spacing:.8px}.filter-group select{min-width:150px;height:40px;padding:0 30px 0 11px;border:1px solid #e0e3ea;border-radius:8px;background:#fafbfc;color:#374151;font-size:12px;outline:none;cursor:pointer}.filter-group select:focus{border-color:#6366f1;box-shadow:0 0 0 3px #6366f114}.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px}.stat-card{background:#fff;border-radius:14px;border:1px solid #e9eaf0;padding:18px;display:flex;align-items:center;gap:13px;box-shadow:0 5px 20px #1f29370a}.stat-icon{width:42px;height:42px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:20px}.stat-card.purple .stat-icon{background:#f3e8ff}.stat-card.blue .stat-icon{background:#dbeafe}.stat-card.orange .stat-icon{background:#ffedd5}.stat-card.green .stat-icon{background:#dcfce7}.stat-card span{display:block;color:#9299aa;font-size:9px;font-weight:700;letter-spacing:.6px;margin-bottom:4px}.stat-card strong{font-size:24px;color:#172033}.next-holiday{margin-top:20px;padding:28px;border-radius:17px;color:#fff;background:linear-gradient(135deg,#312e81,#4f46e5 55%,#6366f1);display:flex;justify-content:space-between;align-items:center;overflow:hidden;position:relative;box-shadow:0 12px 30px #4f46e533}.next-holiday:after{content:"🎉";position:absolute;font-size:140px;right:110px;opacity:.07;transform:rotate(-10deg)}.section-label{display:block;color:#8b93a7;font-size:10px;font-weight:800;letter-spacing:1px;margin-bottom:7px}.next-holiday .section-label{color:#c4b5fd}.next-content h2{font-size:27px;margin-bottom:5px}.next-content p{color:#ddd6fe;font-size:14px}.next-meta{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}.next-meta span{padding:6px 10px;background:#ffffff1a;border-radius:7px;font-size:11px}.countdown{width:100px;height:100px;border-radius:50%;border:2px solid rgba(255,255,255,.25);background:#ffffff14;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;z-index:2}.countdown span{font-size:9px;color:#c4b5fd;font-weight:700;letter-spacing:1px}.countdown strong{font-size:30px;line-height:1}.holiday-section{margin-top:35px}.holiday-section-header{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:18px}.holiday-section-header .section-label{color:#6366f1}.holiday-section-header h2{font-size:26px;color:#172033;margin-bottom:3px}.holiday-section-header p{font-size:13px;color:#8b93a7}.view-buttons{display:flex;padding:4px;background:#eceef3;border-radius:8px}.view-btn{border:none;background:transparent;padding:8px 12px;border-radius:6px;color:#7b8292;font-size:12px}.view-btn.active{background:#fff;color:#4f46e5;box-shadow:0 2px 6px #00000014;font-weight:600}.holiday-search{height:45px;background:#fff;border:1px solid #e5e7eb;border-radius:9px;display:flex;align-items:center;gap:9px;padding:0 13px;margin-bottom:16px}.holiday-search span{color:#9ca3af}.holiday-search input{flex:1;border:none;outline:none;color:#374151;background:transparent;font-size:13px}.clear-btn{border:none;background:#f3f4f6;color:#6366f1;border-radius:6px;padding:5px 9px;font-size:11px}.holiday-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.holiday-card{background:#fff;border:1px solid #e7e9ef;border-radius:14px;padding:18px;display:flex;gap:16px;transition:transform .2s,box-shadow .2s,border-color .2s;animation:cardAppear .35s ease}.holiday-card:hover{transform:translateY(-3px);border-color:#c7d2fe;box-shadow:0 10px 25px #1f293712}@keyframes cardAppear{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.date-box{width:65px;min-width:65px;height:75px;border-radius:10px;background:linear-gradient(145deg,#eef2ff,#f5f3ff);display:flex;flex-direction:column;align-items:center;justify-content:center}.date-box span{color:#6366f1;font-size:10px;font-weight:800;letter-spacing:.5px}.date-box strong{font-size:25px;line-height:1.1;color:#312e81}.date-box small{font-size:9px;color:#8b93a7}.holiday-content{flex:1;min-width:0}.holiday-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px}.holiday-top h3{font-size:16px;color:#172033;margin-bottom:3px}.holiday-top p{color:#9299aa;font-size:11px}.holiday-badge{white-space:nowrap;font-size:8px;font-weight:800;letter-spacing:.5px;padding:5px 7px;border-radius:5px}.holiday-badge.national{color:#166534;background:#dcfce7}.holiday-badge.regional{color:#6d28d9;background:#f3e8ff}.holiday-info{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;border-top:1px solid #eef0f4;padding-top:11px}.holiday-info div{min-width:0}.holiday-info span{display:block;color:#a0a6b3;font-size:8px;font-weight:700;letter-spacing:.5px;margin-bottom:4px}.holiday-info strong{display:block;color:#4b5563;font-size:10px;overflow-wrap:anywhere}.loading-container{padding:65px 20px;text-align:center;background:#fff;border-radius:14px;border:1px solid #e9eaf0}.loading-spinner{width:38px;height:38px;border-radius:50%;border:4px solid #e5e7eb;border-top-color:#4f46e5;margin:0 auto 15px;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.loading-container h3{font-size:16px;color:#374151;margin-bottom:5px}.loading-container p{color:#9ca3af;font-size:12px}.error-container{padding:45px 20px;text-align:center;background:#fff7ed;border:1px solid #fed7aa;border-radius:14px}.error-icon{font-size:35px;margin-bottom:10px}.error-container h3{color:#9a3412;margin-bottom:6px}.error-container p{color:#c2410c;font-size:13px;margin-bottom:15px}.error-container button{border:none;background:#ea580c;color:#fff;padding:9px 16px;border-radius:7px;font-size:12px}.empty-container{background:#fff;border:1px solid #e9eaf0;border-radius:14px;text-align:center;padding:55px 20px}.empty-container>div{font-size:42px;margin-bottom:10px}.empty-container h3{color:#374151;margin-bottom:5px}.empty-container p{color:#9ca3af;font-size:13px}.welcome-section{background:#fff;border:1px solid #e9eaf0;border-radius:18px;margin-top:20px;padding:60px 20px;text-align:center}.welcome-icon{width:70px;height:70px;margin:0 auto 15px;display:flex;align-items:center;justify-content:center;border-radius:20px;background:#eef2ff;font-size:36px}.welcome-section h2{font-size:22px;color:#172033;margin-bottom:7px}.welcome-section p{color:#8b93a7;font-size:13px}.footer{margin-top:60px;padding:25px 6%;border-top:1px solid #e5e7eb;display:flex;justify-content:space-between;color:#9ca3af;font-size:11px}@media(max-width:950px){.hero{padding:50px 6%}.hero-globe{width:220px}.globe{font-size:100px}.stats-grid{grid-template-columns:repeat(2,1fr)}.filter-panel{align-items:flex-start;flex-direction:column}.filters{width:100%}.filter-group{flex:1}.filter-group select{width:100%}}@media(max-width:650px){.navbar{height:65px;padding:0 18px}.brand-icon{width:37px;height:37px;font-size:19px}.brand h2{font-size:16px}.brand span{display:none}.nav-status{font-size:9px;padding:6px 8px}.hero{min-height:300px;padding:45px 25px;text-align:center;justify-content:center}.hero h1{font-size:42px;letter-spacing:-1.5px}.hero p{font-size:14px}.hero-globe{display:none}.main-container{width:94%;margin-top:-25px}.explorer-card{padding:20px}.explorer-title h2{font-size:18px}.country-list{max-height:150px;overflow-y:auto}.country-pill{flex:1;min-width:135px}.filter-panel{padding:16px}.selected-country{width:100%}.filters{flex-direction:column;width:100%}.filter-group select{width:100%}.stats-grid{grid-template-columns:repeat(2,1fr);gap:10px}.stat-card{padding:13px;gap:9px}.stat-icon{width:35px;height:35px;font-size:16px}.stat-card strong{font-size:19px}.stat-card span{font-size:7px}.next-holiday{padding:22px;align-items:flex-start}.next-content h2{font-size:21px}.countdown{width:75px;min-width:75px;height:75px}.countdown strong{font-size:23px}.holiday-section-header{align-items:flex-start;flex-direction:column;gap:12px}.holiday-section-header h2{font-size:22px}.holiday-grid{grid-template-columns:1fr}.holiday-card{padding:14px;gap:12px}.holiday-info{grid-template-columns:1fr 1fr}.holiday-info div:last-child{grid-column:1 / -1}.footer{padding:20px;flex-direction:column;gap:8px;text-align:center}}@media(max-width:400px){.hero h1{font-size:35px}.stats-grid{grid-template-columns:1fr}.next-holiday{flex-direction:column;gap:20px}.countdown{width:80px;height:80px}.holiday-card{flex-direction:column}.date-box{width:100%;height:60px;flex-direction:row;gap:8px}.date-box strong{font-size:22px}}')),document.head.appendChild(e)}}catch(o){console.error("vite-plugin-css-injected-by-js",o)}})();
var O1 = Object.defineProperty;
var M1 = (n, r, i) => r in n ? O1(n, r, { enumerable: !0, configurable: !0, writable: !0, value: i }) : n[r] = i;
var ci = (n, r, i) => M1(n, typeof r != "symbol" ? r + "" : r, i);
function z1(n, r) {
  for (var i = 0; i < r.length; i++) {
    const o = r[i];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const s in o)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(o, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => o[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function Vf(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var rf = { exports: {} }, fi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cg;
function w1() {
  if (Cg) return fi;
  Cg = 1;
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function i(o, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var h in s)
        h !== "key" && (f[h] = s[h]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: o,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return fi.Fragment = r, fi.jsx = i, fi.jsxs = i, fi;
}
var Tg;
function _1() {
  return Tg || (Tg = 1, rf.exports = w1()), rf.exports;
}
var O = _1(), of = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rg;
function N1() {
  if (Rg) return ye;
  Rg = 1;
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), T = Symbol.iterator;
  function A(C) {
    return C === null || typeof C != "object" ? null : (C = T && C[T] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var R = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, E = Object.assign, z = {};
  function N(C, q, I) {
    this.props = C, this.context = q, this.refs = z, this.updater = I || R;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(C, q) {
    if (typeof C != "object" && typeof C != "function" && C != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, C, q, "setState");
  }, N.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = N.prototype;
  function D(C, q, I) {
    this.props = C, this.context = q, this.refs = z, this.updater = I || R;
  }
  var U = D.prototype = new Y();
  U.constructor = D, E(U, N.prototype), U.isPureReactComponent = !0;
  var _ = Array.isArray;
  function V() {
  }
  var $ = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function P(C, q, I) {
    var ne = I.ref;
    return {
      $$typeof: n,
      type: C,
      key: q,
      ref: ne !== void 0 ? ne : null,
      props: I
    };
  }
  function S(C, q) {
    return P(C.type, q, C.props);
  }
  function K(C) {
    return typeof C == "object" && C !== null && C.$$typeof === n;
  }
  function te(C) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(I) {
      return q[I];
    });
  }
  var ae = /\/+/g;
  function ie(C, q) {
    return typeof C == "object" && C !== null && C.key != null ? te("" + C.key) : q.toString(36);
  }
  function le(C) {
    switch (C.status) {
      case "fulfilled":
        return C.value;
      case "rejected":
        throw C.reason;
      default:
        switch (typeof C.status == "string" ? C.then(V, V) : (C.status = "pending", C.then(
          function(q) {
            C.status === "pending" && (C.status = "fulfilled", C.value = q);
          },
          function(q) {
            C.status === "pending" && (C.status = "rejected", C.reason = q);
          }
        )), C.status) {
          case "fulfilled":
            return C.value;
          case "rejected":
            throw C.reason;
        }
    }
    throw C;
  }
  function B(C, q, I, ne, ce) {
    var de = typeof C;
    (de === "undefined" || de === "boolean") && (C = null);
    var Se = !1;
    if (C === null) Se = !0;
    else
      switch (de) {
        case "bigint":
        case "string":
        case "number":
          Se = !0;
          break;
        case "object":
          switch (C.$$typeof) {
            case n:
            case r:
              Se = !0;
              break;
            case v:
              return Se = C._init, B(
                Se(C._payload),
                q,
                I,
                ne,
                ce
              );
          }
      }
    if (Se)
      return ce = ce(C), Se = ne === "" ? "." + ie(C, 0) : ne, _(ce) ? (I = "", Se != null && (I = Se.replace(ae, "$&/") + "/"), B(ce, q, I, "", function(yn) {
        return yn;
      })) : ce != null && (K(ce) && (ce = S(
        ce,
        I + (ce.key == null || C && C.key === ce.key ? "" : ("" + ce.key).replace(
          ae,
          "$&/"
        ) + "/") + Se
      )), q.push(ce)), 1;
    Se = 0;
    var Je = ne === "" ? "." : ne + ":";
    if (_(C))
      for (var ke = 0; ke < C.length; ke++)
        ne = C[ke], de = Je + ie(ne, ke), Se += B(
          ne,
          q,
          I,
          de,
          ce
        );
    else if (ke = A(C), typeof ke == "function")
      for (C = ke.call(C), ke = 0; !(ne = C.next()).done; )
        ne = ne.value, de = Je + ie(ne, ke++), Se += B(
          ne,
          q,
          I,
          de,
          ce
        );
    else if (de === "object") {
      if (typeof C.then == "function")
        return B(
          le(C),
          q,
          I,
          ne,
          ce
        );
      throw q = String(C), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Se;
  }
  function J(C, q, I) {
    if (C == null) return C;
    var ne = [], ce = 0;
    return B(C, ne, "", "", function(de) {
      return q.call(I, de, ce++);
    }), ne;
  }
  function ee(C) {
    if (C._status === -1) {
      var q = C._result;
      q = q(), q.then(
        function(I) {
          (C._status === 0 || C._status === -1) && (C._status = 1, C._result = I);
        },
        function(I) {
          (C._status === 0 || C._status === -1) && (C._status = 2, C._result = I);
        }
      ), C._status === -1 && (C._status = 0, C._result = q);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var re = typeof reportError == "function" ? reportError : function(C) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C),
        error: C
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", C);
      return;
    }
    console.error(C);
  }, me = {
    map: J,
    forEach: function(C, q, I) {
      J(
        C,
        function() {
          q.apply(this, arguments);
        },
        I
      );
    },
    count: function(C) {
      var q = 0;
      return J(C, function() {
        q++;
      }), q;
    },
    toArray: function(C) {
      return J(C, function(q) {
        return q;
      }) || [];
    },
    only: function(C) {
      if (!K(C))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return C;
    }
  };
  return ye.Activity = b, ye.Children = me, ye.Component = N, ye.Fragment = i, ye.Profiler = s, ye.PureComponent = D, ye.StrictMode = o, ye.Suspense = m, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(C) {
      return $.H.useMemoCache(C);
    }
  }, ye.cache = function(C) {
    return function() {
      return C.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(C, q, I) {
    if (C == null)
      throw Error(
        "The argument must be a React element, but you passed " + C + "."
      );
    var ne = E({}, C.props), ce = C.key;
    if (q != null)
      for (de in q.key !== void 0 && (ce = "" + q.key), q)
        !W.call(q, de) || de === "key" || de === "__self" || de === "__source" || de === "ref" && q.ref === void 0 || (ne[de] = q[de]);
    var de = arguments.length - 2;
    if (de === 1) ne.children = I;
    else if (1 < de) {
      for (var Se = Array(de), Je = 0; Je < de; Je++)
        Se[Je] = arguments[Je + 2];
      ne.children = Se;
    }
    return P(C.type, ce, ne);
  }, ye.createContext = function(C) {
    return C = {
      $$typeof: d,
      _currentValue: C,
      _currentValue2: C,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, C.Provider = C, C.Consumer = {
      $$typeof: f,
      _context: C
    }, C;
  }, ye.createElement = function(C, q, I) {
    var ne, ce = {}, de = null;
    if (q != null)
      for (ne in q.key !== void 0 && (de = "" + q.key), q)
        W.call(q, ne) && ne !== "key" && ne !== "__self" && ne !== "__source" && (ce[ne] = q[ne]);
    var Se = arguments.length - 2;
    if (Se === 1) ce.children = I;
    else if (1 < Se) {
      for (var Je = Array(Se), ke = 0; ke < Se; ke++)
        Je[ke] = arguments[ke + 2];
      ce.children = Je;
    }
    if (C && C.defaultProps)
      for (ne in Se = C.defaultProps, Se)
        ce[ne] === void 0 && (ce[ne] = Se[ne]);
    return P(C, de, ce);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(C) {
    return { $$typeof: h, render: C };
  }, ye.isValidElement = K, ye.lazy = function(C) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: C },
      _init: ee
    };
  }, ye.memo = function(C, q) {
    return {
      $$typeof: g,
      type: C,
      compare: q === void 0 ? null : q
    };
  }, ye.startTransition = function(C) {
    var q = $.T, I = {};
    $.T = I;
    try {
      var ne = C(), ce = $.S;
      ce !== null && ce(I, ne), typeof ne == "object" && ne !== null && typeof ne.then == "function" && ne.then(V, re);
    } catch (de) {
      re(de);
    } finally {
      q !== null && I.types !== null && (q.types = I.types), $.T = q;
    }
  }, ye.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, ye.use = function(C) {
    return $.H.use(C);
  }, ye.useActionState = function(C, q, I) {
    return $.H.useActionState(C, q, I);
  }, ye.useCallback = function(C, q) {
    return $.H.useCallback(C, q);
  }, ye.useContext = function(C) {
    return $.H.useContext(C);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(C, q) {
    return $.H.useDeferredValue(C, q);
  }, ye.useEffect = function(C, q) {
    return $.H.useEffect(C, q);
  }, ye.useEffectEvent = function(C) {
    return $.H.useEffectEvent(C);
  }, ye.useId = function() {
    return $.H.useId();
  }, ye.useImperativeHandle = function(C, q, I) {
    return $.H.useImperativeHandle(C, q, I);
  }, ye.useInsertionEffect = function(C, q) {
    return $.H.useInsertionEffect(C, q);
  }, ye.useLayoutEffect = function(C, q) {
    return $.H.useLayoutEffect(C, q);
  }, ye.useMemo = function(C, q) {
    return $.H.useMemo(C, q);
  }, ye.useOptimistic = function(C, q) {
    return $.H.useOptimistic(C, q);
  }, ye.useReducer = function(C, q, I) {
    return $.H.useReducer(C, q, I);
  }, ye.useRef = function(C) {
    return $.H.useRef(C);
  }, ye.useState = function(C) {
    return $.H.useState(C);
  }, ye.useSyncExternalStore = function(C, q, I) {
    return $.H.useSyncExternalStore(
      C,
      q,
      I
    );
  }, ye.useTransition = function() {
    return $.H.useTransition();
  }, ye.version = "19.2.8", ye;
}
var Ag;
function Xf() {
  return Ag || (Ag = 1, of.exports = N1()), of.exports;
}
var x = Xf();
const fe = /* @__PURE__ */ Vf(x), bu = /* @__PURE__ */ z1({
  __proto__: null,
  default: fe
}, [x]);
async function D1(n, r) {
  const i = `https://date.nager.at/api/v3/PublicHolidays/${r}/${n}`;
  console.log("Fetching holidays from:", i);
  try {
    const o = await fetch(i);
    if (console.log("Response status:", o.status), !o.ok)
      throw new Error(
        `Holiday API failed with status ${o.status}`
      );
    const s = await o.json();
    if (!Array.isArray(s))
      throw new Error("Invalid holiday data received from API.");
    const f = s.map((d) => ({
      ...d,
      subdivisionCodes: Array.isArray(
        d.counties
      ) ? d.counties : [],
      countryCode: d.countryCode || n,
      global: d.global === !0
    }));
    return console.log(
      "Normalized holiday data:",
      f
    ), f;
  } catch (o) {
    throw console.error(
      "Holiday API Error:",
      o
    ), o;
  }
}
const B1 = [
  {
    name: "India",
    code: "IN",
    flag: "🇮🇳"
  },
  {
    name: "United States",
    code: "US",
    flag: "🇺🇸"
  },
  {
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧"
  },
  {
    name: "Canada",
    code: "CA",
    flag: "🇨🇦"
  },
  {
    name: "Australia",
    code: "AU",
    flag: "🇦🇺"
  },
  {
    name: "Japan",
    code: "JP",
    flag: "🇯🇵"
  },
  {
    name: "Germany",
    code: "DE",
    flag: "🇩🇪"
  },
  {
    name: "France",
    code: "FR",
    flag: "🇫🇷"
  },
  {
    name: "Singapore",
    code: "SG",
    flag: "🇸🇬"
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    flag: "🇦🇪"
  }
];
function j1() {
  const [n, r] = x.useState(null), [i, o] = x.useState([]), [s, f] = x.useState("all"), [d, h] = x.useState("all"), [m, g] = x.useState(2026), [v, b] = x.useState(""), [T, A] = x.useState(""), [R, E] = x.useState(!1), [z, N] = x.useState(""), [Y, D] = x.useState("list"), U = async (C, q) => {
    try {
      E(!0), N(""), o([]), f("all");
      const I = await D1(
        C.code,
        q
      );
      console.log("API DATA:", I), o(Array.isArray(I) ? I : []);
    } catch (I) {
      console.error(I), N(
        I.message || "Unable to load holiday information."
      );
    } finally {
      E(!1);
    }
  }, _ = (C) => {
    r(C), A(""), h("all"), U(C, m);
  }, V = (C) => {
    g(C), n && U(n, C);
  }, $ = B1.filter(
    (C) => C.name.toLowerCase().includes(v.toLowerCase())
  ), W = x.useMemo(() => {
    const C = i.flatMap(
      (q) => Array.isArray(q.subdivisionCodes) ? q.subdivisionCodes : []
    );
    return [...new Set(C)].sort();
  }, [i]), P = x.useMemo(() => i.filter((C) => {
    var q, I;
    if (d !== "all" && new Date(C.date).getMonth() + 1 !== Number(d))
      return !1;
    if (s !== "all") {
      const ne = C.subdivisionCodes || [];
      return C.global === !0 ? !0 : ne.includes(
        s
      );
    }
    if (T.trim() !== "") {
      const ne = T.toLowerCase(), ce = ((q = C.name) == null ? void 0 : q.toLowerCase()) || "", de = ((I = C.localName) == null ? void 0 : I.toLowerCase()) || "";
      if (!ce.includes(ne) && !de.includes(ne))
        return !1;
    }
    return !0;
  }), [
    i,
    d,
    s,
    T
  ]), S = P.length, K = P.filter(
    (C) => C.global === !0
  ).length, te = P.filter(
    (C) => C.global !== !0
  ).length, ae = x.useMemo(() => {
    const C = /* @__PURE__ */ new Date();
    return i.filter((I) => new Date(
      I.date
    ) >= C).sort(
      (I, ne) => new Date(I.date) - new Date(ne.date)
    )[0] || null;
  }, [i]), ie = x.useMemo(() => {
    if (!ae) return null;
    const C = /* @__PURE__ */ new Date(), I = new Date(
      ae.date
    ).getTime() - C.getTime();
    return Math.max(
      0,
      Math.ceil(
        I / (1e3 * 60 * 60 * 24)
      )
    );
  }, [ae]), le = (C) => new Date(C).toLocaleDateString(
    "en-US",
    {
      month: "short"
    }
  ), B = (C) => new Date(C).getDate(), J = (C) => new Date(C).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ), ee = (C) => C.types && C.types.length > 0 ? C.types.join(", ") : C.global ? "National Holiday" : "Regional Holiday", re = (C) => C || "All regions", me = () => {
    f("all"), h("all"), A("");
  };
  return /* @__PURE__ */ O.jsxs("div", { className: "app", children: [
    /* @__PURE__ */ O.jsxs("nav", { className: "navbar", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "brand", children: [
        /* @__PURE__ */ O.jsx("div", { className: "brand-icon", children: "🌍" }),
        /* @__PURE__ */ O.jsxs("div", { children: [
          /* @__PURE__ */ O.jsx("h2", { children: "HolidayHub" }),
          /* @__PURE__ */ O.jsx("span", { children: "Global Holiday Explorer" })
        ] })
      ] }),
      /* @__PURE__ */ O.jsx("div", { className: "nav-right", children: /* @__PURE__ */ O.jsx("span", { className: "nav-status", children: "● Live Holiday Data" }) })
    ] }),
    /* @__PURE__ */ O.jsxs("section", { className: "hero", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "hero-content", children: [
        /* @__PURE__ */ O.jsx("div", { className: "hero-badge", children: "✨ EXPLORE THE WORLD" }),
        /* @__PURE__ */ O.jsxs("h1", { children: [
          "Discover holidays",
          /* @__PURE__ */ O.jsx("br", {}),
          /* @__PURE__ */ O.jsx("span", { children: "around the world." })
        ] }),
        /* @__PURE__ */ O.jsx("p", { children: "Find national and regional holidays for any country, state or province." })
      ] }),
      /* @__PURE__ */ O.jsxs("div", { className: "hero-globe", children: [
        /* @__PURE__ */ O.jsx("div", { className: "globe", children: "🌎" }),
        /* @__PURE__ */ O.jsx("div", { className: "orbit orbit-one" }),
        /* @__PURE__ */ O.jsx("div", { className: "orbit orbit-two" })
      ] })
    ] }),
    /* @__PURE__ */ O.jsxs("main", { className: "main-container", children: [
      /* @__PURE__ */ O.jsxs("section", { className: "explorer-card", children: [
        /* @__PURE__ */ O.jsxs("div", { className: "explorer-title", children: [
          /* @__PURE__ */ O.jsx("div", { className: "explorer-icon", children: "🌍" }),
          /* @__PURE__ */ O.jsxs("div", { children: [
            /* @__PURE__ */ O.jsx("h2", { children: "Where are you exploring?" }),
            /* @__PURE__ */ O.jsx("p", { children: "Select a country to discover its holidays." })
          ] })
        ] }),
        /* @__PURE__ */ O.jsxs("div", { className: "country-search", children: [
          /* @__PURE__ */ O.jsx("span", { children: "🔎" }),
          /* @__PURE__ */ O.jsx(
            "input",
            {
              type: "text",
              placeholder: "Search for a country...",
              value: v,
              onChange: (C) => b(C.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ O.jsx("div", { className: "country-list", children: $.slice(0, 8).map((C) => /* @__PURE__ */ O.jsxs(
          "button",
          {
            className: (n == null ? void 0 : n.code) === C.code ? "country-pill active" : "country-pill",
            onClick: () => _(
              C
            ),
            children: [
              /* @__PURE__ */ O.jsx("span", { className: "country-flag", children: C.flag }),
              /* @__PURE__ */ O.jsx("span", { children: C.name }),
              (n == null ? void 0 : n.code) === C.code && /* @__PURE__ */ O.jsx("span", { className: "check", children: "✓" })
            ]
          },
          C.code
        )) })
      ] }),
      n && /* @__PURE__ */ O.jsxs(O.Fragment, { children: [
        /* @__PURE__ */ O.jsxs("section", { className: "filter-panel", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "selected-country", children: [
            /* @__PURE__ */ O.jsx("div", { className: "big-flag", children: n.flag }),
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { children: "SELECTED COUNTRY" }),
              /* @__PURE__ */ O.jsx("h2", { children: n.name }),
              /* @__PURE__ */ O.jsxs("small", { children: [
                "Country Code:",
                " ",
                /* @__PURE__ */ O.jsx("strong", { children: n.code })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "filters", children: [
            /* @__PURE__ */ O.jsxs("div", { className: "filter-group", children: [
              /* @__PURE__ */ O.jsx("label", { children: "YEAR" }),
              /* @__PURE__ */ O.jsxs(
                "select",
                {
                  value: m,
                  onChange: (C) => V(
                    Number(
                      C.target.value
                    )
                  ),
                  children: [
                    /* @__PURE__ */ O.jsx("option", { value: "2025", children: "2025" }),
                    /* @__PURE__ */ O.jsx("option", { value: "2026", children: "2026" }),
                    /* @__PURE__ */ O.jsx("option", { value: "2027", children: "2027" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ O.jsxs("div", { className: "filter-group", children: [
              /* @__PURE__ */ O.jsx("label", { children: "STATE / PROVINCE" }),
              /* @__PURE__ */ O.jsxs(
                "select",
                {
                  value: s,
                  onChange: (C) => f(
                    C.target.value
                  ),
                  children: [
                    /* @__PURE__ */ O.jsx("option", { value: "all", children: "All States / Provinces" }),
                    W.map(
                      (C) => /* @__PURE__ */ O.jsx(
                        "option",
                        {
                          value: C,
                          children: re(
                            C
                          )
                        },
                        C
                      )
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ O.jsxs("div", { className: "filter-group", children: [
              /* @__PURE__ */ O.jsx("label", { children: "MONTH" }),
              /* @__PURE__ */ O.jsxs(
                "select",
                {
                  value: d,
                  onChange: (C) => h(
                    C.target.value
                  ),
                  children: [
                    /* @__PURE__ */ O.jsx("option", { value: "all", children: "All Months" }),
                    /* @__PURE__ */ O.jsx("option", { value: "1", children: "January" }),
                    /* @__PURE__ */ O.jsx("option", { value: "2", children: "February" }),
                    /* @__PURE__ */ O.jsx("option", { value: "3", children: "March" }),
                    /* @__PURE__ */ O.jsx("option", { value: "4", children: "April" }),
                    /* @__PURE__ */ O.jsx("option", { value: "5", children: "May" }),
                    /* @__PURE__ */ O.jsx("option", { value: "6", children: "June" }),
                    /* @__PURE__ */ O.jsx("option", { value: "7", children: "July" }),
                    /* @__PURE__ */ O.jsx("option", { value: "8", children: "August" }),
                    /* @__PURE__ */ O.jsx("option", { value: "9", children: "September" }),
                    /* @__PURE__ */ O.jsx("option", { value: "10", children: "October" }),
                    /* @__PURE__ */ O.jsx("option", { value: "11", children: "November" }),
                    /* @__PURE__ */ O.jsx("option", { value: "12", children: "December" })
                  ]
                }
              )
            ] })
          ] })
        ] }),
        !R && !z && /* @__PURE__ */ O.jsxs("section", { className: "stats-grid", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "stat-card purple", children: [
            /* @__PURE__ */ O.jsx("div", { className: "stat-icon", children: "🎉" }),
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { children: "TOTAL HOLIDAYS" }),
              /* @__PURE__ */ O.jsx("strong", { children: S })
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "stat-card blue", children: [
            /* @__PURE__ */ O.jsx("div", { className: "stat-icon", children: "🌎" }),
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { children: "NATIONAL" }),
              /* @__PURE__ */ O.jsx("strong", { children: K })
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "stat-card orange", children: [
            /* @__PURE__ */ O.jsx("div", { className: "stat-icon", children: "📍" }),
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { children: "REGIONAL" }),
              /* @__PURE__ */ O.jsx("strong", { children: te })
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "stat-card green", children: [
            /* @__PURE__ */ O.jsx("div", { className: "stat-icon", children: "⏳" }),
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { children: "NEXT HOLIDAY" }),
              /* @__PURE__ */ O.jsx("strong", { children: ie !== null ? `${ie}d` : "--" })
            ] })
          ] })
        ] }),
        !R && !z && ae && /* @__PURE__ */ O.jsxs("section", { className: "next-holiday", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "next-content", children: [
            /* @__PURE__ */ O.jsx("span", { className: "section-label", children: "✨ NEXT HOLIDAY" }),
            /* @__PURE__ */ O.jsx("h2", { children: ae.name }),
            /* @__PURE__ */ O.jsx("p", { children: J(
              ae.date
            ) }),
            /* @__PURE__ */ O.jsxs("div", { className: "next-meta", children: [
              /* @__PURE__ */ O.jsxs("span", { children: [
                n.flag,
                " ",
                n.name
              ] }),
              /* @__PURE__ */ O.jsx("span", { children: ae.global ? "🌎 National" : "📍 Regional" })
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "countdown", children: [
            /* @__PURE__ */ O.jsx("span", { children: "IN" }),
            /* @__PURE__ */ O.jsx("strong", { children: ie }),
            /* @__PURE__ */ O.jsx("span", { children: "DAYS" })
          ] })
        ] }),
        /* @__PURE__ */ O.jsxs("section", { className: "holiday-section", children: [
          /* @__PURE__ */ O.jsxs("div", { className: "holiday-section-header", children: [
            /* @__PURE__ */ O.jsxs("div", { children: [
              /* @__PURE__ */ O.jsx("span", { className: "section-label", children: "HOLIDAY CALENDAR" }),
              /* @__PURE__ */ O.jsx("h2", { children: "Upcoming Holidays" }),
              /* @__PURE__ */ O.jsx("p", { children: s === "all" ? `All holidays in ${n.name}` : `Holidays for ${s}` })
            ] }),
            /* @__PURE__ */ O.jsxs("div", { className: "view-buttons", children: [
              /* @__PURE__ */ O.jsx(
                "button",
                {
                  className: Y === "list" ? "view-btn active" : "view-btn",
                  onClick: () => D("list"),
                  children: "☰ List"
                }
              ),
              /* @__PURE__ */ O.jsx(
                "button",
                {
                  className: Y === "calendar" ? "view-btn active" : "view-btn",
                  onClick: () => D("calendar"),
                  children: "▦ Calendar"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "holiday-search", children: [
            /* @__PURE__ */ O.jsx("span", { children: "🔎" }),
            /* @__PURE__ */ O.jsx(
              "input",
              {
                type: "text",
                placeholder: "Search holidays...",
                value: T,
                onChange: (C) => A(
                  C.target.value
                )
              }
            ),
            (T || d !== "all" || s !== "all") && /* @__PURE__ */ O.jsx(
              "button",
              {
                onClick: me,
                className: "clear-btn",
                children: "Clear"
              }
            )
          ] }),
          R && /* @__PURE__ */ O.jsxs("div", { className: "loading-container", children: [
            /* @__PURE__ */ O.jsx("div", { className: "loading-spinner" }),
            /* @__PURE__ */ O.jsx("h3", { children: "Finding holidays..." }),
            /* @__PURE__ */ O.jsx("p", { children: "Fetching the latest holiday information." })
          ] }),
          !R && z && /* @__PURE__ */ O.jsxs("div", { className: "error-container", children: [
            /* @__PURE__ */ O.jsx("div", { className: "error-icon", children: "⚠️" }),
            /* @__PURE__ */ O.jsx("h3", { children: "Unable to load holidays" }),
            /* @__PURE__ */ O.jsx("p", { children: z }),
            /* @__PURE__ */ O.jsx(
              "button",
              {
                onClick: () => U(
                  n,
                  m
                ),
                children: "Try Again"
              }
            )
          ] }),
          !R && !z && Y === "list" && /* @__PURE__ */ O.jsx("div", { className: "holiday-grid", children: P.map(
            (C, q) => /* @__PURE__ */ O.jsxs(
              "div",
              {
                className: "holiday-card",
                children: [
                  /* @__PURE__ */ O.jsxs("div", { className: "date-box", children: [
                    /* @__PURE__ */ O.jsx("span", { children: le(
                      C.date
                    ).toUpperCase() }),
                    /* @__PURE__ */ O.jsx("strong", { children: B(
                      C.date
                    ) }),
                    /* @__PURE__ */ O.jsx("small", { children: m })
                  ] }),
                  /* @__PURE__ */ O.jsxs("div", { className: "holiday-content", children: [
                    /* @__PURE__ */ O.jsxs("div", { className: "holiday-top", children: [
                      /* @__PURE__ */ O.jsxs("div", { children: [
                        /* @__PURE__ */ O.jsx("h3", { children: C.name }),
                        /* @__PURE__ */ O.jsx("p", { children: C.localName || C.name })
                      ] }),
                      /* @__PURE__ */ O.jsx(
                        "span",
                        {
                          className: C.global ? "holiday-badge national" : "holiday-badge regional",
                          children: C.global ? "🌎 NATIONAL" : "📍 REGIONAL"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ O.jsxs("div", { className: "holiday-info", children: [
                      /* @__PURE__ */ O.jsxs("div", { children: [
                        /* @__PURE__ */ O.jsx("span", { children: "COUNTRY" }),
                        /* @__PURE__ */ O.jsx("strong", { children: C.countryCode || n.code })
                      ] }),
                      /* @__PURE__ */ O.jsxs("div", { children: [
                        /* @__PURE__ */ O.jsx("span", { children: "APPLICABLE" }),
                        /* @__PURE__ */ O.jsx("strong", { children: C.global ? "All regions" : s === "all" ? "Regional" : s })
                      ] }),
                      /* @__PURE__ */ O.jsxs("div", { children: [
                        /* @__PURE__ */ O.jsx("span", { children: "TYPE" }),
                        /* @__PURE__ */ O.jsx("strong", { children: ee(
                          C
                        ) })
                      ] })
                    ] })
                  ] })
                ]
              },
              `${C.date}-${C.name}-${q}`
            )
          ) }),
          !R && !z && P.length === 0 && /* @__PURE__ */ O.jsxs("div", { className: "empty-container", children: [
            /* @__PURE__ */ O.jsx("div", { children: "📅" }),
            /* @__PURE__ */ O.jsx("h3", { children: "No holidays found" }),
            /* @__PURE__ */ O.jsx("p", { children: "Try changing your country, state, month or search." })
          ] })
        ] })
      ] }),
      !n && /* @__PURE__ */ O.jsxs("section", { className: "welcome-section", children: [
        /* @__PURE__ */ O.jsx("div", { className: "welcome-icon", children: "🌎" }),
        /* @__PURE__ */ O.jsx("h2", { children: "Ready to explore?" }),
        /* @__PURE__ */ O.jsx("p", { children: "Select a country above and discover its holidays." })
      ] })
    ] }),
    /* @__PURE__ */ O.jsxs("footer", { className: "footer", children: [
      /* @__PURE__ */ O.jsx("span", { children: "🌍 HolidayHub" }),
      /* @__PURE__ */ O.jsx("span", { children: "Powered by Holiday API" })
    ] })
  ] });
}
/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Qf = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, qy = /^[\\/]{2}/;
function U1(n, r) {
  return r + n.replace(/\\/g, "/");
}
var Og = "popstate";
function Mg(n) {
  return typeof n == "object" && n != null && "pathname" in n && "search" in n && "hash" in n && "state" in n && "key" in n;
}
function L1(n = {}) {
  function r(o, s) {
    var g;
    let f = (g = s.state) == null ? void 0 : g.masked, { pathname: d, search: h, hash: m } = f || o.location;
    return zf(
      "",
      { pathname: d, search: h, hash: m },
      // state defaults to `null` because `window.history.state` does
      s.state && s.state.usr || null,
      s.state && s.state.key || "default",
      f ? {
        pathname: o.location.pathname,
        search: o.location.search,
        hash: o.location.hash
      } : void 0
    );
  }
  function i(o, s) {
    return typeof s == "string" ? s : xi(s);
  }
  return k1(
    r,
    i,
    null,
    n
  );
}
function Ze(n, r) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(r);
}
function Un(n, r) {
  if (!n) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {
    }
  }
}
function H1() {
  return Math.random().toString(36).substring(2, 10);
}
function zg(n, r) {
  return {
    usr: n.state,
    key: n.key,
    idx: r,
    masked: n.mask ? {
      pathname: n.pathname,
      search: n.search,
      hash: n.hash
    } : void 0
  };
}
function zf(n, r, i = null, o, s) {
  return {
    pathname: typeof n == "string" ? n : n.pathname,
    search: "",
    hash: "",
    ...typeof r == "string" ? pr(r) : r,
    state: i,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: r && r.key || o || H1(),
    mask: s
  };
}
function xi({
  pathname: n = "/",
  search: r = "",
  hash: i = ""
}) {
  return r && r !== "?" && (n += r.charAt(0) === "?" ? r : "?" + r), i && i !== "#" && (n += i.charAt(0) === "#" ? i : "#" + i), n;
}
function pr(n) {
  let r = {};
  if (n) {
    let i = n.indexOf("#");
    i >= 0 && (r.hash = n.substring(i), n = n.substring(0, i));
    let o = n.indexOf("?");
    o >= 0 && (r.search = n.substring(o), n = n.substring(0, o)), n && (r.pathname = n);
  }
  return r;
}
function k1(n, r, i, o = {}) {
  let { window: s = document.defaultView, v5Compat: f = !1 } = o, d = s.history, h = "POP", m = null, g = v();
  g == null && (g = 0, d.replaceState({ ...d.state, idx: g }, ""));
  function v() {
    return (d.state || { idx: null }).idx;
  }
  function b() {
    h = "POP";
    let z = v(), N = z == null ? null : z - g;
    g = z, m && m({ action: h, location: E.location, delta: N });
  }
  function T(z, N) {
    h = "PUSH";
    let Y = Mg(z) ? z : zf(E.location, z, N);
    g = v() + 1;
    let D = zg(Y, g), U = E.createHref(Y.mask || Y);
    try {
      d.pushState(D, "", U);
    } catch (_) {
      if (_ instanceof DOMException && _.name === "DataCloneError")
        throw _;
      s.location.assign(U);
    }
    f && m && m({ action: h, location: E.location, delta: 1 });
  }
  function A(z, N) {
    h = "REPLACE";
    let Y = Mg(z) ? z : zf(E.location, z, N);
    g = v();
    let D = zg(Y, g), U = E.createHref(Y.mask || Y);
    d.replaceState(D, "", U), f && m && m({ action: h, location: E.location, delta: 0 });
  }
  function R(z) {
    return $1(s, z);
  }
  let E = {
    get action() {
      return h;
    },
    get location() {
      return n(s, d);
    },
    listen(z) {
      if (m)
        throw new Error("A history only accepts one active listener");
      return s.addEventListener(Og, b), m = z, () => {
        s.removeEventListener(Og, b), m = null;
      };
    },
    createHref(z) {
      return r(s, z);
    },
    createURL: R,
    encodeLocation(z) {
      let N = R(z);
      return {
        pathname: N.pathname,
        search: N.search,
        hash: N.hash
      };
    },
    push: T,
    replace: A,
    go(z) {
      return d.go(z);
    }
  };
  return E;
}
function $1(n, r, i = !1) {
  let o = "http://localhost";
  n && (o = n.location.origin !== "null" ? n.location.origin : n.location.href), Ze(o, "No window.location.(origin|href) available to create URL");
  let s = typeof r == "string" ? r : xi(r);
  return s = s.replace(/ $/, "%20"), !i && qy.test(s) && (s = o + s), new URL(s, o);
}
function Gy(n, r, i = "/") {
  return Y1(n, r, i, !1);
}
function Y1(n, r, i, o, s) {
  let f = typeof r == "string" ? pr(r) : r, d = ra(f.pathname || "/", i);
  if (d == null)
    return null;
  let h = q1(n), m = null, g = I1(d);
  for (let v = 0; m == null && v < h.length; ++v)
    m = W1(
      h[v],
      g,
      o
    );
  return m;
}
function q1(n) {
  let r = Vy(n);
  return G1(r), r;
}
function Vy(n, r = [], i = [], o = "", s = !1) {
  let f = (d, h, m = s, g) => {
    let v = {
      relativePath: g === void 0 ? d.path || "" : g,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: h,
      route: d
    };
    if (v.relativePath.startsWith("/")) {
      if (!v.relativePath.startsWith(o) && m)
        return;
      Ze(
        v.relativePath.startsWith(o),
        `Absolute route path "${v.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), v.relativePath = v.relativePath.slice(o.length);
    }
    let b = En([o, v.relativePath]), T = i.concat(v);
    d.children && d.children.length > 0 && (Ze(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      d.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${b}".`
    ), Vy(
      d.children,
      r,
      T,
      b,
      m
    )), !(d.path == null && !d.index) && r.push({
      path: b,
      score: F1(b, d.index),
      routesMeta: T.map((A, R) => {
        let [E, z] = Ky(
          A.relativePath,
          A.caseSensitive,
          R === T.length - 1
        );
        return {
          ...A,
          matcher: E,
          compiledParams: z
        };
      })
    });
  };
  return n.forEach((d, h) => {
    var m;
    if (d.path === "" || !((m = d.path) != null && m.includes("?")))
      f(d, h);
    else
      for (let g of Xy(d.path))
        f(d, h, !0, g);
  }), r;
}
function Xy(n) {
  let r = n.split("/");
  if (r.length === 0) return [];
  let [i, ...o] = r, s = i.endsWith("?"), f = i.replace(/\?$/, "");
  if (o.length === 0)
    return s ? [f, ""] : [f];
  let d = Xy(o.join("/")), h = [];
  return h.push(
    ...d.map(
      (m) => m === "" ? f : [f, m].join("/")
    )
  ), s && h.push(...d), h.map(
    (m) => n.startsWith("/") && m === "" ? "/" : m
  );
}
function G1(n) {
  n.sort(
    (r, i) => r.score !== i.score ? i.score - r.score : P1(
      r.routesMeta.map((o) => o.childrenIndex),
      i.routesMeta.map((o) => o.childrenIndex)
    )
  );
}
var V1 = /^:[\w-]+$/, X1 = 3, Q1 = 2, K1 = 1, Z1 = 10, J1 = -2, wg = (n) => n === "*";
function F1(n, r) {
  let i = n.split("/"), o = i.length;
  return i.some(wg) && (o += J1), r && (o += Q1), i.filter((s) => !wg(s)).reduce(
    (s, f) => s + (V1.test(f) ? X1 : f === "" ? K1 : Z1),
    o
  );
}
function P1(n, r) {
  return n.length === r.length && n.slice(0, -1).every((o, s) => o === r[s]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    n[n.length - 1] - r[r.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function W1(n, r, i = !1) {
  let { routesMeta: o } = n, s = {}, f = "/", d = [];
  for (let h = 0; h < o.length; ++h) {
    let m = o[h], g = h === o.length - 1, v = f === "/" ? r : r.slice(f.length) || "/", b = {
      path: m.relativePath,
      caseSensitive: m.caseSensitive,
      end: g
    }, T = (
      // Use precomputed matcher if it exists
      m.matcher && m.compiledParams ? Qy(
        b,
        v,
        m.matcher,
        m.compiledParams
      ) : Su(b, v)
    ), A = m.route;
    if (!T && g && i && !o[o.length - 1].route.index && (T = Su(
      {
        path: m.relativePath,
        caseSensitive: m.caseSensitive,
        end: !1
      },
      v
    )), !T)
      return null;
    Object.assign(s, T.params), d.push({
      // TODO: Can this as be avoided?
      params: s,
      pathname: En([f, T.pathname]),
      pathnameBase: nS(
        En([f, T.pathnameBase])
      ),
      route: A
    }), T.pathnameBase !== "/" && (f = En([f, T.pathnameBase]));
  }
  return d;
}
function Su(n, r) {
  typeof n == "string" && (n = { path: n, caseSensitive: !1, end: !0 });
  let [i, o] = Ky(
    n.path,
    n.caseSensitive,
    n.end
  );
  return Qy(n, r, i, o);
}
function Qy(n, r, i, o) {
  let s = r.match(i);
  if (!s) return null;
  let f = s[0], d = f.replace(/(.)\/+$/, "$1"), h = s.slice(1);
  return {
    params: o.reduce(
      (g, { paramName: v, isOptional: b }, T) => {
        if (v === "*") {
          let R = h[T] || "";
          d = f.slice(0, f.length - R.length).replace(/(.)\/+$/, "$1");
        }
        const A = h[T];
        return b && !A ? g[v] = void 0 : g[v] = (A || "").replace(/%2F/g, "/"), g;
      },
      {}
    ),
    pathname: f,
    pathnameBase: d,
    pattern: n
  };
}
function Ky(n, r = !1, i = !0) {
  Un(
    n === "*" || !n.endsWith("*") || n.endsWith("/*"),
    `Route path "${n}" will be treated as if it were "${n.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/, "/*")}".`
  );
  let o = [], s = "^" + n.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (d, h, m, g, v) => {
      if (o.push({ paramName: h, isOptional: m != null }), m) {
        let b = v.charAt(g + d.length);
        return b && b !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return n.endsWith("*") ? (o.push({ paramName: "*" }), s += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : i ? s += "\\/*$" : n !== "" && n !== "/" && (s += "(?:(?=\\/|$))"), [new RegExp(s, r ? void 0 : "i"), o];
}
function I1(n) {
  try {
    return n.split("/").map((r) => decodeURIComponent(r).replace(/\//g, "%2F")).join("/");
  } catch (r) {
    return Un(
      !1,
      `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`
    ), n;
  }
}
function ra(n, r) {
  if (r === "/") return n;
  if (!n.toLowerCase().startsWith(r.toLowerCase()))
    return null;
  let i = r.endsWith("/") ? r.length - 1 : r.length, o = n.charAt(i);
  return o && o !== "/" ? null : n.slice(i) || "/";
}
function eS(n, r = "/") {
  let {
    pathname: i,
    search: o = "",
    hash: s = ""
  } = typeof n == "string" ? pr(n) : n, f;
  return i ? (i = Jy(i), i.startsWith("/") ? f = _g(i.substring(1), "/") : f = _g(i, r)) : f = r, {
    pathname: f,
    search: aS(o),
    hash: lS(s)
  };
}
function _g(n, r) {
  let i = xu(r).split("/");
  return n.split("/").forEach((s) => {
    s === ".." ? i.length > 1 && i.pop() : s !== "." && i.push(s);
  }), i.length > 1 ? i.join("/") : "/";
}
function uf(n, r, i, o) {
  return `Cannot include a '${n}' character in a manually specified \`to.${r}\` field [${JSON.stringify(
    o
  )}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function tS(n) {
  return n.filter(
    (r, i) => i === 0 || r.route.path && r.route.path.length > 0
  );
}
function Zy(n) {
  let r = tS(n);
  return r.map(
    (i, o) => o === r.length - 1 ? i.pathname : i.pathnameBase
  );
}
function Kf(n, r, i, o = !1) {
  let s;
  typeof n == "string" ? s = pr(n) : (s = { ...n }, Ze(
    !s.pathname || !s.pathname.includes("?"),
    uf("?", "pathname", "search", s)
  ), Ze(
    !s.pathname || !s.pathname.includes("#"),
    uf("#", "pathname", "hash", s)
  ), Ze(
    !s.search || !s.search.includes("#"),
    uf("#", "search", "hash", s)
  ));
  let f = n === "" || s.pathname === "", d = f ? "/" : s.pathname, h;
  if (d == null)
    h = i;
  else {
    let b = r.length - 1;
    if (!o && d.startsWith("..")) {
      let T = d.split("/");
      for (; T[0] === ".."; )
        T.shift(), b -= 1;
      s.pathname = T.join("/");
    }
    h = b >= 0 ? r[b] : "/";
  }
  let m = eS(s, h), g = d && d !== "/" && d.endsWith("/"), v = (f || d === ".") && i.endsWith("/");
  return !m.pathname.endsWith("/") && (g || v) && (m.pathname += "/"), m;
}
var Jy = (n) => n.replace(/[\\/]{2,}/g, "/"), En = (n) => Jy(n.join("/")), xu = (n) => n.replace(/\/+$/, ""), nS = (n) => xu(n).replace(/^\/*/, "/"), aS = (n) => !n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n, lS = (n) => !n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n, rS = class {
  constructor(n, r, i, o = !1) {
    this.status = n, this.statusText = r || "", this.internal = o, i instanceof Error ? (this.data = i.toString(), this.error = i) : this.data = i;
  }
};
function iS(n) {
  return n != null && typeof n.status == "number" && typeof n.statusText == "string" && typeof n.internal == "boolean" && "data" in n;
}
function oS(n) {
  let r = n.map((i) => i.route.path).filter(Boolean);
  return En(r) || "/";
}
var Fy = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Py(n, r) {
  let i = n;
  if (typeof i != "string" || !Qf.test(i))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: i
    };
  let o = i, s = !1;
  if (Fy)
    try {
      let f = new URL(window.location.href), d = qy.test(i) ? new URL(U1(i, f.protocol)) : new URL(i), h = ra(d.pathname, r);
      d.origin === f.origin && h != null ? i = h + d.search + d.hash : s = !0;
    } catch {
      Un(
        !1,
        `<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: o,
    isExternal: s,
    to: i
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Wy = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  Wy
);
var uS = [
  "GET",
  ...Wy
];
new Set(uS);
var sS = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function cS(n) {
  try {
    return sS.includes(new URL(n).protocol);
  } catch {
    return !1;
  }
}
var mr = x.createContext(null);
mr.displayName = "DataRouter";
var zu = x.createContext(null);
zu.displayName = "DataRouterState";
var Iy = x.createContext(!1);
function fS() {
  return x.useContext(Iy);
}
var e0 = x.createContext({
  isTransitioning: !1
});
e0.displayName = "ViewTransition";
var dS = x.createContext(
  /* @__PURE__ */ new Map()
);
dS.displayName = "Fetchers";
var hS = x.createContext(null);
hS.displayName = "Await";
var pn = x.createContext(
  null
);
pn.displayName = "Navigation";
var Mi = x.createContext(
  null
);
Mi.displayName = "Location";
var oa = x.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
oa.displayName = "Route";
var Zf = x.createContext(null);
Zf.displayName = "RouteError";
var t0 = "REACT_ROUTER_ERROR", pS = "REDIRECT", mS = "ROUTE_ERROR_RESPONSE";
function gS(n) {
  if (n.startsWith(`${t0}:${pS}:{`))
    try {
      let r = JSON.parse(n.slice(28));
      if (typeof r == "object" && r && typeof r.status == "number" && typeof r.statusText == "string" && typeof r.location == "string" && typeof r.reloadDocument == "boolean" && typeof r.replace == "boolean")
        return r;
    } catch {
    }
}
function yS(n) {
  if (n.startsWith(
    `${t0}:${mS}:{`
  ))
    try {
      let r = JSON.parse(n.slice(40));
      if (typeof r == "object" && r && typeof r.status == "number" && typeof r.statusText == "string")
        return new rS(
          r.status,
          r.statusText,
          r.data
        );
    } catch {
    }
}
function vS(n, { relative: r } = {}) {
  Ze(
    zi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: i, navigator: o } = x.useContext(pn), { hash: s, pathname: f, search: d } = wi(n, { relative: r }), h = f;
  return i !== "/" && (h = f === "/" ? i : En([i, f])), o.createHref({ pathname: h, search: d, hash: s });
}
function zi() {
  return x.useContext(Mi) != null;
}
function Ln() {
  return Ze(
    zi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), x.useContext(Mi).location;
}
var n0 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function a0(n) {
  x.useContext(pn).static || x.useLayoutEffect(n);
}
function l0() {
  let { isDataRoute: n } = x.useContext(oa);
  return n ? _S() : bS();
}
function bS() {
  Ze(
    zi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let n = x.useContext(mr), { basename: r, navigator: i } = x.useContext(pn), { matches: o } = x.useContext(oa), { pathname: s } = Ln(), f = JSON.stringify(Zy(o)), d = x.useRef(!1);
  return a0(() => {
    d.current = !0;
  }), x.useCallback(
    (m, g = {}) => {
      if (Un(d.current, n0), !d.current) return;
      if (typeof m == "number") {
        i.go(m);
        return;
      }
      let v = Kf(
        m,
        JSON.parse(f),
        s,
        g.relative === "path"
      );
      n == null && r !== "/" && (v.pathname = v.pathname === "/" ? r : En([r, v.pathname])), (g.replace ? i.replace : i.push)(
        v,
        g.state,
        g
      );
    },
    [
      r,
      i,
      f,
      s,
      n
    ]
  );
}
x.createContext(null);
function wi(n, { relative: r } = {}) {
  let { matches: i } = x.useContext(oa), { pathname: o } = Ln(), s = JSON.stringify(Zy(i));
  return x.useMemo(
    () => Kf(
      n,
      JSON.parse(s),
      o,
      r === "path"
    ),
    [n, s, o, r]
  );
}
function SS(n, r) {
  return r0(n, r);
}
function r0(n, r, i) {
  var z;
  Ze(
    zi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: o } = x.useContext(pn), { matches: s } = x.useContext(oa), f = s[s.length - 1], d = f ? f.params : {}, h = f ? f.pathname : "/", m = f ? f.pathnameBase : "/", g = f && f.route;
  {
    let N = g && g.path || "";
    o0(
      h,
      !g || N.endsWith("*") || N.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N === "/" ? "*" : `${N}/*`}">.`
    );
  }
  let v = Ln(), b;
  if (r) {
    let N = typeof r == "string" ? pr(r) : r;
    Ze(
      m === "/" || ((z = N.pathname) == null ? void 0 : z.startsWith(m)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${N.pathname}" was given in the \`location\` prop.`
    ), b = N;
  } else
    b = v;
  let T = b.pathname || "/", A = T;
  if (m !== "/") {
    let N = m.replace(/^\//, "").split("/");
    A = "/" + T.replace(/^\//, "").split("/").slice(N.length).join("/");
  }
  let R = i && i.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    i.state.matches.map(
      (N) => Object.assign(N, {
        route: i.manifest[N.route.id] || N.route
      })
    )
  ) : Gy(n, { pathname: A });
  Un(
    g || R != null,
    `No routes matched location "${b.pathname}${b.search}${b.hash}" `
  ), Un(
    R == null || R[R.length - 1].route.element !== void 0 || R[R.length - 1].route.Component !== void 0 || R[R.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let E = RS(
    R && R.map(
      (N) => Object.assign({}, N, {
        params: Object.assign({}, d, N.params),
        pathname: En([
          m,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            N.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : N.pathname
        ]),
        pathnameBase: N.pathnameBase === "/" ? m : En([
          m,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            N.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : N.pathnameBase
        ])
      })
    ),
    s,
    i
  );
  return r && E ? /* @__PURE__ */ x.createElement(
    Mi.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...b
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    E
  ) : E;
}
function xS() {
  let n = wS(), r = iS(n) ? `${n.status} ${n.statusText}` : n instanceof Error ? n.message : JSON.stringify(n), i = n instanceof Error ? n.stack : null, o = "rgba(200,200,200, 0.5)", s = { padding: "0.5rem", backgroundColor: o }, f = { padding: "2px 4px", backgroundColor: o }, d = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    n
  ), d = /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ x.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ x.createElement("code", { style: f }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ x.createElement("code", { style: f }, "errorElement"), " prop on your route.")), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ x.createElement("h3", { style: { fontStyle: "italic" } }, r), i ? /* @__PURE__ */ x.createElement("pre", { style: s }, i) : null, d);
}
var ES = /* @__PURE__ */ x.createElement(xS, null), i0 = class extends x.Component {
  constructor(n) {
    super(n), this.state = {
      location: n.location,
      revalidation: n.revalidation,
      error: n.error
    };
  }
  static getDerivedStateFromError(n) {
    return { error: n };
  }
  static getDerivedStateFromProps(n, r) {
    return r.location !== n.location || r.revalidation !== "idle" && n.revalidation === "idle" ? {
      error: n.error,
      location: n.location,
      revalidation: n.revalidation
    } : {
      error: n.error !== void 0 ? n.error : r.error,
      location: r.location,
      revalidation: n.revalidation || r.revalidation
    };
  }
  componentDidCatch(n, r) {
    this.props.onError ? this.props.onError(n, r) : console.error(
      "React Router caught the following error during render",
      n
    );
  }
  render() {
    let n = this.state.error;
    if (this.context && typeof n == "object" && n && "digest" in n && typeof n.digest == "string") {
      const i = yS(n.digest);
      i && (n = i);
    }
    let r = n !== void 0 ? /* @__PURE__ */ x.createElement(oa.Provider, { value: this.props.routeContext }, /* @__PURE__ */ x.createElement(
      Zf.Provider,
      {
        value: n,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ x.createElement(CS, { error: n }, r) : r;
  }
};
i0.contextType = Iy;
var sf = /* @__PURE__ */ new WeakMap();
function CS({
  children: n,
  error: r
}) {
  let { basename: i } = x.useContext(pn);
  if (typeof r == "object" && r && "digest" in r && typeof r.digest == "string") {
    let o = gS(r.digest);
    if (o) {
      let s = sf.get(r);
      if (s) throw s;
      let f = Py(o.location, i), d = f.absoluteURL || f.to;
      if (cS(d))
        throw new Error("Invalid redirect location");
      if (Fy && !sf.get(r))
        if (f.isExternal || o.reloadDocument)
          window.location.href = d;
        else {
          const h = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(f.to, {
              replace: o.replace
            })
          );
          throw sf.set(r, h), h;
        }
      return /* @__PURE__ */ x.createElement("meta", { httpEquiv: "refresh", content: `0;url=${d}` });
    }
  }
  return n;
}
function TS({ routeContext: n, match: r, children: i }) {
  let o = x.useContext(mr);
  return o && o.static && o.staticContext && (r.route.errorElement || r.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = r.route.id), /* @__PURE__ */ x.createElement(oa.Provider, { value: n }, i);
}
function RS(n, r = [], i) {
  let o = i == null ? void 0 : i.state;
  if (n == null) {
    if (!o)
      return null;
    if (o.errors)
      n = o.matches;
    else if (r.length === 0 && !o.initialized && o.matches.length > 0)
      n = o.matches;
    else
      return null;
  }
  let s = n, f = o == null ? void 0 : o.errors;
  if (f != null) {
    let v = s.findIndex(
      (b) => b.route.id && (f == null ? void 0 : f[b.route.id]) !== void 0
    );
    Ze(
      v >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        f
      ).join(",")}`
    ), s = s.slice(
      0,
      Math.min(s.length, v + 1)
    );
  }
  let d = !1, h = -1;
  if (i && o) {
    d = o.renderFallback;
    for (let v = 0; v < s.length; v++) {
      let b = s[v];
      if ((b.route.HydrateFallback || b.route.hydrateFallbackElement) && (h = v), b.route.id) {
        let { loaderData: T, errors: A } = o, R = b.route.loader && !T.hasOwnProperty(b.route.id) && (!A || A[b.route.id] === void 0);
        if (b.route.lazy || R) {
          i.isStatic && (d = !0), h >= 0 ? s = s.slice(0, h + 1) : s = [s[0]];
          break;
        }
      }
    }
  }
  let m = i == null ? void 0 : i.onError, g = o && m ? (v, b) => {
    var T, A;
    m(v, {
      location: o.location,
      params: ((A = (T = o.matches) == null ? void 0 : T[0]) == null ? void 0 : A.params) ?? {},
      pattern: oS(o.matches),
      errorInfo: b
    });
  } : void 0;
  return s.reduceRight(
    (v, b, T) => {
      let A, R = !1, E = null, z = null;
      o && (A = f && b.route.id ? f[b.route.id] : void 0, E = b.route.errorElement || ES, d && (h < 0 && T === 0 ? (o0(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), R = !0, z = null) : h === T && (R = !0, z = b.route.hydrateFallbackElement || null)));
      let N = r.concat(s.slice(0, T + 1)), Y = () => {
        let D;
        return A ? D = E : R ? D = z : b.route.Component ? D = /* @__PURE__ */ x.createElement(b.route.Component, null) : b.route.element ? D = b.route.element : D = v, /* @__PURE__ */ x.createElement(
          TS,
          {
            match: b,
            routeContext: {
              outlet: v,
              matches: N,
              isDataRoute: o != null
            },
            children: D
          }
        );
      };
      return o && (b.route.ErrorBoundary || b.route.errorElement || T === 0) ? /* @__PURE__ */ x.createElement(
        i0,
        {
          location: o.location,
          revalidation: o.revalidation,
          component: E,
          error: A,
          children: Y(),
          routeContext: { outlet: null, matches: N, isDataRoute: !0 },
          onError: g
        }
      ) : Y();
    },
    null
  );
}
function Jf(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function AS(n) {
  let r = x.useContext(mr);
  return Ze(r, Jf(n)), r;
}
function OS(n) {
  let r = x.useContext(zu);
  return Ze(r, Jf(n)), r;
}
function MS(n) {
  let r = x.useContext(oa);
  return Ze(r, Jf(n)), r;
}
function Ff(n) {
  let r = MS(n), i = r.matches[r.matches.length - 1];
  return Ze(
    i.route.id,
    `${n} can only be used on routes that contain a unique "id"`
  ), i.route.id;
}
function zS() {
  return Ff(
    "useRouteId"
    /* UseRouteId */
  );
}
function wS() {
  var o;
  let n = x.useContext(Zf), r = OS(
    "useRouteError"
    /* UseRouteError */
  ), i = Ff(
    "useRouteError"
    /* UseRouteError */
  );
  return n !== void 0 ? n : (o = r.errors) == null ? void 0 : o[i];
}
function _S() {
  let { router: n } = AS(
    "useNavigate"
    /* UseNavigateStable */
  ), r = Ff(
    "useNavigate"
    /* UseNavigateStable */
  ), i = x.useRef(!1);
  return a0(() => {
    i.current = !0;
  }), x.useCallback(
    async (s, f = {}) => {
      Un(i.current, n0), i.current && (typeof s == "number" ? await n.navigate(s) : await n.navigate(s, { fromRouteId: r, ...f }));
    },
    [n, r]
  );
}
var Ng = {};
function o0(n, r, i) {
  !r && !Ng[n] && (Ng[n] = !0, Un(!1, i));
}
x.memo(NS);
function NS({
  routes: n,
  manifest: r,
  future: i,
  state: o,
  isStatic: s,
  onError: f
}) {
  return r0(n, void 0, {
    manifest: r,
    state: o,
    isStatic: s,
    onError: f
  });
}
function u0(n) {
  Ze(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function DS({
  basename: n = "/",
  children: r = null,
  location: i,
  navigationType: o = "POP",
  navigator: s,
  static: f = !1,
  useTransitions: d
}) {
  Ze(
    !zi(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let h = n.replace(/^\/*/, "/"), m = x.useMemo(
    () => ({
      basename: h,
      navigator: s,
      static: f,
      useTransitions: d,
      future: {}
    }),
    [h, s, f, d]
  );
  typeof i == "string" && (i = pr(i));
  let {
    pathname: g = "/",
    search: v = "",
    hash: b = "",
    state: T = null,
    key: A = "default",
    mask: R
  } = i, E = x.useMemo(() => {
    let z = ra(g, h);
    return z == null ? null : {
      location: {
        pathname: z,
        search: v,
        hash: b,
        state: T,
        key: A,
        mask: R
      },
      navigationType: o
    };
  }, [h, g, v, b, T, A, o, R]);
  return Un(
    E != null,
    `<Router basename="${h}"> is not able to match the URL "${g}${v}${b}" because it does not start with the basename, so the <Router> won't render anything.`
  ), E == null ? null : /* @__PURE__ */ x.createElement(pn.Provider, { value: m }, /* @__PURE__ */ x.createElement(Mi.Provider, { children: r, value: E }));
}
function BS({
  children: n,
  location: r
}) {
  return SS(wf(n), r);
}
function wf(n, r = []) {
  let i = [];
  return x.Children.forEach(n, (o, s) => {
    if (!x.isValidElement(o))
      return;
    let f = [...r, s];
    if (o.type === x.Fragment) {
      i.push.apply(
        i,
        wf(o.props.children, f)
      );
      return;
    }
    Ze(
      o.type === u0,
      `[${typeof o.type == "string" ? o.type : o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), Ze(
      !o.props.index || !o.props.children,
      "An index route cannot have child routes."
    );
    let d = {
      id: o.props.id || f.join("-"),
      caseSensitive: o.props.caseSensitive,
      element: o.props.element,
      Component: o.props.Component,
      index: o.props.index,
      path: o.props.path,
      middleware: o.props.middleware,
      loader: o.props.loader,
      action: o.props.action,
      hydrateFallbackElement: o.props.hydrateFallbackElement,
      HydrateFallback: o.props.HydrateFallback,
      errorElement: o.props.errorElement,
      ErrorBoundary: o.props.ErrorBoundary,
      hasErrorBoundary: o.props.hasErrorBoundary === !0 || o.props.ErrorBoundary != null || o.props.errorElement != null,
      shouldRevalidate: o.props.shouldRevalidate,
      handle: o.props.handle,
      lazy: o.props.lazy
    };
    o.props.children && (d.children = wf(
      o.props.children,
      f
    )), i.push(d);
  }), i;
}
var hu = "get", pu = "application/x-www-form-urlencoded";
function wu(n) {
  return typeof HTMLElement < "u" && n instanceof HTMLElement;
}
function jS(n) {
  return wu(n) && n.tagName.toLowerCase() === "button";
}
function US(n) {
  return wu(n) && n.tagName.toLowerCase() === "form";
}
function LS(n) {
  return wu(n) && n.tagName.toLowerCase() === "input";
}
function HS(n) {
  return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey);
}
function kS(n, r) {
  return n.button === 0 && // Ignore everything but left clicks
  (!r || r === "_self") && // Let browser handle "target=_blank" etc.
  !HS(n);
}
var lu = null;
function $S() {
  if (lu === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), lu = !1;
    } catch {
      lu = !0;
    }
  return lu;
}
var YS = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function cf(n) {
  return n != null && !YS.has(n) ? (Un(
    !1,
    `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${pu}"`
  ), null) : n;
}
function qS(n, r) {
  let i, o, s, f, d;
  if (US(n)) {
    let h = n.getAttribute("action");
    o = h ? ra(h, r) : null, i = n.getAttribute("method") || hu, s = cf(n.getAttribute("enctype")) || pu, f = new FormData(n);
  } else if (jS(n) || LS(n) && (n.type === "submit" || n.type === "image")) {
    let h = n.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let m = n.getAttribute("formaction") || h.getAttribute("action");
    if (o = m ? ra(m, r) : null, i = n.getAttribute("formmethod") || h.getAttribute("method") || hu, s = cf(n.getAttribute("formenctype")) || cf(h.getAttribute("enctype")) || pu, f = new FormData(h, n), !$S()) {
      let { name: g, type: v, value: b } = n;
      if (v === "image") {
        let T = g ? `${g}.` : "";
        f.append(`${T}x`, "0"), f.append(`${T}y`, "0");
      } else g && f.append(g, b);
    }
  } else {
    if (wu(n))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    i = hu, o = null, s = pu, d = n;
  }
  return f && s === "text/plain" && (d = f, f = void 0), { action: o, method: i.toLowerCase(), encType: s, formData: f, body: d };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Pf(n, r) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(r);
}
function s0(n, r, i, o) {
  let s = typeof n == "string" ? new URL(
    n,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : n;
  return i ? s.pathname.endsWith("/") ? s.pathname = `${s.pathname}_.${o}` : s.pathname = `${s.pathname}.${o}` : s.pathname === "/" ? s.pathname = `_root.${o}` : r && ra(s.pathname, r) === "/" ? s.pathname = `${xu(r)}/_root.${o}` : s.pathname = `${xu(s.pathname)}.${o}`, s;
}
async function GS(n, r) {
  if (n.id in r)
    return r[n.id];
  try {
    let i = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      n.module
    );
    return r[n.id] = i, i;
  } catch (i) {
    return console.error(
      `Error loading route module \`${n.module}\`, reloading page...`
    ), console.error(i), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function VS(n) {
  return n == null ? !1 : n.href == null ? n.rel === "preload" && typeof n.imageSrcSet == "string" && typeof n.imageSizes == "string" : typeof n.rel == "string" && typeof n.href == "string";
}
async function XS(n, r, i) {
  let o = await Promise.all(
    n.map(async (s) => {
      let f = r.routes[s.route.id];
      if (f) {
        let d = await GS(f, i);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return JS(
    o.flat(1).filter(VS).filter((s) => s.rel === "stylesheet" || s.rel === "preload").map(
      (s) => s.rel === "stylesheet" ? { ...s, rel: "prefetch", as: "style" } : { ...s, rel: "prefetch" }
    )
  );
}
function Dg(n, r, i, o, s, f) {
  let d = (m, g) => i[g] ? m.route.id !== i[g].route.id : !0, h = (m, g) => {
    var v;
    return (
      // param change, /users/123 -> /users/456
      i[g].pathname !== m.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((v = i[g].route.path) == null ? void 0 : v.endsWith("*")) && i[g].params["*"] !== m.params["*"]
    );
  };
  return f === "assets" ? r.filter(
    (m, g) => d(m, g) || h(m, g)
  ) : f === "data" ? r.filter((m, g) => {
    var b;
    let v = o.routes[m.route.id];
    if (!v || !v.hasLoader)
      return !1;
    if (d(m, g) || h(m, g))
      return !0;
    if (m.route.shouldRevalidate) {
      let T = m.route.shouldRevalidate({
        currentUrl: new URL(
          s.pathname + s.search + s.hash,
          window.origin
        ),
        currentParams: ((b = i[0]) == null ? void 0 : b.params) || {},
        nextUrl: new URL(n, window.origin),
        nextParams: m.params,
        defaultShouldRevalidate: !0
      });
      if (typeof T == "boolean")
        return T;
    }
    return !0;
  }) : [];
}
function QS(n, r, { includeHydrateFallback: i } = {}) {
  return KS(
    n.map((o) => {
      let s = r.routes[o.route.id];
      if (!s) return [];
      let f = [s.module];
      return s.clientActionModule && (f = f.concat(s.clientActionModule)), s.clientLoaderModule && (f = f.concat(s.clientLoaderModule)), i && s.hydrateFallbackModule && (f = f.concat(s.hydrateFallbackModule)), s.imports && (f = f.concat(s.imports)), f;
    }).flat(1)
  );
}
function KS(n) {
  return [...new Set(n)];
}
function ZS(n) {
  let r = {}, i = Object.keys(n).sort();
  for (let o of i)
    r[o] = n[o];
  return r;
}
function JS(n, r) {
  let i = /* @__PURE__ */ new Set();
  return new Set(r), n.reduce((o, s) => {
    let f = JSON.stringify(ZS(s));
    return i.has(f) || (i.add(f), o.push({ key: f, link: s })), o;
  }, []);
}
function Wf() {
  let n = x.useContext(mr);
  return Pf(
    n,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), n;
}
function FS() {
  let n = x.useContext(zu);
  return Pf(
    n,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), n;
}
var If = x.createContext(void 0);
If.displayName = "FrameworkContext";
function _u() {
  let n = x.useContext(If);
  return Pf(
    n,
    "You must render this element inside a <HydratedRouter> element"
  ), n;
}
function PS(n, r) {
  let i = x.useContext(If), [o, s] = x.useState(!1), [f, d] = x.useState(!1), { onFocus: h, onBlur: m, onMouseEnter: g, onMouseLeave: v, onTouchStart: b } = r, T = x.useRef(null);
  x.useEffect(() => {
    if (n === "render" && d(!0), n === "viewport") {
      let E = (N) => {
        N.forEach((Y) => {
          d(Y.isIntersecting);
        });
      }, z = new IntersectionObserver(E, { threshold: 0.5 });
      return T.current && z.observe(T.current), () => {
        z.disconnect();
      };
    }
  }, [n]), x.useEffect(() => {
    if (o) {
      let E = setTimeout(() => {
        d(!0);
      }, 100);
      return () => {
        clearTimeout(E);
      };
    }
  }, [o]);
  let A = () => {
    s(!0);
  }, R = () => {
    s(!1), d(!1);
  };
  return i ? n !== "intent" ? [f, T, {}] : [
    f,
    T,
    {
      onFocus: di(h, A),
      onBlur: di(m, R),
      onMouseEnter: di(g, A),
      onMouseLeave: di(v, R),
      onTouchStart: di(b, A)
    }
  ] : [!1, T, {}];
}
function di(n, r) {
  return (i) => {
    n && n(i), i.defaultPrevented || r(i);
  };
}
function WS({ page: n, ...r }) {
  let i = fS(), { nonce: o } = _u(), { router: s } = Wf(), f = x.useMemo(
    () => Gy(s.routes, n, s.basename),
    [s.routes, n, s.basename]
  );
  return f ? (r.nonce == null && o && (r = { ...r, nonce: o }), i ? /* @__PURE__ */ x.createElement(ex, { page: n, matches: f, ...r }) : /* @__PURE__ */ x.createElement(tx, { page: n, matches: f, ...r })) : null;
}
function IS(n) {
  let { manifest: r, routeModules: i } = _u(), [o, s] = x.useState([]);
  return x.useEffect(() => {
    let f = !1;
    return XS(n, r, i).then(
      (d) => {
        f || s(d);
      }
    ), () => {
      f = !0;
    };
  }, [n, r, i]), o;
}
function ex({
  page: n,
  matches: r,
  ...i
}) {
  let o = Ln(), { future: s } = _u(), { basename: f } = Wf(), d = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let h = s0(
      n,
      f,
      s.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), m = !1, g = [];
    for (let v of r)
      typeof v.route.shouldRevalidate == "function" ? m = !0 : g.push(v.route.id);
    return m && g.length > 0 && h.searchParams.set("_routes", g.join(",")), [h.pathname + h.search];
  }, [
    f,
    s.v8_trailingSlashAwareDataRequests,
    n,
    o,
    r
  ]);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, d.map((h) => /* @__PURE__ */ x.createElement("link", { key: h, rel: "prefetch", as: "fetch", href: h, ...i })));
}
function tx({
  page: n,
  matches: r,
  ...i
}) {
  let o = Ln(), { future: s, manifest: f, routeModules: d } = _u(), { basename: h } = Wf(), { loaderData: m, matches: g } = FS(), v = x.useMemo(
    () => Dg(
      n,
      r,
      g,
      f,
      o,
      "data"
    ),
    [n, r, g, f, o]
  ), b = x.useMemo(
    () => Dg(
      n,
      r,
      g,
      f,
      o,
      "assets"
    ),
    [n, r, g, f, o]
  ), T = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let E = /* @__PURE__ */ new Set(), z = !1;
    if (r.forEach((Y) => {
      var U;
      let D = f.routes[Y.route.id];
      !D || !D.hasLoader || (!v.some((_) => _.route.id === Y.route.id) && Y.route.id in m && ((U = d[Y.route.id]) != null && U.shouldRevalidate) || D.hasClientLoader ? z = !0 : E.add(Y.route.id));
    }), E.size === 0)
      return [];
    let N = s0(
      n,
      h,
      s.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return z && E.size > 0 && N.searchParams.set(
      "_routes",
      r.filter((Y) => E.has(Y.route.id)).map((Y) => Y.route.id).join(",")
    ), [N.pathname + N.search];
  }, [
    h,
    s.v8_trailingSlashAwareDataRequests,
    m,
    o,
    f,
    v,
    r,
    n,
    d
  ]), A = x.useMemo(
    () => QS(b, f),
    [b, f]
  ), R = IS(b);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, T.map((E) => /* @__PURE__ */ x.createElement("link", { key: E, rel: "prefetch", as: "fetch", href: E, ...i })), A.map((E) => /* @__PURE__ */ x.createElement("link", { key: E, rel: "modulepreload", href: E, ...i })), R.map(({ key: E, link: z }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ x.createElement(
      "link",
      {
        key: E,
        nonce: i.nonce,
        ...z,
        crossOrigin: z.crossOrigin ?? i.crossOrigin
      }
    )
  )));
}
function nx(...n) {
  return (r) => {
    n.forEach((i) => {
      typeof i == "function" ? i(r) : i != null && (i.current = r);
    });
  };
}
var ax = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  ax && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.2");
} catch {
}
function lx({
  basename: n,
  children: r,
  useTransitions: i,
  window: o
}) {
  let s = x.useRef();
  s.current == null && (s.current = L1({ window: o, v5Compat: !0 }));
  let f = s.current, [d, h] = x.useState({
    action: f.action,
    location: f.location
  }), m = x.useCallback(
    (g) => {
      i === !1 ? h(g) : x.startTransition(() => h(g));
    },
    [i]
  );
  return x.useLayoutEffect(() => f.listen(m), [f, m]), /* @__PURE__ */ x.createElement(
    DS,
    {
      basename: n,
      children: r,
      location: d.location,
      navigationType: d.action,
      navigator: f,
      useTransitions: i
    }
  );
}
var c0 = x.forwardRef(
  function({
    onClick: r,
    discover: i = "render",
    prefetch: o = "none",
    relative: s,
    reloadDocument: f,
    replace: d,
    mask: h,
    state: m,
    target: g,
    to: v,
    preventScrollReset: b,
    viewTransition: T,
    defaultShouldRevalidate: A,
    ...R
  }, E) {
    let { basename: z, navigator: N, useTransitions: Y } = x.useContext(pn), D = typeof v == "string" && Qf.test(v), U = Py(v, z);
    v = U.to;
    let _ = vS(v, { relative: s }), V = Ln(), $ = null;
    if (h) {
      let le = Kf(
        h,
        [],
        V.mask ? V.mask.pathname : "/",
        !0
      );
      z !== "/" && (le.pathname = le.pathname === "/" ? z : En([z, le.pathname])), $ = N.createHref(le);
    }
    let [W, P, S] = PS(
      o,
      R
    ), K = ux(v, {
      replace: d,
      mask: h,
      state: m,
      target: g,
      preventScrollReset: b,
      relative: s,
      viewTransition: T,
      defaultShouldRevalidate: A,
      useTransitions: Y
    });
    function te(le) {
      r && r(le), le.defaultPrevented || K(le);
    }
    let ae = !(U.isExternal || f), ie = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ x.createElement(
        "a",
        {
          ...R,
          ...S,
          href: (ae ? $ : void 0) || U.absoluteURL || _,
          onClick: ae ? te : r,
          ref: nx(E, P),
          target: g,
          "data-discover": !D && i === "render" ? "true" : void 0
        }
      )
    );
    return W && !D ? /* @__PURE__ */ x.createElement(x.Fragment, null, ie, /* @__PURE__ */ x.createElement(WS, { page: _ })) : ie;
  }
);
c0.displayName = "Link";
var rx = x.forwardRef(
  function({
    "aria-current": r = "page",
    caseSensitive: i = !1,
    className: o = "",
    end: s = !1,
    style: f,
    to: d,
    viewTransition: h,
    children: m,
    ...g
  }, v) {
    let b = wi(d, { relative: g.relative }), T = Ln(), A = x.useContext(zu), { navigator: R, basename: E } = x.useContext(pn), z = A != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    hx(b) && h === !0, N = R.encodeLocation ? R.encodeLocation(b).pathname : b.pathname, Y = T.pathname, D = A && A.navigation && A.navigation.location ? A.navigation.location.pathname : null;
    i || (Y = Y.toLowerCase(), D = D ? D.toLowerCase() : null, N = N.toLowerCase()), D && E && (D = ra(D, E) || D);
    const U = N !== "/" && N.endsWith("/") ? N.length - 1 : N.length;
    let _ = Y === N || !s && Y.startsWith(N) && Y.charAt(U) === "/", V = D != null && (D === N || !s && D.startsWith(N) && D.charAt(N.length) === "/"), $ = {
      isActive: _,
      isPending: V,
      isTransitioning: z
    }, W = _ ? r : void 0, P;
    typeof o == "function" ? P = o($) : P = [
      o,
      _ ? "active" : null,
      V ? "pending" : null,
      z ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let S = typeof f == "function" ? f($) : f;
    return /* @__PURE__ */ x.createElement(
      c0,
      {
        ...g,
        "aria-current": W,
        className: P,
        ref: v,
        style: S,
        to: d,
        viewTransition: h
      },
      typeof m == "function" ? m($) : m
    );
  }
);
rx.displayName = "NavLink";
var ix = x.forwardRef(
  ({
    discover: n = "render",
    fetcherKey: r,
    navigate: i,
    reloadDocument: o,
    replace: s,
    state: f,
    method: d = hu,
    action: h,
    onSubmit: m,
    relative: g,
    preventScrollReset: v,
    viewTransition: b,
    defaultShouldRevalidate: T,
    ...A
  }, R) => {
    let { useTransitions: E } = x.useContext(pn), z = fx(), N = dx(h, { relative: g }), Y = d.toLowerCase() === "get" ? "get" : "post", D = typeof h == "string" && Qf.test(h), U = (_) => {
      if (m && m(_), _.defaultPrevented) return;
      _.preventDefault();
      let V = _.nativeEvent.submitter, $ = (V == null ? void 0 : V.getAttribute("formmethod")) || d, W = () => z(V || _.currentTarget, {
        fetcherKey: r,
        method: $,
        navigate: i,
        replace: s,
        state: f,
        relative: g,
        preventScrollReset: v,
        viewTransition: b,
        defaultShouldRevalidate: T
      });
      E && i !== !1 ? x.startTransition(() => W()) : W();
    };
    return /* @__PURE__ */ x.createElement(
      "form",
      {
        ref: R,
        method: Y,
        action: N,
        onSubmit: o ? m : U,
        ...A,
        "data-discover": !D && n === "render" ? "true" : void 0
      }
    );
  }
);
ix.displayName = "Form";
function ox(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function f0(n) {
  let r = x.useContext(mr);
  return Ze(r, ox(n)), r;
}
function ux(n, {
  target: r,
  replace: i,
  mask: o,
  state: s,
  preventScrollReset: f,
  relative: d,
  viewTransition: h,
  defaultShouldRevalidate: m,
  useTransitions: g
} = {}) {
  let v = l0(), b = Ln(), T = wi(n, { relative: d });
  return x.useCallback(
    (A) => {
      if (kS(A, r)) {
        A.preventDefault();
        let R = i !== void 0 ? i : xi(b) === xi(T), E = () => v(n, {
          replace: R,
          mask: o,
          state: s,
          preventScrollReset: f,
          relative: d,
          viewTransition: h,
          defaultShouldRevalidate: m
        });
        g ? x.startTransition(() => E()) : E();
      }
    },
    [
      b,
      v,
      T,
      i,
      o,
      s,
      r,
      n,
      f,
      d,
      h,
      m,
      g
    ]
  );
}
var sx = 0, cx = () => `__${String(++sx)}__`;
function fx() {
  let { router: n } = f0(
    "useSubmit"
    /* UseSubmit */
  ), { basename: r } = x.useContext(pn), i = zS(), o = n.fetch, s = n.navigate;
  return x.useCallback(
    async (f, d = {}) => {
      let { action: h, method: m, encType: g, formData: v, body: b } = qS(
        f,
        r
      );
      if (d.navigate === !1) {
        let T = d.fetcherKey || cx();
        await o(T, i, d.action || h, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: b,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          flushSync: d.flushSync
        });
      } else
        await s(d.action || h, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: b,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          replace: d.replace,
          state: d.state,
          fromRouteId: i,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition
        });
    },
    [o, s, r, i]
  );
}
function dx(n, { relative: r } = {}) {
  let { basename: i } = x.useContext(pn), o = x.useContext(oa);
  Ze(o, "useFormAction must be used inside a RouteContext");
  let [s] = o.matches.slice(-1), f = { ...wi(n || ".", { relative: r }) }, d = Ln();
  if (n == null) {
    f.search = d.search;
    let h = new URLSearchParams(f.search), m = h.getAll("index");
    if (m.some((v) => v === "")) {
      h.delete("index"), m.filter((b) => b).forEach((b) => h.append("index", b));
      let v = h.toString();
      f.search = v ? `?${v}` : "";
    }
  }
  return (!n || n === ".") && s.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"), i !== "/" && (f.pathname = f.pathname === "/" ? i : En([i, f.pathname])), xi(f);
}
function hx(n, { relative: r } = {}) {
  let i = x.useContext(e0);
  Ze(
    i != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: o } = f0(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), s = wi(n, { relative: r });
  if (!i.isTransitioning)
    return !1;
  let f = ra(i.currentLocation.pathname, o) || i.currentLocation.pathname, d = ra(i.nextLocation.pathname, o) || i.nextLocation.pathname;
  return Su(s.pathname, d) != null || Su(s.pathname, f) != null;
}
var ff = { exports: {} }, Ct = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bg;
function px() {
  if (Bg) return Ct;
  Bg = 1;
  var n = Xf();
  function r(m) {
    var g = "https://react.dev/errors/" + m;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        g += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return "Minified React error #" + m + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var o = {
    d: {
      f: i,
      r: function() {
        throw Error(r(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal");
  function f(m, g, v) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: b == null ? null : "" + b,
      children: m,
      containerInfo: g,
      implementation: v
    };
  }
  var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(m, g) {
    if (m === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Ct.createPortal = function(m, g) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(r(299));
    return f(m, g, null, v);
  }, Ct.flushSync = function(m) {
    var g = d.T, v = o.p;
    try {
      if (d.T = null, o.p = 2, m) return m();
    } finally {
      d.T = g, o.p = v, o.d.f();
    }
  }, Ct.preconnect = function(m, g) {
    typeof m == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(m, g));
  }, Ct.prefetchDNS = function(m) {
    typeof m == "string" && o.d.D(m);
  }, Ct.preinit = function(m, g) {
    if (typeof m == "string" && g && typeof g.as == "string") {
      var v = g.as, b = h(v, g.crossOrigin), T = typeof g.integrity == "string" ? g.integrity : void 0, A = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      v === "style" ? o.d.S(
        m,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: b,
          integrity: T,
          fetchPriority: A
        }
      ) : v === "script" && o.d.X(m, {
        crossOrigin: b,
        integrity: T,
        fetchPriority: A,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Ct.preinitModule = function(m, g) {
    if (typeof m == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var v = h(
            g.as,
            g.crossOrigin
          );
          o.d.M(m, {
            crossOrigin: v,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(m);
  }, Ct.preload = function(m, g) {
    if (typeof m == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var v = g.as, b = h(v, g.crossOrigin);
      o.d.L(m, v, {
        crossOrigin: b,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Ct.preloadModule = function(m, g) {
    if (typeof m == "string")
      if (g) {
        var v = h(g.as, g.crossOrigin);
        o.d.m(m, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: v,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(m);
  }, Ct.requestFormReset = function(m) {
    o.d.r(m);
  }, Ct.unstable_batchedUpdates = function(m, g) {
    return m(g);
  }, Ct.useFormState = function(m, g, v) {
    return d.H.useFormState(m, g, v);
  }, Ct.useFormStatus = function() {
    return d.H.useHostTransitionStatus();
  }, Ct.version = "19.2.8", Ct;
}
var jg;
function d0() {
  if (jg) return ff.exports;
  jg = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), ff.exports = px(), ff.exports;
}
var h0 = d0();
const ru = /* @__PURE__ */ Vf(h0);
function pl(n, ...r) {
  const i = new URL(`https://mui.com/production-error/?code=${n}`);
  return r.forEach((o) => i.searchParams.append("args[]", o)), `Minified MUI error #${n}; visit ${i} for the full message.`;
}
const Bn = "$$material";
function Eu() {
  return Eu = Object.assign ? Object.assign.bind() : function(n) {
    for (var r = 1; r < arguments.length; r++) {
      var i = arguments[r];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, Eu.apply(null, arguments);
}
function mx(n) {
  if (n.sheet)
    return n.sheet;
  for (var r = 0; r < document.styleSheets.length; r++)
    if (document.styleSheets[r].ownerNode === n)
      return document.styleSheets[r];
}
function gx(n) {
  var r = document.createElement("style");
  return r.setAttribute("data-emotion", n.key), n.nonce !== void 0 && r.setAttribute("nonce", n.nonce), r.appendChild(document.createTextNode("")), r.setAttribute("data-s", ""), r;
}
var p0 = /* @__PURE__ */ (function() {
  function n(i) {
    var o = this;
    this._insertTag = function(s) {
      var f;
      o.tags.length === 0 ? o.insertionPoint ? f = o.insertionPoint.nextSibling : o.prepend ? f = o.container.firstChild : f = o.before : f = o.tags[o.tags.length - 1].nextSibling, o.container.insertBefore(s, f), o.tags.push(s);
    }, this.isSpeedy = i.speedy === void 0 ? !0 : i.speedy, this.tags = [], this.ctr = 0, this.nonce = i.nonce, this.key = i.key, this.container = i.container, this.prepend = i.prepend, this.insertionPoint = i.insertionPoint, this.before = null;
  }
  var r = n.prototype;
  return r.hydrate = function(o) {
    o.forEach(this._insertTag);
  }, r.insert = function(o) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(gx(this));
    var s = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var f = mx(s);
      try {
        f.insertRule(o, f.cssRules.length);
      } catch {
      }
    } else
      s.appendChild(document.createTextNode(o));
    this.ctr++;
  }, r.flush = function() {
    this.tags.forEach(function(o) {
      var s;
      return (s = o.parentNode) == null ? void 0 : s.removeChild(o);
    }), this.tags = [], this.ctr = 0;
  }, n;
})(), Tt = "-ms-", Cu = "-moz-", ze = "-webkit-", m0 = "comm", ed = "rule", td = "decl", yx = "@import", g0 = "@keyframes", vx = "@layer", bx = Math.abs, Nu = String.fromCharCode, Sx = Object.assign;
function xx(n, r) {
  return bt(n, 0) ^ 45 ? (((r << 2 ^ bt(n, 0)) << 2 ^ bt(n, 1)) << 2 ^ bt(n, 2)) << 2 ^ bt(n, 3) : 0;
}
function y0(n) {
  return n.trim();
}
function Ex(n, r) {
  return (n = r.exec(n)) ? n[0] : n;
}
function we(n, r, i) {
  return n.replace(r, i);
}
function _f(n, r) {
  return n.indexOf(r);
}
function bt(n, r) {
  return n.charCodeAt(r) | 0;
}
function Ei(n, r, i) {
  return n.slice(r, i);
}
function zn(n) {
  return n.length;
}
function nd(n) {
  return n.length;
}
function iu(n, r) {
  return r.push(n), n;
}
function Cx(n, r) {
  return n.map(r).join("");
}
var Du = 1, fr = 1, v0 = 0, Ut = 0, st = 0, gr = "";
function Bu(n, r, i, o, s, f, d) {
  return { value: n, root: r, parent: i, type: o, props: s, children: f, line: Du, column: fr, length: d, return: "" };
}
function hi(n, r) {
  return Sx(Bu("", null, null, "", null, null, 0), n, { length: -n.length }, r);
}
function Tx() {
  return st;
}
function Rx() {
  return st = Ut > 0 ? bt(gr, --Ut) : 0, fr--, st === 10 && (fr = 1, Du--), st;
}
function Ft() {
  return st = Ut < v0 ? bt(gr, Ut++) : 0, fr++, st === 10 && (fr = 1, Du++), st;
}
function jn() {
  return bt(gr, Ut);
}
function mu() {
  return Ut;
}
function _i(n, r) {
  return Ei(gr, n, r);
}
function Ci(n) {
  switch (n) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function b0(n) {
  return Du = fr = 1, v0 = zn(gr = n), Ut = 0, [];
}
function S0(n) {
  return gr = "", n;
}
function gu(n) {
  return y0(_i(Ut - 1, Nf(n === 91 ? n + 2 : n === 40 ? n + 1 : n)));
}
function Ax(n) {
  for (; (st = jn()) && st < 33; )
    Ft();
  return Ci(n) > 2 || Ci(st) > 3 ? "" : " ";
}
function Ox(n, r) {
  for (; --r && Ft() && !(st < 48 || st > 102 || st > 57 && st < 65 || st > 70 && st < 97); )
    ;
  return _i(n, mu() + (r < 6 && jn() == 32 && Ft() == 32));
}
function Nf(n) {
  for (; Ft(); )
    switch (st) {
      // ] ) " '
      case n:
        return Ut;
      // " '
      case 34:
      case 39:
        n !== 34 && n !== 39 && Nf(st);
        break;
      // (
      case 40:
        n === 41 && Nf(n);
        break;
      // \
      case 92:
        Ft();
        break;
    }
  return Ut;
}
function Mx(n, r) {
  for (; Ft() && n + st !== 57; )
    if (n + st === 84 && jn() === 47)
      break;
  return "/*" + _i(r, Ut - 1) + "*" + Nu(n === 47 ? n : Ft());
}
function zx(n) {
  for (; !Ci(jn()); )
    Ft();
  return _i(n, Ut);
}
function wx(n) {
  return S0(yu("", null, null, null, [""], n = b0(n), 0, [0], n));
}
function yu(n, r, i, o, s, f, d, h, m) {
  for (var g = 0, v = 0, b = d, T = 0, A = 0, R = 0, E = 1, z = 1, N = 1, Y = 0, D = "", U = s, _ = f, V = o, $ = D; z; )
    switch (R = Y, Y = Ft()) {
      // (
      case 40:
        if (R != 108 && bt($, b - 1) == 58) {
          _f($ += we(gu(Y), "&", "&\f"), "&\f") != -1 && (N = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        $ += gu(Y);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        $ += Ax(R);
        break;
      // \
      case 92:
        $ += Ox(mu() - 1, 7);
        continue;
      // /
      case 47:
        switch (jn()) {
          case 42:
          case 47:
            iu(_x(Mx(Ft(), mu()), r, i), m);
            break;
          default:
            $ += "/";
        }
        break;
      // {
      case 123 * E:
        h[g++] = zn($) * N;
      // } ; \0
      case 125 * E:
      case 59:
      case 0:
        switch (Y) {
          // \0 }
          case 0:
          case 125:
            z = 0;
          // ;
          case 59 + v:
            N == -1 && ($ = we($, /\f/g, "")), A > 0 && zn($) - b && iu(A > 32 ? Lg($ + ";", o, i, b - 1) : Lg(we($, " ", "") + ";", o, i, b - 2), m);
            break;
          // @ ;
          case 59:
            $ += ";";
          // { rule/at-rule
          default:
            if (iu(V = Ug($, r, i, g, v, s, h, D, U = [], _ = [], b), f), Y === 123)
              if (v === 0)
                yu($, r, V, V, U, f, b, h, _);
              else
                switch (T === 99 && bt($, 3) === 110 ? 100 : T) {
                  // d l m s
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    yu(n, V, V, o && iu(Ug(n, V, V, 0, 0, s, h, D, s, U = [], b), _), s, _, b, h, o ? U : _);
                    break;
                  default:
                    yu($, V, V, V, [""], _, 0, h, _);
                }
        }
        g = v = A = 0, E = N = 1, D = $ = "", b = d;
        break;
      // :
      case 58:
        b = 1 + zn($), A = R;
      default:
        if (E < 1) {
          if (Y == 123)
            --E;
          else if (Y == 125 && E++ == 0 && Rx() == 125)
            continue;
        }
        switch ($ += Nu(Y), Y * E) {
          // &
          case 38:
            N = v > 0 ? 1 : ($ += "\f", -1);
            break;
          // ,
          case 44:
            h[g++] = (zn($) - 1) * N, N = 1;
            break;
          // @
          case 64:
            jn() === 45 && ($ += gu(Ft())), T = jn(), v = b = zn(D = $ += zx(mu())), Y++;
            break;
          // -
          case 45:
            R === 45 && zn($) == 2 && (E = 0);
        }
    }
  return f;
}
function Ug(n, r, i, o, s, f, d, h, m, g, v) {
  for (var b = s - 1, T = s === 0 ? f : [""], A = nd(T), R = 0, E = 0, z = 0; R < o; ++R)
    for (var N = 0, Y = Ei(n, b + 1, b = bx(E = d[R])), D = n; N < A; ++N)
      (D = y0(E > 0 ? T[N] + " " + Y : we(Y, /&\f/g, T[N]))) && (m[z++] = D);
  return Bu(n, r, i, s === 0 ? ed : h, m, g, v);
}
function _x(n, r, i) {
  return Bu(n, r, i, m0, Nu(Tx()), Ei(n, 2, -2), 0);
}
function Lg(n, r, i, o) {
  return Bu(n, r, i, td, Ei(n, 0, o), Ei(n, o + 1, -1), o);
}
function ur(n, r) {
  for (var i = "", o = nd(n), s = 0; s < o; s++)
    i += r(n[s], s, n, r) || "";
  return i;
}
function Nx(n, r, i, o) {
  switch (n.type) {
    case vx:
      if (n.children.length) break;
    case yx:
    case td:
      return n.return = n.return || n.value;
    case m0:
      return "";
    case g0:
      return n.return = n.value + "{" + ur(n.children, o) + "}";
    case ed:
      n.value = n.props.join(",");
  }
  return zn(i = ur(n.children, o)) ? n.return = n.value + "{" + i + "}" : "";
}
function Dx(n) {
  var r = nd(n);
  return function(i, o, s, f) {
    for (var d = "", h = 0; h < r; h++)
      d += n[h](i, o, s, f) || "";
    return d;
  };
}
function Bx(n) {
  return function(r) {
    r.root || (r = r.return) && n(r);
  };
}
function x0(n) {
  var r = /* @__PURE__ */ Object.create(null);
  return function(i) {
    return r[i] === void 0 && (r[i] = n(i)), r[i];
  };
}
var jx = function(r, i, o) {
  for (var s = 0, f = 0; s = f, f = jn(), s === 38 && f === 12 && (i[o] = 1), !Ci(f); )
    Ft();
  return _i(r, Ut);
}, Ux = function(r, i) {
  var o = -1, s = 44;
  do
    switch (Ci(s)) {
      case 0:
        s === 38 && jn() === 12 && (i[o] = 1), r[o] += jx(Ut - 1, i, o);
        break;
      case 2:
        r[o] += gu(s);
        break;
      case 4:
        if (s === 44) {
          r[++o] = jn() === 58 ? "&\f" : "", i[o] = r[o].length;
          break;
        }
      // fallthrough
      default:
        r[o] += Nu(s);
    }
  while (s = Ft());
  return r;
}, Lx = function(r, i) {
  return S0(Ux(b0(r), i));
}, Hg = /* @__PURE__ */ new WeakMap(), Hx = function(r) {
  if (!(r.type !== "rule" || !r.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  r.length < 1)) {
    for (var i = r.value, o = r.parent, s = r.column === o.column && r.line === o.line; o.type !== "rule"; )
      if (o = o.parent, !o) return;
    if (!(r.props.length === 1 && i.charCodeAt(0) !== 58 && !Hg.get(o)) && !s) {
      Hg.set(r, !0);
      for (var f = [], d = Lx(i, f), h = o.props, m = 0, g = 0; m < d.length; m++)
        for (var v = 0; v < h.length; v++, g++)
          r.props[g] = f[m] ? d[m].replace(/&\f/g, h[v]) : h[v] + " " + d[m];
    }
  }
}, kx = function(r) {
  if (r.type === "decl") {
    var i = r.value;
    // charcode for l
    i.charCodeAt(0) === 108 && // charcode for b
    i.charCodeAt(2) === 98 && (r.return = "", r.value = "");
  }
};
function E0(n, r) {
  switch (xx(n, r)) {
    // color-adjust
    case 5103:
      return ze + "print-" + n + n;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return ze + n + n;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return ze + n + Cu + n + Tt + n + n;
    // flex, flex-direction
    case 6828:
    case 4268:
      return ze + n + Tt + n + n;
    // order
    case 6165:
      return ze + n + Tt + "flex-" + n + n;
    // align-items
    case 5187:
      return ze + n + we(n, /(\w+).+(:[^]+)/, ze + "box-$1$2" + Tt + "flex-$1$2") + n;
    // align-self
    case 5443:
      return ze + n + Tt + "flex-item-" + we(n, /flex-|-self/, "") + n;
    // align-content
    case 4675:
      return ze + n + Tt + "flex-line-pack" + we(n, /align-content|flex-|-self/, "") + n;
    // flex-shrink
    case 5548:
      return ze + n + Tt + we(n, "shrink", "negative") + n;
    // flex-basis
    case 5292:
      return ze + n + Tt + we(n, "basis", "preferred-size") + n;
    // flex-grow
    case 6060:
      return ze + "box-" + we(n, "-grow", "") + ze + n + Tt + we(n, "grow", "positive") + n;
    // transition
    case 4554:
      return ze + we(n, /([^-])(transform)/g, "$1" + ze + "$2") + n;
    // cursor
    case 6187:
      return we(we(we(n, /(zoom-|grab)/, ze + "$1"), /(image-set)/, ze + "$1"), n, "") + n;
    // background, background-image
    case 5495:
    case 3959:
      return we(n, /(image-set\([^]*)/, ze + "$1$`$1");
    // justify-content
    case 4968:
      return we(we(n, /(.+:)(flex-)?(.*)/, ze + "box-pack:$3" + Tt + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + ze + n + n;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return we(n, /(.+)-inline(.+)/, ze + "$1$2") + n;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (zn(n) - 1 - r > 6) switch (bt(n, r + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          if (bt(n, r + 4) !== 45) break;
        // (f)ill-available, (f)it-content
        case 102:
          return we(n, /(.+:)(.+)-([^]+)/, "$1" + ze + "$2-$3$1" + Cu + (bt(n, r + 3) == 108 ? "$3" : "$2-$3")) + n;
        // (s)tretch
        case 115:
          return ~_f(n, "stretch") ? E0(we(n, "stretch", "fill-available"), r) + n : n;
      }
      break;
    // position: sticky
    case 4949:
      if (bt(n, r + 1) !== 115) break;
    // display: (flex|inline-flex)
    case 6444:
      switch (bt(n, zn(n) - 3 - (~_f(n, "!important") && 10))) {
        // stic(k)y
        case 107:
          return we(n, ":", ":" + ze) + n;
        // (inline-)?fl(e)x
        case 101:
          return we(n, /(.+:)([^;!]+)(;|!.+)?/, "$1" + ze + (bt(n, 14) === 45 ? "inline-" : "") + "box$3$1" + ze + "$2$3$1" + Tt + "$2box$3") + n;
      }
      break;
    // writing-mode
    case 5936:
      switch (bt(n, r + 11)) {
        // vertical-l(r)
        case 114:
          return ze + n + Tt + we(n, /[svh]\w+-[tblr]{2}/, "tb") + n;
        // vertical-r(l)
        case 108:
          return ze + n + Tt + we(n, /[svh]\w+-[tblr]{2}/, "tb-rl") + n;
        // horizontal(-)tb
        case 45:
          return ze + n + Tt + we(n, /[svh]\w+-[tblr]{2}/, "lr") + n;
      }
      return ze + n + Tt + n + n;
  }
  return n;
}
var $x = function(r, i, o, s) {
  if (r.length > -1 && !r.return) switch (r.type) {
    case td:
      r.return = E0(r.value, r.length);
      break;
    case g0:
      return ur([hi(r, {
        value: we(r.value, "@", "@" + ze)
      })], s);
    case ed:
      if (r.length) return Cx(r.props, function(f) {
        switch (Ex(f, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ":read-only":
          case ":read-write":
            return ur([hi(r, {
              props: [we(f, /:(read-\w+)/, ":" + Cu + "$1")]
            })], s);
          // :placeholder
          case "::placeholder":
            return ur([hi(r, {
              props: [we(f, /:(plac\w+)/, ":" + ze + "input-$1")]
            }), hi(r, {
              props: [we(f, /:(plac\w+)/, ":" + Cu + "$1")]
            }), hi(r, {
              props: [we(f, /:(plac\w+)/, Tt + "input-$1")]
            })], s);
        }
        return "";
      });
  }
}, Yx = [$x], C0 = function(r) {
  var i = r.key;
  if (i === "css") {
    var o = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(o, function(E) {
      var z = E.getAttribute("data-emotion");
      z.indexOf(" ") !== -1 && (document.head.appendChild(E), E.setAttribute("data-s", ""));
    });
  }
  var s = r.stylisPlugins || Yx, f = {}, d, h = [];
  d = r.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + i + ' "]'),
    function(E) {
      for (var z = E.getAttribute("data-emotion").split(" "), N = 1; N < z.length; N++)
        f[z[N]] = !0;
      h.push(E);
    }
  );
  var m, g = [Hx, kx];
  {
    var v, b = [Nx, Bx(function(E) {
      v.insert(E);
    })], T = Dx(g.concat(s, b)), A = function(z) {
      return ur(wx(z), T);
    };
    m = function(z, N, Y, D) {
      v = Y, A(z ? z + "{" + N.styles + "}" : N.styles), D && (R.inserted[N.name] = !0);
    };
  }
  var R = {
    key: i,
    sheet: new p0({
      key: i,
      container: d,
      nonce: r.nonce,
      speedy: r.speedy,
      prepend: r.prepend,
      insertionPoint: r.insertionPoint
    }),
    nonce: r.nonce,
    inserted: f,
    registered: {},
    insert: m
  };
  return R.sheet.hydrate(h), R;
}, df = { exports: {} }, Ne = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kg;
function qx() {
  if (kg) return Ne;
  kg = 1;
  var n = typeof Symbol == "function" && Symbol.for, r = n ? Symbol.for("react.element") : 60103, i = n ? Symbol.for("react.portal") : 60106, o = n ? Symbol.for("react.fragment") : 60107, s = n ? Symbol.for("react.strict_mode") : 60108, f = n ? Symbol.for("react.profiler") : 60114, d = n ? Symbol.for("react.provider") : 60109, h = n ? Symbol.for("react.context") : 60110, m = n ? Symbol.for("react.async_mode") : 60111, g = n ? Symbol.for("react.concurrent_mode") : 60111, v = n ? Symbol.for("react.forward_ref") : 60112, b = n ? Symbol.for("react.suspense") : 60113, T = n ? Symbol.for("react.suspense_list") : 60120, A = n ? Symbol.for("react.memo") : 60115, R = n ? Symbol.for("react.lazy") : 60116, E = n ? Symbol.for("react.block") : 60121, z = n ? Symbol.for("react.fundamental") : 60117, N = n ? Symbol.for("react.responder") : 60118, Y = n ? Symbol.for("react.scope") : 60119;
  function D(_) {
    if (typeof _ == "object" && _ !== null) {
      var V = _.$$typeof;
      switch (V) {
        case r:
          switch (_ = _.type, _) {
            case m:
            case g:
            case o:
            case f:
            case s:
            case b:
              return _;
            default:
              switch (_ = _ && _.$$typeof, _) {
                case h:
                case v:
                case R:
                case A:
                case d:
                  return _;
                default:
                  return V;
              }
          }
        case i:
          return V;
      }
    }
  }
  function U(_) {
    return D(_) === g;
  }
  return Ne.AsyncMode = m, Ne.ConcurrentMode = g, Ne.ContextConsumer = h, Ne.ContextProvider = d, Ne.Element = r, Ne.ForwardRef = v, Ne.Fragment = o, Ne.Lazy = R, Ne.Memo = A, Ne.Portal = i, Ne.Profiler = f, Ne.StrictMode = s, Ne.Suspense = b, Ne.isAsyncMode = function(_) {
    return U(_) || D(_) === m;
  }, Ne.isConcurrentMode = U, Ne.isContextConsumer = function(_) {
    return D(_) === h;
  }, Ne.isContextProvider = function(_) {
    return D(_) === d;
  }, Ne.isElement = function(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === r;
  }, Ne.isForwardRef = function(_) {
    return D(_) === v;
  }, Ne.isFragment = function(_) {
    return D(_) === o;
  }, Ne.isLazy = function(_) {
    return D(_) === R;
  }, Ne.isMemo = function(_) {
    return D(_) === A;
  }, Ne.isPortal = function(_) {
    return D(_) === i;
  }, Ne.isProfiler = function(_) {
    return D(_) === f;
  }, Ne.isStrictMode = function(_) {
    return D(_) === s;
  }, Ne.isSuspense = function(_) {
    return D(_) === b;
  }, Ne.isValidElementType = function(_) {
    return typeof _ == "string" || typeof _ == "function" || _ === o || _ === g || _ === f || _ === s || _ === b || _ === T || typeof _ == "object" && _ !== null && (_.$$typeof === R || _.$$typeof === A || _.$$typeof === d || _.$$typeof === h || _.$$typeof === v || _.$$typeof === z || _.$$typeof === N || _.$$typeof === Y || _.$$typeof === E);
  }, Ne.typeOf = D, Ne;
}
var $g;
function Gx() {
  return $g || ($g = 1, df.exports = qx()), df.exports;
}
var hf, Yg;
function Vx() {
  if (Yg) return hf;
  Yg = 1;
  var n = Gx(), r = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  }, i = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
  }, o = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
  }, s = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
  }, f = {};
  f[n.ForwardRef] = o, f[n.Memo] = s;
  function d(R) {
    return n.isMemo(R) ? s : f[R.$$typeof] || r;
  }
  var h = Object.defineProperty, m = Object.getOwnPropertyNames, g = Object.getOwnPropertySymbols, v = Object.getOwnPropertyDescriptor, b = Object.getPrototypeOf, T = Object.prototype;
  function A(R, E, z) {
    if (typeof E != "string") {
      if (T) {
        var N = b(E);
        N && N !== T && A(R, N, z);
      }
      var Y = m(E);
      g && (Y = Y.concat(g(E)));
      for (var D = d(R), U = d(E), _ = 0; _ < Y.length; ++_) {
        var V = Y[_];
        if (!i[V] && !(z && z[V]) && !(U && U[V]) && !(D && D[V])) {
          var $ = v(E, V);
          try {
            h(R, V, $);
          } catch {
          }
        }
      }
    }
    return R;
  }
  return hf = A, hf;
}
Vx();
var Xx = !0;
function T0(n, r, i) {
  var o = "";
  return i.split(" ").forEach(function(s) {
    n[s] !== void 0 ? r.push(n[s] + ";") : s && (o += s + " ");
  }), o;
}
var ad = function(r, i, o) {
  var s = r.key + "-" + i.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (o === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  Xx === !1) && r.registered[s] === void 0 && (r.registered[s] = i.styles);
}, ld = function(r, i, o) {
  ad(r, i, o);
  var s = r.key + "-" + i.name;
  if (r.inserted[i.name] === void 0) {
    var f = i;
    do
      r.insert(i === f ? "." + s : "", f, r.sheet, !0), f = f.next;
    while (f !== void 0);
  }
};
function Qx(n) {
  for (var r = 0, i, o = 0, s = n.length; s >= 4; ++o, s -= 4)
    i = n.charCodeAt(o) & 255 | (n.charCodeAt(++o) & 255) << 8 | (n.charCodeAt(++o) & 255) << 16 | (n.charCodeAt(++o) & 255) << 24, i = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16), i ^= /* k >>> r: */
    i >>> 24, r = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16);
  switch (s) {
    case 3:
      r ^= (n.charCodeAt(o + 2) & 255) << 16;
    case 2:
      r ^= (n.charCodeAt(o + 1) & 255) << 8;
    case 1:
      r ^= n.charCodeAt(o) & 255, r = /* Math.imul(h, m): */
      (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16);
  }
  return r ^= r >>> 13, r = /* Math.imul(h, m): */
  (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16), ((r ^ r >>> 15) >>> 0).toString(36);
}
var Kx = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, Zx = /[A-Z]|^ms/g, Jx = /_EMO_([^_]+?)_([^]*?)_EMO_/g, R0 = function(r) {
  return r.charCodeAt(1) === 45;
}, qg = function(r) {
  return r != null && typeof r != "boolean";
}, pf = /* @__PURE__ */ x0(function(n) {
  return R0(n) ? n : n.replace(Zx, "-$&").toLowerCase();
}), Gg = function(r, i) {
  switch (r) {
    case "animation":
    case "animationName":
      if (typeof i == "string")
        return i.replace(Jx, function(o, s, f) {
          return wn = {
            name: s,
            styles: f,
            next: wn
          }, s;
        });
  }
  return Kx[r] !== 1 && !R0(r) && typeof i == "number" && i !== 0 ? i + "px" : i;
};
function Ti(n, r, i) {
  if (i == null)
    return "";
  var o = i;
  if (o.__emotion_styles !== void 0)
    return o;
  switch (typeof i) {
    case "boolean":
      return "";
    case "object": {
      var s = i;
      if (s.anim === 1)
        return wn = {
          name: s.name,
          styles: s.styles,
          next: wn
        }, s.name;
      var f = i;
      if (f.styles !== void 0) {
        var d = f.next;
        if (d !== void 0)
          for (; d !== void 0; )
            wn = {
              name: d.name,
              styles: d.styles,
              next: wn
            }, d = d.next;
        var h = f.styles + ";";
        return h;
      }
      return Fx(n, r, i);
    }
    case "function": {
      if (n !== void 0) {
        var m = wn, g = i(n);
        return wn = m, Ti(n, r, g);
      }
      break;
    }
  }
  var v = i;
  if (r == null)
    return v;
  var b = r[v];
  return b !== void 0 ? b : v;
}
function Fx(n, r, i) {
  var o = "";
  if (Array.isArray(i))
    for (var s = 0; s < i.length; s++)
      o += Ti(n, r, i[s]) + ";";
  else
    for (var f in i) {
      var d = i[f];
      if (typeof d != "object") {
        var h = d;
        r != null && r[h] !== void 0 ? o += f + "{" + r[h] + "}" : qg(h) && (o += pf(f) + ":" + Gg(f, h) + ";");
      } else if (Array.isArray(d) && typeof d[0] == "string" && (r == null || r[d[0]] === void 0))
        for (var m = 0; m < d.length; m++)
          qg(d[m]) && (o += pf(f) + ":" + Gg(f, d[m]) + ";");
      else {
        var g = Ti(n, r, d);
        switch (f) {
          case "animation":
          case "animationName": {
            o += pf(f) + ":" + g + ";";
            break;
          }
          default:
            o += f + "{" + g + "}";
        }
      }
    }
  return o;
}
var Vg = /label:\s*([^\s;{]+)\s*(;|$)/g, wn;
function Ni(n, r, i) {
  if (n.length === 1 && typeof n[0] == "object" && n[0] !== null && n[0].styles !== void 0)
    return n[0];
  var o = !0, s = "";
  wn = void 0;
  var f = n[0];
  if (f == null || f.raw === void 0)
    o = !1, s += Ti(i, r, f);
  else {
    var d = f;
    s += d[0];
  }
  for (var h = 1; h < n.length; h++)
    if (s += Ti(i, r, n[h]), o) {
      var m = f;
      s += m[h];
    }
  Vg.lastIndex = 0;
  for (var g = "", v; (v = Vg.exec(s)) !== null; )
    g += "-" + v[1];
  var b = Qx(s) + g;
  return {
    name: b,
    styles: s,
    next: wn
  };
}
var Px = function(r) {
  return r();
}, A0 = bu.useInsertionEffect ? bu.useInsertionEffect : !1, O0 = A0 || Px, Xg = A0 || x.useLayoutEffect, M0 = /* @__PURE__ */ x.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ C0({
    key: "css"
  }) : null
), Wx = M0.Provider, rd = function(r) {
  return /* @__PURE__ */ x.forwardRef(function(i, o) {
    var s = x.useContext(M0);
    return r(i, s, o);
  });
}, Di = /* @__PURE__ */ x.createContext({}), id = {}.hasOwnProperty, Df = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", Ix = function(r, i) {
  var o = {};
  for (var s in i)
    id.call(i, s) && (o[s] = i[s]);
  return o[Df] = r, o;
}, eE = function(r) {
  var i = r.cache, o = r.serialized, s = r.isStringTag;
  return ad(i, o, s), O0(function() {
    return ld(i, o, s);
  }), null;
}, tE = /* @__PURE__ */ rd(function(n, r, i) {
  var o = n.css;
  typeof o == "string" && r.registered[o] !== void 0 && (o = r.registered[o]);
  var s = n[Df], f = [o], d = "";
  typeof n.className == "string" ? d = T0(r.registered, f, n.className) : n.className != null && (d = n.className + " ");
  var h = Ni(f, void 0, x.useContext(Di));
  d += r.key + "-" + h.name;
  var m = {};
  for (var g in n)
    id.call(n, g) && g !== "css" && g !== Df && (m[g] = n[g]);
  return m.className = d, i && (m.ref = i), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(eE, {
    cache: r,
    serialized: h,
    isStringTag: typeof s == "string"
  }), /* @__PURE__ */ x.createElement(s, m));
}), nE = tE, Qg = function(r, i) {
  var o = arguments;
  if (i == null || !id.call(i, "css"))
    return x.createElement.apply(void 0, o);
  var s = o.length, f = new Array(s);
  f[0] = nE, f[1] = Ix(r, i);
  for (var d = 2; d < s; d++)
    f[d] = o[d];
  return x.createElement.apply(null, f);
};
(function(n) {
  var r;
  r || (r = n.JSX || (n.JSX = {}));
})(Qg || (Qg = {}));
var aE = /* @__PURE__ */ rd(function(n, r) {
  var i = n.styles, o = Ni([i], void 0, x.useContext(Di)), s = x.useRef();
  return Xg(function() {
    var f = r.key + "-global", d = new r.sheet.constructor({
      key: f,
      nonce: r.sheet.nonce,
      container: r.sheet.container,
      speedy: r.sheet.isSpeedy
    }), h = !1, m = document.querySelector('style[data-emotion="' + f + " " + o.name + '"]');
    return r.sheet.tags.length && (d.before = r.sheet.tags[0]), m !== null && (h = !0, m.setAttribute("data-emotion", f), d.hydrate([m])), s.current = [d, h], function() {
      d.flush();
    };
  }, [r]), Xg(function() {
    var f = s.current, d = f[0], h = f[1];
    if (h) {
      f[1] = !1;
      return;
    }
    if (o.next !== void 0 && ld(r, o.next, !0), d.tags.length) {
      var m = d.tags[d.tags.length - 1].nextElementSibling;
      d.before = m, d.flush();
    }
    r.insert("", o, d, !1);
  }, [r, o.name]), null;
});
function od() {
  for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
    r[i] = arguments[i];
  return Ni(r);
}
function Bi() {
  var n = od.apply(void 0, arguments), r = "animation-" + n.name;
  return {
    name: r,
    styles: "@keyframes " + r + "{" + n.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var lE = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, rE = /* @__PURE__ */ x0(
  function(n) {
    return lE.test(n) || n.charCodeAt(0) === 111 && n.charCodeAt(1) === 110 && n.charCodeAt(2) < 91;
  }
  /* Z+1 */
), iE = rE, oE = function(r) {
  return r !== "theme";
}, Kg = function(r) {
  return typeof r == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  r.charCodeAt(0) > 96 ? iE : oE;
}, Zg = function(r, i, o) {
  var s;
  if (i) {
    var f = i.shouldForwardProp;
    s = r.__emotion_forwardProp && f ? function(d) {
      return r.__emotion_forwardProp(d) && f(d);
    } : f;
  }
  return typeof s != "function" && o && (s = r.__emotion_forwardProp), s;
}, uE = function(r) {
  var i = r.cache, o = r.serialized, s = r.isStringTag;
  return ad(i, o, s), O0(function() {
    return ld(i, o, s);
  }), null;
}, sE = function n(r, i) {
  var o = r.__emotion_real === r, s = o && r.__emotion_base || r, f, d;
  i !== void 0 && (f = i.label, d = i.target);
  var h = Zg(r, i, o), m = h || Kg(s), g = !m("as");
  return function() {
    var v = arguments, b = o && r.__emotion_styles !== void 0 ? r.__emotion_styles.slice(0) : [];
    if (f !== void 0 && b.push("label:" + f + ";"), v[0] == null || v[0].raw === void 0)
      b.push.apply(b, v);
    else {
      var T = v[0];
      b.push(T[0]);
      for (var A = v.length, R = 1; R < A; R++)
        b.push(v[R], T[R]);
    }
    var E = rd(function(z, N, Y) {
      var D = g && z.as || s, U = "", _ = [], V = z;
      if (z.theme == null) {
        V = {};
        for (var $ in z)
          V[$] = z[$];
        V.theme = x.useContext(Di);
      }
      typeof z.className == "string" ? U = T0(N.registered, _, z.className) : z.className != null && (U = z.className + " ");
      var W = Ni(b.concat(_), N.registered, V);
      U += N.key + "-" + W.name, d !== void 0 && (U += " " + d);
      var P = g && h === void 0 ? Kg(D) : m, S = {};
      for (var K in z)
        g && K === "as" || P(K) && (S[K] = z[K]);
      return S.className = U, Y && (S.ref = Y), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(uE, {
        cache: N,
        serialized: W,
        isStringTag: typeof D == "string"
      }), /* @__PURE__ */ x.createElement(D, S));
    });
    return E.displayName = f !== void 0 ? f : "Styled(" + (typeof s == "string" ? s : s.displayName || s.name || "Component") + ")", E.defaultProps = r.defaultProps, E.__emotion_real = E, E.__emotion_base = s, E.__emotion_styles = b, E.__emotion_forwardProp = h, Object.defineProperty(E, "toString", {
      value: function() {
        return "." + d;
      }
    }), E.withComponent = function(z, N) {
      var Y = n(z, Eu({}, i, N, {
        shouldForwardProp: Zg(E, N, !0)
      }));
      return Y.apply(void 0, b);
    }, E;
  };
}, cE = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], Bf = sE.bind(null);
cE.forEach(function(n) {
  Bf[n] = Bf(n);
});
const mf = /* @__PURE__ */ new Map(), fE = (n, r) => {
  const i = C0(n);
  return i.sheet = new r({
    key: i.key,
    nonce: i.sheet.nonce,
    container: i.sheet.container,
    speedy: i.sheet.isSpeedy,
    prepend: i.sheet.prepend,
    insertionPoint: i.sheet.insertionPoint
  }), i;
};
let Ua;
if (typeof document == "object" && (Ua = document.querySelector('[name="emotion-insertion-point"]'), !Ua)) {
  Ua = document.createElement("meta"), Ua.setAttribute("name", "emotion-insertion-point"), Ua.setAttribute("content", "");
  const n = document.querySelector("head");
  n && n.prepend(Ua);
}
function dE(n, r) {
  if (n || r) {
    class i extends p0 {
      insert(f, d) {
        return this.key && this.key.endsWith("global") && (this.before = Ua), super.insert(f, d);
      }
    }
    const o = fE({
      key: "css",
      insertionPoint: n ? Ua : void 0
    }, i);
    if (r) {
      const s = o.insert;
      o.insert = (...f) => (f[1].styles.match(/^@layer\s+[^{]*$/) || (f[1].styles = `@layer mui {${f[1].styles}}`), s(...f));
    }
    return o;
  }
}
function hE(n) {
  const {
    injectFirst: r,
    enableCssLayer: i,
    children: o
  } = n, s = x.useMemo(() => {
    const f = `${r}-${i}`;
    if (typeof document == "object" && mf.has(f))
      return mf.get(f);
    const d = dE(r, i);
    return mf.set(f, d), d;
  }, [r, i]);
  return s ? /* @__PURE__ */ O.jsx(Wx, {
    value: s,
    children: o
  }) : o;
}
function pE(n) {
  return n == null || Object.keys(n).length === 0;
}
function z0(n) {
  const {
    styles: r,
    defaultTheme: i = {}
  } = n, o = typeof r == "function" ? (s) => r(pE(s) ? i : s) : r;
  return /* @__PURE__ */ O.jsx(aE, {
    styles: o
  });
}
/**
 * @mui/styled-engine v6.5.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function w0(n, r) {
  return Bf(n, r);
}
function mE(n, r) {
  Array.isArray(n.__emotion_styles) && (n.__emotion_styles = r(n.__emotion_styles));
}
const Jg = [];
function La(n) {
  return Jg[0] = n, Ni(Jg);
}
var gf = { exports: {} }, He = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fg;
function gE() {
  if (Fg) return He;
  Fg = 1;
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), g = Symbol.for("react.suspense_list"), v = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), T = Symbol.for("react.view_transition"), A = Symbol.for("react.client.reference");
  function R(E) {
    if (typeof E == "object" && E !== null) {
      var z = E.$$typeof;
      switch (z) {
        case n:
          switch (E = E.type, E) {
            case i:
            case s:
            case o:
            case m:
            case g:
            case T:
              return E;
            default:
              switch (E = E && E.$$typeof, E) {
                case d:
                case h:
                case b:
                case v:
                  return E;
                case f:
                  return E;
                default:
                  return z;
              }
          }
        case r:
          return z;
      }
    }
  }
  return He.ContextConsumer = f, He.ContextProvider = d, He.Element = n, He.ForwardRef = h, He.Fragment = i, He.Lazy = b, He.Memo = v, He.Portal = r, He.Profiler = s, He.StrictMode = o, He.Suspense = m, He.SuspenseList = g, He.isContextConsumer = function(E) {
    return R(E) === f;
  }, He.isContextProvider = function(E) {
    return R(E) === d;
  }, He.isElement = function(E) {
    return typeof E == "object" && E !== null && E.$$typeof === n;
  }, He.isForwardRef = function(E) {
    return R(E) === h;
  }, He.isFragment = function(E) {
    return R(E) === i;
  }, He.isLazy = function(E) {
    return R(E) === b;
  }, He.isMemo = function(E) {
    return R(E) === v;
  }, He.isPortal = function(E) {
    return R(E) === r;
  }, He.isProfiler = function(E) {
    return R(E) === s;
  }, He.isStrictMode = function(E) {
    return R(E) === o;
  }, He.isSuspense = function(E) {
    return R(E) === m;
  }, He.isSuspenseList = function(E) {
    return R(E) === g;
  }, He.isValidElementType = function(E) {
    return typeof E == "string" || typeof E == "function" || E === i || E === s || E === o || E === m || E === g || typeof E == "object" && E !== null && (E.$$typeof === b || E.$$typeof === v || E.$$typeof === d || E.$$typeof === f || E.$$typeof === h || E.$$typeof === A || E.getModuleId !== void 0);
  }, He.typeOf = R, He;
}
var Pg;
function yE() {
  return Pg || (Pg = 1, gf.exports = /* @__PURE__ */ gE()), gf.exports;
}
var _0 = /* @__PURE__ */ yE();
function _n(n) {
  if (typeof n != "object" || n === null)
    return !1;
  const r = Object.getPrototypeOf(n);
  return (r === null || r === Object.prototype || Object.getPrototypeOf(r) === null) && !(Symbol.toStringTag in n) && !(Symbol.iterator in n);
}
function N0(n) {
  if (/* @__PURE__ */ x.isValidElement(n) || _0.isValidElementType(n) || !_n(n))
    return n;
  const r = {};
  return Object.keys(n).forEach((i) => {
    r[i] = N0(n[i]);
  }), r;
}
function Pt(n, r, i = {
  clone: !0
}) {
  const o = i.clone ? {
    ...n
  } : n;
  return _n(n) && _n(r) && Object.keys(r).forEach((s) => {
    /* @__PURE__ */ x.isValidElement(r[s]) || _0.isValidElementType(r[s]) ? o[s] = r[s] : _n(r[s]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(n, s) && _n(n[s]) ? o[s] = Pt(n[s], r[s], i) : i.clone ? o[s] = _n(r[s]) ? N0(r[s]) : r[s] : o[s] = r[s];
  }), o;
}
const vE = (n) => {
  const r = Object.keys(n).map((i) => ({
    key: i,
    val: n[i]
  })) || [];
  return r.sort((i, o) => i.val - o.val), r.reduce((i, o) => ({
    ...i,
    [o.key]: o.val
  }), {});
};
function D0(n) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: r = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: i = "px",
    step: o = 5,
    ...s
  } = n, f = vE(r), d = Object.keys(f);
  function h(T) {
    return `@media (min-width:${typeof r[T] == "number" ? r[T] : T}${i})`;
  }
  function m(T) {
    return `@media (max-width:${(typeof r[T] == "number" ? r[T] : T) - o / 100}${i})`;
  }
  function g(T, A) {
    const R = d.indexOf(A);
    return `@media (min-width:${typeof r[T] == "number" ? r[T] : T}${i}) and (max-width:${(R !== -1 && typeof r[d[R]] == "number" ? r[d[R]] : A) - o / 100}${i})`;
  }
  function v(T) {
    return d.indexOf(T) + 1 < d.length ? g(T, d[d.indexOf(T) + 1]) : h(T);
  }
  function b(T) {
    const A = d.indexOf(T);
    return A === 0 ? h(d[1]) : A === d.length - 1 ? m(d[A]) : g(T, d[d.indexOf(T) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: d,
    values: f,
    up: h,
    down: m,
    between: g,
    only: v,
    not: b,
    unit: i,
    ...s
  };
}
function Wg(n, r) {
  if (!n.containerQueries)
    return r;
  const i = Object.keys(r).filter((o) => o.startsWith("@container")).sort((o, s) => {
    var d, h;
    const f = /min-width:\s*([0-9.]+)/;
    return +(((d = o.match(f)) == null ? void 0 : d[1]) || 0) - +(((h = s.match(f)) == null ? void 0 : h[1]) || 0);
  });
  return i.length ? i.reduce((o, s) => {
    const f = r[s];
    return delete o[s], o[s] = f, o;
  }, {
    ...r
  }) : r;
}
function bE(n, r) {
  return r === "@" || r.startsWith("@") && (n.some((i) => r.startsWith(`@${i}`)) || !!r.match(/^@\d/));
}
function SE(n, r) {
  const i = r.match(/^@([^/]+)?\/?(.+)?$/);
  if (!i)
    return null;
  const [, o, s] = i, f = Number.isNaN(+o) ? o || 0 : +o;
  return n.containerQueries(s).up(f);
}
function xE(n) {
  const r = (f, d) => f.replace("@media", d ? `@container ${d}` : "@container");
  function i(f, d) {
    f.up = (...h) => r(n.breakpoints.up(...h), d), f.down = (...h) => r(n.breakpoints.down(...h), d), f.between = (...h) => r(n.breakpoints.between(...h), d), f.only = (...h) => r(n.breakpoints.only(...h), d), f.not = (...h) => {
      const m = r(n.breakpoints.not(...h), d);
      return m.includes("not all and") ? m.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : m;
    };
  }
  const o = {}, s = (f) => (i(o, f), o);
  return i(s), {
    ...n,
    containerQueries: s
  };
}
const EE = {
  borderRadius: 4
};
function bi(n, r) {
  return r ? Pt(n, r, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : n;
}
const ju = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, Ig = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (n) => `@media (min-width:${ju[n]}px)`
}, CE = {
  containerQueries: (n) => ({
    up: (r) => {
      let i = typeof r == "number" ? r : ju[r] || r;
      return typeof i == "number" && (i = `${i}px`), n ? `@container ${n} (min-width:${i})` : `@container (min-width:${i})`;
    }
  })
};
function ia(n, r, i) {
  const o = n.theme || {};
  if (Array.isArray(r)) {
    const f = o.breakpoints || Ig;
    return r.reduce((d, h, m) => (d[f.up(f.keys[m])] = i(r[m]), d), {});
  }
  if (typeof r == "object") {
    const f = o.breakpoints || Ig;
    return Object.keys(r).reduce((d, h) => {
      if (bE(f.keys, h)) {
        const m = SE(o.containerQueries ? o : CE, h);
        m && (d[m] = i(r[h], h));
      } else if (Object.keys(f.values || ju).includes(h)) {
        const m = f.up(h);
        d[m] = i(r[h], h);
      } else {
        const m = h;
        d[m] = r[m];
      }
      return d;
    }, {});
  }
  return i(r);
}
function TE(n = {}) {
  var i;
  return ((i = n.keys) == null ? void 0 : i.reduce((o, s) => {
    const f = n.up(s);
    return o[f] = {}, o;
  }, {})) || {};
}
function ey(n, r) {
  return n.reduce((i, o) => {
    const s = i[o];
    return (!s || Object.keys(s).length === 0) && delete i[o], i;
  }, r);
}
function pe(n) {
  if (typeof n != "string")
    throw new Error(pl(7));
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function Uu(n, r, i = !0) {
  if (!r || typeof r != "string")
    return null;
  if (n && n.vars && i) {
    const o = `vars.${r}`.split(".").reduce((s, f) => s && s[f] ? s[f] : null, n);
    if (o != null)
      return o;
  }
  return r.split(".").reduce((o, s) => o && o[s] != null ? o[s] : null, n);
}
function Tu(n, r, i, o = i) {
  let s;
  return typeof n == "function" ? s = n(i) : Array.isArray(n) ? s = n[i] || o : s = Uu(n, i) || o, r && (s = r(s, o, n)), s;
}
function at(n) {
  const {
    prop: r,
    cssProperty: i = n.prop,
    themeKey: o,
    transform: s
  } = n, f = (d) => {
    if (d[r] == null)
      return null;
    const h = d[r], m = d.theme, g = Uu(m, o) || {};
    return ia(d, h, (b) => {
      let T = Tu(g, s, b);
      return b === T && typeof b == "string" && (T = Tu(g, s, `${r}${b === "default" ? "" : pe(b)}`, b)), i === !1 ? T : {
        [i]: T
      };
    });
  };
  return f.propTypes = {}, f.filterProps = [r], f;
}
function RE(n) {
  const r = {};
  return (i) => (r[i] === void 0 && (r[i] = n(i)), r[i]);
}
const AE = {
  m: "margin",
  p: "padding"
}, OE = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, ty = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, ME = RE((n) => {
  if (n.length > 2)
    if (ty[n])
      n = ty[n];
    else
      return [n];
  const [r, i] = n.split(""), o = AE[r], s = OE[i] || "";
  return Array.isArray(s) ? s.map((f) => o + f) : [o + s];
}), ud = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], sd = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...ud, ...sd];
function ji(n, r, i, o) {
  const s = Uu(n, r, !0) ?? i;
  return typeof s == "number" || typeof s == "string" ? (f) => typeof f == "string" ? f : typeof s == "string" ? `calc(${f} * ${s})` : s * f : Array.isArray(s) ? (f) => {
    if (typeof f == "string")
      return f;
    const d = Math.abs(f), h = s[d];
    return f >= 0 ? h : typeof h == "number" ? -h : `-${h}`;
  } : typeof s == "function" ? s : () => {
  };
}
function cd(n) {
  return ji(n, "spacing", 8);
}
function Ui(n, r) {
  return typeof r == "string" || r == null ? r : n(r);
}
function zE(n, r) {
  return (i) => n.reduce((o, s) => (o[s] = Ui(r, i), o), {});
}
function wE(n, r, i, o) {
  if (!r.includes(i))
    return null;
  const s = ME(i), f = zE(s, o), d = n[i];
  return ia(n, d, f);
}
function B0(n, r) {
  const i = cd(n.theme);
  return Object.keys(n).map((o) => wE(n, r, o, i)).reduce(bi, {});
}
function We(n) {
  return B0(n, ud);
}
We.propTypes = {};
We.filterProps = ud;
function Ie(n) {
  return B0(n, sd);
}
Ie.propTypes = {};
Ie.filterProps = sd;
function fd(n = 8, r = cd({
  spacing: n
})) {
  if (n.mui)
    return n;
  const i = (...o) => (o.length === 0 ? [1] : o).map((f) => {
    const d = r(f);
    return typeof d == "number" ? `${d}px` : d;
  }).join(" ");
  return i.mui = !0, i;
}
function Lu(...n) {
  const r = n.reduce((o, s) => (s.filterProps.forEach((f) => {
    o[f] = s;
  }), o), {}), i = (o) => Object.keys(o).reduce((s, f) => r[f] ? bi(s, r[f](o)) : s, {});
  return i.propTypes = {}, i.filterProps = n.reduce((o, s) => o.concat(s.filterProps), []), i;
}
function hn(n) {
  return typeof n != "number" ? n : `${n}px solid`;
}
function mn(n, r) {
  return at({
    prop: n,
    themeKey: "borders",
    transform: r
  });
}
const _E = mn("border", hn), NE = mn("borderTop", hn), DE = mn("borderRight", hn), BE = mn("borderBottom", hn), jE = mn("borderLeft", hn), UE = mn("borderColor"), LE = mn("borderTopColor"), HE = mn("borderRightColor"), kE = mn("borderBottomColor"), $E = mn("borderLeftColor"), YE = mn("outline", hn), qE = mn("outlineColor"), Hu = (n) => {
  if (n.borderRadius !== void 0 && n.borderRadius !== null) {
    const r = ji(n.theme, "shape.borderRadius", 4), i = (o) => ({
      borderRadius: Ui(r, o)
    });
    return ia(n, n.borderRadius, i);
  }
  return null;
};
Hu.propTypes = {};
Hu.filterProps = ["borderRadius"];
Lu(_E, NE, DE, BE, jE, UE, LE, HE, kE, $E, Hu, YE, qE);
const ku = (n) => {
  if (n.gap !== void 0 && n.gap !== null) {
    const r = ji(n.theme, "spacing", 8), i = (o) => ({
      gap: Ui(r, o)
    });
    return ia(n, n.gap, i);
  }
  return null;
};
ku.propTypes = {};
ku.filterProps = ["gap"];
const $u = (n) => {
  if (n.columnGap !== void 0 && n.columnGap !== null) {
    const r = ji(n.theme, "spacing", 8), i = (o) => ({
      columnGap: Ui(r, o)
    });
    return ia(n, n.columnGap, i);
  }
  return null;
};
$u.propTypes = {};
$u.filterProps = ["columnGap"];
const Yu = (n) => {
  if (n.rowGap !== void 0 && n.rowGap !== null) {
    const r = ji(n.theme, "spacing", 8), i = (o) => ({
      rowGap: Ui(r, o)
    });
    return ia(n, n.rowGap, i);
  }
  return null;
};
Yu.propTypes = {};
Yu.filterProps = ["rowGap"];
const GE = at({
  prop: "gridColumn"
}), VE = at({
  prop: "gridRow"
}), XE = at({
  prop: "gridAutoFlow"
}), QE = at({
  prop: "gridAutoColumns"
}), KE = at({
  prop: "gridAutoRows"
}), ZE = at({
  prop: "gridTemplateColumns"
}), JE = at({
  prop: "gridTemplateRows"
}), FE = at({
  prop: "gridTemplateAreas"
}), PE = at({
  prop: "gridArea"
});
Lu(ku, $u, Yu, GE, VE, XE, QE, KE, ZE, JE, FE, PE);
function sr(n, r) {
  return r === "grey" ? r : n;
}
const WE = at({
  prop: "color",
  themeKey: "palette",
  transform: sr
}), IE = at({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: sr
}), e2 = at({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: sr
});
Lu(WE, IE, e2);
function Jt(n) {
  return n <= 1 && n !== 0 ? `${n * 100}%` : n;
}
const t2 = at({
  prop: "width",
  transform: Jt
}), dd = (n) => {
  if (n.maxWidth !== void 0 && n.maxWidth !== null) {
    const r = (i) => {
      var s, f, d, h, m;
      const o = ((d = (f = (s = n.theme) == null ? void 0 : s.breakpoints) == null ? void 0 : f.values) == null ? void 0 : d[i]) || ju[i];
      return o ? ((m = (h = n.theme) == null ? void 0 : h.breakpoints) == null ? void 0 : m.unit) !== "px" ? {
        maxWidth: `${o}${n.theme.breakpoints.unit}`
      } : {
        maxWidth: o
      } : {
        maxWidth: Jt(i)
      };
    };
    return ia(n, n.maxWidth, r);
  }
  return null;
};
dd.filterProps = ["maxWidth"];
const n2 = at({
  prop: "minWidth",
  transform: Jt
}), a2 = at({
  prop: "height",
  transform: Jt
}), l2 = at({
  prop: "maxHeight",
  transform: Jt
}), r2 = at({
  prop: "minHeight",
  transform: Jt
});
at({
  prop: "size",
  cssProperty: "width",
  transform: Jt
});
at({
  prop: "size",
  cssProperty: "height",
  transform: Jt
});
const i2 = at({
  prop: "boxSizing"
});
Lu(t2, dd, n2, a2, l2, r2, i2);
const Li = {
  // borders
  border: {
    themeKey: "borders",
    transform: hn
  },
  borderTop: {
    themeKey: "borders",
    transform: hn
  },
  borderRight: {
    themeKey: "borders",
    transform: hn
  },
  borderBottom: {
    themeKey: "borders",
    transform: hn
  },
  borderLeft: {
    themeKey: "borders",
    transform: hn
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: hn
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: Hu
  },
  // palette
  color: {
    themeKey: "palette",
    transform: sr
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: sr
  },
  backgroundColor: {
    themeKey: "palette",
    transform: sr
  },
  // spacing
  p: {
    style: Ie
  },
  pt: {
    style: Ie
  },
  pr: {
    style: Ie
  },
  pb: {
    style: Ie
  },
  pl: {
    style: Ie
  },
  px: {
    style: Ie
  },
  py: {
    style: Ie
  },
  padding: {
    style: Ie
  },
  paddingTop: {
    style: Ie
  },
  paddingRight: {
    style: Ie
  },
  paddingBottom: {
    style: Ie
  },
  paddingLeft: {
    style: Ie
  },
  paddingX: {
    style: Ie
  },
  paddingY: {
    style: Ie
  },
  paddingInline: {
    style: Ie
  },
  paddingInlineStart: {
    style: Ie
  },
  paddingInlineEnd: {
    style: Ie
  },
  paddingBlock: {
    style: Ie
  },
  paddingBlockStart: {
    style: Ie
  },
  paddingBlockEnd: {
    style: Ie
  },
  m: {
    style: We
  },
  mt: {
    style: We
  },
  mr: {
    style: We
  },
  mb: {
    style: We
  },
  ml: {
    style: We
  },
  mx: {
    style: We
  },
  my: {
    style: We
  },
  margin: {
    style: We
  },
  marginTop: {
    style: We
  },
  marginRight: {
    style: We
  },
  marginBottom: {
    style: We
  },
  marginLeft: {
    style: We
  },
  marginX: {
    style: We
  },
  marginY: {
    style: We
  },
  marginInline: {
    style: We
  },
  marginInlineStart: {
    style: We
  },
  marginInlineEnd: {
    style: We
  },
  marginBlock: {
    style: We
  },
  marginBlockStart: {
    style: We
  },
  marginBlockEnd: {
    style: We
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (n) => ({
      "@media print": {
        display: n
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: ku
  },
  rowGap: {
    style: Yu
  },
  columnGap: {
    style: $u
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: Jt
  },
  maxWidth: {
    style: dd
  },
  minWidth: {
    transform: Jt
  },
  height: {
    transform: Jt
  },
  maxHeight: {
    transform: Jt
  },
  minHeight: {
    transform: Jt
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function o2(...n) {
  const r = n.reduce((o, s) => o.concat(Object.keys(s)), []), i = new Set(r);
  return n.every((o) => i.size === Object.keys(o).length);
}
function u2(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function s2() {
  function n(i, o, s, f) {
    const d = {
      [i]: o,
      theme: s
    }, h = f[i];
    if (!h)
      return {
        [i]: o
      };
    const {
      cssProperty: m = i,
      themeKey: g,
      transform: v,
      style: b
    } = h;
    if (o == null)
      return null;
    if (g === "typography" && o === "inherit")
      return {
        [i]: o
      };
    const T = Uu(s, g) || {};
    return b ? b(d) : ia(d, o, (R) => {
      let E = Tu(T, v, R);
      return R === E && typeof R == "string" && (E = Tu(T, v, `${i}${R === "default" ? "" : pe(R)}`, R)), m === !1 ? E : {
        [m]: E
      };
    });
  }
  function r(i) {
    const {
      sx: o,
      theme: s = {},
      nested: f
    } = i || {};
    if (!o)
      return null;
    const d = s.unstable_sxConfig ?? Li;
    function h(m) {
      let g = m;
      if (typeof m == "function")
        g = m(s);
      else if (typeof m != "object")
        return m;
      if (!g)
        return null;
      const v = TE(s.breakpoints), b = Object.keys(v);
      let T = v;
      return Object.keys(g).forEach((A) => {
        const R = u2(g[A], s);
        if (R != null)
          if (typeof R == "object")
            if (d[A])
              T = bi(T, n(A, R, s, d));
            else {
              const E = ia({
                theme: s
              }, R, (z) => ({
                [A]: z
              }));
              o2(E, R) ? T[A] = r({
                sx: R,
                theme: s,
                nested: !0
              }) : T = bi(T, E);
            }
          else
            T = bi(T, n(A, R, s, d));
      }), !f && s.modularCssLayers ? {
        "@layer sx": Wg(s, ey(b, T))
      } : Wg(s, ey(b, T));
    }
    return Array.isArray(o) ? o.map(h) : h(o);
  }
  return r;
}
const Ha = s2();
Ha.filterProps = ["sx"];
function c2(n, r) {
  var o;
  const i = this;
  if (i.vars) {
    if (!((o = i.colorSchemes) != null && o[n]) || typeof i.getColorSchemeSelector != "function")
      return {};
    let s = i.getColorSchemeSelector(n);
    return s === "&" ? r : ((s.includes("data-") || s.includes(".")) && (s = `*:where(${s.replace(/\s*&$/, "")}) &`), {
      [s]: r
    });
  }
  return i.palette.mode === n ? r : {};
}
function hd(n = {}, ...r) {
  const {
    breakpoints: i = {},
    palette: o = {},
    spacing: s,
    shape: f = {},
    ...d
  } = n, h = D0(i), m = fd(s);
  let g = Pt({
    breakpoints: h,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...o
    },
    spacing: m,
    shape: {
      ...EE,
      ...f
    }
  }, d);
  return g = xE(g), g.applyStyles = c2, g = r.reduce((v, b) => Pt(v, b), g), g.unstable_sxConfig = {
    ...Li,
    ...d == null ? void 0 : d.unstable_sxConfig
  }, g.unstable_sx = function(b) {
    return Ha({
      sx: b,
      theme: this
    });
  }, g;
}
function f2(n) {
  return Object.keys(n).length === 0;
}
function qu(n = null) {
  const r = x.useContext(Di);
  return !r || f2(r) ? n : r;
}
const d2 = hd();
function pd(n = d2) {
  return qu(n);
}
function yf(n) {
  const r = La(n);
  return n !== r && r.styles ? (r.styles.match(/^@layer\s+[^{]*$/) || (r.styles = `@layer global{${r.styles}}`), r) : n;
}
function h2({
  styles: n,
  themeId: r,
  defaultTheme: i = {}
}) {
  const o = pd(i), s = r && o[r] || o;
  let f = typeof n == "function" ? n(s) : n;
  return s.modularCssLayers && (Array.isArray(f) ? f = f.map((d) => yf(typeof d == "function" ? d(s) : d)) : f = yf(f)), /* @__PURE__ */ O.jsx(z0, {
    styles: f
  });
}
const p2 = (n) => {
  var o;
  const r = {
    systemProps: {},
    otherProps: {}
  }, i = ((o = n == null ? void 0 : n.theme) == null ? void 0 : o.unstable_sxConfig) ?? Li;
  return Object.keys(n).forEach((s) => {
    i[s] ? r.systemProps[s] = n[s] : r.otherProps[s] = n[s];
  }), r;
};
function j0(n) {
  const {
    sx: r,
    ...i
  } = n, {
    systemProps: o,
    otherProps: s
  } = p2(i);
  let f;
  return Array.isArray(r) ? f = [o, ...r] : typeof r == "function" ? f = (...d) => {
    const h = r(...d);
    return _n(h) ? {
      ...o,
      ...h
    } : o;
  } : f = {
    ...o,
    ...r
  }, {
    ...s,
    sx: f
  };
}
const ny = (n) => n, m2 = () => {
  let n = ny;
  return {
    configure(r) {
      n = r;
    },
    generate(r) {
      return n(r);
    },
    reset() {
      n = ny;
    }
  };
}, U0 = m2();
function L0(n) {
  var r, i, o = "";
  if (typeof n == "string" || typeof n == "number") o += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (r = 0; r < s; r++) n[r] && (i = L0(n[r])) && (o && (o += " "), o += i);
  } else for (i in n) n[i] && (o && (o += " "), o += i);
  return o;
}
function _e() {
  for (var n, r, i = 0, o = "", s = arguments.length; i < s; i++) (n = arguments[i]) && (r = L0(n)) && (o && (o += " "), o += r);
  return o;
}
function g2(n = {}) {
  const {
    themeId: r,
    defaultTheme: i,
    defaultClassName: o = "MuiBox-root",
    generateClassName: s
  } = n, f = w0("div", {
    shouldForwardProp: (h) => h !== "theme" && h !== "sx" && h !== "as"
  })(Ha);
  return /* @__PURE__ */ x.forwardRef(function(m, g) {
    const v = pd(i), {
      className: b,
      component: T = "div",
      ...A
    } = j0(m);
    return /* @__PURE__ */ O.jsx(f, {
      as: T,
      ref: g,
      className: _e(b, s ? s(o) : o),
      theme: r && v[r] || v,
      ...A
    });
  });
}
const y2 = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function Wt(n, r, i = "Mui") {
  const o = y2[r];
  return o ? `${i}-${o}` : `${U0.generate(n)}-${r}`;
}
function Lt(n, r, i = "Mui") {
  const o = {};
  return r.forEach((s) => {
    o[s] = Wt(n, s, i);
  }), o;
}
function H0(n) {
  const {
    variants: r,
    ...i
  } = n, o = {
    variants: r,
    style: La(i),
    isProcessed: !0
  };
  return o.style === i || r && r.forEach((s) => {
    typeof s.style != "function" && (s.style = La(s.style));
  }), o;
}
const v2 = hd();
function vf(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
function dl(n, r) {
  return r && n && typeof n == "object" && n.styles && !n.styles.startsWith("@layer") && (n.styles = `@layer ${r}{${String(n.styles)}}`), n;
}
function b2(n) {
  return n ? (r, i) => i[n] : null;
}
function S2(n, r, i) {
  n.theme = C2(n.theme) ? i : n.theme[r] || n.theme;
}
function vu(n, r, i) {
  const o = typeof r == "function" ? r(n) : r;
  if (Array.isArray(o))
    return o.flatMap((s) => vu(n, s, i));
  if (Array.isArray(o == null ? void 0 : o.variants)) {
    let s;
    if (o.isProcessed)
      s = i ? dl(o.style, i) : o.style;
    else {
      const {
        variants: f,
        ...d
      } = o;
      s = i ? dl(La(d), i) : d;
    }
    return k0(n, o.variants, [s], i);
  }
  return o != null && o.isProcessed ? i ? dl(La(o.style), i) : o.style : i ? dl(La(o), i) : o;
}
function k0(n, r, i = [], o = void 0) {
  var f;
  let s;
  e: for (let d = 0; d < r.length; d += 1) {
    const h = r[d];
    if (typeof h.props == "function") {
      if (s ?? (s = {
        ...n,
        ...n.ownerState,
        ownerState: n.ownerState
      }), !h.props(s))
        continue;
    } else
      for (const m in h.props)
        if (n[m] !== h.props[m] && ((f = n.ownerState) == null ? void 0 : f[m]) !== h.props[m])
          continue e;
    typeof h.style == "function" ? (s ?? (s = {
      ...n,
      ...n.ownerState,
      ownerState: n.ownerState
    }), i.push(o ? dl(La(h.style(s)), o) : h.style(s))) : i.push(o ? dl(La(h.style), o) : h.style);
  }
  return i;
}
function x2(n = {}) {
  const {
    themeId: r,
    defaultTheme: i = v2,
    rootShouldForwardProp: o = vf,
    slotShouldForwardProp: s = vf
  } = n;
  function f(h) {
    S2(h, r, i);
  }
  return (h, m = {}) => {
    mE(h, (V) => V.filter(($) => $ !== Ha));
    const {
      name: g,
      slot: v,
      skipVariantsResolver: b,
      skipSx: T,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: A = b2(R2(v)),
      ...R
    } = m, E = g && g.startsWith("Mui") || v ? "components" : "custom", z = b !== void 0 ? b : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      v && v !== "Root" && v !== "root" || !1
    ), N = T || !1;
    let Y = vf;
    v === "Root" || v === "root" ? Y = o : v ? Y = s : T2(h) && (Y = void 0);
    const D = w0(h, {
      shouldForwardProp: Y,
      label: E2(),
      ...R
    }), U = (V) => {
      if (V.__emotion_real === V)
        return V;
      if (typeof V == "function")
        return function(W) {
          return vu(W, V, W.theme.modularCssLayers ? E : void 0);
        };
      if (_n(V)) {
        const $ = H0(V);
        return function(P) {
          return $.variants ? vu(P, $, P.theme.modularCssLayers ? E : void 0) : P.theme.modularCssLayers ? dl($.style, E) : $.style;
        };
      }
      return V;
    }, _ = (...V) => {
      const $ = [], W = V.map(U), P = [];
      if ($.push(f), g && A && P.push(function(ae) {
        var J, ee;
        const le = (ee = (J = ae.theme.components) == null ? void 0 : J[g]) == null ? void 0 : ee.styleOverrides;
        if (!le)
          return null;
        const B = {};
        for (const re in le)
          B[re] = vu(ae, le[re], ae.theme.modularCssLayers ? "theme" : void 0);
        return A(ae, B);
      }), g && !z && P.push(function(ae) {
        var B, J;
        const ie = ae.theme, le = (J = (B = ie == null ? void 0 : ie.components) == null ? void 0 : B[g]) == null ? void 0 : J.variants;
        return le ? k0(ae, le, [], ae.theme.modularCssLayers ? "theme" : void 0) : null;
      }), N || P.push(Ha), Array.isArray(W[0])) {
        const te = W.shift(), ae = new Array($.length).fill(""), ie = new Array(P.length).fill("");
        let le;
        le = [...ae, ...te, ...ie], le.raw = [...ae, ...te.raw, ...ie], $.unshift(le);
      }
      const S = [...$, ...W, ...P], K = D(...S);
      return h.muiName && (K.muiName = h.muiName), K;
    };
    return D.withConfig && (_.withConfig = D.withConfig), _;
  };
}
function E2(n, r) {
  return void 0;
}
function C2(n) {
  for (const r in n)
    return !1;
  return !0;
}
function T2(n) {
  return typeof n == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  n.charCodeAt(0) > 96;
}
function R2(n) {
  return n && n.charAt(0).toLowerCase() + n.slice(1);
}
function Ri(n, r) {
  const i = {
    ...r
  };
  for (const o in n)
    if (Object.prototype.hasOwnProperty.call(n, o)) {
      const s = o;
      if (s === "components" || s === "slots")
        i[s] = {
          ...n[s],
          ...i[s]
        };
      else if (s === "componentsProps" || s === "slotProps") {
        const f = n[s], d = r[s];
        if (!d)
          i[s] = f || {};
        else if (!f)
          i[s] = d;
        else {
          i[s] = {
            ...d
          };
          for (const h in f)
            if (Object.prototype.hasOwnProperty.call(f, h)) {
              const m = h;
              i[s][m] = Ri(f[m], d[m]);
            }
        }
      } else i[s] === void 0 && (i[s] = n[s]);
    }
  return i;
}
function A2(n) {
  const {
    theme: r,
    name: i,
    props: o
  } = n;
  return !r || !r.components || !r.components[i] || !r.components[i].defaultProps ? o : Ri(r.components[i].defaultProps, o);
}
const dr = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function O2(n, r, i, o, s) {
  const [f, d] = x.useState(() => s && i ? i(n).matches : o ? o(n).matches : r);
  return dr(() => {
    if (!i)
      return;
    const h = i(n), m = () => {
      d(h.matches);
    };
    return m(), h.addEventListener("change", m), () => {
      h.removeEventListener("change", m);
    };
  }, [n, i]), f;
}
const M2 = {
  ...bu
}, $0 = M2.useSyncExternalStore;
function z2(n, r, i, o, s) {
  const f = x.useCallback(() => r, [r]), d = x.useMemo(() => {
    if (s && i)
      return () => i(n).matches;
    if (o !== null) {
      const {
        matches: v
      } = o(n);
      return () => v;
    }
    return f;
  }, [f, n, o, s, i]), [h, m] = x.useMemo(() => {
    if (i === null)
      return [f, () => () => {
      }];
    const v = i(n);
    return [() => v.matches, (b) => (v.addEventListener("change", b), () => {
      v.removeEventListener("change", b);
    })];
  }, [f, i, n]);
  return $0(m, h, d);
}
function Y0(n = {}) {
  const {
    themeId: r
  } = n;
  return function(o, s = {}) {
    let f = qu();
    f && r && (f = f[r] || f);
    const d = typeof window < "u" && typeof window.matchMedia < "u", {
      defaultMatches: h = !1,
      matchMedia: m = d ? window.matchMedia : null,
      ssrMatchMedia: g = null,
      noSsr: v = !1
    } = A2({
      name: "MuiUseMediaQuery",
      props: s,
      theme: f
    });
    let b = typeof o == "function" ? o(f) : o;
    return b = b.replace(/^@media( ?)/m, ""), b.includes("print") && console.warn(["MUI: You have provided a `print` query to the `useMediaQuery` hook.", "Using the print media query to modify print styles can lead to unexpected results.", "Consider using the `displayPrint` field in the `sx` prop instead.", "More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."].join(`
`)), ($0 !== void 0 ? z2 : O2)(b, h, m, g, v);
  };
}
Y0();
function w2(n, r = Number.MIN_SAFE_INTEGER, i = Number.MAX_SAFE_INTEGER) {
  return Math.max(r, Math.min(n, i));
}
function md(n, r = 0, i = 1) {
  return w2(n, r, i);
}
function _2(n) {
  n = n.slice(1);
  const r = new RegExp(`.{1,${n.length >= 6 ? 2 : 1}}`, "g");
  let i = n.match(r);
  return i && i[0].length === 1 && (i = i.map((o) => o + o)), i ? `rgb${i.length === 4 ? "a" : ""}(${i.map((o, s) => s < 3 ? parseInt(o, 16) : Math.round(parseInt(o, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function ka(n) {
  if (n.type)
    return n;
  if (n.charAt(0) === "#")
    return ka(_2(n));
  const r = n.indexOf("("), i = n.substring(0, r);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(i))
    throw new Error(pl(9, n));
  let o = n.substring(r + 1, n.length - 1), s;
  if (i === "color") {
    if (o = o.split(" "), s = o.shift(), o.length === 4 && o[3].charAt(0) === "/" && (o[3] = o[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(s))
      throw new Error(pl(10, s));
  } else
    o = o.split(",");
  return o = o.map((f) => parseFloat(f)), {
    type: i,
    values: o,
    colorSpace: s
  };
}
const N2 = (n) => {
  const r = ka(n);
  return r.values.slice(0, 3).map((i, o) => r.type.includes("hsl") && o !== 0 ? `${i}%` : i).join(" ");
}, gi = (n, r) => {
  try {
    return N2(n);
  } catch {
    return n;
  }
};
function Gu(n) {
  const {
    type: r,
    colorSpace: i
  } = n;
  let {
    values: o
  } = n;
  return r.includes("rgb") ? o = o.map((s, f) => f < 3 ? parseInt(s, 10) : s) : r.includes("hsl") && (o[1] = `${o[1]}%`, o[2] = `${o[2]}%`), r.includes("color") ? o = `${i} ${o.join(" ")}` : o = `${o.join(", ")}`, `${r}(${o})`;
}
function q0(n) {
  n = ka(n);
  const {
    values: r
  } = n, i = r[0], o = r[1] / 100, s = r[2] / 100, f = o * Math.min(s, 1 - s), d = (g, v = (g + i / 30) % 12) => s - f * Math.max(Math.min(v - 3, 9 - v, 1), -1);
  let h = "rgb";
  const m = [Math.round(d(0) * 255), Math.round(d(8) * 255), Math.round(d(4) * 255)];
  return n.type === "hsla" && (h += "a", m.push(r[3])), Gu({
    type: h,
    values: m
  });
}
function jf(n) {
  n = ka(n);
  let r = n.type === "hsl" || n.type === "hsla" ? ka(q0(n)).values : n.values;
  return r = r.map((i) => (n.type !== "color" && (i /= 255), i <= 0.03928 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)), Number((0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]).toFixed(3));
}
function D2(n, r) {
  const i = jf(n), o = jf(r);
  return (Math.max(i, o) + 0.05) / (Math.min(i, o) + 0.05);
}
function Nn(n, r) {
  return n = ka(n), r = md(r), (n.type === "rgb" || n.type === "hsl") && (n.type += "a"), n.type === "color" ? n.values[3] = `/${r}` : n.values[3] = r, Gu(n);
}
function ou(n, r, i) {
  try {
    return Nn(n, r);
  } catch {
    return n;
  }
}
function gd(n, r) {
  if (n = ka(n), r = md(r), n.type.includes("hsl"))
    n.values[2] *= 1 - r;
  else if (n.type.includes("rgb") || n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] *= 1 - r;
  return Gu(n);
}
function Ye(n, r, i) {
  try {
    return gd(n, r);
  } catch {
    return n;
  }
}
function yd(n, r) {
  if (n = ka(n), r = md(r), n.type.includes("hsl"))
    n.values[2] += (100 - n.values[2]) * r;
  else if (n.type.includes("rgb"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (255 - n.values[i]) * r;
  else if (n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (1 - n.values[i]) * r;
  return Gu(n);
}
function qe(n, r, i) {
  try {
    return yd(n, r);
  } catch {
    return n;
  }
}
function B2(n, r = 0.15) {
  return jf(n) > 0.5 ? gd(n, r) : yd(n, r);
}
function uu(n, r, i) {
  try {
    return B2(n, r);
  } catch {
    return n;
  }
}
function ay(...n) {
  return n.reduce((r, i) => i == null ? r : function(...s) {
    r.apply(this, s), i.apply(this, s);
  }, () => {
  });
}
function j2(n, r = 166) {
  let i;
  function o(...s) {
    const f = () => {
      n.apply(this, s);
    };
    clearTimeout(i), i = setTimeout(f, r);
  }
  return o.clear = () => {
    clearTimeout(i);
  }, o;
}
function ml(n) {
  return n && n.ownerDocument || document;
}
function hr(n) {
  return ml(n).defaultView || window;
}
function ly(n, r) {
  typeof n == "function" ? n(r) : n && (n.current = r);
}
let ry = 0;
function U2(n) {
  const [r, i] = x.useState(n), o = n || r;
  return x.useEffect(() => {
    r == null && (ry += 1, i(`mui-${ry}`));
  }, [r]), o;
}
const L2 = {
  ...bu
}, iy = L2.useId;
function vd(n) {
  if (iy !== void 0) {
    const r = iy();
    return n ?? r;
  }
  return U2(n);
}
function cr(n) {
  const r = x.useRef(n);
  return dr(() => {
    r.current = n;
  }), x.useRef((...i) => (
    // @ts-expect-error hide `this`
    (0, r.current)(...i)
  )).current;
}
function $a(...n) {
  const r = x.useRef(void 0), i = x.useCallback((o) => {
    const s = n.map((f) => {
      if (f == null)
        return null;
      if (typeof f == "function") {
        const d = f, h = d(o);
        return typeof h == "function" ? h : () => {
          d(null);
        };
      }
      return f.current = o, () => {
        f.current = null;
      };
    });
    return () => {
      s.forEach((f) => f == null ? void 0 : f());
    };
  }, n);
  return x.useMemo(() => n.every((o) => o == null) ? null : (o) => {
    r.current && (r.current(), r.current = void 0), o != null && (r.current = i(o));
  }, n);
}
const oy = {};
function G0(n, r) {
  const i = x.useRef(oy);
  return i.current === oy && (i.current = n(r)), i;
}
const H2 = [];
function k2(n) {
  x.useEffect(n, H2);
}
class bd {
  constructor() {
    ci(this, "currentId", null);
    ci(this, "clear", () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    });
    ci(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new bd();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(r, i) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, i();
    }, r);
  }
}
function $2() {
  const n = G0(bd.create).current;
  return k2(n.disposeEffect), n;
}
function uy(n) {
  try {
    return n.matches(":focus-visible");
  } catch {
  }
  return !1;
}
function Y2(n = window) {
  const r = n.document.documentElement.clientWidth;
  return n.innerWidth - r;
}
const V0 = (n) => {
  const r = x.useRef({});
  return x.useEffect(() => {
    r.current = n;
  }), r.current;
};
function gn(n, r, i = void 0) {
  const o = {};
  for (const s in n) {
    const f = n[s];
    let d = "", h = !0;
    for (let m = 0; m < f.length; m += 1) {
      const g = f[m];
      g && (d += (h === !0 ? "" : " ") + r(g), h = !1, i && i[g] && (d += " " + i[g]));
    }
    o[s] = d;
  }
  return o;
}
function q2(n) {
  return typeof n == "string";
}
function G2(n, r, i) {
  return n === void 0 || q2(n) ? r : {
    ...r,
    ownerState: {
      ...r.ownerState,
      ...i
    }
  };
}
function X0(n, r = []) {
  if (n === void 0)
    return {};
  const i = {};
  return Object.keys(n).filter((o) => o.match(/^on[A-Z]/) && typeof n[o] == "function" && !r.includes(o)).forEach((o) => {
    i[o] = n[o];
  }), i;
}
function sy(n) {
  if (n === void 0)
    return {};
  const r = {};
  return Object.keys(n).filter((i) => !(i.match(/^on[A-Z]/) && typeof n[i] == "function")).forEach((i) => {
    r[i] = n[i];
  }), r;
}
function V2(n) {
  const {
    getSlotProps: r,
    additionalProps: i,
    externalSlotProps: o,
    externalForwardedProps: s,
    className: f
  } = n;
  if (!r) {
    const A = _e(i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), R = {
      ...i == null ? void 0 : i.style,
      ...s == null ? void 0 : s.style,
      ...o == null ? void 0 : o.style
    }, E = {
      ...i,
      ...s,
      ...o
    };
    return A.length > 0 && (E.className = A), Object.keys(R).length > 0 && (E.style = R), {
      props: E,
      internalRef: void 0
    };
  }
  const d = X0({
    ...s,
    ...o
  }), h = sy(o), m = sy(s), g = r(d), v = _e(g == null ? void 0 : g.className, i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), b = {
    ...g == null ? void 0 : g.style,
    ...i == null ? void 0 : i.style,
    ...s == null ? void 0 : s.style,
    ...o == null ? void 0 : o.style
  }, T = {
    ...g,
    ...i,
    ...m,
    ...h
  };
  return v.length > 0 && (T.className = v), Object.keys(b).length > 0 && (T.style = b), {
    props: T,
    internalRef: g.ref
  };
}
function X2(n, r, i) {
  return typeof n == "function" ? n(r, i) : n;
}
function Vu(n) {
  var r;
  return parseInt(x.version, 10) >= 19 ? ((r = n == null ? void 0 : n.props) == null ? void 0 : r.ref) || null : (n == null ? void 0 : n.ref) || null;
}
const Q0 = /* @__PURE__ */ x.createContext(null);
function Sd() {
  return x.useContext(Q0);
}
const Q2 = typeof Symbol == "function" && Symbol.for, K2 = Q2 ? Symbol.for("mui.nested") : "__THEME_NESTED__";
function Z2(n, r) {
  return typeof r == "function" ? r(n) : {
    ...n,
    ...r
  };
}
function J2(n) {
  const {
    children: r,
    theme: i
  } = n, o = Sd(), s = x.useMemo(() => {
    const f = o === null ? {
      ...i
    } : Z2(o, i);
    return f != null && (f[K2] = o !== null), f;
  }, [i, o]);
  return /* @__PURE__ */ O.jsx(Q0.Provider, {
    value: s,
    children: r
  });
}
const K0 = /* @__PURE__ */ x.createContext();
function F2({
  value: n,
  ...r
}) {
  return /* @__PURE__ */ O.jsx(K0.Provider, {
    value: n ?? !0,
    ...r
  });
}
const P2 = () => x.useContext(K0) ?? !1, Z0 = /* @__PURE__ */ x.createContext(void 0);
function W2({
  value: n,
  children: r
}) {
  return /* @__PURE__ */ O.jsx(Z0.Provider, {
    value: n,
    children: r
  });
}
function I2(n) {
  const {
    theme: r,
    name: i,
    props: o
  } = n;
  if (!r || !r.components || !r.components[i])
    return o;
  const s = r.components[i];
  return s.defaultProps ? Ri(s.defaultProps, o) : !s.styleOverrides && !s.variants ? Ri(s, o) : o;
}
function eC({
  props: n,
  name: r
}) {
  const i = x.useContext(Z0);
  return I2({
    props: n,
    name: r,
    theme: {
      components: i
    }
  });
}
function tC(n) {
  const r = qu(), i = vd() || "", {
    modularCssLayers: o
  } = n;
  let s = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !o || r !== null ? s = "" : typeof o == "string" ? s = o.replace(/mui(?!\.)/g, s) : s = `@layer ${s};`, dr(() => {
    var h, m;
    const f = document.querySelector("head");
    if (!f)
      return;
    const d = f.firstChild;
    if (s) {
      if (d && ((h = d.hasAttribute) != null && h.call(d, "data-mui-layer-order")) && d.getAttribute("data-mui-layer-order") === i)
        return;
      const g = document.createElement("style");
      g.setAttribute("data-mui-layer-order", i), g.textContent = s, f.prepend(g);
    } else
      (m = f.querySelector(`style[data-mui-layer-order="${i}"]`)) == null || m.remove();
  }, [s, i]), s ? /* @__PURE__ */ O.jsx(h2, {
    styles: s
  }) : null;
}
const cy = {};
function fy(n, r, i, o = !1) {
  return x.useMemo(() => {
    const s = n && r[n] || r;
    if (typeof i == "function") {
      const f = i(s), d = n ? {
        ...r,
        [n]: f
      } : f;
      return o ? () => d : d;
    }
    return n ? {
      ...r,
      [n]: i
    } : {
      ...r,
      ...i
    };
  }, [n, r, i, o]);
}
function J0(n) {
  const {
    children: r,
    theme: i,
    themeId: o
  } = n, s = qu(cy), f = Sd() || cy, d = fy(o, s, i), h = fy(o, f, i, !0), m = (o ? d[o] : d).direction === "rtl", g = tC(d);
  return /* @__PURE__ */ O.jsx(J2, {
    theme: h,
    children: /* @__PURE__ */ O.jsx(Di.Provider, {
      value: d,
      children: /* @__PURE__ */ O.jsx(F2, {
        value: m,
        children: /* @__PURE__ */ O.jsxs(W2, {
          value: o ? d[o].components : d.components,
          children: [g, r]
        })
      })
    })
  });
}
const dy = {
  theme: void 0
};
function nC(n) {
  let r, i;
  return function(s) {
    let f = r;
    return (f === void 0 || s.theme !== i) && (dy.theme = s.theme, f = H0(n(dy)), r = f, i = s.theme), f;
  };
}
const xd = "mode", Ed = "color-scheme", aC = "data-color-scheme";
function lC(n) {
  const {
    defaultMode: r = "system",
    defaultLightColorScheme: i = "light",
    defaultDarkColorScheme: o = "dark",
    modeStorageKey: s = xd,
    colorSchemeStorageKey: f = Ed,
    attribute: d = aC,
    colorSchemeNode: h = "document.documentElement",
    nonce: m
  } = n || {};
  let g = "", v = d;
  if (d === "class" && (v = ".%s"), d === "data" && (v = "[data-%s]"), v.startsWith(".")) {
    const T = v.substring(1);
    g += `${h}.classList.remove('${T}'.replace('%s', light), '${T}'.replace('%s', dark));
      ${h}.classList.add('${T}'.replace('%s', colorScheme));`;
  }
  const b = v.match(/\[([^\]]+)\]/);
  if (b) {
    const [T, A] = b[1].split("=");
    A || (g += `${h}.removeAttribute('${T}'.replace('%s', light));
      ${h}.removeAttribute('${T}'.replace('%s', dark));`), g += `
      ${h}.setAttribute('${T}'.replace('%s', colorScheme), ${A ? `${A}.replace('%s', colorScheme)` : '""'});`;
  } else
    g += `${h}.setAttribute('${v}', colorScheme);`;
  return /* @__PURE__ */ O.jsx("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? m : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${s}') || '${r}';
  const dark = localStorage.getItem('${f}-dark') || '${o}';
  const light = localStorage.getItem('${f}-light') || '${i}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${g}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function rC() {
}
const iC = ({
  key: n,
  storageWindow: r
}) => (!r && typeof window < "u" && (r = window), {
  get(i) {
    if (typeof window > "u")
      return;
    if (!r)
      return i;
    let o;
    try {
      o = r.localStorage.getItem(n);
    } catch {
    }
    return o || i;
  },
  set: (i) => {
    if (r)
      try {
        r.localStorage.setItem(n, i);
      } catch {
      }
  },
  subscribe: (i) => {
    if (!r)
      return rC;
    const o = (s) => {
      const f = s.newValue;
      s.key === n && i(f);
    };
    return r.addEventListener("storage", o), () => {
      r.removeEventListener("storage", o);
    };
  }
});
function bf() {
}
function hy(n) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && n === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function F0(n, r) {
  if (n.mode === "light" || n.mode === "system" && n.systemMode === "light")
    return r("light");
  if (n.mode === "dark" || n.mode === "system" && n.systemMode === "dark")
    return r("dark");
}
function oC(n) {
  return F0(n, (r) => {
    if (r === "light")
      return n.lightColorScheme;
    if (r === "dark")
      return n.darkColorScheme;
  });
}
function uC(n) {
  const {
    defaultMode: r = "light",
    defaultLightColorScheme: i,
    defaultDarkColorScheme: o,
    supportedColorSchemes: s = [],
    modeStorageKey: f = xd,
    colorSchemeStorageKey: d = Ed,
    storageWindow: h = typeof window > "u" ? void 0 : window,
    storageManager: m = iC,
    noSsr: g = !1
  } = n, v = s.join(","), b = s.length > 1, T = x.useMemo(() => m == null ? void 0 : m({
    key: f,
    storageWindow: h
  }), [m, f, h]), A = x.useMemo(() => m == null ? void 0 : m({
    key: `${d}-light`,
    storageWindow: h
  }), [m, d, h]), R = x.useMemo(() => m == null ? void 0 : m({
    key: `${d}-dark`,
    storageWindow: h
  }), [m, d, h]), [E, z] = x.useState(() => {
    const W = (T == null ? void 0 : T.get(r)) || r, P = (A == null ? void 0 : A.get(i)) || i, S = (R == null ? void 0 : R.get(o)) || o;
    return {
      mode: W,
      systemMode: hy(W),
      lightColorScheme: P,
      darkColorScheme: S
    };
  }), [N, Y] = x.useState(g || !b);
  x.useEffect(() => {
    Y(!0);
  }, []);
  const D = oC(E), U = x.useCallback((W) => {
    z((P) => {
      if (W === P.mode)
        return P;
      const S = W ?? r;
      return T == null || T.set(S), {
        ...P,
        mode: S,
        systemMode: hy(S)
      };
    });
  }, [T, r]), _ = x.useCallback((W) => {
    W ? typeof W == "string" ? W && !v.includes(W) ? console.error(`\`${W}\` does not exist in \`theme.colorSchemes\`.`) : z((P) => {
      const S = {
        ...P
      };
      return F0(P, (K) => {
        K === "light" && (A == null || A.set(W), S.lightColorScheme = W), K === "dark" && (R == null || R.set(W), S.darkColorScheme = W);
      }), S;
    }) : z((P) => {
      const S = {
        ...P
      }, K = W.light === null ? i : W.light, te = W.dark === null ? o : W.dark;
      return K && (v.includes(K) ? (S.lightColorScheme = K, A == null || A.set(K)) : console.error(`\`${K}\` does not exist in \`theme.colorSchemes\`.`)), te && (v.includes(te) ? (S.darkColorScheme = te, R == null || R.set(te)) : console.error(`\`${te}\` does not exist in \`theme.colorSchemes\`.`)), S;
    }) : z((P) => (A == null || A.set(i), R == null || R.set(o), {
      ...P,
      lightColorScheme: i,
      darkColorScheme: o
    }));
  }, [v, A, R, i, o]), V = x.useCallback((W) => {
    E.mode === "system" && z((P) => {
      const S = W != null && W.matches ? "dark" : "light";
      return P.systemMode === S ? P : {
        ...P,
        systemMode: S
      };
    });
  }, [E.mode]), $ = x.useRef(V);
  return $.current = V, x.useEffect(() => {
    if (typeof window.matchMedia != "function" || !b)
      return;
    const W = (...S) => $.current(...S), P = window.matchMedia("(prefers-color-scheme: dark)");
    return P.addListener(W), W(P), () => {
      P.removeListener(W);
    };
  }, [b]), x.useEffect(() => {
    if (b) {
      const W = (T == null ? void 0 : T.subscribe((K) => {
        (!K || ["light", "dark", "system"].includes(K)) && U(K || r);
      })) || bf, P = (A == null ? void 0 : A.subscribe((K) => {
        (!K || v.match(K)) && _({
          light: K
        });
      })) || bf, S = (R == null ? void 0 : R.subscribe((K) => {
        (!K || v.match(K)) && _({
          dark: K
        });
      })) || bf;
      return () => {
        W(), P(), S();
      };
    }
  }, [_, U, v, r, h, b, T, A, R]), {
    ...E,
    mode: N ? E.mode : void 0,
    systemMode: N ? E.systemMode : void 0,
    colorScheme: N ? D : void 0,
    setMode: U,
    setColorScheme: _
  };
}
const sC = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function cC(n) {
  const {
    themeId: r,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: i = {},
    modeStorageKey: o = xd,
    colorSchemeStorageKey: s = Ed,
    disableTransitionOnChange: f = !1,
    defaultColorScheme: d,
    resolveTheme: h
  } = n, m = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, g = /* @__PURE__ */ x.createContext(void 0), v = () => x.useContext(g) || m, b = {}, T = {};
  function A(N) {
    var St, $i, yr, vr;
    const {
      children: Y,
      theme: D,
      modeStorageKey: U = o,
      colorSchemeStorageKey: _ = s,
      disableTransitionOnChange: V = f,
      storageManager: $,
      storageWindow: W = typeof window > "u" ? void 0 : window,
      documentNode: P = typeof document > "u" ? void 0 : document,
      colorSchemeNode: S = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: K = !1,
      disableStyleSheetGeneration: te = !1,
      defaultMode: ae = "system",
      noSsr: ie
    } = N, le = x.useRef(!1), B = Sd(), J = x.useContext(g), ee = !!J && !K, re = x.useMemo(() => D || (typeof i == "function" ? i() : i), [D]), me = re[r], C = me || re, {
      colorSchemes: q = b,
      components: I = T,
      cssVarPrefix: ne
    } = C, ce = Object.keys(q).filter((lt) => !!q[lt]).join(","), de = x.useMemo(() => ce.split(","), [ce]), Se = typeof d == "string" ? d : d.light, Je = typeof d == "string" ? d : d.dark, ke = q[Se] && q[Je] ? ae : (($i = (St = q[C.defaultColorScheme]) == null ? void 0 : St.palette) == null ? void 0 : $i.mode) || ((yr = C.palette) == null ? void 0 : yr.mode), {
      mode: yn,
      setMode: ht,
      systemMode: Ht,
      lightColorScheme: Ya,
      darkColorScheme: Mt,
      colorScheme: qa,
      setColorScheme: ua
    } = uC({
      supportedColorSchemes: de,
      defaultLightColorScheme: Se,
      defaultDarkColorScheme: Je,
      modeStorageKey: U,
      colorSchemeStorageKey: _,
      defaultMode: ke,
      storageManager: $,
      storageWindow: W,
      noSsr: ie
    });
    let Cn = yn, et = qa;
    ee && (Cn = J.mode, et = J.colorScheme);
    const vn = x.useMemo(() => {
      var Va;
      const lt = et || C.defaultColorScheme, xt = ((Va = C.generateThemeVars) == null ? void 0 : Va.call(C)) || C.vars, Et = {
        ...C,
        components: I,
        colorSchemes: q,
        cssVarPrefix: ne,
        vars: xt
      };
      if (typeof Et.generateSpacing == "function" && (Et.spacing = Et.generateSpacing()), lt) {
        const kt = q[lt];
        kt && typeof kt == "object" && Object.keys(kt).forEach((Rt) => {
          kt[Rt] && typeof kt[Rt] == "object" ? Et[Rt] = {
            ...Et[Rt],
            ...kt[Rt]
          } : Et[Rt] = kt[Rt];
        });
      }
      return h ? h(Et) : Et;
    }, [C, et, I, q, ne]), en = C.colorSchemeSelector;
    dr(() => {
      if (et && S && en && en !== "media") {
        const lt = en;
        let xt = en;
        if (lt === "class" && (xt = ".%s"), lt === "data" && (xt = "[data-%s]"), lt != null && lt.startsWith("data-") && !lt.includes("%s") && (xt = `[${lt}="%s"]`), xt.startsWith("."))
          S.classList.remove(...de.map((Et) => xt.substring(1).replace("%s", Et))), S.classList.add(xt.substring(1).replace("%s", et));
        else {
          const Et = xt.replace("%s", et).match(/\[([^\]]+)\]/);
          if (Et) {
            const [Va, kt] = Et[1].split("=");
            kt || de.forEach((Rt) => {
              S.removeAttribute(Va.replace(et, Rt));
            }), S.setAttribute(Va, kt ? kt.replace(/"|'/g, "") : "");
          } else
            S.setAttribute(xt, et);
        }
      }
    }, [et, en, S, de]), x.useEffect(() => {
      let lt;
      if (V && le.current && P) {
        const xt = P.createElement("style");
        xt.appendChild(P.createTextNode(sC)), P.head.appendChild(xt), window.getComputedStyle(P.body), lt = setTimeout(() => {
          P.head.removeChild(xt);
        }, 1);
      }
      return () => {
        clearTimeout(lt);
      };
    }, [et, V, P]), x.useEffect(() => (le.current = !0, () => {
      le.current = !1;
    }), []);
    const Ga = x.useMemo(() => ({
      allColorSchemes: de,
      colorScheme: et,
      darkColorScheme: Mt,
      lightColorScheme: Ya,
      mode: Cn,
      setColorScheme: ua,
      setMode: ht,
      systemMode: Ht
    }), [de, et, Mt, Ya, Cn, ua, ht, Ht, vn.colorSchemeSelector]);
    let ge = !0;
    (te || C.cssVariables === !1 || ee && (B == null ? void 0 : B.cssVarPrefix) === ne) && (ge = !1);
    const ki = /* @__PURE__ */ O.jsxs(x.Fragment, {
      children: [/* @__PURE__ */ O.jsx(J0, {
        themeId: me ? r : void 0,
        theme: vn,
        children: Y
      }), ge && /* @__PURE__ */ O.jsx(z0, {
        styles: ((vr = vn.generateStyleSheets) == null ? void 0 : vr.call(vn)) || []
      })]
    });
    return ee ? ki : /* @__PURE__ */ O.jsx(g.Provider, {
      value: Ga,
      children: ki
    });
  }
  const R = typeof d == "string" ? d : d.light, E = typeof d == "string" ? d : d.dark;
  return {
    CssVarsProvider: A,
    useColorScheme: v,
    getInitColorSchemeScript: (N) => lC({
      colorSchemeStorageKey: s,
      defaultLightColorScheme: R,
      defaultDarkColorScheme: E,
      modeStorageKey: o,
      ...N
    })
  };
}
function fC(n = "") {
  function r(...o) {
    if (!o.length)
      return "";
    const s = o[0];
    return typeof s == "string" && !s.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${n ? `${n}-` : ""}${s}${r(...o.slice(1))})` : `, ${s}`;
  }
  return (o, ...s) => `var(--${n ? `${n}-` : ""}${o}${r(...s)})`;
}
const py = (n, r, i, o = []) => {
  let s = n;
  r.forEach((f, d) => {
    d === r.length - 1 ? Array.isArray(s) ? s[Number(f)] = i : s && typeof s == "object" && (s[f] = i) : s && typeof s == "object" && (s[f] || (s[f] = o.includes(f) ? [] : {}), s = s[f]);
  });
}, dC = (n, r, i) => {
  function o(s, f = [], d = []) {
    Object.entries(s).forEach(([h, m]) => {
      (!i || i && !i([...f, h])) && m != null && (typeof m == "object" && Object.keys(m).length > 0 ? o(m, [...f, h], Array.isArray(m) ? [...d, h] : d) : r([...f, h], m, d));
    });
  }
  o(n);
}, hC = (n, r) => typeof r == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((o) => n.includes(o)) || n[n.length - 1].toLowerCase().includes("opacity") ? r : `${r}px` : r;
function Sf(n, r) {
  const {
    prefix: i,
    shouldSkipGeneratingVar: o
  } = r || {}, s = {}, f = {}, d = {};
  return dC(
    n,
    (h, m, g) => {
      if ((typeof m == "string" || typeof m == "number") && (!o || !o(h, m))) {
        const v = `--${i ? `${i}-` : ""}${h.join("-")}`, b = hC(h, m);
        Object.assign(s, {
          [v]: b
        }), py(f, h, `var(${v})`, g), py(d, h, `var(${v}, ${b})`, g);
      }
    },
    (h) => h[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: s,
    vars: f,
    varsWithDefaults: d
  };
}
function pC(n, r = {}) {
  const {
    getSelector: i = z,
    disableCssColorScheme: o,
    colorSchemeSelector: s
  } = r, {
    colorSchemes: f = {},
    components: d,
    defaultColorScheme: h = "light",
    ...m
  } = n, {
    vars: g,
    css: v,
    varsWithDefaults: b
  } = Sf(m, r);
  let T = b;
  const A = {}, {
    [h]: R,
    ...E
  } = f;
  if (Object.entries(E || {}).forEach(([D, U]) => {
    const {
      vars: _,
      css: V,
      varsWithDefaults: $
    } = Sf(U, r);
    T = Pt(T, $), A[D] = {
      css: V,
      vars: _
    };
  }), R) {
    const {
      css: D,
      vars: U,
      varsWithDefaults: _
    } = Sf(R, r);
    T = Pt(T, _), A[h] = {
      css: D,
      vars: U
    };
  }
  function z(D, U) {
    var V, $;
    let _ = s;
    if (s === "class" && (_ = ".%s"), s === "data" && (_ = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (_ = `[${s}="%s"]`), D) {
      if (_ === "media")
        return n.defaultColorScheme === D ? ":root" : {
          [`@media (prefers-color-scheme: ${(($ = (V = f[D]) == null ? void 0 : V.palette) == null ? void 0 : $.mode) || D})`]: {
            ":root": U
          }
        };
      if (_)
        return n.defaultColorScheme === D ? `:root, ${_.replace("%s", String(D))}` : _.replace("%s", String(D));
    }
    return ":root";
  }
  return {
    vars: T,
    generateThemeVars: () => {
      let D = {
        ...g
      };
      return Object.entries(A).forEach(([, {
        vars: U
      }]) => {
        D = Pt(D, U);
      }), D;
    },
    generateStyleSheets: () => {
      var W, P;
      const D = [], U = n.defaultColorScheme || "light";
      function _(S, K) {
        Object.keys(K).length && D.push(typeof S == "string" ? {
          [S]: {
            ...K
          }
        } : S);
      }
      _(i(void 0, {
        ...v
      }), v);
      const {
        [U]: V,
        ...$
      } = A;
      if (V) {
        const {
          css: S
        } = V, K = (P = (W = f[U]) == null ? void 0 : W.palette) == null ? void 0 : P.mode, te = !o && K ? {
          colorScheme: K,
          ...S
        } : {
          ...S
        };
        _(i(U, {
          ...te
        }), te);
      }
      return Object.entries($).forEach(([S, {
        css: K
      }]) => {
        var ie, le;
        const te = (le = (ie = f[S]) == null ? void 0 : ie.palette) == null ? void 0 : le.mode, ae = !o && te ? {
          colorScheme: te,
          ...K
        } : {
          ...K
        };
        _(i(S, {
          ...ae
        }), ae);
      }), D;
    }
  };
}
function mC(n) {
  return function(i) {
    return n === "media" ? `@media (prefers-color-scheme: ${i})` : n ? n.startsWith("data-") && !n.includes("%s") ? `[${n}="${i}"] &` : n === "class" ? `.${i} &` : n === "data" ? `[data-${i}] &` : `${n.replace("%s", i)} &` : "&";
  };
}
function my(n) {
  const {
    defaultProps: r = {},
    mixins: i = {},
    overrides: o = {},
    palette: s = {},
    props: f = {},
    styleOverrides: d = {},
    ...h
  } = n, m = {
    ...h,
    components: {}
  };
  Object.keys(r).forEach((E) => {
    const z = m.components[E] || {};
    z.defaultProps = r[E], m.components[E] = z;
  }), Object.keys(f).forEach((E) => {
    const z = m.components[E] || {};
    z.defaultProps = f[E], m.components[E] = z;
  }), Object.keys(d).forEach((E) => {
    const z = m.components[E] || {};
    z.styleOverrides = d[E], m.components[E] = z;
  }), Object.keys(o).forEach((E) => {
    const z = m.components[E] || {};
    z.styleOverrides = o[E], m.components[E] = z;
  }), m.spacing = fd(n.spacing);
  const g = D0(n.breakpoints || {}), v = m.spacing;
  m.mixins = {
    gutters: (E = {}) => ({
      paddingLeft: v(2),
      paddingRight: v(2),
      ...E,
      [g.up("sm")]: {
        paddingLeft: v(3),
        paddingRight: v(3),
        ...E[g.up("sm")]
      }
    }),
    ...i
  };
  const {
    type: b,
    mode: T,
    ...A
  } = s, R = T || b || "light";
  return m.palette = {
    // theme.palette.text.hint
    text: {
      hint: R === "dark" ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.38)"
    },
    mode: R,
    type: R,
    ...A
  }, m;
}
const Ai = {
  black: "#000",
  white: "#fff"
}, gC = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
}, tr = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, nr = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, pi = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, ar = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, lr = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, rr = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
};
function P0() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: Ai.white,
      default: Ai.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const yC = P0();
function W0() {
  return {
    text: {
      primary: Ai.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: Ai.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const gy = W0();
function yy(n, r, i, o) {
  const s = o.light || o, f = o.dark || o * 1.5;
  n[r] || (n.hasOwnProperty(i) ? n[r] = n[i] : r === "light" ? n.light = yd(n.main, s) : r === "dark" && (n.dark = gd(n.main, f)));
}
function vC(n = "light") {
  return n === "dark" ? {
    main: ar[200],
    light: ar[50],
    dark: ar[400]
  } : {
    main: ar[700],
    light: ar[400],
    dark: ar[800]
  };
}
function bC(n = "light") {
  return n === "dark" ? {
    main: tr[200],
    light: tr[50],
    dark: tr[400]
  } : {
    main: tr[500],
    light: tr[300],
    dark: tr[700]
  };
}
function SC(n = "light") {
  return n === "dark" ? {
    main: nr[500],
    light: nr[300],
    dark: nr[700]
  } : {
    main: nr[700],
    light: nr[400],
    dark: nr[800]
  };
}
function xC(n = "light") {
  return n === "dark" ? {
    main: lr[400],
    light: lr[300],
    dark: lr[700]
  } : {
    main: lr[700],
    light: lr[500],
    dark: lr[900]
  };
}
function EC(n = "light") {
  return n === "dark" ? {
    main: rr[400],
    light: rr[300],
    dark: rr[700]
  } : {
    main: rr[800],
    light: rr[500],
    dark: rr[900]
  };
}
function CC(n = "light") {
  return n === "dark" ? {
    main: pi[400],
    light: pi[300],
    dark: pi[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: pi[500],
    dark: pi[900]
  };
}
function Cd(n) {
  const {
    mode: r = "light",
    contrastThreshold: i = 3,
    tonalOffset: o = 0.2,
    ...s
  } = n, f = n.primary || vC(r), d = n.secondary || bC(r), h = n.error || SC(r), m = n.info || xC(r), g = n.success || EC(r), v = n.warning || CC(r);
  function b(E) {
    return D2(E, gy.text.primary) >= i ? gy.text.primary : yC.text.primary;
  }
  const T = ({
    color: E,
    name: z,
    mainShade: N = 500,
    lightShade: Y = 300,
    darkShade: D = 700
  }) => {
    if (E = {
      ...E
    }, !E.main && E[N] && (E.main = E[N]), !E.hasOwnProperty("main"))
      throw new Error(pl(11, z ? ` (${z})` : "", N));
    if (typeof E.main != "string")
      throw new Error(pl(12, z ? ` (${z})` : "", JSON.stringify(E.main)));
    return yy(E, "light", Y, o), yy(E, "dark", D, o), E.contrastText || (E.contrastText = b(E.main)), E;
  };
  let A;
  return r === "light" ? A = P0() : r === "dark" && (A = W0()), Pt({
    // A collection of common colors.
    common: {
      ...Ai
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: r,
    // The colors used to represent primary interface elements for a user.
    primary: T({
      color: f,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: T({
      color: d,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: T({
      color: h,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: T({
      color: v,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: T({
      color: m,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: T({
      color: g,
      name: "success"
    }),
    // The grey colors.
    grey: gC,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: i,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: b,
    // Generate a rich color object.
    augmentColor: T,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: o,
    // The light and dark mode object.
    ...A
  }, s);
}
function TC(n) {
  const r = {};
  return Object.entries(n).forEach((o) => {
    const [s, f] = o;
    typeof f == "object" && (r[s] = `${f.fontStyle ? `${f.fontStyle} ` : ""}${f.fontVariant ? `${f.fontVariant} ` : ""}${f.fontWeight ? `${f.fontWeight} ` : ""}${f.fontStretch ? `${f.fontStretch} ` : ""}${f.fontSize || ""}${f.lineHeight ? `/${f.lineHeight} ` : ""}${f.fontFamily || ""}`);
  }), r;
}
function RC(n, r) {
  return {
    toolbar: {
      minHeight: 56,
      [n.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [n.up("sm")]: {
        minHeight: 64
      }
    },
    ...r
  };
}
function AC(n) {
  return Math.round(n * 1e5) / 1e5;
}
const vy = {
  textTransform: "uppercase"
}, by = '"Roboto", "Helvetica", "Arial", sans-serif';
function I0(n, r) {
  const {
    fontFamily: i = by,
    // The default font size of the Material Specification.
    fontSize: o = 14,
    // px
    fontWeightLight: s = 300,
    fontWeightRegular: f = 400,
    fontWeightMedium: d = 500,
    fontWeightBold: h = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: m = 16,
    // Apply the CSS properties to all the variants.
    allVariants: g,
    pxToRem: v,
    ...b
  } = typeof r == "function" ? r(n) : r, T = o / 14, A = v || ((z) => `${z / m * T}rem`), R = (z, N, Y, D, U) => ({
    fontFamily: i,
    fontWeight: z,
    fontSize: A(N),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: Y,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...i === by ? {
      letterSpacing: `${AC(D / N)}em`
    } : {},
    ...U,
    ...g
  }), E = {
    h1: R(s, 96, 1.167, -1.5),
    h2: R(s, 60, 1.2, -0.5),
    h3: R(f, 48, 1.167, 0),
    h4: R(f, 34, 1.235, 0.25),
    h5: R(f, 24, 1.334, 0),
    h6: R(d, 20, 1.6, 0.15),
    subtitle1: R(f, 16, 1.75, 0.15),
    subtitle2: R(d, 14, 1.57, 0.1),
    body1: R(f, 16, 1.5, 0.15),
    body2: R(f, 14, 1.43, 0.15),
    button: R(d, 14, 1.75, 0.4, vy),
    caption: R(f, 12, 1.66, 0.4),
    overline: R(f, 12, 2.66, 1, vy),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return Pt({
    htmlFontSize: m,
    pxToRem: A,
    fontFamily: i,
    fontSize: o,
    fontWeightLight: s,
    fontWeightRegular: f,
    fontWeightMedium: d,
    fontWeightBold: h,
    ...E
  }, b, {
    clone: !1
    // No need to clone deep
  });
}
const OC = 0.2, MC = 0.14, zC = 0.12;
function Ke(...n) {
  return [`${n[0]}px ${n[1]}px ${n[2]}px ${n[3]}px rgba(0,0,0,${OC})`, `${n[4]}px ${n[5]}px ${n[6]}px ${n[7]}px rgba(0,0,0,${MC})`, `${n[8]}px ${n[9]}px ${n[10]}px ${n[11]}px rgba(0,0,0,${zC})`].join(",");
}
const wC = ["none", Ke(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), Ke(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), Ke(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), Ke(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), Ke(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), Ke(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), Ke(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), Ke(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), Ke(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), Ke(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), Ke(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), Ke(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), Ke(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), Ke(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), Ke(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), Ke(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), Ke(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), Ke(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), Ke(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), Ke(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), Ke(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), Ke(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), Ke(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), Ke(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], _C = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, NC = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Sy(n) {
  return `${Math.round(n)}ms`;
}
function DC(n) {
  if (!n)
    return 0;
  const r = n / 36;
  return Math.min(Math.round((4 + 15 * r ** 0.25 + r / 5) * 10), 3e3);
}
function BC(n) {
  const r = {
    ..._C,
    ...n.easing
  }, i = {
    ...NC,
    ...n.duration
  };
  return {
    getAutoHeightDuration: DC,
    create: (s = ["all"], f = {}) => {
      const {
        duration: d = i.standard,
        easing: h = r.easeInOut,
        delay: m = 0,
        ...g
      } = f;
      return (Array.isArray(s) ? s : [s]).map((v) => `${v} ${typeof d == "string" ? d : Sy(d)} ${h} ${typeof m == "string" ? m : Sy(m)}`).join(",");
    },
    ...n,
    easing: r,
    duration: i
  };
}
const jC = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function UC(n) {
  return _n(n) || typeof n > "u" || typeof n == "string" || typeof n == "boolean" || typeof n == "number" || Array.isArray(n);
}
function ev(n = {}) {
  const r = {
    ...n
  };
  function i(o) {
    const s = Object.entries(o);
    for (let f = 0; f < s.length; f++) {
      const [d, h] = s[f];
      !UC(h) || d.startsWith("unstable_") ? delete o[d] : _n(h) && (o[d] = {
        ...h
      }, i(o[d]));
    }
  }
  return i(r), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(r, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function Uf(n = {}, ...r) {
  const {
    breakpoints: i,
    mixins: o = {},
    spacing: s,
    palette: f = {},
    transitions: d = {},
    typography: h = {},
    shape: m,
    ...g
  } = n;
  if (n.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  n.generateThemeVars === void 0)
    throw new Error(pl(20));
  const v = Cd(f), b = hd(n);
  let T = Pt(b, {
    mixins: RC(b.breakpoints, o),
    palette: v,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: wC.slice(),
    typography: I0(v, h),
    transitions: BC(d),
    zIndex: {
      ...jC
    }
  });
  return T = Pt(T, g), T = r.reduce((A, R) => Pt(A, R), T), T.unstable_sxConfig = {
    ...Li,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, T.unstable_sx = function(R) {
    return Ha({
      sx: R,
      theme: this
    });
  }, T.toRuntimeSource = ev, T;
}
function Lf(n) {
  let r;
  return n < 1 ? r = 5.11916 * n ** 2 : r = 4.5 * Math.log(n + 1) + 2, Math.round(r * 10) / 1e3;
}
const LC = [...Array(25)].map((n, r) => {
  if (r === 0)
    return "none";
  const i = Lf(r);
  return `linear-gradient(rgba(255 255 255 / ${i}), rgba(255 255 255 / ${i}))`;
});
function tv(n) {
  return {
    inputPlaceholder: n === "dark" ? 0.5 : 0.42,
    inputUnderline: n === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: n === "dark" ? 0.2 : 0.12,
    switchTrack: n === "dark" ? 0.3 : 0.38
  };
}
function nv(n) {
  return n === "dark" ? LC : [];
}
function HC(n) {
  const {
    palette: r = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: i,
    overlays: o,
    ...s
  } = n, f = Cd(r);
  return {
    palette: f,
    opacity: {
      ...tv(f.mode),
      ...i
    },
    overlays: o || nv(f.mode),
    ...s
  };
}
function kC(n) {
  var r;
  return !!n[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!n[0].match(/sxConfig$/) || // ends with sxConfig
  n[0] === "palette" && !!((r = n[1]) != null && r.match(/(mode|contrastThreshold|tonalOffset)/));
}
const $C = (n) => [...[...Array(25)].map((r, i) => `--${n ? `${n}-` : ""}overlays-${i}`), `--${n ? `${n}-` : ""}palette-AppBar-darkBg`, `--${n ? `${n}-` : ""}palette-AppBar-darkColor`], YC = (n) => (r, i) => {
  const o = n.rootSelector || ":root", s = n.colorSchemeSelector;
  let f = s;
  if (s === "class" && (f = ".%s"), s === "data" && (f = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (f = `[${s}="%s"]`), n.defaultColorScheme === r) {
    if (r === "dark") {
      const d = {};
      return $C(n.cssVarPrefix).forEach((h) => {
        d[h] = i[h], delete i[h];
      }), f === "media" ? {
        [o]: i,
        "@media (prefers-color-scheme: dark)": {
          [o]: d
        }
      } : f ? {
        [f.replace("%s", r)]: d,
        [`${o}, ${f.replace("%s", r)}`]: i
      } : {
        [o]: {
          ...i,
          ...d
        }
      };
    }
    if (f && f !== "media")
      return `${o}, ${f.replace("%s", String(r))}`;
  } else if (r) {
    if (f === "media")
      return {
        [`@media (prefers-color-scheme: ${String(r)})`]: {
          [o]: i
        }
      };
    if (f)
      return f.replace("%s", String(r));
  }
  return o;
};
function qC(n, r) {
  r.forEach((i) => {
    n[i] || (n[i] = {});
  });
}
function Q(n, r, i) {
  !n[r] && i && (n[r] = i);
}
function yi(n) {
  return typeof n != "string" || !n.startsWith("hsl") ? n : q0(n);
}
function aa(n, r) {
  `${r}Channel` in n || (n[`${r}Channel`] = gi(yi(n[r])));
}
function GC(n) {
  return typeof n == "number" ? `${n}px` : typeof n == "string" || typeof n == "function" || Array.isArray(n) ? n : "8px";
}
const Mn = (n) => {
  try {
    return n();
  } catch {
  }
}, VC = (n = "mui") => fC(n);
function xf(n, r, i, o) {
  if (!r)
    return;
  r = r === !0 ? {} : r;
  const s = o === "dark" ? "dark" : "light";
  if (!i) {
    n[o] = HC({
      ...r,
      palette: {
        mode: s,
        ...r == null ? void 0 : r.palette
      }
    });
    return;
  }
  const {
    palette: f,
    ...d
  } = Uf({
    ...i,
    palette: {
      mode: s,
      ...r == null ? void 0 : r.palette
    }
  });
  return n[o] = {
    ...r,
    palette: f,
    opacity: {
      ...tv(s),
      ...r == null ? void 0 : r.opacity
    },
    overlays: (r == null ? void 0 : r.overlays) || nv(s)
  }, d;
}
function XC(n = {}, ...r) {
  const {
    colorSchemes: i = {
      light: !0
    },
    defaultColorScheme: o,
    disableCssColorScheme: s = !1,
    cssVarPrefix: f = "mui",
    shouldSkipGeneratingVar: d = kC,
    colorSchemeSelector: h = i.light && i.dark ? "media" : void 0,
    rootSelector: m = ":root",
    ...g
  } = n, v = Object.keys(i)[0], b = o || (i.light && v !== "light" ? "light" : v), T = VC(f), {
    [b]: A,
    light: R,
    dark: E,
    ...z
  } = i, N = {
    ...z
  };
  let Y = A;
  if ((b === "dark" && !("dark" in i) || b === "light" && !("light" in i)) && (Y = !0), !Y)
    throw new Error(pl(21, b));
  const D = xf(N, Y, g, b);
  R && !N.light && xf(N, R, void 0, "light"), E && !N.dark && xf(N, E, void 0, "dark");
  let U = {
    defaultColorScheme: b,
    ...D,
    cssVarPrefix: f,
    colorSchemeSelector: h,
    rootSelector: m,
    getCssVar: T,
    colorSchemes: N,
    font: {
      ...TC(D.typography),
      ...D.font
    },
    spacing: GC(g.spacing)
  };
  Object.keys(U.colorSchemes).forEach((P) => {
    const S = U.colorSchemes[P].palette, K = (te) => {
      const ae = te.split("-"), ie = ae[1], le = ae[2];
      return T(te, S[ie][le]);
    };
    if (S.mode === "light" && (Q(S.common, "background", "#fff"), Q(S.common, "onBackground", "#000")), S.mode === "dark" && (Q(S.common, "background", "#000"), Q(S.common, "onBackground", "#fff")), qC(S, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), S.mode === "light") {
      Q(S.Alert, "errorColor", Ye(S.error.light, 0.6)), Q(S.Alert, "infoColor", Ye(S.info.light, 0.6)), Q(S.Alert, "successColor", Ye(S.success.light, 0.6)), Q(S.Alert, "warningColor", Ye(S.warning.light, 0.6)), Q(S.Alert, "errorFilledBg", K("palette-error-main")), Q(S.Alert, "infoFilledBg", K("palette-info-main")), Q(S.Alert, "successFilledBg", K("palette-success-main")), Q(S.Alert, "warningFilledBg", K("palette-warning-main")), Q(S.Alert, "errorFilledColor", Mn(() => S.getContrastText(S.error.main))), Q(S.Alert, "infoFilledColor", Mn(() => S.getContrastText(S.info.main))), Q(S.Alert, "successFilledColor", Mn(() => S.getContrastText(S.success.main))), Q(S.Alert, "warningFilledColor", Mn(() => S.getContrastText(S.warning.main))), Q(S.Alert, "errorStandardBg", qe(S.error.light, 0.9)), Q(S.Alert, "infoStandardBg", qe(S.info.light, 0.9)), Q(S.Alert, "successStandardBg", qe(S.success.light, 0.9)), Q(S.Alert, "warningStandardBg", qe(S.warning.light, 0.9)), Q(S.Alert, "errorIconColor", K("palette-error-main")), Q(S.Alert, "infoIconColor", K("palette-info-main")), Q(S.Alert, "successIconColor", K("palette-success-main")), Q(S.Alert, "warningIconColor", K("palette-warning-main")), Q(S.AppBar, "defaultBg", K("palette-grey-100")), Q(S.Avatar, "defaultBg", K("palette-grey-400")), Q(S.Button, "inheritContainedBg", K("palette-grey-300")), Q(S.Button, "inheritContainedHoverBg", K("palette-grey-A100")), Q(S.Chip, "defaultBorder", K("palette-grey-400")), Q(S.Chip, "defaultAvatarColor", K("palette-grey-700")), Q(S.Chip, "defaultIconColor", K("palette-grey-700")), Q(S.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), Q(S.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), Q(S.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), Q(S.LinearProgress, "primaryBg", qe(S.primary.main, 0.62)), Q(S.LinearProgress, "secondaryBg", qe(S.secondary.main, 0.62)), Q(S.LinearProgress, "errorBg", qe(S.error.main, 0.62)), Q(S.LinearProgress, "infoBg", qe(S.info.main, 0.62)), Q(S.LinearProgress, "successBg", qe(S.success.main, 0.62)), Q(S.LinearProgress, "warningBg", qe(S.warning.main, 0.62)), Q(S.Skeleton, "bg", `rgba(${K("palette-text-primaryChannel")} / 0.11)`), Q(S.Slider, "primaryTrack", qe(S.primary.main, 0.62)), Q(S.Slider, "secondaryTrack", qe(S.secondary.main, 0.62)), Q(S.Slider, "errorTrack", qe(S.error.main, 0.62)), Q(S.Slider, "infoTrack", qe(S.info.main, 0.62)), Q(S.Slider, "successTrack", qe(S.success.main, 0.62)), Q(S.Slider, "warningTrack", qe(S.warning.main, 0.62));
      const te = uu(S.background.default, 0.8);
      Q(S.SnackbarContent, "bg", te), Q(S.SnackbarContent, "color", Mn(() => S.getContrastText(te))), Q(S.SpeedDialAction, "fabHoverBg", uu(S.background.paper, 0.15)), Q(S.StepConnector, "border", K("palette-grey-400")), Q(S.StepContent, "border", K("palette-grey-400")), Q(S.Switch, "defaultColor", K("palette-common-white")), Q(S.Switch, "defaultDisabledColor", K("palette-grey-100")), Q(S.Switch, "primaryDisabledColor", qe(S.primary.main, 0.62)), Q(S.Switch, "secondaryDisabledColor", qe(S.secondary.main, 0.62)), Q(S.Switch, "errorDisabledColor", qe(S.error.main, 0.62)), Q(S.Switch, "infoDisabledColor", qe(S.info.main, 0.62)), Q(S.Switch, "successDisabledColor", qe(S.success.main, 0.62)), Q(S.Switch, "warningDisabledColor", qe(S.warning.main, 0.62)), Q(S.TableCell, "border", qe(ou(S.divider, 1), 0.88)), Q(S.Tooltip, "bg", ou(S.grey[700], 0.92));
    }
    if (S.mode === "dark") {
      Q(S.Alert, "errorColor", qe(S.error.light, 0.6)), Q(S.Alert, "infoColor", qe(S.info.light, 0.6)), Q(S.Alert, "successColor", qe(S.success.light, 0.6)), Q(S.Alert, "warningColor", qe(S.warning.light, 0.6)), Q(S.Alert, "errorFilledBg", K("palette-error-dark")), Q(S.Alert, "infoFilledBg", K("palette-info-dark")), Q(S.Alert, "successFilledBg", K("palette-success-dark")), Q(S.Alert, "warningFilledBg", K("palette-warning-dark")), Q(S.Alert, "errorFilledColor", Mn(() => S.getContrastText(S.error.dark))), Q(S.Alert, "infoFilledColor", Mn(() => S.getContrastText(S.info.dark))), Q(S.Alert, "successFilledColor", Mn(() => S.getContrastText(S.success.dark))), Q(S.Alert, "warningFilledColor", Mn(() => S.getContrastText(S.warning.dark))), Q(S.Alert, "errorStandardBg", Ye(S.error.light, 0.9)), Q(S.Alert, "infoStandardBg", Ye(S.info.light, 0.9)), Q(S.Alert, "successStandardBg", Ye(S.success.light, 0.9)), Q(S.Alert, "warningStandardBg", Ye(S.warning.light, 0.9)), Q(S.Alert, "errorIconColor", K("palette-error-main")), Q(S.Alert, "infoIconColor", K("palette-info-main")), Q(S.Alert, "successIconColor", K("palette-success-main")), Q(S.Alert, "warningIconColor", K("palette-warning-main")), Q(S.AppBar, "defaultBg", K("palette-grey-900")), Q(S.AppBar, "darkBg", K("palette-background-paper")), Q(S.AppBar, "darkColor", K("palette-text-primary")), Q(S.Avatar, "defaultBg", K("palette-grey-600")), Q(S.Button, "inheritContainedBg", K("palette-grey-800")), Q(S.Button, "inheritContainedHoverBg", K("palette-grey-700")), Q(S.Chip, "defaultBorder", K("palette-grey-700")), Q(S.Chip, "defaultAvatarColor", K("palette-grey-300")), Q(S.Chip, "defaultIconColor", K("palette-grey-300")), Q(S.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), Q(S.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), Q(S.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), Q(S.LinearProgress, "primaryBg", Ye(S.primary.main, 0.5)), Q(S.LinearProgress, "secondaryBg", Ye(S.secondary.main, 0.5)), Q(S.LinearProgress, "errorBg", Ye(S.error.main, 0.5)), Q(S.LinearProgress, "infoBg", Ye(S.info.main, 0.5)), Q(S.LinearProgress, "successBg", Ye(S.success.main, 0.5)), Q(S.LinearProgress, "warningBg", Ye(S.warning.main, 0.5)), Q(S.Skeleton, "bg", `rgba(${K("palette-text-primaryChannel")} / 0.13)`), Q(S.Slider, "primaryTrack", Ye(S.primary.main, 0.5)), Q(S.Slider, "secondaryTrack", Ye(S.secondary.main, 0.5)), Q(S.Slider, "errorTrack", Ye(S.error.main, 0.5)), Q(S.Slider, "infoTrack", Ye(S.info.main, 0.5)), Q(S.Slider, "successTrack", Ye(S.success.main, 0.5)), Q(S.Slider, "warningTrack", Ye(S.warning.main, 0.5));
      const te = uu(S.background.default, 0.98);
      Q(S.SnackbarContent, "bg", te), Q(S.SnackbarContent, "color", Mn(() => S.getContrastText(te))), Q(S.SpeedDialAction, "fabHoverBg", uu(S.background.paper, 0.15)), Q(S.StepConnector, "border", K("palette-grey-600")), Q(S.StepContent, "border", K("palette-grey-600")), Q(S.Switch, "defaultColor", K("palette-grey-300")), Q(S.Switch, "defaultDisabledColor", K("palette-grey-600")), Q(S.Switch, "primaryDisabledColor", Ye(S.primary.main, 0.55)), Q(S.Switch, "secondaryDisabledColor", Ye(S.secondary.main, 0.55)), Q(S.Switch, "errorDisabledColor", Ye(S.error.main, 0.55)), Q(S.Switch, "infoDisabledColor", Ye(S.info.main, 0.55)), Q(S.Switch, "successDisabledColor", Ye(S.success.main, 0.55)), Q(S.Switch, "warningDisabledColor", Ye(S.warning.main, 0.55)), Q(S.TableCell, "border", Ye(ou(S.divider, 1), 0.68)), Q(S.Tooltip, "bg", ou(S.grey[700], 0.92));
    }
    aa(S.background, "default"), aa(S.background, "paper"), aa(S.common, "background"), aa(S.common, "onBackground"), aa(S, "divider"), Object.keys(S).forEach((te) => {
      const ae = S[te];
      te !== "tonalOffset" && ae && typeof ae == "object" && (ae.main && Q(S[te], "mainChannel", gi(yi(ae.main))), ae.light && Q(S[te], "lightChannel", gi(yi(ae.light))), ae.dark && Q(S[te], "darkChannel", gi(yi(ae.dark))), ae.contrastText && Q(S[te], "contrastTextChannel", gi(yi(ae.contrastText))), te === "text" && (aa(S[te], "primary"), aa(S[te], "secondary")), te === "action" && (ae.active && aa(S[te], "active"), ae.selected && aa(S[te], "selected")));
    });
  }), U = r.reduce((P, S) => Pt(P, S), U);
  const _ = {
    prefix: f,
    disableCssColorScheme: s,
    shouldSkipGeneratingVar: d,
    getSelector: YC(U)
  }, {
    vars: V,
    generateThemeVars: $,
    generateStyleSheets: W
  } = pC(U, _);
  return U.vars = V, Object.entries(U.colorSchemes[U.defaultColorScheme]).forEach(([P, S]) => {
    U[P] = S;
  }), U.generateThemeVars = $, U.generateStyleSheets = W, U.generateSpacing = function() {
    return fd(g.spacing, cd(this));
  }, U.getColorSchemeSelector = mC(h), U.spacing = U.generateSpacing(), U.shouldSkipGeneratingVar = d, U.unstable_sxConfig = {
    ...Li,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, U.unstable_sx = function(S) {
    return Ha({
      sx: S,
      theme: this
    });
  }, U.toRuntimeSource = ev, U;
}
function xy(n, r, i) {
  n.colorSchemes && i && (n.colorSchemes[r] = {
    ...i !== !0 && i,
    palette: Cd({
      ...i === !0 ? {} : i.palette,
      mode: r
    })
    // cast type to skip module augmentation test
  });
}
function Oi(n = {}, ...r) {
  const {
    palette: i,
    cssVariables: o = !1,
    colorSchemes: s = i ? void 0 : {
      light: !0
    },
    defaultColorScheme: f = i == null ? void 0 : i.mode,
    ...d
  } = n, h = f || "light", m = s == null ? void 0 : s[h], g = {
    ...s,
    ...i ? {
      [h]: {
        ...typeof m != "boolean" && m,
        palette: i
      }
    } : void 0
  };
  if (o === !1) {
    if (!("colorSchemes" in n))
      return Uf(n, ...r);
    let v = i;
    "palette" in n || g[h] && (g[h] !== !0 ? v = g[h].palette : h === "dark" && (v = {
      mode: "dark"
    }));
    const b = Uf({
      ...n,
      palette: v
    }, ...r);
    return b.defaultColorScheme = h, b.colorSchemes = g, b.palette.mode === "light" && (b.colorSchemes.light = {
      ...g.light !== !0 && g.light,
      palette: b.palette
    }, xy(b, "dark", g.dark)), b.palette.mode === "dark" && (b.colorSchemes.dark = {
      ...g.dark !== !0 && g.dark,
      palette: b.palette
    }, xy(b, "light", g.light)), b;
  }
  return !i && !("light" in g) && h === "light" && (g.light = !0), XC({
    ...d,
    colorSchemes: g,
    defaultColorScheme: h,
    ...typeof o != "boolean" && o
  }, ...r);
}
const av = Oi();
function Hi() {
  const n = pd(av);
  return n[Bn] || n;
}
function QC(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
const Xu = (n) => QC(n) && n !== "classes", Ge = x2({
  themeId: Bn,
  defaultTheme: av,
  rootShouldForwardProp: Xu
});
function KC({
  theme: n,
  ...r
}) {
  const i = Bn in n ? n[Bn] : void 0;
  return /* @__PURE__ */ O.jsx(J0, {
    ...r,
    themeId: i ? Bn : void 0,
    theme: i || n
  });
}
const su = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
}, {
  CssVarsProvider: ZC
} = cC({
  themeId: Bn,
  // @ts-ignore ignore module augmentation tests
  theme: () => Oi({
    cssVariables: !0
  }),
  colorSchemeStorageKey: su.colorSchemeStorageKey,
  modeStorageKey: su.modeStorageKey,
  defaultColorScheme: {
    light: su.defaultLightColorScheme,
    dark: su.defaultDarkColorScheme
  },
  resolveTheme: (n) => {
    const r = {
      ...n,
      typography: I0(n.palette, n.typography)
    };
    return r.unstable_sx = function(o) {
      return Ha({
        sx: o,
        theme: this
      });
    }, r;
  }
}), JC = ZC;
function FC({
  theme: n,
  ...r
}) {
  const i = x.useMemo(() => {
    if (typeof n == "function")
      return n;
    const o = Bn in n ? n[Bn] : n;
    return "colorSchemes" in o ? null : "vars" in o ? n : {
      ...n,
      vars: null
    };
  }, [n]);
  return i ? /* @__PURE__ */ O.jsx(KC, {
    theme: i,
    ...r
  }) : /* @__PURE__ */ O.jsx(JC, {
    theme: n,
    ...r
  });
}
var Ef = { exports: {} }, mi = {}, Cf = { exports: {} }, Tf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ey;
function PC() {
  return Ey || (Ey = 1, (function(n) {
    function r(B, J) {
      var ee = B.length;
      B.push(J);
      e: for (; 0 < ee; ) {
        var re = ee - 1 >>> 1, me = B[re];
        if (0 < s(me, J))
          B[re] = J, B[ee] = me, ee = re;
        else break e;
      }
    }
    function i(B) {
      return B.length === 0 ? null : B[0];
    }
    function o(B) {
      if (B.length === 0) return null;
      var J = B[0], ee = B.pop();
      if (ee !== J) {
        B[0] = ee;
        e: for (var re = 0, me = B.length, C = me >>> 1; re < C; ) {
          var q = 2 * (re + 1) - 1, I = B[q], ne = q + 1, ce = B[ne];
          if (0 > s(I, ee))
            ne < me && 0 > s(ce, I) ? (B[re] = ce, B[ne] = ee, re = ne) : (B[re] = I, B[q] = ee, re = q);
          else if (ne < me && 0 > s(ce, ee))
            B[re] = ce, B[ne] = ee, re = ne;
          else break e;
        }
      }
      return J;
    }
    function s(B, J) {
      var ee = B.sortIndex - J.sortIndex;
      return ee !== 0 ? ee : B.id - J.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      n.unstable_now = function() {
        return d.now() - h;
      };
    }
    var m = [], g = [], v = 1, b = null, T = 3, A = !1, R = !1, E = !1, z = !1, N = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function U(B) {
      for (var J = i(g); J !== null; ) {
        if (J.callback === null) o(g);
        else if (J.startTime <= B)
          o(g), J.sortIndex = J.expirationTime, r(m, J);
        else break;
        J = i(g);
      }
    }
    function _(B) {
      if (E = !1, U(B), !R)
        if (i(m) !== null)
          R = !0, V || (V = !0, te());
        else {
          var J = i(g);
          J !== null && le(_, J.startTime - B);
        }
    }
    var V = !1, $ = -1, W = 5, P = -1;
    function S() {
      return z ? !0 : !(n.unstable_now() - P < W);
    }
    function K() {
      if (z = !1, V) {
        var B = n.unstable_now();
        P = B;
        var J = !0;
        try {
          e: {
            R = !1, E && (E = !1, Y($), $ = -1), A = !0;
            var ee = T;
            try {
              t: {
                for (U(B), b = i(m); b !== null && !(b.expirationTime > B && S()); ) {
                  var re = b.callback;
                  if (typeof re == "function") {
                    b.callback = null, T = b.priorityLevel;
                    var me = re(
                      b.expirationTime <= B
                    );
                    if (B = n.unstable_now(), typeof me == "function") {
                      b.callback = me, U(B), J = !0;
                      break t;
                    }
                    b === i(m) && o(m), U(B);
                  } else o(m);
                  b = i(m);
                }
                if (b !== null) J = !0;
                else {
                  var C = i(g);
                  C !== null && le(
                    _,
                    C.startTime - B
                  ), J = !1;
                }
              }
              break e;
            } finally {
              b = null, T = ee, A = !1;
            }
            J = void 0;
          }
        } finally {
          J ? te() : V = !1;
        }
      }
    }
    var te;
    if (typeof D == "function")
      te = function() {
        D(K);
      };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), ie = ae.port2;
      ae.port1.onmessage = K, te = function() {
        ie.postMessage(null);
      };
    } else
      te = function() {
        N(K, 0);
      };
    function le(B, J) {
      $ = N(function() {
        B(n.unstable_now());
      }, J);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, n.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < B ? Math.floor(1e3 / B) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, n.unstable_next = function(B) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = T;
      }
      var ee = T;
      T = J;
      try {
        return B();
      } finally {
        T = ee;
      }
    }, n.unstable_requestPaint = function() {
      z = !0;
    }, n.unstable_runWithPriority = function(B, J) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var ee = T;
      T = B;
      try {
        return J();
      } finally {
        T = ee;
      }
    }, n.unstable_scheduleCallback = function(B, J, ee) {
      var re = n.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? re + ee : re) : ee = re, B) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = ee + me, B = {
        id: v++,
        callback: J,
        priorityLevel: B,
        startTime: ee,
        expirationTime: me,
        sortIndex: -1
      }, ee > re ? (B.sortIndex = ee, r(g, B), i(m) === null && B === i(g) && (E ? (Y($), $ = -1) : E = !0, le(_, ee - re))) : (B.sortIndex = me, r(m, B), R || A || (R = !0, V || (V = !0, te()))), B;
    }, n.unstable_shouldYield = S, n.unstable_wrapCallback = function(B) {
      var J = T;
      return function() {
        var ee = T;
        T = J;
        try {
          return B.apply(this, arguments);
        } finally {
          T = ee;
        }
      };
    };
  })(Tf)), Tf;
}
var Cy;
function WC() {
  return Cy || (Cy = 1, Cf.exports = PC()), Cf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ty;
function IC() {
  if (Ty) return mi;
  Ty = 1;
  var n = WC(), r = Xf(), i = d0();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (l = u.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === a) return m(u), e;
          if (c === l) return m(u), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = u, l = c;
      else {
        for (var p = !1, y = u.child; y; ) {
          if (y === a) {
            p = !0, a = u, l = c;
            break;
          }
          if (y === l) {
            p = !0, l = u, a = c;
            break;
          }
          y = y.sibling;
        }
        if (!p) {
          for (y = c.child; y; ) {
            if (y === a) {
              p = !0, a = c, l = u;
              break;
            }
            if (y === l) {
              p = !0, l = c, a = u;
              break;
            }
            y = y.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function v(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = v(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var b = Object.assign, T = Symbol.for("react.element"), A = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), z = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), Y = Symbol.for("react.consumer"), D = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), V = Symbol.for("react.suspense_list"), $ = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), P = Symbol.for("react.activity"), S = Symbol.for("react.memo_cache_sentinel"), K = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object" ? null : (e = K && e[K] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ae = Symbol.for("react.client.reference");
  function ie(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ae ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case E:
        return "Fragment";
      case N:
        return "Profiler";
      case z:
        return "StrictMode";
      case _:
        return "Suspense";
      case V:
        return "SuspenseList";
      case P:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case R:
          return "Portal";
        case D:
          return e.displayName || "Context";
        case Y:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case $:
          return t = e.displayName || null, t !== null ? t : ie(e.type) || "Memo";
        case W:
          t = e._payload, e = e._init;
          try {
            return ie(e(t));
          } catch {
          }
      }
    return null;
  }
  var le = Array.isArray, B = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, J = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, re = [], me = -1;
  function C(e) {
    return { current: e };
  }
  function q(e) {
    0 > me || (e.current = re[me], re[me] = null, me--);
  }
  function I(e, t) {
    me++, re[me] = e.current, e.current = t;
  }
  var ne = C(null), ce = C(null), de = C(null), Se = C(null);
  function Je(e, t) {
    switch (I(de, t), I(ce, e), I(ne, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Qm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Qm(t), e = Km(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    q(ne), I(ne, e);
  }
  function ke() {
    q(ne), q(ce), q(de);
  }
  function yn(e) {
    e.memoizedState !== null && I(Se, e);
    var t = ne.current, a = Km(t, e.type);
    t !== a && (I(ce, e), I(ne, a));
  }
  function ht(e) {
    ce.current === e && (q(ne), q(ce)), Se.current === e && (q(Se), ii._currentValue = ee);
  }
  var Ht, Ya;
  function Mt(e) {
    if (Ht === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ht = t && t[1] || "", Ya = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ht + e + Ya;
  }
  var qa = !1;
  function ua(e, t) {
    if (!e || qa) return "";
    qa = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (G) {
                  var k = G;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (G) {
                  k = G;
                }
                e.call(F.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                k = G;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (G) {
            if (G && k && typeof G.stack == "string")
              return [G.stack, k.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = l.DetermineComponentFrameRoot(), p = c[0], y = c[1];
      if (p && y) {
        var M = p.split(`
`), H = y.split(`
`);
        for (u = l = 0; l < M.length && !M[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; u < H.length && !H[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (l === M.length || u === H.length)
          for (l = M.length - 1, u = H.length - 1; 1 <= l && 0 <= u && M[l] !== H[u]; )
            u--;
        for (; 1 <= l && 0 <= u; l--, u--)
          if (M[l] !== H[u]) {
            if (l !== 1 || u !== 1)
              do
                if (l--, u--, 0 > u || M[l] !== H[u]) {
                  var X = `
` + M[l].replace(" at new ", " at ");
                  return e.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", e.displayName)), X;
                }
              while (1 <= l && 0 <= u);
            break;
          }
      }
    } finally {
      qa = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Mt(a) : "";
  }
  function Cn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Mt(e.type);
      case 16:
        return Mt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Mt("Suspense Fallback") : Mt("Suspense");
      case 19:
        return Mt("SuspenseList");
      case 0:
      case 15:
        return ua(e.type, !1);
      case 11:
        return ua(e.type.render, !1);
      case 1:
        return ua(e.type, !0);
      case 31:
        return Mt("Activity");
      default:
        return "";
    }
  }
  function et(e) {
    try {
      var t = "", a = null;
      do
        t += Cn(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var vn = Object.prototype.hasOwnProperty, en = n.unstable_scheduleCallback, Ga = n.unstable_cancelCallback, ge = n.unstable_shouldYield, ki = n.unstable_requestPaint, St = n.unstable_now, $i = n.unstable_getCurrentPriorityLevel, yr = n.unstable_ImmediatePriority, vr = n.unstable_UserBlockingPriority, lt = n.unstable_NormalPriority, xt = n.unstable_LowPriority, Et = n.unstable_IdlePriority, Va = n.log, kt = n.unstable_setDisableYieldValue, Rt = null, $t = null;
  function sa(e) {
    if (typeof Va == "function" && kt(e), $t && typeof $t.setStrictMode == "function")
      try {
        $t.setStrictMode(Rt, e);
      } catch {
      }
  }
  var Yt = Math.clz32 ? Math.clz32 : hv, fv = Math.log, dv = Math.LN2;
  function hv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fv(e) / dv | 0) | 0;
  }
  var Yi = 256, qi = 262144, Gi = 4194304;
  function Xa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Vi(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var u = 0, c = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var y = l & 134217727;
    return y !== 0 ? (l = y & ~c, l !== 0 ? u = Xa(l) : (p &= y, p !== 0 ? u = Xa(p) : a || (a = y & ~e, a !== 0 && (u = Xa(a))))) : (y = l & ~c, y !== 0 ? u = Xa(y) : p !== 0 ? u = Xa(p) : a || (a = l & ~e, a !== 0 && (u = Xa(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function br(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function pv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Od() {
    var e = Gi;
    return Gi <<= 1, (Gi & 62914560) === 0 && (Gi = 4194304), e;
  }
  function Ku(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Sr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function mv(e, t, a, l, u, c) {
    var p = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var y = e.entanglements, M = e.expirationTimes, H = e.hiddenUpdates;
    for (a = p & ~a; 0 < a; ) {
      var X = 31 - Yt(a), F = 1 << X;
      y[X] = 0, M[X] = -1;
      var k = H[X];
      if (k !== null)
        for (H[X] = null, X = 0; X < k.length; X++) {
          var G = k[X];
          G !== null && (G.lane &= -536870913);
        }
      a &= ~F;
    }
    l !== 0 && Md(e, l, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(p & ~t));
  }
  function Md(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Yt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function zd(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Yt(a), u = 1 << l;
      u & t | e[l] & t && (e[l] |= t), a &= ~u;
    }
  }
  function wd(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Zu(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Zu(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ju(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _d() {
    var e = J.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : gg(e.type));
  }
  function Nd(e, t) {
    var a = J.p;
    try {
      return J.p = e, t();
    } finally {
      J.p = a;
    }
  }
  var ca = Math.random().toString(36).slice(2), pt = "__reactFiber$" + ca, zt = "__reactProps$" + ca, yl = "__reactContainer$" + ca, Fu = "__reactEvents$" + ca, gv = "__reactListeners$" + ca, yv = "__reactHandles$" + ca, Dd = "__reactResources$" + ca, xr = "__reactMarker$" + ca;
  function Pu(e) {
    delete e[pt], delete e[zt], delete e[Fu], delete e[gv], delete e[yv];
  }
  function vl(e) {
    var t = e[pt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[yl] || a[pt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = eg(e); e !== null; ) {
            if (a = e[pt]) return a;
            e = eg(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function bl(e) {
    if (e = e[pt] || e[yl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Er(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Sl(e) {
    var t = e[Dd];
    return t || (t = e[Dd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ft(e) {
    e[xr] = !0;
  }
  var Bd = /* @__PURE__ */ new Set(), jd = {};
  function Qa(e, t) {
    xl(e, t), xl(e + "Capture", t);
  }
  function xl(e, t) {
    for (jd[e] = t, e = 0; e < t.length; e++)
      Bd.add(t[e]);
  }
  var vv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ud = {}, Ld = {};
  function bv(e) {
    return vn.call(Ld, e) ? !0 : vn.call(Ud, e) ? !1 : vv.test(e) ? Ld[e] = !0 : (Ud[e] = !0, !1);
  }
  function Xi(e, t, a) {
    if (bv(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Qi(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function kn(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + l);
    }
  }
  function tn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Hd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Sv(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var u = l.get, c = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(p) {
          a = "" + p, c.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(p) {
          a = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Wu(e) {
    if (!e._valueTracker) {
      var t = Hd(e) ? "checked" : "value";
      e._valueTracker = Sv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function kd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Hd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Ki(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var xv = /[\n"\\]/g;
  function nn(e) {
    return e.replace(
      xv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Iu(e, t, a, l, u, c, p, y) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + tn(t)) : e.value !== "" + tn(t) && (e.value = "" + tn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? es(e, p, tn(t)) : a != null ? es(e, p, tn(a)) : l != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + tn(y) : e.removeAttribute("name");
  }
  function $d(e, t, a, l, u, c, p, y) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Wu(e);
        return;
      }
      a = a != null ? "" + tn(a) : "", t = t != null ? "" + tn(t) : a, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? u, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = y ? e.checked : !!l, e.defaultChecked = !!l, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), Wu(e);
  }
  function es(e, t, a) {
    t === "number" && Ki(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function El(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        u = t.hasOwnProperty("$" + e[a].value), e[a].selected !== u && (e[a].selected = u), u && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + tn(a), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          e[u].selected = !0, l && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Yd(e, t, a) {
    if (t != null && (t = "" + tn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + tn(a) : "";
  }
  function qd(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (le(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = tn(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Wu(e);
  }
  function Cl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ev = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Gd(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Ev.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Vd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var u in t)
        l = t[u], t.hasOwnProperty(u) && a[u] !== l && Gd(e, u, l);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Gd(e, c, t[c]);
  }
  function ts(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Cv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Zi(e) {
    return Tv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function $n() {
  }
  var ns = null;
  function as(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Tl = null, Rl = null;
  function Xd(e) {
    var t = bl(e);
    if (t && (e = t.stateNode)) {
      var a = e[zt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Iu(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var u = l[zt] || null;
                if (!u) throw Error(o(90));
                Iu(
                  l,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && kd(l);
          }
          break e;
        case "textarea":
          Yd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && El(e, !!a.multiple, t, !1);
      }
    }
  }
  var ls = !1;
  function Qd(e, t, a) {
    if (ls) return e(t, a);
    ls = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (ls = !1, (Tl !== null || Rl !== null) && (Uo(), Tl && (t = Tl, e = Rl, Rl = Tl = null, Xd(t), e)))
        for (t = 0; t < e.length; t++) Xd(e[t]);
    }
  }
  function Cr(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[zt] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, t, typeof a)
      );
    return a;
  }
  var Yn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), rs = !1;
  if (Yn)
    try {
      var Tr = {};
      Object.defineProperty(Tr, "passive", {
        get: function() {
          rs = !0;
        }
      }), window.addEventListener("test", Tr, Tr), window.removeEventListener("test", Tr, Tr);
    } catch {
      rs = !1;
    }
  var fa = null, is = null, Ji = null;
  function Kd() {
    if (Ji) return Ji;
    var e, t = is, a = t.length, l, u = "value" in fa ? fa.value : fa.textContent, c = u.length;
    for (e = 0; e < a && t[e] === u[e]; e++) ;
    var p = a - e;
    for (l = 1; l <= p && t[a - l] === u[c - l]; l++) ;
    return Ji = u.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Fi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Pi() {
    return !0;
  }
  function Zd() {
    return !1;
  }
  function wt(e) {
    function t(a, l, u, c, p) {
      this._reactName = a, this._targetInst = u, this.type = l, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (a = e[y], this[y] = a ? a(c) : c[y]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Pi : Zd, this.isPropagationStopped = Zd, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Pi);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Pi);
      },
      persist: function() {
      },
      isPersistent: Pi
    }), t;
  }
  var Ka = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Wi = wt(Ka), Rr = b({}, Ka, { view: 0, detail: 0 }), Rv = wt(Rr), os, us, Ar, Ii = b({}, Rr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: cs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ar && (Ar && e.type === "mousemove" ? (os = e.screenX - Ar.screenX, us = e.screenY - Ar.screenY) : us = os = 0, Ar = e), os);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : us;
    }
  }), Jd = wt(Ii), Av = b({}, Ii, { dataTransfer: 0 }), Ov = wt(Av), Mv = b({}, Rr, { relatedTarget: 0 }), ss = wt(Mv), zv = b({}, Ka, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wv = wt(zv), _v = b({}, Ka, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Nv = wt(_v), Dv = b({}, Ka, { data: 0 }), Fd = wt(Dv), Bv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, jv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Uv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Lv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Uv[e]) ? !!t[e] : !1;
  }
  function cs() {
    return Lv;
  }
  var Hv = b({}, Rr, {
    key: function(e) {
      if (e.key) {
        var t = Bv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Fi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? jv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cs,
    charCode: function(e) {
      return e.type === "keypress" ? Fi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Fi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), kv = wt(Hv), $v = b({}, Ii, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Pd = wt($v), Yv = b({}, Rr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cs
  }), qv = wt(Yv), Gv = b({}, Ka, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vv = wt(Gv), Xv = b({}, Ii, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qv = wt(Xv), Kv = b({}, Ka, {
    newState: 0,
    oldState: 0
  }), Zv = wt(Kv), Jv = [9, 13, 27, 32], fs = Yn && "CompositionEvent" in window, Or = null;
  Yn && "documentMode" in document && (Or = document.documentMode);
  var Fv = Yn && "TextEvent" in window && !Or, Wd = Yn && (!fs || Or && 8 < Or && 11 >= Or), Id = " ", eh = !1;
  function th(e, t) {
    switch (e) {
      case "keyup":
        return Jv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function nh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Al = !1;
  function Pv(e, t) {
    switch (e) {
      case "compositionend":
        return nh(t);
      case "keypress":
        return t.which !== 32 ? null : (eh = !0, Id);
      case "textInput":
        return e = t.data, e === Id && eh ? null : e;
      default:
        return null;
    }
  }
  function Wv(e, t) {
    if (Al)
      return e === "compositionend" || !fs && th(e, t) ? (e = Kd(), Ji = is = fa = null, Al = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Wd && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Iv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ah(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Iv[e.type] : t === "textarea";
  }
  function lh(e, t, a, l) {
    Tl ? Rl ? Rl.push(l) : Rl = [l] : Tl = l, t = Go(t, "onChange"), 0 < t.length && (a = new Wi(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var Mr = null, zr = null;
  function eb(e) {
    $m(e, 0);
  }
  function eo(e) {
    var t = Er(e);
    if (kd(t)) return e;
  }
  function rh(e, t) {
    if (e === "change") return t;
  }
  var ih = !1;
  if (Yn) {
    var ds;
    if (Yn) {
      var hs = "oninput" in document;
      if (!hs) {
        var oh = document.createElement("div");
        oh.setAttribute("oninput", "return;"), hs = typeof oh.oninput == "function";
      }
      ds = hs;
    } else ds = !1;
    ih = ds && (!document.documentMode || 9 < document.documentMode);
  }
  function uh() {
    Mr && (Mr.detachEvent("onpropertychange", sh), zr = Mr = null);
  }
  function sh(e) {
    if (e.propertyName === "value" && eo(zr)) {
      var t = [];
      lh(
        t,
        zr,
        e,
        as(e)
      ), Qd(eb, t);
    }
  }
  function tb(e, t, a) {
    e === "focusin" ? (uh(), Mr = t, zr = a, Mr.attachEvent("onpropertychange", sh)) : e === "focusout" && uh();
  }
  function nb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return eo(zr);
  }
  function ab(e, t) {
    if (e === "click") return eo(t);
  }
  function lb(e, t) {
    if (e === "input" || e === "change")
      return eo(t);
  }
  function rb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var qt = typeof Object.is == "function" ? Object.is : rb;
  function wr(e, t) {
    if (qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var u = a[l];
      if (!vn.call(t, u) || !qt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function ch(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function fh(e, t) {
    var a = ch(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = ch(a);
    }
  }
  function dh(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? dh(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function hh(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ki(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ki(e.document);
    }
    return t;
  }
  function ps(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var ib = Yn && "documentMode" in document && 11 >= document.documentMode, Ol = null, ms = null, _r = null, gs = !1;
  function ph(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    gs || Ol == null || Ol !== Ki(l) || (l = Ol, "selectionStart" in l && ps(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), _r && wr(_r, l) || (_r = l, l = Go(ms, "onSelect"), 0 < l.length && (t = new Wi(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Ol)));
  }
  function Za(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Ml = {
    animationend: Za("Animation", "AnimationEnd"),
    animationiteration: Za("Animation", "AnimationIteration"),
    animationstart: Za("Animation", "AnimationStart"),
    transitionrun: Za("Transition", "TransitionRun"),
    transitionstart: Za("Transition", "TransitionStart"),
    transitioncancel: Za("Transition", "TransitionCancel"),
    transitionend: Za("Transition", "TransitionEnd")
  }, ys = {}, mh = {};
  Yn && (mh = document.createElement("div").style, "AnimationEvent" in window || (delete Ml.animationend.animation, delete Ml.animationiteration.animation, delete Ml.animationstart.animation), "TransitionEvent" in window || delete Ml.transitionend.transition);
  function Ja(e) {
    if (ys[e]) return ys[e];
    if (!Ml[e]) return e;
    var t = Ml[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in mh)
        return ys[e] = t[a];
    return e;
  }
  var gh = Ja("animationend"), yh = Ja("animationiteration"), vh = Ja("animationstart"), ob = Ja("transitionrun"), ub = Ja("transitionstart"), sb = Ja("transitioncancel"), bh = Ja("transitionend"), Sh = /* @__PURE__ */ new Map(), vs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  vs.push("scrollEnd");
  function bn(e, t) {
    Sh.set(e, t), Qa(t, [e]);
  }
  var to = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, an = [], zl = 0, bs = 0;
  function no() {
    for (var e = zl, t = bs = zl = 0; t < e; ) {
      var a = an[t];
      an[t++] = null;
      var l = an[t];
      an[t++] = null;
      var u = an[t];
      an[t++] = null;
      var c = an[t];
      if (an[t++] = null, l !== null && u !== null) {
        var p = l.pending;
        p === null ? u.next = u : (u.next = p.next, p.next = u), l.pending = u;
      }
      c !== 0 && xh(a, u, c);
    }
  }
  function ao(e, t, a, l) {
    an[zl++] = e, an[zl++] = t, an[zl++] = a, an[zl++] = l, bs |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Ss(e, t, a, l) {
    return ao(e, t, a, l), lo(e);
  }
  function Fa(e, t) {
    return ao(e, null, null, t), lo(e);
  }
  function xh(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= a, l = c.alternate, l !== null && (l.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Yt(a), e = c.hiddenUpdates, l = e[u], l === null ? e[u] = [t] : l.push(t), t.lane = a | 536870912), c) : null;
  }
  function lo(e) {
    if (50 < Ir)
      throw Ir = 0, zc = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var wl = {};
  function cb(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Gt(e, t, a, l) {
    return new cb(e, t, a, l);
  }
  function xs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function qn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Gt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Eh(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ro(e, t, a, l, u, c) {
    var p = 0;
    if (l = e, typeof e == "function") xs(e) && (p = 1);
    else if (typeof e == "string")
      p = m1(
        e,
        a,
        ne.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case P:
          return e = Gt(31, a, t, u), e.elementType = P, e.lanes = c, e;
        case E:
          return Pa(a.children, u, c, t);
        case z:
          p = 8, u |= 24;
          break;
        case N:
          return e = Gt(12, a, t, u | 2), e.elementType = N, e.lanes = c, e;
        case _:
          return e = Gt(13, a, t, u), e.elementType = _, e.lanes = c, e;
        case V:
          return e = Gt(19, a, t, u), e.elementType = V, e.lanes = c, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case D:
                p = 10;
                break e;
              case Y:
                p = 9;
                break e;
              case U:
                p = 11;
                break e;
              case $:
                p = 14;
                break e;
              case W:
                p = 16, l = null;
                break e;
            }
          p = 29, a = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Gt(p, a, t, u), t.elementType = e, t.type = l, t.lanes = c, t;
  }
  function Pa(e, t, a, l) {
    return e = Gt(7, e, l, t), e.lanes = a, e;
  }
  function Es(e, t, a) {
    return e = Gt(6, e, null, t), e.lanes = a, e;
  }
  function Ch(e) {
    var t = Gt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Cs(e, t, a) {
    return t = Gt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Th = /* @__PURE__ */ new WeakMap();
  function ln(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Th.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: et(t)
      }, Th.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: et(t)
    };
  }
  var _l = [], Nl = 0, io = null, Nr = 0, rn = [], on = 0, da = null, Tn = 1, Rn = "";
  function Gn(e, t) {
    _l[Nl++] = Nr, _l[Nl++] = io, io = e, Nr = t;
  }
  function Rh(e, t, a) {
    rn[on++] = Tn, rn[on++] = Rn, rn[on++] = da, da = e;
    var l = Tn;
    e = Rn;
    var u = 32 - Yt(l) - 1;
    l &= ~(1 << u), a += 1;
    var c = 32 - Yt(t) + u;
    if (30 < c) {
      var p = u - u % 5;
      c = (l & (1 << p) - 1).toString(32), l >>= p, u -= p, Tn = 1 << 32 - Yt(t) + u | a << u | l, Rn = c + e;
    } else
      Tn = 1 << c | a << u | l, Rn = e;
  }
  function Ts(e) {
    e.return !== null && (Gn(e, 1), Rh(e, 1, 0));
  }
  function Rs(e) {
    for (; e === io; )
      io = _l[--Nl], _l[Nl] = null, Nr = _l[--Nl], _l[Nl] = null;
    for (; e === da; )
      da = rn[--on], rn[on] = null, Rn = rn[--on], rn[on] = null, Tn = rn[--on], rn[on] = null;
  }
  function Ah(e, t) {
    rn[on++] = Tn, rn[on++] = Rn, rn[on++] = da, Tn = t.id, Rn = t.overflow, da = e;
  }
  var mt = null, Ve = null, Re = !1, ha = null, un = !1, As = Error(o(519));
  function pa(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Dr(ln(t, e)), As;
  }
  function Oh(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[pt] = e, t[zt] = l, a) {
      case "dialog":
        Ee("cancel", t), Ee("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ee("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ti.length; a++)
          Ee(ti[a], t);
        break;
      case "source":
        Ee("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ee("error", t), Ee("load", t);
        break;
      case "details":
        Ee("toggle", t);
        break;
      case "input":
        Ee("invalid", t), $d(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Ee("invalid", t);
        break;
      case "textarea":
        Ee("invalid", t), qd(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || Vm(t.textContent, a) ? (l.popover != null && (Ee("beforetoggle", t), Ee("toggle", t)), l.onScroll != null && Ee("scroll", t), l.onScrollEnd != null && Ee("scrollend", t), l.onClick != null && (t.onclick = $n), t = !0) : t = !1, t || pa(e, !0);
  }
  function Mh(e) {
    for (mt = e.return; mt; )
      switch (mt.tag) {
        case 5:
        case 31:
        case 13:
          un = !1;
          return;
        case 27:
        case 3:
          un = !0;
          return;
        default:
          mt = mt.return;
      }
  }
  function Dl(e) {
    if (e !== mt) return !1;
    if (!Re) return Mh(e), Re = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Vc(e.type, e.memoizedProps)), a = !a), a && Ve && pa(e), Mh(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ve = Im(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ve = Im(e);
    } else
      t === 27 ? (t = Ve, Ma(e.type) ? (e = Jc, Jc = null, Ve = e) : Ve = t) : Ve = mt ? cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Wa() {
    Ve = mt = null, Re = !1;
  }
  function Os() {
    var e = ha;
    return e !== null && (Bt === null ? Bt = e : Bt.push.apply(
      Bt,
      e
    ), ha = null), e;
  }
  function Dr(e) {
    ha === null ? ha = [e] : ha.push(e);
  }
  var Ms = C(null), Ia = null, Vn = null;
  function ma(e, t, a) {
    I(Ms, t._currentValue), t._currentValue = a;
  }
  function Xn(e) {
    e._currentValue = Ms.current, q(Ms);
  }
  function zs(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ws(e, t, a, l) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var p = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var y = c;
          c = u;
          for (var M = 0; M < t.length; M++)
            if (y.context === t[M]) {
              c.lanes |= a, y = c.alternate, y !== null && (y.lanes |= a), zs(
                c.return,
                a,
                e
              ), l || (p = null);
              break e;
            }
          c = y.next;
        }
      } else if (u.tag === 18) {
        if (p = u.return, p === null) throw Error(o(341));
        p.lanes |= a, c = p.alternate, c !== null && (c.lanes |= a), zs(p, a, e), p = null;
      } else p = u.child;
      if (p !== null) p.return = u;
      else
        for (p = u; p !== null; ) {
          if (p === e) {
            p = null;
            break;
          }
          if (u = p.sibling, u !== null) {
            u.return = p.return, p = u;
            break;
          }
          p = p.return;
        }
      u = p;
    }
  }
  function Bl(e, t, a, l) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var p = u.alternate;
        if (p === null) throw Error(o(387));
        if (p = p.memoizedProps, p !== null) {
          var y = u.type;
          qt(u.pendingProps.value, p.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (u === Se.current) {
        if (p = u.alternate, p === null) throw Error(o(387));
        p.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(ii) : e = [ii]);
      }
      u = u.return;
    }
    e !== null && ws(
      t,
      e,
      a,
      l
    ), t.flags |= 262144;
  }
  function oo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!qt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function el(e) {
    Ia = e, Vn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function gt(e) {
    return zh(Ia, e);
  }
  function uo(e, t) {
    return Ia === null && el(e), zh(e, t);
  }
  function zh(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Vn === null) {
      if (e === null) throw Error(o(308));
      Vn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Vn = Vn.next = t;
    return a;
  }
  var fb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, db = n.unstable_scheduleCallback, hb = n.unstable_NormalPriority, rt = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _s() {
    return {
      controller: new fb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Br(e) {
    e.refCount--, e.refCount === 0 && db(hb, function() {
      e.controller.abort();
    });
  }
  var jr = null, Ns = 0, jl = 0, Ul = null;
  function pb(e, t) {
    if (jr === null) {
      var a = jr = [];
      Ns = 0, jl = jc(), Ul = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Ns++, t.then(wh, wh), t;
  }
  function wh() {
    if (--Ns === 0 && jr !== null) {
      Ul !== null && (Ul.status = "fulfilled");
      var e = jr;
      jr = null, jl = 0, Ul = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function mb(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (l.status = "rejected", l.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), l;
  }
  var _h = B.S;
  B.S = function(e, t) {
    pm = St(), typeof t == "object" && t !== null && typeof t.then == "function" && pb(e, t), _h !== null && _h(e, t);
  };
  var tl = C(null);
  function Ds() {
    var e = tl.current;
    return e !== null ? e : $e.pooledCache;
  }
  function so(e, t) {
    t === null ? I(tl, tl.current) : I(tl, t.pool);
  }
  function Nh() {
    var e = Ds();
    return e === null ? null : { parent: rt._currentValue, pool: e };
  }
  var Ll = Error(o(460)), Bs = Error(o(474)), co = Error(o(542)), fo = { then: function() {
  } };
  function Dh(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Bh(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then($n, $n), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Uh(e), e;
      default:
        if (typeof t.status == "string") t.then($n, $n);
        else {
          if (e = $e, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Uh(e), e;
        }
        throw al = t, Ll;
    }
  }
  function nl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (al = a, Ll) : a;
    }
  }
  var al = null;
  function jh() {
    if (al === null) throw Error(o(459));
    var e = al;
    return al = null, e;
  }
  function Uh(e) {
    if (e === Ll || e === co)
      throw Error(o(483));
  }
  var Hl = null, Ur = 0;
  function ho(e) {
    var t = Ur;
    return Ur += 1, Hl === null && (Hl = []), Bh(Hl, e, t);
  }
  function Lr(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function po(e, t) {
    throw t.$$typeof === T ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Lh(e) {
    function t(j, w) {
      if (e) {
        var L = j.deletions;
        L === null ? (j.deletions = [w], j.flags |= 16) : L.push(w);
      }
    }
    function a(j, w) {
      if (!e) return null;
      for (; w !== null; )
        t(j, w), w = w.sibling;
      return null;
    }
    function l(j) {
      for (var w = /* @__PURE__ */ new Map(); j !== null; )
        j.key !== null ? w.set(j.key, j) : w.set(j.index, j), j = j.sibling;
      return w;
    }
    function u(j, w) {
      return j = qn(j, w), j.index = 0, j.sibling = null, j;
    }
    function c(j, w, L) {
      return j.index = L, e ? (L = j.alternate, L !== null ? (L = L.index, L < w ? (j.flags |= 67108866, w) : L) : (j.flags |= 67108866, w)) : (j.flags |= 1048576, w);
    }
    function p(j) {
      return e && j.alternate === null && (j.flags |= 67108866), j;
    }
    function y(j, w, L, Z) {
      return w === null || w.tag !== 6 ? (w = Es(L, j.mode, Z), w.return = j, w) : (w = u(w, L), w.return = j, w);
    }
    function M(j, w, L, Z) {
      var se = L.type;
      return se === E ? X(
        j,
        w,
        L.props.children,
        Z,
        L.key
      ) : w !== null && (w.elementType === se || typeof se == "object" && se !== null && se.$$typeof === W && nl(se) === w.type) ? (w = u(w, L.props), Lr(w, L), w.return = j, w) : (w = ro(
        L.type,
        L.key,
        L.props,
        null,
        j.mode,
        Z
      ), Lr(w, L), w.return = j, w);
    }
    function H(j, w, L, Z) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== L.containerInfo || w.stateNode.implementation !== L.implementation ? (w = Cs(L, j.mode, Z), w.return = j, w) : (w = u(w, L.children || []), w.return = j, w);
    }
    function X(j, w, L, Z, se) {
      return w === null || w.tag !== 7 ? (w = Pa(
        L,
        j.mode,
        Z,
        se
      ), w.return = j, w) : (w = u(w, L), w.return = j, w);
    }
    function F(j, w, L) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = Es(
          "" + w,
          j.mode,
          L
        ), w.return = j, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case A:
            return L = ro(
              w.type,
              w.key,
              w.props,
              null,
              j.mode,
              L
            ), Lr(L, w), L.return = j, L;
          case R:
            return w = Cs(
              w,
              j.mode,
              L
            ), w.return = j, w;
          case W:
            return w = nl(w), F(j, w, L);
        }
        if (le(w) || te(w))
          return w = Pa(
            w,
            j.mode,
            L,
            null
          ), w.return = j, w;
        if (typeof w.then == "function")
          return F(j, ho(w), L);
        if (w.$$typeof === D)
          return F(
            j,
            uo(j, w),
            L
          );
        po(j, w);
      }
      return null;
    }
    function k(j, w, L, Z) {
      var se = w !== null ? w.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return se !== null ? null : y(j, w, "" + L, Z);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case A:
            return L.key === se ? M(j, w, L, Z) : null;
          case R:
            return L.key === se ? H(j, w, L, Z) : null;
          case W:
            return L = nl(L), k(j, w, L, Z);
        }
        if (le(L) || te(L))
          return se !== null ? null : X(j, w, L, Z, null);
        if (typeof L.then == "function")
          return k(
            j,
            w,
            ho(L),
            Z
          );
        if (L.$$typeof === D)
          return k(
            j,
            w,
            uo(j, L),
            Z
          );
        po(j, L);
      }
      return null;
    }
    function G(j, w, L, Z, se) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return j = j.get(L) || null, y(w, j, "" + Z, se);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case A:
            return j = j.get(
              Z.key === null ? L : Z.key
            ) || null, M(w, j, Z, se);
          case R:
            return j = j.get(
              Z.key === null ? L : Z.key
            ) || null, H(w, j, Z, se);
          case W:
            return Z = nl(Z), G(
              j,
              w,
              L,
              Z,
              se
            );
        }
        if (le(Z) || te(Z))
          return j = j.get(L) || null, X(w, j, Z, se, null);
        if (typeof Z.then == "function")
          return G(
            j,
            w,
            L,
            ho(Z),
            se
          );
        if (Z.$$typeof === D)
          return G(
            j,
            w,
            L,
            uo(w, Z),
            se
          );
        po(w, Z);
      }
      return null;
    }
    function oe(j, w, L, Z) {
      for (var se = null, Ae = null, ue = w, be = w = 0, Te = null; ue !== null && be < L.length; be++) {
        ue.index > be ? (Te = ue, ue = null) : Te = ue.sibling;
        var Oe = k(
          j,
          ue,
          L[be],
          Z
        );
        if (Oe === null) {
          ue === null && (ue = Te);
          break;
        }
        e && ue && Oe.alternate === null && t(j, ue), w = c(Oe, w, be), Ae === null ? se = Oe : Ae.sibling = Oe, Ae = Oe, ue = Te;
      }
      if (be === L.length)
        return a(j, ue), Re && Gn(j, be), se;
      if (ue === null) {
        for (; be < L.length; be++)
          ue = F(j, L[be], Z), ue !== null && (w = c(
            ue,
            w,
            be
          ), Ae === null ? se = ue : Ae.sibling = ue, Ae = ue);
        return Re && Gn(j, be), se;
      }
      for (ue = l(ue); be < L.length; be++)
        Te = G(
          ue,
          j,
          be,
          L[be],
          Z
        ), Te !== null && (e && Te.alternate !== null && ue.delete(
          Te.key === null ? be : Te.key
        ), w = c(
          Te,
          w,
          be
        ), Ae === null ? se = Te : Ae.sibling = Te, Ae = Te);
      return e && ue.forEach(function(Da) {
        return t(j, Da);
      }), Re && Gn(j, be), se;
    }
    function he(j, w, L, Z) {
      if (L == null) throw Error(o(151));
      for (var se = null, Ae = null, ue = w, be = w = 0, Te = null, Oe = L.next(); ue !== null && !Oe.done; be++, Oe = L.next()) {
        ue.index > be ? (Te = ue, ue = null) : Te = ue.sibling;
        var Da = k(j, ue, Oe.value, Z);
        if (Da === null) {
          ue === null && (ue = Te);
          break;
        }
        e && ue && Da.alternate === null && t(j, ue), w = c(Da, w, be), Ae === null ? se = Da : Ae.sibling = Da, Ae = Da, ue = Te;
      }
      if (Oe.done)
        return a(j, ue), Re && Gn(j, be), se;
      if (ue === null) {
        for (; !Oe.done; be++, Oe = L.next())
          Oe = F(j, Oe.value, Z), Oe !== null && (w = c(Oe, w, be), Ae === null ? se = Oe : Ae.sibling = Oe, Ae = Oe);
        return Re && Gn(j, be), se;
      }
      for (ue = l(ue); !Oe.done; be++, Oe = L.next())
        Oe = G(ue, j, be, Oe.value, Z), Oe !== null && (e && Oe.alternate !== null && ue.delete(Oe.key === null ? be : Oe.key), w = c(Oe, w, be), Ae === null ? se = Oe : Ae.sibling = Oe, Ae = Oe);
      return e && ue.forEach(function(A1) {
        return t(j, A1);
      }), Re && Gn(j, be), se;
    }
    function Le(j, w, L, Z) {
      if (typeof L == "object" && L !== null && L.type === E && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case A:
            e: {
              for (var se = L.key; w !== null; ) {
                if (w.key === se) {
                  if (se = L.type, se === E) {
                    if (w.tag === 7) {
                      a(
                        j,
                        w.sibling
                      ), Z = u(
                        w,
                        L.props.children
                      ), Z.return = j, j = Z;
                      break e;
                    }
                  } else if (w.elementType === se || typeof se == "object" && se !== null && se.$$typeof === W && nl(se) === w.type) {
                    a(
                      j,
                      w.sibling
                    ), Z = u(w, L.props), Lr(Z, L), Z.return = j, j = Z;
                    break e;
                  }
                  a(j, w);
                  break;
                } else t(j, w);
                w = w.sibling;
              }
              L.type === E ? (Z = Pa(
                L.props.children,
                j.mode,
                Z,
                L.key
              ), Z.return = j, j = Z) : (Z = ro(
                L.type,
                L.key,
                L.props,
                null,
                j.mode,
                Z
              ), Lr(Z, L), Z.return = j, j = Z);
            }
            return p(j);
          case R:
            e: {
              for (se = L.key; w !== null; ) {
                if (w.key === se)
                  if (w.tag === 4 && w.stateNode.containerInfo === L.containerInfo && w.stateNode.implementation === L.implementation) {
                    a(
                      j,
                      w.sibling
                    ), Z = u(w, L.children || []), Z.return = j, j = Z;
                    break e;
                  } else {
                    a(j, w);
                    break;
                  }
                else t(j, w);
                w = w.sibling;
              }
              Z = Cs(L, j.mode, Z), Z.return = j, j = Z;
            }
            return p(j);
          case W:
            return L = nl(L), Le(
              j,
              w,
              L,
              Z
            );
        }
        if (le(L))
          return oe(
            j,
            w,
            L,
            Z
          );
        if (te(L)) {
          if (se = te(L), typeof se != "function") throw Error(o(150));
          return L = se.call(L), he(
            j,
            w,
            L,
            Z
          );
        }
        if (typeof L.then == "function")
          return Le(
            j,
            w,
            ho(L),
            Z
          );
        if (L.$$typeof === D)
          return Le(
            j,
            w,
            uo(j, L),
            Z
          );
        po(j, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, w !== null && w.tag === 6 ? (a(j, w.sibling), Z = u(w, L), Z.return = j, j = Z) : (a(j, w), Z = Es(L, j.mode, Z), Z.return = j, j = Z), p(j)) : a(j, w);
    }
    return function(j, w, L, Z) {
      try {
        Ur = 0;
        var se = Le(
          j,
          w,
          L,
          Z
        );
        return Hl = null, se;
      } catch (ue) {
        if (ue === Ll || ue === co) throw ue;
        var Ae = Gt(29, ue, null, j.mode);
        return Ae.lanes = Z, Ae.return = j, Ae;
      } finally {
      }
    };
  }
  var ll = Lh(!0), Hh = Lh(!1), ga = !1;
  function js(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Us(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ya(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function va(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Me & 2) !== 0) {
      var u = l.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t, t = lo(e), xh(e, null, a), t;
    }
    return ao(e, l, t, a), lo(e);
  }
  function Hr(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, zd(e, a);
    }
  }
  function Ls(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var u = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var p = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = p : c = c.next = p, a = a.next;
        } while (a !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Hs = !1;
  function kr() {
    if (Hs) {
      var e = Ul;
      if (e !== null) throw e;
    }
  }
  function $r(e, t, a, l) {
    Hs = !1;
    var u = e.updateQueue;
    ga = !1;
    var c = u.firstBaseUpdate, p = u.lastBaseUpdate, y = u.shared.pending;
    if (y !== null) {
      u.shared.pending = null;
      var M = y, H = M.next;
      M.next = null, p === null ? c = H : p.next = H, p = M;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, y = X.lastBaseUpdate, y !== p && (y === null ? X.firstBaseUpdate = H : y.next = H, X.lastBaseUpdate = M));
    }
    if (c !== null) {
      var F = u.baseState;
      p = 0, X = H = M = null, y = c;
      do {
        var k = y.lane & -536870913, G = k !== y.lane;
        if (G ? (Ce & k) === k : (l & k) === k) {
          k !== 0 && k === jl && (Hs = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var oe = e, he = y;
            k = t;
            var Le = a;
            switch (he.tag) {
              case 1:
                if (oe = he.payload, typeof oe == "function") {
                  F = oe.call(Le, F, k);
                  break e;
                }
                F = oe;
                break e;
              case 3:
                oe.flags = oe.flags & -65537 | 128;
              case 0:
                if (oe = he.payload, k = typeof oe == "function" ? oe.call(Le, F, k) : oe, k == null) break e;
                F = b({}, F, k);
                break e;
              case 2:
                ga = !0;
            }
          }
          k = y.callback, k !== null && (e.flags |= 64, G && (e.flags |= 8192), G = u.callbacks, G === null ? u.callbacks = [k] : G.push(k));
        } else
          G = {
            lane: k,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, X === null ? (H = X = G, M = F) : X = X.next = G, p |= k;
        if (y = y.next, y === null) {
          if (y = u.shared.pending, y === null)
            break;
          G = y, y = G.next, G.next = null, u.lastBaseUpdate = G, u.shared.pending = null;
        }
      } while (!0);
      X === null && (M = F), u.baseState = M, u.firstBaseUpdate = H, u.lastBaseUpdate = X, c === null && (u.shared.lanes = 0), Ca |= p, e.lanes = p, e.memoizedState = F;
    }
  }
  function kh(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function $h(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        kh(a[e], t);
  }
  var kl = C(null), mo = C(0);
  function Yh(e, t) {
    e = ea, I(mo, e), I(kl, t), ea = e | t.baseLanes;
  }
  function ks() {
    I(mo, ea), I(kl, kl.current);
  }
  function $s() {
    ea = mo.current, q(kl), q(mo);
  }
  var Vt = C(null), sn = null;
  function ba(e) {
    var t = e.alternate;
    I(tt, tt.current & 1), I(Vt, e), sn === null && (t === null || kl.current !== null || t.memoizedState !== null) && (sn = e);
  }
  function Ys(e) {
    I(tt, tt.current), I(Vt, e), sn === null && (sn = e);
  }
  function qh(e) {
    e.tag === 22 ? (I(tt, tt.current), I(Vt, e), sn === null && (sn = e)) : Sa();
  }
  function Sa() {
    I(tt, tt.current), I(Vt, Vt.current);
  }
  function Xt(e) {
    q(Vt), sn === e && (sn = null), q(tt);
  }
  var tt = C(0);
  function go(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Kc(a) || Zc(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Qn = 0, ve = null, je = null, it = null, yo = !1, $l = !1, rl = !1, vo = 0, Yr = 0, Yl = null, gb = 0;
  function Fe() {
    throw Error(o(321));
  }
  function qs(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!qt(e[a], t[a])) return !1;
    return !0;
  }
  function Gs(e, t, a, l, u, c) {
    return Qn = c, ve = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = e === null || e.memoizedState === null ? Rp : lc, rl = !1, c = a(l, u), rl = !1, $l && (c = Vh(
      t,
      a,
      l,
      u
    )), Gh(e), c;
  }
  function Gh(e) {
    B.H = Vr;
    var t = je !== null && je.next !== null;
    if (Qn = 0, it = je = ve = null, yo = !1, Yr = 0, Yl = null, t) throw Error(o(300));
    e === null || ot || (e = e.dependencies, e !== null && oo(e) && (ot = !0));
  }
  function Vh(e, t, a, l) {
    ve = e;
    var u = 0;
    do {
      if ($l && (Yl = null), Yr = 0, $l = !1, 25 <= u) throw Error(o(301));
      if (u += 1, it = je = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      B.H = Ap, c = t(a, l);
    } while ($l);
    return c;
  }
  function yb() {
    var e = B.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? qr(t) : t, e = e.useState()[0], (je !== null ? je.memoizedState : null) !== e && (ve.flags |= 1024), t;
  }
  function Vs() {
    var e = vo !== 0;
    return vo = 0, e;
  }
  function Xs(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Qs(e) {
    if (yo) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      yo = !1;
    }
    Qn = 0, it = je = ve = null, $l = !1, Yr = vo = 0, Yl = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return it === null ? ve.memoizedState = it = e : it = it.next = e, it;
  }
  function nt() {
    if (je === null) {
      var e = ve.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = je.next;
    var t = it === null ? ve.memoizedState : it.next;
    if (t !== null)
      it = t, je = e;
    else {
      if (e === null)
        throw ve.alternate === null ? Error(o(467)) : Error(o(310));
      je = e, e = {
        memoizedState: je.memoizedState,
        baseState: je.baseState,
        baseQueue: je.baseQueue,
        queue: je.queue,
        next: null
      }, it === null ? ve.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function bo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qr(e) {
    var t = Yr;
    return Yr += 1, Yl === null && (Yl = []), e = Bh(Yl, e, t), t = ve, (it === null ? t.memoizedState : it.next) === null && (t = t.alternate, B.H = t === null || t.memoizedState === null ? Rp : lc), e;
  }
  function So(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return qr(e);
      if (e.$$typeof === D) return gt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Ks(e) {
    var t = null, a = ve.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = ve.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = bo(), ve.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = S;
    return t.index++, a;
  }
  function Kn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function xo(e) {
    var t = nt();
    return Zs(t, je, e);
  }
  function Zs(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var u = e.baseQueue, c = l.pending;
    if (c !== null) {
      if (u !== null) {
        var p = u.next;
        u.next = c.next, c.next = p;
      }
      t.baseQueue = u = c, l.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var y = p = null, M = null, H = t, X = !1;
      do {
        var F = H.lane & -536870913;
        if (F !== H.lane ? (Ce & F) === F : (Qn & F) === F) {
          var k = H.revertLane;
          if (k === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), F === jl && (X = !0);
          else if ((Qn & k) === k) {
            H = H.next, k === jl && (X = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, M === null ? (y = M = F, p = c) : M = M.next = F, ve.lanes |= k, Ca |= k;
          F = H.action, rl && a(c, F), c = H.hasEagerState ? H.eagerState : a(c, F);
        } else
          k = {
            lane: F,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, M === null ? (y = M = k, p = c) : M = M.next = k, ve.lanes |= F, Ca |= F;
        H = H.next;
      } while (H !== null && H !== t);
      if (M === null ? p = c : M.next = y, !qt(c, e.memoizedState) && (ot = !0, X && (a = Ul, a !== null)))
        throw a;
      e.memoizedState = c, e.baseState = p, e.baseQueue = M, l.lastRenderedState = c;
    }
    return u === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Js(e) {
    var t = nt(), a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, u = a.pending, c = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var p = u = u.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== u);
      qt(c, t.memoizedState) || (ot = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, l];
  }
  function Xh(e, t, a) {
    var l = ve, u = nt(), c = Re;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var p = !qt(
      (je || u).memoizedState,
      a
    );
    if (p && (u.memoizedState = a, ot = !0), u = u.queue, Ws(Zh.bind(null, l, u, e), [
      e
    ]), u.getSnapshot !== t || p || it !== null && it.memoizedState.tag & 1) {
      if (l.flags |= 2048, ql(
        9,
        { destroy: void 0 },
        Kh.bind(
          null,
          l,
          u,
          a,
          t
        ),
        null
      ), $e === null) throw Error(o(349));
      c || (Qn & 127) !== 0 || Qh(l, t, a);
    }
    return a;
  }
  function Qh(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ve.updateQueue, t === null ? (t = bo(), ve.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Kh(e, t, a, l) {
    t.value = a, t.getSnapshot = l, Jh(t) && Fh(e);
  }
  function Zh(e, t, a) {
    return a(function() {
      Jh(t) && Fh(e);
    });
  }
  function Jh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !qt(e, a);
    } catch {
      return !0;
    }
  }
  function Fh(e) {
    var t = Fa(e, 2);
    t !== null && jt(t, e, 2);
  }
  function Fs(e) {
    var t = At();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), rl) {
        sa(!0);
        try {
          a();
        } finally {
          sa(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Kn,
      lastRenderedState: e
    }, t;
  }
  function Ph(e, t, a, l) {
    return e.baseState = a, Zs(
      e,
      je,
      typeof l == "function" ? l : Kn
    );
  }
  function vb(e, t, a, l, u) {
    if (To(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(p) {
          c.listeners.push(p);
        }
      };
      B.T !== null ? a(!0) : c.isTransition = !1, l(c), a = t.pending, a === null ? (c.next = t.pending = c, Wh(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function Wh(e, t) {
    var a = t.action, l = t.payload, u = e.state;
    if (t.isTransition) {
      var c = B.T, p = {};
      B.T = p;
      try {
        var y = a(u, l), M = B.S;
        M !== null && M(p, y), Ih(e, t, y);
      } catch (H) {
        Ps(e, t, H);
      } finally {
        c !== null && p.types !== null && (c.types = p.types), B.T = c;
      }
    } else
      try {
        c = a(u, l), Ih(e, t, c);
      } catch (H) {
        Ps(e, t, H);
      }
  }
  function Ih(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        ep(e, t, l);
      },
      function(l) {
        return Ps(e, t, l);
      }
    ) : ep(e, t, a);
  }
  function ep(e, t, a) {
    t.status = "fulfilled", t.value = a, tp(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, Wh(e, a)));
  }
  function Ps(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, tp(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function tp(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function np(e, t) {
    return t;
  }
  function ap(e, t) {
    if (Re) {
      var a = $e.formState;
      if (a !== null) {
        e: {
          var l = ve;
          if (Re) {
            if (Ve) {
              t: {
                for (var u = Ve, c = un; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = cn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Ve = cn(
                  u.nextSibling
                ), l = u.data === "F!";
                break e;
              }
            }
            pa(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = At(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: np,
      lastRenderedState: t
    }, a.queue = l, a = Ep.bind(
      null,
      ve,
      l
    ), l.dispatch = a, l = Fs(!1), c = ac.bind(
      null,
      ve,
      !1,
      l.queue
    ), l = At(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = u, a = vb.bind(
      null,
      ve,
      u,
      c,
      a
    ), u.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function lp(e) {
    var t = nt();
    return rp(t, je, e);
  }
  function rp(e, t, a) {
    if (t = Zs(
      e,
      t,
      np
    )[0], e = xo(Kn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = qr(t);
      } catch (p) {
        throw p === Ll ? co : p;
      }
    else l = t;
    t = nt();
    var u = t.queue, c = u.dispatch;
    return a !== t.memoizedState && (ve.flags |= 2048, ql(
      9,
      { destroy: void 0 },
      bb.bind(null, u, a),
      null
    )), [l, c, e];
  }
  function bb(e, t) {
    e.action = t;
  }
  function ip(e) {
    var t = nt(), a = je;
    if (a !== null)
      return rp(t, a, e);
    nt(), t = t.memoizedState, a = nt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function ql(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ve.updateQueue, t === null && (t = bo(), ve.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function op() {
    return nt().memoizedState;
  }
  function Eo(e, t, a, l) {
    var u = At();
    ve.flags |= e, u.memoizedState = ql(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Co(e, t, a, l) {
    var u = nt();
    l = l === void 0 ? null : l;
    var c = u.memoizedState.inst;
    je !== null && l !== null && qs(l, je.memoizedState.deps) ? u.memoizedState = ql(t, c, a, l) : (ve.flags |= e, u.memoizedState = ql(
      1 | t,
      c,
      a,
      l
    ));
  }
  function up(e, t) {
    Eo(8390656, 8, e, t);
  }
  function Ws(e, t) {
    Co(2048, 8, e, t);
  }
  function Sb(e) {
    ve.flags |= 4;
    var t = ve.updateQueue;
    if (t === null)
      t = bo(), ve.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function sp(e) {
    var t = nt().memoizedState;
    return Sb({ ref: t, nextImpl: e }), function() {
      if ((Me & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function cp(e, t) {
    return Co(4, 2, e, t);
  }
  function fp(e, t) {
    return Co(4, 4, e, t);
  }
  function dp(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function hp(e, t, a) {
    a = a != null ? a.concat([e]) : null, Co(4, 4, dp.bind(null, t, e), a);
  }
  function Is() {
  }
  function pp(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && qs(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function mp(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && qs(t, l[1]))
      return l[0];
    if (l = e(), rl) {
      sa(!0);
      try {
        e();
      } finally {
        sa(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function ec(e, t, a) {
    return a === void 0 || (Qn & 1073741824) !== 0 && (Ce & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = gm(), ve.lanes |= e, Ca |= e, a);
  }
  function gp(e, t, a, l) {
    return qt(a, t) ? a : kl.current !== null ? (e = ec(e, a, l), qt(e, t) || (ot = !0), e) : (Qn & 42) === 0 || (Qn & 1073741824) !== 0 && (Ce & 261930) === 0 ? (ot = !0, e.memoizedState = a) : (e = gm(), ve.lanes |= e, Ca |= e, t);
  }
  function yp(e, t, a, l, u) {
    var c = J.p;
    J.p = c !== 0 && 8 > c ? c : 8;
    var p = B.T, y = {};
    B.T = y, ac(e, !1, t, a);
    try {
      var M = u(), H = B.S;
      if (H !== null && H(y, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var X = mb(
          M,
          l
        );
        Gr(
          e,
          t,
          X,
          Zt(e)
        );
      } else
        Gr(
          e,
          t,
          l,
          Zt(e)
        );
    } catch (F) {
      Gr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        Zt()
      );
    } finally {
      J.p = c, p !== null && y.types !== null && (p.types = y.types), B.T = p;
    }
  }
  function xb() {
  }
  function tc(e, t, a, l) {
    if (e.tag !== 5) throw Error(o(476));
    var u = vp(e).queue;
    yp(
      e,
      u,
      t,
      ee,
      a === null ? xb : function() {
        return bp(e), a(l);
      }
    );
  }
  function vp(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Kn,
        lastRenderedState: ee
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Kn,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function bp(e) {
    var t = vp(e);
    t.next === null && (t = e.alternate.memoizedState), Gr(
      e,
      t.next.queue,
      {},
      Zt()
    );
  }
  function nc() {
    return gt(ii);
  }
  function Sp() {
    return nt().memoizedState;
  }
  function xp() {
    return nt().memoizedState;
  }
  function Eb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Zt();
          e = ya(a);
          var l = va(t, e, a);
          l !== null && (jt(l, t, a), Hr(l, t, a)), t = { cache: _s() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Cb(e, t, a) {
    var l = Zt();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, To(e) ? Cp(t, a) : (a = Ss(e, t, a, l), a !== null && (jt(a, e, l), Tp(a, t, l)));
  }
  function Ep(e, t, a) {
    var l = Zt();
    Gr(e, t, a, l);
  }
  function Gr(e, t, a, l) {
    var u = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (To(e)) Cp(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var p = t.lastRenderedState, y = c(p, a);
          if (u.hasEagerState = !0, u.eagerState = y, qt(y, p))
            return ao(e, t, u, 0), $e === null && no(), !1;
        } catch {
        } finally {
        }
      if (a = Ss(e, t, u, l), a !== null)
        return jt(a, e, l), Tp(a, t, l), !0;
    }
    return !1;
  }
  function ac(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: jc(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, To(e)) {
      if (t) throw Error(o(479));
    } else
      t = Ss(
        e,
        a,
        l,
        2
      ), t !== null && jt(t, e, 2);
  }
  function To(e) {
    var t = e.alternate;
    return e === ve || t !== null && t === ve;
  }
  function Cp(e, t) {
    $l = yo = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Tp(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, zd(e, a);
    }
  }
  var Vr = {
    readContext: gt,
    use: So,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useLayoutEffect: Fe,
    useInsertionEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    useHostTransitionStatus: Fe,
    useFormState: Fe,
    useActionState: Fe,
    useOptimistic: Fe,
    useMemoCache: Fe,
    useCacheRefresh: Fe
  };
  Vr.useEffectEvent = Fe;
  var Rp = {
    readContext: gt,
    use: So,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: gt,
    useEffect: up,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Eo(
        4194308,
        4,
        dp.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Eo(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Eo(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = At();
      t = t === void 0 ? null : t;
      var l = e();
      if (rl) {
        sa(!0);
        try {
          e();
        } finally {
          sa(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = At();
      if (a !== void 0) {
        var u = a(t);
        if (rl) {
          sa(!0);
          try {
            a(t);
          } finally {
            sa(!1);
          }
        }
      } else u = t;
      return l.memoizedState = l.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, l.queue = e, e = e.dispatch = Cb.bind(
        null,
        ve,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Fs(e);
      var t = e.queue, a = Ep.bind(null, ve, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Is,
    useDeferredValue: function(e, t) {
      var a = At();
      return ec(a, e, t);
    },
    useTransition: function() {
      var e = Fs(!1);
      return e = yp.bind(
        null,
        ve,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = ve, u = At();
      if (Re) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = t(), $e === null)
          throw Error(o(349));
        (Ce & 127) !== 0 || Qh(l, t, a);
      }
      u.memoizedState = a;
      var c = { value: a, getSnapshot: t };
      return u.queue = c, up(Zh.bind(null, l, c, e), [
        e
      ]), l.flags |= 2048, ql(
        9,
        { destroy: void 0 },
        Kh.bind(
          null,
          l,
          c,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = At(), t = $e.identifierPrefix;
      if (Re) {
        var a = Rn, l = Tn;
        a = (l & ~(1 << 32 - Yt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = vo++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = gb++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: nc,
    useFormState: ap,
    useActionState: ap,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = ac.bind(
        null,
        ve,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Ks,
    useCacheRefresh: function() {
      return At().memoizedState = Eb.bind(
        null,
        ve
      );
    },
    useEffectEvent: function(e) {
      var t = At(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Me & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, lc = {
    readContext: gt,
    use: So,
    useCallback: pp,
    useContext: gt,
    useEffect: Ws,
    useImperativeHandle: hp,
    useInsertionEffect: cp,
    useLayoutEffect: fp,
    useMemo: mp,
    useReducer: xo,
    useRef: op,
    useState: function() {
      return xo(Kn);
    },
    useDebugValue: Is,
    useDeferredValue: function(e, t) {
      var a = nt();
      return gp(
        a,
        je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = xo(Kn)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : qr(e),
        t
      ];
    },
    useSyncExternalStore: Xh,
    useId: Sp,
    useHostTransitionStatus: nc,
    useFormState: lp,
    useActionState: lp,
    useOptimistic: function(e, t) {
      var a = nt();
      return Ph(a, je, e, t);
    },
    useMemoCache: Ks,
    useCacheRefresh: xp
  };
  lc.useEffectEvent = sp;
  var Ap = {
    readContext: gt,
    use: So,
    useCallback: pp,
    useContext: gt,
    useEffect: Ws,
    useImperativeHandle: hp,
    useInsertionEffect: cp,
    useLayoutEffect: fp,
    useMemo: mp,
    useReducer: Js,
    useRef: op,
    useState: function() {
      return Js(Kn);
    },
    useDebugValue: Is,
    useDeferredValue: function(e, t) {
      var a = nt();
      return je === null ? ec(a, e, t) : gp(
        a,
        je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Js(Kn)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : qr(e),
        t
      ];
    },
    useSyncExternalStore: Xh,
    useId: Sp,
    useHostTransitionStatus: nc,
    useFormState: ip,
    useActionState: ip,
    useOptimistic: function(e, t) {
      var a = nt();
      return je !== null ? Ph(a, je, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Ks,
    useCacheRefresh: xp
  };
  Ap.useEffectEvent = sp;
  function rc(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var ic = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = Zt(), u = ya(l);
      u.payload = t, a != null && (u.callback = a), t = va(e, u, l), t !== null && (jt(t, e, l), Hr(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = Zt(), u = ya(l);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = va(e, u, l), t !== null && (jt(t, e, l), Hr(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = Zt(), l = ya(a);
      l.tag = 2, t != null && (l.callback = t), t = va(e, l, a), t !== null && (jt(t, e, a), Hr(t, e, a));
    }
  };
  function Op(e, t, a, l, u, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, c, p) : t.prototype && t.prototype.isPureReactComponent ? !wr(a, l) || !wr(u, c) : !0;
  }
  function Mp(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && ic.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = b({}, a));
      for (var u in e)
        a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  function zp(e) {
    to(e);
  }
  function wp(e) {
    console.error(e);
  }
  function _p(e) {
    to(e);
  }
  function Ro(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Np(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function oc(e, t, a) {
    return a = ya(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ro(e, t);
    }, a;
  }
  function Dp(e) {
    return e = ya(e), e.tag = 3, e;
  }
  function Bp(e, t, a, l) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = l.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Np(t, a, l);
      };
    }
    var p = a.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Np(t, a, l), typeof u != "function" && (Ta === null ? Ta = /* @__PURE__ */ new Set([this]) : Ta.add(this));
      var y = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function Tb(e, t, a, l, u) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Bl(
        t,
        a,
        u,
        !0
      ), a = Vt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return sn === null ? Lo() : a.alternate === null && Pe === 0 && (Pe = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, l === fo ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Nc(e, l, u)), !1;
          case 22:
            return a.flags |= 65536, l === fo ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Nc(e, l, u)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return Nc(e, l, u), Lo(), !1;
    }
    if (Re)
      return t = Vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, l !== As && (e = Error(o(422), { cause: l }), Dr(ln(e, a)))) : (l !== As && (t = Error(o(423), {
        cause: l
      }), Dr(
        ln(t, a)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, l = ln(l, a), u = oc(
        e.stateNode,
        l,
        u
      ), Ls(e, u), Pe !== 4 && (Pe = 2)), !1;
    var c = Error(o(520), { cause: l });
    if (c = ln(c, a), Wr === null ? Wr = [c] : Wr.push(c), Pe !== 4 && (Pe = 2), t === null) return !0;
    l = ln(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = u & -u, a.lanes |= e, e = oc(a.stateNode, l, e), Ls(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ta === null || !Ta.has(c))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Dp(u), Bp(
              u,
              e,
              a,
              l
            ), Ls(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var uc = Error(o(461)), ot = !1;
  function yt(e, t, a, l) {
    t.child = e === null ? Hh(t, null, a, l) : ll(
      t,
      e.child,
      a,
      l
    );
  }
  function jp(e, t, a, l, u) {
    a = a.render;
    var c = t.ref;
    if ("ref" in l) {
      var p = {};
      for (var y in l)
        y !== "ref" && (p[y] = l[y]);
    } else p = l;
    return el(t), l = Gs(
      e,
      t,
      a,
      p,
      c,
      u
    ), y = Vs(), e !== null && !ot ? (Xs(e, t, u), Zn(e, t, u)) : (Re && y && Ts(t), t.flags |= 1, yt(e, t, l, u), t.child);
  }
  function Up(e, t, a, l, u) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !xs(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, Lp(
        e,
        t,
        c,
        l,
        u
      )) : (e = ro(
        a.type,
        null,
        l,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !gc(e, u)) {
      var p = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : wr, a(p, l) && e.ref === t.ref)
        return Zn(e, t, u);
    }
    return t.flags |= 1, e = qn(c, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lp(e, t, a, l, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (wr(c, l) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = l = c, gc(e, u))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, Zn(e, t, u);
    }
    return sc(
      e,
      t,
      a,
      l,
      u
    );
  }
  function Hp(e, t, a, l) {
    var u = l.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, u = 0; l !== null; )
            u = u | l.lanes | l.childLanes, l = l.sibling;
          l = u & ~c;
        } else l = 0, t.child = null;
        return kp(
          e,
          t,
          c,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && so(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Yh(t, c) : ks(), qh(t);
      else
        return l = t.lanes = 536870912, kp(
          e,
          t,
          c !== null ? c.baseLanes | a : a,
          a,
          l
        );
    } else
      c !== null ? (so(t, c.cachePool), Yh(t, c), Sa(), t.memoizedState = null) : (e !== null && so(t, null), ks(), Sa());
    return yt(e, t, u, a), t.child;
  }
  function Xr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kp(e, t, a, l, u) {
    var c = Ds();
    return c = c === null ? null : { parent: rt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && so(t, null), ks(), qh(t), e !== null && Bl(e, t, l, !0), t.childLanes = u, null;
  }
  function Ao(e, t) {
    return t = Mo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $p(e, t, a) {
    return ll(t, e.child, null, a), e = Ao(t, t.pendingProps), e.flags |= 2, Xt(t), t.memoizedState = null, e;
  }
  function Rb(e, t, a) {
    var l = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (l.mode === "hidden")
          return e = Ao(t, l), t.lanes = 536870912, Xr(null, e);
        if (Ys(t), (e = Ve) ? (e = Wm(
          e,
          un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: da !== null ? { id: Tn, overflow: Rn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Ch(e), a.return = t, t.child = a, mt = t, Ve = null)) : e = null, e === null) throw pa(t);
        return t.lanes = 536870912, null;
      }
      return Ao(t, l);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var p = c.dehydrated;
      if (Ys(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = $p(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (ot || Bl(e, t, a, !1), u = (a & e.childLanes) !== 0, ot || u) {
        if (l = $e, l !== null && (p = wd(l, a), p !== 0 && p !== c.retryLane))
          throw c.retryLane = p, Fa(e, p), jt(l, e, p), uc;
        Lo(), t = $p(
          e,
          t,
          a
        );
      } else
        e = c.treeContext, Ve = cn(p.nextSibling), mt = t, Re = !0, ha = null, un = !1, e !== null && Ah(t, e), t = Ao(t, l), t.flags |= 4096;
      return t;
    }
    return e = qn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Oo(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function sc(e, t, a, l, u) {
    return el(t), a = Gs(
      e,
      t,
      a,
      l,
      void 0,
      u
    ), l = Vs(), e !== null && !ot ? (Xs(e, t, u), Zn(e, t, u)) : (Re && l && Ts(t), t.flags |= 1, yt(e, t, a, u), t.child);
  }
  function Yp(e, t, a, l, u, c) {
    return el(t), t.updateQueue = null, a = Vh(
      t,
      l,
      a,
      u
    ), Gh(e), l = Vs(), e !== null && !ot ? (Xs(e, t, c), Zn(e, t, c)) : (Re && l && Ts(t), t.flags |= 1, yt(e, t, a, c), t.child);
  }
  function qp(e, t, a, l, u) {
    if (el(t), t.stateNode === null) {
      var c = wl, p = a.contextType;
      typeof p == "object" && p !== null && (c = gt(p)), c = new a(l, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = ic, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = l, c.state = t.memoizedState, c.refs = {}, js(t), p = a.contextType, c.context = typeof p == "object" && p !== null ? gt(p) : wl, c.state = t.memoizedState, p = a.getDerivedStateFromProps, typeof p == "function" && (rc(
        t,
        a,
        p,
        l
      ), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (p = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), p !== c.state && ic.enqueueReplaceState(c, c.state, null), $r(t, l, c, u), kr(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      c = t.stateNode;
      var y = t.memoizedProps, M = il(a, y);
      c.props = M;
      var H = c.context, X = a.contextType;
      p = wl, typeof X == "object" && X !== null && (p = gt(X));
      var F = a.getDerivedStateFromProps;
      X = typeof F == "function" || typeof c.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, X || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (y || H !== p) && Mp(
        t,
        c,
        l,
        p
      ), ga = !1;
      var k = t.memoizedState;
      c.state = k, $r(t, l, c, u), kr(), H = t.memoizedState, y || k !== H || ga ? (typeof F == "function" && (rc(
        t,
        a,
        F,
        l
      ), H = t.memoizedState), (M = ga || Op(
        t,
        a,
        M,
        l,
        k,
        H,
        p
      )) ? (X || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = H), c.props = l, c.state = H, c.context = p, l = M) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      c = t.stateNode, Us(e, t), p = t.memoizedProps, X = il(a, p), c.props = X, F = t.pendingProps, k = c.context, H = a.contextType, M = wl, typeof H == "object" && H !== null && (M = gt(H)), y = a.getDerivedStateFromProps, (H = typeof y == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p !== F || k !== M) && Mp(
        t,
        c,
        l,
        M
      ), ga = !1, k = t.memoizedState, c.state = k, $r(t, l, c, u), kr();
      var G = t.memoizedState;
      p !== F || k !== G || ga || e !== null && e.dependencies !== null && oo(e.dependencies) ? (typeof y == "function" && (rc(
        t,
        a,
        y,
        l
      ), G = t.memoizedState), (X = ga || Op(
        t,
        a,
        X,
        l,
        k,
        G,
        M
      ) || e !== null && e.dependencies !== null && oo(e.dependencies)) ? (H || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, G, M), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        l,
        G,
        M
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && k === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && k === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = G), c.props = l, c.state = G, c.context = M, l = X) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && k === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && k === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return c = l, Oo(e, t), l = (t.flags & 128) !== 0, c || l ? (c = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && l ? (t.child = ll(
      t,
      e.child,
      null,
      u
    ), t.child = ll(
      t,
      null,
      a,
      u
    )) : yt(e, t, a, u), t.memoizedState = c.state, e = t.child) : e = Zn(
      e,
      t,
      u
    ), e;
  }
  function Gp(e, t, a, l) {
    return Wa(), t.flags |= 256, yt(e, t, a, l), t.child;
  }
  var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function fc(e) {
    return { baseLanes: e, cachePool: Nh() };
  }
  function dc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Kt), e;
  }
  function Vp(e, t, a) {
    var l = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, p;
    if ((p = c) || (p = e !== null && e.memoizedState === null ? !1 : (tt.current & 2) !== 0), p && (u = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (u ? ba(t) : Sa(), (e = Ve) ? (e = Wm(
          e,
          un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: da !== null ? { id: Tn, overflow: Rn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Ch(e), a.return = t, t.child = a, mt = t, Ve = null)) : e = null, e === null) throw pa(t);
        return Zc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var y = l.children;
      return l = l.fallback, u ? (Sa(), u = t.mode, y = Mo(
        { mode: "hidden", children: y },
        u
      ), l = Pa(
        l,
        u,
        a,
        null
      ), y.return = t, l.return = t, y.sibling = l, t.child = y, l = t.child, l.memoizedState = fc(a), l.childLanes = dc(
        e,
        p,
        a
      ), t.memoizedState = cc, Xr(null, l)) : (ba(t), hc(t, y));
    }
    var M = e.memoizedState;
    if (M !== null && (y = M.dehydrated, y !== null)) {
      if (c)
        t.flags & 256 ? (ba(t), t.flags &= -257, t = pc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (Sa(), t.child = e.child, t.flags |= 128, t = null) : (Sa(), y = l.fallback, u = t.mode, l = Mo(
          { mode: "visible", children: l.children },
          u
        ), y = Pa(
          y,
          u,
          a,
          null
        ), y.flags |= 2, l.return = t, y.return = t, l.sibling = y, t.child = l, ll(
          t,
          e.child,
          null,
          a
        ), l = t.child, l.memoizedState = fc(a), l.childLanes = dc(
          e,
          p,
          a
        ), t.memoizedState = cc, t = Xr(null, l));
      else if (ba(t), Zc(y)) {
        if (p = y.nextSibling && y.nextSibling.dataset, p) var H = p.dgst;
        p = H, l = Error(o(419)), l.stack = "", l.digest = p, Dr({ value: l, source: null, stack: null }), t = pc(
          e,
          t,
          a
        );
      } else if (ot || Bl(e, t, a, !1), p = (a & e.childLanes) !== 0, ot || p) {
        if (p = $e, p !== null && (l = wd(p, a), l !== 0 && l !== M.retryLane))
          throw M.retryLane = l, Fa(e, l), jt(p, e, l), uc;
        Kc(y) || Lo(), t = pc(
          e,
          t,
          a
        );
      } else
        Kc(y) ? (t.flags |= 192, t.child = e.child, t = null) : (e = M.treeContext, Ve = cn(
          y.nextSibling
        ), mt = t, Re = !0, ha = null, un = !1, e !== null && Ah(t, e), t = hc(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (Sa(), y = l.fallback, u = t.mode, M = e.child, H = M.sibling, l = qn(M, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = M.subtreeFlags & 65011712, H !== null ? y = qn(
      H,
      y
    ) : (y = Pa(
      y,
      u,
      a,
      null
    ), y.flags |= 2), y.return = t, l.return = t, l.sibling = y, t.child = l, Xr(null, l), l = t.child, y = e.child.memoizedState, y === null ? y = fc(a) : (u = y.cachePool, u !== null ? (M = rt._currentValue, u = u.parent !== M ? { parent: M, pool: M } : u) : u = Nh(), y = {
      baseLanes: y.baseLanes | a,
      cachePool: u
    }), l.memoizedState = y, l.childLanes = dc(
      e,
      p,
      a
    ), t.memoizedState = cc, Xr(e.child, l)) : (ba(t), a = e.child, e = a.sibling, a = qn(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function hc(e, t) {
    return t = Mo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Mo(e, t) {
    return e = Gt(22, e, null, t), e.lanes = 0, e;
  }
  function pc(e, t, a) {
    return ll(t, e.child, null, a), e = hc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Xp(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), zs(e.return, t, a);
  }
  function mc(e, t, a, l, u, c) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: u,
      treeForkCount: c
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = l, p.tail = a, p.tailMode = u, p.treeForkCount = c);
  }
  function Qp(e, t, a) {
    var l = t.pendingProps, u = l.revealOrder, c = l.tail;
    l = l.children;
    var p = tt.current, y = (p & 2) !== 0;
    if (y ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, I(tt, p), yt(e, t, l, a), l = Re ? Nr : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Xp(e, a, t);
        else if (e.tag === 19)
          Xp(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          e = a.alternate, e !== null && go(e) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), mc(
          t,
          !1,
          u,
          a,
          c,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && go(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = a, a = u, u = e;
        }
        mc(
          t,
          !0,
          a,
          null,
          c,
          l
        );
        break;
      case "together":
        mc(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Zn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Ca |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Bl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = qn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = qn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function gc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && oo(e)));
  }
  function Ab(e, t, a) {
    switch (t.tag) {
      case 3:
        Je(t, t.stateNode.containerInfo), ma(t, rt, e.memoizedState.cache), Wa();
        break;
      case 27:
      case 5:
        yn(t);
        break;
      case 4:
        Je(t, t.stateNode.containerInfo);
        break;
      case 10:
        ma(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ys(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (ba(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Vp(e, t, a) : (ba(t), e = Zn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        ba(t);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (l = (a & t.childLanes) !== 0, l || (Bl(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), u) {
          if (l)
            return Qp(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), I(tt, tt.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Hp(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ma(t, rt, e.memoizedState.cache);
    }
    return Zn(e, t, a);
  }
  function Kp(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!gc(e, a) && (t.flags & 128) === 0)
          return ot = !1, Ab(
            e,
            t,
            a
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, Re && (t.flags & 1048576) !== 0 && Rh(t, Nr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = nl(t.elementType), t.type = e, typeof e == "function")
            xs(e) ? (l = il(e, l), t.tag = 1, t = qp(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = sc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === U) {
                t.tag = 11, t = jp(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (u === $) {
                t.tag = 14, t = Up(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              }
            }
            throw t = ie(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return sc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, u = il(
          l,
          t.pendingProps
        ), qp(
          e,
          t,
          l,
          u,
          a
        );
      case 3:
        e: {
          if (Je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          l = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Us(e, t), $r(t, l, null, a);
          var p = t.memoizedState;
          if (l = p.cache, ma(t, rt, l), l !== c.cache && ws(
            t,
            [rt],
            a,
            !0
          ), kr(), l = p.element, c.isDehydrated)
            if (c = {
              element: l,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Gp(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== u) {
              u = ln(
                Error(o(424)),
                t
              ), Dr(u), t = Gp(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ve = cn(e.firstChild), mt = t, Re = !0, ha = null, un = !0, a = Hh(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (Wa(), l === u) {
              t = Zn(
                e,
                t,
                a
              );
              break e;
            }
            yt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Oo(e, t), e === null ? (a = lg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Re || (a = t.type, e = t.pendingProps, l = Vo(
          de.current
        ).createElement(a), l[pt] = t, l[zt] = e, vt(l, a, e), ft(l), t.stateNode = l) : t.memoizedState = lg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return yn(t), e === null && Re && (l = t.stateNode = tg(
          t.type,
          t.pendingProps,
          de.current
        ), mt = t, un = !0, u = Ve, Ma(t.type) ? (Jc = u, Ve = cn(l.firstChild)) : Ve = u), yt(
          e,
          t,
          t.pendingProps.children,
          a
        ), Oo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((u = l = Ve) && (l = n1(
          l,
          t.type,
          t.pendingProps,
          un
        ), l !== null ? (t.stateNode = l, mt = t, Ve = cn(l.firstChild), un = !1, u = !0) : u = !1), u || pa(t)), yn(t), u = t.type, c = t.pendingProps, p = e !== null ? e.memoizedProps : null, l = c.children, Vc(u, c) ? l = null : p !== null && Vc(u, p) && (t.flags |= 32), t.memoizedState !== null && (u = Gs(
          e,
          t,
          yb,
          null,
          null,
          a
        ), ii._currentValue = u), Oo(e, t), yt(e, t, l, a), t.child;
      case 6:
        return e === null && Re && ((e = a = Ve) && (a = a1(
          a,
          t.pendingProps,
          un
        ), a !== null ? (t.stateNode = a, mt = t, Ve = null, e = !0) : e = !1), e || pa(t)), null;
      case 13:
        return Vp(e, t, a);
      case 4:
        return Je(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ll(
          t,
          null,
          l,
          a
        ) : yt(e, t, l, a), t.child;
      case 11:
        return jp(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return yt(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return yt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return yt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return l = t.pendingProps, ma(t, t.type, l.value), yt(e, t, l.children, a), t.child;
      case 9:
        return u = t.type._context, l = t.pendingProps.children, el(t), u = gt(u), l = l(u), t.flags |= 1, yt(e, t, l, a), t.child;
      case 14:
        return Up(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Lp(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Qp(e, t, a);
      case 31:
        return Rb(e, t, a);
      case 22:
        return Hp(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return el(t), l = gt(rt), e === null ? (u = Ds(), u === null && (u = $e, c = _s(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= a), u = c), t.memoizedState = { parent: l, cache: u }, js(t), ma(t, rt, u)) : ((e.lanes & a) !== 0 && (Us(e, t), $r(t, null, null, a), kr()), u = e.memoizedState, c = t.memoizedState, u.parent !== l ? (u = { parent: l, cache: l }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), ma(t, rt, l)) : (l = c.cache, ma(t, rt, l), l !== u.cache && ws(
          t,
          [rt],
          a,
          !0
        ))), yt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Jn(e) {
    e.flags |= 4;
  }
  function yc(e, t, a, l, u) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Sm()) e.flags |= 8192;
        else
          throw al = fo, Bs;
    } else e.flags &= -16777217;
  }
  function Zp(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !sg(t))
      if (Sm()) e.flags |= 8192;
      else
        throw al = fo, Bs;
  }
  function zo(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Od() : 536870912, e.lanes |= t, Ql |= t);
  }
  function Qr(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
  }
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, l |= u.subtreeFlags & 65011712, l |= u.flags & 65011712, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, l |= u.subtreeFlags, l |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function Ob(e, t, a) {
    var l = t.pendingProps;
    switch (Rs(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xe(t), null;
      case 1:
        return Xe(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Xn(rt), ke(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Dl(t) ? Jn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Os())), Xe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (Jn(t), c !== null ? (Xe(t), Zp(t, c)) : (Xe(t), yc(
          t,
          u,
          null,
          l,
          a
        ))) : c ? c !== e.memoizedState ? (Jn(t), Xe(t), Zp(t, c)) : (Xe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Jn(t), Xe(t), yc(
          t,
          u,
          e,
          l,
          a
        )), null;
      case 27:
        if (ht(t), a = de.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Jn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Xe(t), null;
          }
          e = ne.current, Dl(t) ? Oh(t) : (e = tg(u, l, a), t.stateNode = e, Jn(t));
        }
        return Xe(t), null;
      case 5:
        if (ht(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Jn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Xe(t), null;
          }
          if (c = ne.current, Dl(t))
            Oh(t);
          else {
            var p = Vo(
              de.current
            );
            switch (c) {
              case 1:
                c = p.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = p.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = p.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = p.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = p.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof l.is == "string" ? p.createElement("select", {
                      is: l.is
                    }) : p.createElement("select"), l.multiple ? c.multiple = !0 : l.size && (c.size = l.size);
                    break;
                  default:
                    c = typeof l.is == "string" ? p.createElement(u, { is: l.is }) : p.createElement(u);
                }
            }
            c[pt] = t, c[zt] = l;
            e: for (p = t.child; p !== null; ) {
              if (p.tag === 5 || p.tag === 6)
                c.appendChild(p.stateNode);
              else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                p.child.return = p, p = p.child;
                continue;
              }
              if (p === t) break e;
              for (; p.sibling === null; ) {
                if (p.return === null || p.return === t)
                  break e;
                p = p.return;
              }
              p.sibling.return = p.return, p = p.sibling;
            }
            t.stateNode = c;
            e: switch (vt(c, u, l), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Jn(t);
          }
        }
        return Xe(t), yc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Jn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = de.current, Dl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, u = mt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  l = u.memoizedProps;
              }
            e[pt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Vm(e.nodeValue, a)), e || pa(t, !0);
          } else
            e = Vo(e).createTextNode(
              l
            ), e[pt] = t, t.stateNode = e;
        }
        return Xe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Dl(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[pt] = t;
            } else
              Wa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), e = !1;
          } else
            a = Os(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Xe(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Dl(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[pt] = t;
            } else
              Wa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), u = !1;
          } else
            u = Os(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
        }
        return Xt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, u = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (u = l.alternate.memoizedState.cachePool.pool), c = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool), c !== u && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), zo(t, t.updateQueue), Xe(t), null);
      case 4:
        return ke(), e === null && kc(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Xn(t.type), Xe(t), null;
      case 19:
        if (q(tt), l = t.memoizedState, l === null) return Xe(t), null;
        if (u = (t.flags & 128) !== 0, c = l.rendering, c === null)
          if (u) Qr(l, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = go(e), c !== null) {
                  for (t.flags |= 128, Qr(l, !1), e = c.updateQueue, t.updateQueue = e, zo(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Eh(a, e), a = a.sibling;
                  return I(
                    tt,
                    tt.current & 1 | 2
                  ), Re && Gn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && St() > Bo && (t.flags |= 128, u = !0, Qr(l, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = go(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, zo(t, e), Qr(l, !0), l.tail === null && l.tailMode === "hidden" && !c.alternate && !Re)
                return Xe(t), null;
            } else
              2 * St() - l.renderingStartTime > Bo && a !== 536870912 && (t.flags |= 128, u = !0, Qr(l, !1), t.lanes = 4194304);
          l.isBackwards ? (c.sibling = t.child, t.child = c) : (e = l.last, e !== null ? e.sibling = c : t.child = c, l.last = c);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = St(), e.sibling = null, a = tt.current, I(
          tt,
          u ? a & 1 | 2 : a & 1
        ), Re && Gn(t, l.treeForkCount), e) : (Xe(t), null);
      case 22:
      case 23:
        return Xt(t), $s(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), a = t.updateQueue, a !== null && zo(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && q(tl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xn(rt), Xe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Mb(e, t) {
    switch (Rs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xn(rt), ke(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ht(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Xt(t), t.alternate === null)
            throw Error(o(340));
          Wa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Xt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Wa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return q(tt), null;
      case 4:
        return ke(), null;
      case 10:
        return Xn(t.type), null;
      case 22:
      case 23:
        return Xt(t), $s(), e !== null && q(tl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Xn(rt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Jp(e, t) {
    switch (Rs(t), t.tag) {
      case 3:
        Xn(rt), ke();
        break;
      case 26:
      case 27:
      case 5:
        ht(t);
        break;
      case 4:
        ke();
        break;
      case 31:
        t.memoizedState !== null && Xt(t);
        break;
      case 13:
        Xt(t);
        break;
      case 19:
        q(tt);
        break;
      case 10:
        Xn(t.type);
        break;
      case 22:
      case 23:
        Xt(t), $s(), e !== null && q(tl);
        break;
      case 24:
        Xn(rt);
    }
  }
  function Kr(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var c = a.create, p = a.inst;
            l = c(), p.destroy = l;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (y) {
      Be(t, t.return, y);
    }
  }
  function xa(e, t, a) {
    try {
      var l = t.updateQueue, u = l !== null ? l.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        l = c;
        do {
          if ((l.tag & e) === e) {
            var p = l.inst, y = p.destroy;
            if (y !== void 0) {
              p.destroy = void 0, u = t;
              var M = a, H = y;
              try {
                H();
              } catch (X) {
                Be(
                  u,
                  M,
                  X
                );
              }
            }
          }
          l = l.next;
        } while (l !== c);
      }
    } catch (X) {
      Be(t, t.return, X);
    }
  }
  function Fp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        $h(t, a);
      } catch (l) {
        Be(e, e.return, l);
      }
    }
  }
  function Pp(e, t, a) {
    a.props = il(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Be(e, t, l);
    }
  }
  function Zr(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (u) {
      Be(e, t, u);
    }
  }
  function An(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (u) {
          Be(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          Be(e, t, u);
        }
      else a.current = null;
  }
  function Wp(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (u) {
      Be(e, e.return, u);
    }
  }
  function vc(e, t, a) {
    try {
      var l = e.stateNode;
      Fb(l, e.type, a, t), l[zt] = t;
    } catch (u) {
      Be(e, e.return, u);
    }
  }
  function Ip(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ma(e.type) || e.tag === 4;
  }
  function bc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ip(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ma(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Sc(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = $n));
    else if (l !== 4 && (l === 27 && Ma(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (Sc(e, t, a), e = e.sibling; e !== null; )
        Sc(e, t, a), e = e.sibling;
  }
  function wo(e, t, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (l !== 4 && (l === 27 && Ma(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (wo(e, t, a), e = e.sibling; e !== null; )
        wo(e, t, a), e = e.sibling;
  }
  function em(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      vt(t, l, a), t[pt] = e, t[zt] = a;
    } catch (c) {
      Be(e, e.return, c);
    }
  }
  var Fn = !1, ut = !1, xc = !1, tm = typeof WeakSet == "function" ? WeakSet : Set, dt = null;
  function zb(e, t) {
    if (e = e.containerInfo, qc = Po, e = hh(e), ps(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var u = l.anchorOffset, c = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var p = 0, y = -1, M = -1, H = 0, X = 0, F = e, k = null;
            t: for (; ; ) {
              for (var G; F !== a || u !== 0 && F.nodeType !== 3 || (y = p + u), F !== c || l !== 0 && F.nodeType !== 3 || (M = p + l), F.nodeType === 3 && (p += F.nodeValue.length), (G = F.firstChild) !== null; )
                k = F, F = G;
              for (; ; ) {
                if (F === e) break t;
                if (k === a && ++H === u && (y = p), k === c && ++X === l && (M = p), (G = F.nextSibling) !== null) break;
                F = k, k = F.parentNode;
              }
              F = G;
            }
            a = y === -1 || M === -1 ? null : { start: y, end: M };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Gc = { focusedElem: e, selectionRange: a }, Po = !1, dt = t; dt !== null; )
      if (t = dt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, dt = e;
      else
        for (; dt !== null; ) {
          switch (t = dt, c = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  u = e[a], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                e = void 0, a = t, u = c.memoizedProps, c = c.memoizedState, l = a.stateNode;
                try {
                  var oe = il(
                    a.type,
                    u
                  );
                  e = l.getSnapshotBeforeUpdate(
                    oe,
                    c
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (he) {
                  Be(
                    a,
                    a.return,
                    he
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Qc(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Qc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, dt = e;
            break;
          }
          dt = t.return;
        }
  }
  function nm(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Wn(e, a), l & 4 && Kr(5, a);
        break;
      case 1:
        if (Wn(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Be(a, a.return, p);
            }
          else {
            var u = il(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (p) {
              Be(
                a,
                a.return,
                p
              );
            }
          }
        l & 64 && Fp(a), l & 512 && Zr(a, a.return);
        break;
      case 3:
        if (Wn(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            $h(e, t);
          } catch (p) {
            Be(a, a.return, p);
          }
        }
        break;
      case 27:
        t === null && l & 4 && em(a);
      case 26:
      case 5:
        Wn(e, a), t === null && l & 4 && Wp(a), l & 512 && Zr(a, a.return);
        break;
      case 12:
        Wn(e, a);
        break;
      case 31:
        Wn(e, a), l & 4 && rm(e, a);
        break;
      case 13:
        Wn(e, a), l & 4 && im(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Hb.bind(
          null,
          a
        ), l1(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Fn, !l) {
          t = t !== null && t.memoizedState !== null || ut, u = Fn;
          var c = ut;
          Fn = l, (ut = t) && !c ? In(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Wn(e, a), Fn = u, ut = c;
        }
        break;
      case 30:
        break;
      default:
        Wn(e, a);
    }
  }
  function am(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, am(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Pu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, _t = !1;
  function Pn(e, t, a) {
    for (a = a.child; a !== null; )
      lm(e, t, a), a = a.sibling;
  }
  function lm(e, t, a) {
    if ($t && typeof $t.onCommitFiberUnmount == "function")
      try {
        $t.onCommitFiberUnmount(Rt, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        ut || An(a, t), Pn(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ut || An(a, t);
        var l = Qe, u = _t;
        Ma(a.type) && (Qe = a.stateNode, _t = !1), Pn(
          e,
          t,
          a
        ), ai(a.stateNode), Qe = l, _t = u;
        break;
      case 5:
        ut || An(a, t);
      case 6:
        if (l = Qe, u = _t, Qe = null, Pn(
          e,
          t,
          a
        ), Qe = l, _t = u, Qe !== null)
          if (_t)
            try {
              (Qe.nodeType === 9 ? Qe.body : Qe.nodeName === "HTML" ? Qe.ownerDocument.body : Qe).removeChild(a.stateNode);
            } catch (c) {
              Be(
                a,
                t,
                c
              );
            }
          else
            try {
              Qe.removeChild(a.stateNode);
            } catch (c) {
              Be(
                a,
                t,
                c
              );
            }
        break;
      case 18:
        Qe !== null && (_t ? (e = Qe, Fm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), er(e)) : Fm(Qe, a.stateNode));
        break;
      case 4:
        l = Qe, u = _t, Qe = a.stateNode.containerInfo, _t = !0, Pn(
          e,
          t,
          a
        ), Qe = l, _t = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        xa(2, a, t), ut || xa(4, a, t), Pn(
          e,
          t,
          a
        );
        break;
      case 1:
        ut || (An(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Pp(
          a,
          t,
          l
        )), Pn(
          e,
          t,
          a
        );
        break;
      case 21:
        Pn(
          e,
          t,
          a
        );
        break;
      case 22:
        ut = (l = ut) || a.memoizedState !== null, Pn(
          e,
          t,
          a
        ), ut = l;
        break;
      default:
        Pn(
          e,
          t,
          a
        );
    }
  }
  function rm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        er(e);
      } catch (a) {
        Be(t, t.return, a);
      }
    }
  }
  function im(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        er(e);
      } catch (a) {
        Be(t, t.return, a);
      }
  }
  function wb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new tm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function _o(e, t) {
    var a = wb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var u = kb.bind(null, e, l);
        l.then(u, u);
      }
    });
  }
  function Nt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l], c = e, p = t, y = p;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (Ma(y.type)) {
                Qe = y.stateNode, _t = !1;
                break e;
              }
              break;
            case 5:
              Qe = y.stateNode, _t = !1;
              break e;
            case 3:
            case 4:
              Qe = y.stateNode.containerInfo, _t = !0;
              break e;
          }
          y = y.return;
        }
        if (Qe === null) throw Error(o(160));
        lm(c, p, u), Qe = null, _t = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        om(t, e), t = t.sibling;
  }
  var Sn = null;
  function om(e, t) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Nt(t, e), Dt(e), l & 4 && (xa(3, e, e.return), Kr(3, e), xa(5, e, e.return));
        break;
      case 1:
        Nt(t, e), Dt(e), l & 512 && (ut || a === null || An(a, a.return)), l & 64 && Fn && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var u = Sn;
        if (Nt(t, e), Dt(e), l & 512 && (ut || a === null || An(a, a.return)), l & 4) {
          var c = a !== null ? a.memoizedState : null;
          if (l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, a = e.memoizedProps, u = u.ownerDocument || u;
                  t: switch (l) {
                    case "title":
                      c = u.getElementsByTagName("title")[0], (!c || c[xr] || c[pt] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = u.createElement(l), u.head.insertBefore(
                        c,
                        u.querySelector("head > title")
                      )), vt(c, l, a), c[pt] = e, ft(c), l = c;
                      break e;
                    case "link":
                      var p = og(
                        "link",
                        "href",
                        u
                      ).get(l + (a.href || ""));
                      if (p) {
                        for (var y = 0; y < p.length; y++)
                          if (c = p[y], c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && c.getAttribute("rel") === (a.rel == null ? null : a.rel) && c.getAttribute("title") === (a.title == null ? null : a.title) && c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            p.splice(y, 1);
                            break t;
                          }
                      }
                      c = u.createElement(l), vt(c, l, a), u.head.appendChild(c);
                      break;
                    case "meta":
                      if (p = og(
                        "meta",
                        "content",
                        u
                      ).get(l + (a.content || ""))) {
                        for (y = 0; y < p.length; y++)
                          if (c = p[y], c.getAttribute("content") === (a.content == null ? null : "" + a.content) && c.getAttribute("name") === (a.name == null ? null : a.name) && c.getAttribute("property") === (a.property == null ? null : a.property) && c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && c.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            p.splice(y, 1);
                            break t;
                          }
                      }
                      c = u.createElement(l), vt(c, l, a), u.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, l));
                  }
                  c[pt] = e, ft(c), l = c;
                }
                e.stateNode = l;
              } else
                ug(
                  u,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = ig(
                u,
                l,
                e.memoizedProps
              );
          else
            c !== l ? (c === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : c.count--, l === null ? ug(
              u,
              e.type,
              e.stateNode
            ) : ig(
              u,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && vc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Nt(t, e), Dt(e), l & 512 && (ut || a === null || An(a, a.return)), a !== null && l & 4 && vc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Nt(t, e), Dt(e), l & 512 && (ut || a === null || An(a, a.return)), e.flags & 32) {
          u = e.stateNode;
          try {
            Cl(u, "");
          } catch (oe) {
            Be(e, e.return, oe);
          }
        }
        l & 4 && e.stateNode != null && (u = e.memoizedProps, vc(
          e,
          u,
          a !== null ? a.memoizedProps : u
        )), l & 1024 && (xc = !0);
        break;
      case 6:
        if (Nt(t, e), Dt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          l = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = l;
          } catch (oe) {
            Be(e, e.return, oe);
          }
        }
        break;
      case 3:
        if (Ko = null, u = Sn, Sn = Xo(t.containerInfo), Nt(t, e), Sn = u, Dt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            er(t.containerInfo);
          } catch (oe) {
            Be(e, e.return, oe);
          }
        xc && (xc = !1, um(e));
        break;
      case 4:
        l = Sn, Sn = Xo(
          e.stateNode.containerInfo
        ), Nt(t, e), Dt(e), Sn = l;
        break;
      case 12:
        Nt(t, e), Dt(e);
        break;
      case 31:
        Nt(t, e), Dt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, _o(e, l)));
        break;
      case 13:
        Nt(t, e), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Do = St()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, _o(e, l)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var M = a !== null && a.memoizedState !== null, H = Fn, X = ut;
        if (Fn = H || u, ut = X || M, Nt(t, e), ut = X, Fn = H, Dt(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || M || Fn || ut || ol(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                M = a = t;
                try {
                  if (c = M.stateNode, u)
                    p = c.style, typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none";
                  else {
                    y = M.stateNode;
                    var F = M.memoizedProps.style, k = F != null && F.hasOwnProperty("display") ? F.display : null;
                    y.style.display = k == null || typeof k == "boolean" ? "" : ("" + k).trim();
                  }
                } catch (oe) {
                  Be(M, M.return, oe);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                M = t;
                try {
                  M.stateNode.nodeValue = u ? "" : M.memoizedProps;
                } catch (oe) {
                  Be(M, M.return, oe);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                M = t;
                try {
                  var G = M.stateNode;
                  u ? Pm(G, !0) : Pm(M.stateNode, !1);
                } catch (oe) {
                  Be(M, M.return, oe);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, _o(e, a))));
        break;
      case 19:
        Nt(t, e), Dt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, _o(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Nt(t, e), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Ip(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, c = bc(e);
            wo(e, c, u);
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (Cl(p, ""), a.flags &= -33);
            var y = bc(e);
            wo(e, y, p);
            break;
          case 3:
          case 4:
            var M = a.stateNode.containerInfo, H = bc(e);
            Sc(
              e,
              H,
              M
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (X) {
        Be(e, e.return, X);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function um(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        um(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Wn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        nm(e, t.alternate, t), t = t.sibling;
  }
  function ol(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          xa(4, t, t.return), ol(t);
          break;
        case 1:
          An(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Pp(
            t,
            t.return,
            a
          ), ol(t);
          break;
        case 27:
          ai(t.stateNode);
        case 26:
        case 5:
          An(t, t.return), ol(t);
          break;
        case 22:
          t.memoizedState === null && ol(t);
          break;
        case 30:
          ol(t);
          break;
        default:
          ol(t);
      }
      e = e.sibling;
    }
  }
  function In(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, u = e, c = t, p = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          In(
            u,
            c,
            a
          ), Kr(4, c);
          break;
        case 1:
          if (In(
            u,
            c,
            a
          ), l = c, u = l.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (H) {
              Be(l, l.return, H);
            }
          if (l = c, u = l.updateQueue, u !== null) {
            var y = l.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  kh(M[u], y);
            } catch (H) {
              Be(l, l.return, H);
            }
          }
          a && p & 64 && Fp(c), Zr(c, c.return);
          break;
        case 27:
          em(c);
        case 26:
        case 5:
          In(
            u,
            c,
            a
          ), a && l === null && p & 4 && Wp(c), Zr(c, c.return);
          break;
        case 12:
          In(
            u,
            c,
            a
          );
          break;
        case 31:
          In(
            u,
            c,
            a
          ), a && p & 4 && rm(u, c);
          break;
        case 13:
          In(
            u,
            c,
            a
          ), a && p & 4 && im(u, c);
          break;
        case 22:
          c.memoizedState === null && In(
            u,
            c,
            a
          ), Zr(c, c.return);
          break;
        case 30:
          break;
        default:
          In(
            u,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ec(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Br(a));
  }
  function Cc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Br(e));
  }
  function xn(e, t, a, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        sm(
          e,
          t,
          a,
          l
        ), t = t.sibling;
  }
  function sm(e, t, a, l) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xn(
          e,
          t,
          a,
          l
        ), u & 2048 && Kr(9, t);
        break;
      case 1:
        xn(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        xn(
          e,
          t,
          a,
          l
        ), u & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Br(e)));
        break;
      case 12:
        if (u & 2048) {
          xn(
            e,
            t,
            a,
            l
          ), e = t.stateNode;
          try {
            var c = t.memoizedProps, p = c.id, y = c.onPostCommit;
            typeof y == "function" && y(
              p,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Be(t, t.return, M);
          }
        } else
          xn(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        xn(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        xn(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, p = t.alternate, t.memoizedState !== null ? c._visibility & 2 ? xn(
          e,
          t,
          a,
          l
        ) : Jr(e, t) : c._visibility & 2 ? xn(
          e,
          t,
          a,
          l
        ) : (c._visibility |= 2, Gl(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Ec(p, t);
        break;
      case 24:
        xn(
          e,
          t,
          a,
          l
        ), u & 2048 && Cc(t.alternate, t);
        break;
      default:
        xn(
          e,
          t,
          a,
          l
        );
    }
  }
  function Gl(e, t, a, l, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, p = t, y = a, M = l, H = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          Gl(
            c,
            p,
            y,
            M,
            u
          ), Kr(8, p);
          break;
        case 23:
          break;
        case 22:
          var X = p.stateNode;
          p.memoizedState !== null ? X._visibility & 2 ? Gl(
            c,
            p,
            y,
            M,
            u
          ) : Jr(
            c,
            p
          ) : (X._visibility |= 2, Gl(
            c,
            p,
            y,
            M,
            u
          )), u && H & 2048 && Ec(
            p.alternate,
            p
          );
          break;
        case 24:
          Gl(
            c,
            p,
            y,
            M,
            u
          ), u && H & 2048 && Cc(p.alternate, p);
          break;
        default:
          Gl(
            c,
            p,
            y,
            M,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Jr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, u = l.flags;
        switch (l.tag) {
          case 22:
            Jr(a, l), u & 2048 && Ec(
              l.alternate,
              l
            );
            break;
          case 24:
            Jr(a, l), u & 2048 && Cc(l.alternate, l);
            break;
          default:
            Jr(a, l);
        }
        t = t.sibling;
      }
  }
  var Fr = 8192;
  function Vl(e, t, a) {
    if (e.subtreeFlags & Fr)
      for (e = e.child; e !== null; )
        cm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function cm(e, t, a) {
    switch (e.tag) {
      case 26:
        Vl(
          e,
          t,
          a
        ), e.flags & Fr && e.memoizedState !== null && g1(
          a,
          Sn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Vl(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var l = Sn;
        Sn = Xo(e.stateNode.containerInfo), Vl(
          e,
          t,
          a
        ), Sn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Fr, Fr = 16777216, Vl(
          e,
          t,
          a
        ), Fr = l) : Vl(
          e,
          t,
          a
        ));
        break;
      default:
        Vl(
          e,
          t,
          a
        );
    }
  }
  function fm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Pr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          dt = l, hm(
            l,
            e
          );
        }
      fm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        dm(e), e = e.sibling;
  }
  function dm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Pr(e), e.flags & 2048 && xa(9, e, e.return);
        break;
      case 3:
        Pr(e);
        break;
      case 12:
        Pr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, No(e)) : Pr(e);
        break;
      default:
        Pr(e);
    }
  }
  function No(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          dt = l, hm(
            l,
            e
          );
        }
      fm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          xa(8, t, t.return), No(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, No(t));
          break;
        default:
          No(t);
      }
      e = e.sibling;
    }
  }
  function hm(e, t) {
    for (; dt !== null; ) {
      var a = dt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          xa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Br(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, dt = l;
      else
        e: for (a = e; dt !== null; ) {
          l = dt;
          var u = l.sibling, c = l.return;
          if (am(l), l === a) {
            dt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, dt = u;
            break e;
          }
          dt = c;
        }
    }
  }
  var _b = {
    getCacheForType: function(e) {
      var t = gt(rt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return gt(rt).controller.signal;
    }
  }, Nb = typeof WeakMap == "function" ? WeakMap : Map, Me = 0, $e = null, xe = null, Ce = 0, De = 0, Qt = null, Ea = !1, Xl = !1, Tc = !1, ea = 0, Pe = 0, Ca = 0, ul = 0, Rc = 0, Kt = 0, Ql = 0, Wr = null, Bt = null, Ac = !1, Do = 0, pm = 0, Bo = 1 / 0, jo = null, Ta = null, ct = 0, Ra = null, Kl = null, ta = 0, Oc = 0, Mc = null, mm = null, Ir = 0, zc = null;
  function Zt() {
    return (Me & 2) !== 0 && Ce !== 0 ? Ce & -Ce : B.T !== null ? jc() : _d();
  }
  function gm() {
    if (Kt === 0)
      if ((Ce & 536870912) === 0 || Re) {
        var e = qi;
        qi <<= 1, (qi & 3932160) === 0 && (qi = 262144), Kt = e;
      } else Kt = 536870912;
    return e = Vt.current, e !== null && (e.flags |= 32), Kt;
  }
  function jt(e, t, a) {
    (e === $e && (De === 2 || De === 9) || e.cancelPendingCommit !== null) && (Zl(e, 0), Aa(
      e,
      Ce,
      Kt,
      !1
    )), Sr(e, a), ((Me & 2) === 0 || e !== $e) && (e === $e && ((Me & 2) === 0 && (ul |= a), Pe === 4 && Aa(
      e,
      Ce,
      Kt,
      !1
    )), On(e));
  }
  function ym(e, t, a) {
    if ((Me & 6) !== 0) throw Error(o(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || br(e, t), u = l ? jb(e, t) : _c(e, t, !0), c = l;
    do {
      if (u === 0) {
        Xl && !l && Aa(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !Db(a)) {
          u = _c(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var p = 0;
          else
            p = e.pendingLanes & -536870913, p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
          if (p !== 0) {
            t = p;
            e: {
              var y = e;
              u = Wr;
              var M = y.current.memoizedState.isDehydrated;
              if (M && (Zl(y, p).flags |= 256), p = _c(
                y,
                p,
                !1
              ), p !== 2) {
                if (Tc && !M) {
                  y.errorRecoveryDisabledLanes |= c, ul |= c, u = 4;
                  break e;
                }
                c = Bt, Bt = u, c !== null && (Bt === null ? Bt = c : Bt.push.apply(
                  Bt,
                  c
                ));
              }
              u = p;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Zl(e, 0), Aa(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, c = u, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Aa(
                l,
                t,
                Kt,
                !Ea
              );
              break e;
            case 2:
              Bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = Do + 300 - St(), 10 < u)) {
            if (Aa(
              l,
              t,
              Kt,
              !Ea
            ), Vi(l, 0, !0) !== 0) break e;
            ta = t, l.timeoutHandle = Zm(
              vm.bind(
                null,
                l,
                a,
                Bt,
                jo,
                Ac,
                t,
                Kt,
                ul,
                Ql,
                Ea,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          vm(
            l,
            a,
            Bt,
            jo,
            Ac,
            t,
            Kt,
            ul,
            Ql,
            Ea,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    On(e);
  }
  function vm(e, t, a, l, u, c, p, y, M, H, X, F, k, G) {
    if (e.timeoutHandle = -1, F = t.subtreeFlags, F & 8192 || (F & 16785408) === 16785408) {
      F = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: $n
      }, cm(
        t,
        c,
        F
      );
      var oe = (c & 62914560) === c ? Do - St() : (c & 4194048) === c ? pm - St() : 0;
      if (oe = y1(
        F,
        oe
      ), oe !== null) {
        ta = c, e.cancelPendingCommit = oe(
          Am.bind(
            null,
            e,
            t,
            c,
            a,
            l,
            u,
            p,
            y,
            M,
            X,
            F,
            null,
            k,
            G
          )
        ), Aa(e, c, p, !H);
        return;
      }
    }
    Am(
      e,
      t,
      c,
      a,
      l,
      u,
      p,
      y,
      M
    );
  }
  function Db(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var u = a[l], c = u.getSnapshot;
          u = u.value;
          try {
            if (!qt(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Aa(e, t, a, l) {
    t &= ~Rc, t &= ~ul, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Yt(u), p = 1 << c;
      l[c] = -1, u &= ~p;
    }
    a !== 0 && Md(e, a, t);
  }
  function Uo() {
    return (Me & 6) === 0 ? (ei(0), !1) : !0;
  }
  function wc() {
    if (xe !== null) {
      if (De === 0)
        var e = xe.return;
      else
        e = xe, Vn = Ia = null, Qs(e), Hl = null, Ur = 0, e = xe;
      for (; e !== null; )
        Jp(e.alternate, e), e = e.return;
      xe = null;
    }
  }
  function Zl(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, Ib(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ta = 0, wc(), $e = e, xe = a = qn(e.current, null), Ce = t, De = 0, Qt = null, Ea = !1, Xl = br(e, t), Tc = !1, Ql = Kt = Rc = ul = Ca = Pe = 0, Bt = Wr = null, Ac = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var u = 31 - Yt(l), c = 1 << u;
        t |= e[u], l &= ~c;
      }
    return ea = t, no(), a;
  }
  function bm(e, t) {
    ve = null, B.H = Vr, t === Ll || t === co ? (t = jh(), De = 3) : t === Bs ? (t = jh(), De = 4) : De = t === uc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Qt = t, xe === null && (Pe = 1, Ro(
      e,
      ln(t, e.current)
    ));
  }
  function Sm() {
    var e = Vt.current;
    return e === null ? !0 : (Ce & 4194048) === Ce ? sn === null : (Ce & 62914560) === Ce || (Ce & 536870912) !== 0 ? e === sn : !1;
  }
  function xm() {
    var e = B.H;
    return B.H = Vr, e === null ? Vr : e;
  }
  function Em() {
    var e = B.A;
    return B.A = _b, e;
  }
  function Lo() {
    Pe = 4, Ea || (Ce & 4194048) !== Ce && Vt.current !== null || (Xl = !0), (Ca & 134217727) === 0 && (ul & 134217727) === 0 || $e === null || Aa(
      $e,
      Ce,
      Kt,
      !1
    );
  }
  function _c(e, t, a) {
    var l = Me;
    Me |= 2;
    var u = xm(), c = Em();
    ($e !== e || Ce !== t) && (jo = null, Zl(e, t)), t = !1;
    var p = Pe;
    e: do
      try {
        if (De !== 0 && xe !== null) {
          var y = xe, M = Qt;
          switch (De) {
            case 8:
              wc(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Vt.current === null && (t = !0);
              var H = De;
              if (De = 0, Qt = null, Jl(e, y, M, H), a && Xl) {
                p = 0;
                break e;
              }
              break;
            default:
              H = De, De = 0, Qt = null, Jl(e, y, M, H);
          }
        }
        Bb(), p = Pe;
        break;
      } catch (X) {
        bm(e, X);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Vn = Ia = null, Me = l, B.H = u, B.A = c, xe === null && ($e = null, Ce = 0, no()), p;
  }
  function Bb() {
    for (; xe !== null; ) Cm(xe);
  }
  function jb(e, t) {
    var a = Me;
    Me |= 2;
    var l = xm(), u = Em();
    $e !== e || Ce !== t ? (jo = null, Bo = St() + 500, Zl(e, t)) : Xl = br(
      e,
      t
    );
    e: do
      try {
        if (De !== 0 && xe !== null) {
          t = xe;
          var c = Qt;
          t: switch (De) {
            case 1:
              De = 0, Qt = null, Jl(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Dh(c)) {
                De = 0, Qt = null, Tm(t);
                break;
              }
              t = function() {
                De !== 2 && De !== 9 || $e !== e || (De = 7), On(e);
              }, c.then(t, t);
              break e;
            case 3:
              De = 7;
              break e;
            case 4:
              De = 5;
              break e;
            case 7:
              Dh(c) ? (De = 0, Qt = null, Tm(t)) : (De = 0, Qt = null, Jl(e, t, c, 7));
              break;
            case 5:
              var p = null;
              switch (xe.tag) {
                case 26:
                  p = xe.memoizedState;
                case 5:
                case 27:
                  var y = xe;
                  if (p ? sg(p) : y.stateNode.complete) {
                    De = 0, Qt = null;
                    var M = y.sibling;
                    if (M !== null) xe = M;
                    else {
                      var H = y.return;
                      H !== null ? (xe = H, Ho(H)) : xe = null;
                    }
                    break t;
                  }
              }
              De = 0, Qt = null, Jl(e, t, c, 5);
              break;
            case 6:
              De = 0, Qt = null, Jl(e, t, c, 6);
              break;
            case 8:
              wc(), Pe = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        Ub();
        break;
      } catch (X) {
        bm(e, X);
      }
    while (!0);
    return Vn = Ia = null, B.H = l, B.A = u, Me = a, xe !== null ? 0 : ($e = null, Ce = 0, no(), Pe);
  }
  function Ub() {
    for (; xe !== null && !ge(); )
      Cm(xe);
  }
  function Cm(e) {
    var t = Kp(e.alternate, e, ea);
    e.memoizedProps = e.pendingProps, t === null ? Ho(e) : xe = t;
  }
  function Tm(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Yp(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ce
        );
        break;
      case 11:
        t = Yp(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ce
        );
        break;
      case 5:
        Qs(t);
      default:
        Jp(a, t), t = xe = Eh(t, ea), t = Kp(a, t, ea);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ho(e) : xe = t;
  }
  function Jl(e, t, a, l) {
    Vn = Ia = null, Qs(t), Hl = null, Ur = 0;
    var u = t.return;
    try {
      if (Tb(
        e,
        u,
        t,
        a,
        Ce
      )) {
        Pe = 1, Ro(
          e,
          ln(a, e.current)
        ), xe = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw xe = u, c;
      Pe = 1, Ro(
        e,
        ln(a, e.current)
      ), xe = null;
      return;
    }
    t.flags & 32768 ? (Re || l === 1 ? e = !0 : Xl || (Ce & 536870912) !== 0 ? e = !1 : (Ea = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Vt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Rm(t, e)) : Ho(t);
  }
  function Ho(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Rm(
          t,
          Ea
        );
        return;
      }
      e = t.return;
      var a = Ob(
        t.alternate,
        t,
        ea
      );
      if (a !== null) {
        xe = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        xe = t;
        return;
      }
      xe = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function Rm(e, t) {
    do {
      var a = Mb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, xe = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        xe = e;
        return;
      }
      xe = e = a;
    } while (e !== null);
    Pe = 6, xe = null;
  }
  function Am(e, t, a, l, u, c, p, y, M) {
    e.cancelPendingCommit = null;
    do
      ko();
    while (ct !== 0);
    if ((Me & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (c = t.lanes | t.childLanes, c |= bs, mv(
        e,
        a,
        c,
        p,
        y,
        M
      ), e === $e && (xe = $e = null, Ce = 0), Kl = t, Ra = e, ta = a, Oc = c, Mc = u, mm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, $b(lt, function() {
        return _m(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = B.T, B.T = null, u = J.p, J.p = 2, p = Me, Me |= 4;
        try {
          zb(e, t, a);
        } finally {
          Me = p, J.p = u, B.T = l;
        }
      }
      ct = 1, Om(), Mm(), zm();
    }
  }
  function Om() {
    if (ct === 1) {
      ct = 0;
      var e = Ra, t = Kl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = B.T, B.T = null;
        var l = J.p;
        J.p = 2;
        var u = Me;
        Me |= 4;
        try {
          om(t, e);
          var c = Gc, p = hh(e.containerInfo), y = c.focusedElem, M = c.selectionRange;
          if (p !== y && y && y.ownerDocument && dh(
            y.ownerDocument.documentElement,
            y
          )) {
            if (M !== null && ps(y)) {
              var H = M.start, X = M.end;
              if (X === void 0 && (X = H), "selectionStart" in y)
                y.selectionStart = H, y.selectionEnd = Math.min(
                  X,
                  y.value.length
                );
              else {
                var F = y.ownerDocument || document, k = F && F.defaultView || window;
                if (k.getSelection) {
                  var G = k.getSelection(), oe = y.textContent.length, he = Math.min(M.start, oe), Le = M.end === void 0 ? he : Math.min(M.end, oe);
                  !G.extend && he > Le && (p = Le, Le = he, he = p);
                  var j = fh(
                    y,
                    he
                  ), w = fh(
                    y,
                    Le
                  );
                  if (j && w && (G.rangeCount !== 1 || G.anchorNode !== j.node || G.anchorOffset !== j.offset || G.focusNode !== w.node || G.focusOffset !== w.offset)) {
                    var L = F.createRange();
                    L.setStart(j.node, j.offset), G.removeAllRanges(), he > Le ? (G.addRange(L), G.extend(w.node, w.offset)) : (L.setEnd(w.node, w.offset), G.addRange(L));
                  }
                }
              }
            }
            for (F = [], G = y; G = G.parentNode; )
              G.nodeType === 1 && F.push({
                element: G,
                left: G.scrollLeft,
                top: G.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < F.length; y++) {
              var Z = F[y];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          Po = !!qc, Gc = qc = null;
        } finally {
          Me = u, J.p = l, B.T = a;
        }
      }
      e.current = t, ct = 2;
    }
  }
  function Mm() {
    if (ct === 2) {
      ct = 0;
      var e = Ra, t = Kl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = B.T, B.T = null;
        var l = J.p;
        J.p = 2;
        var u = Me;
        Me |= 4;
        try {
          nm(e, t.alternate, t);
        } finally {
          Me = u, J.p = l, B.T = a;
        }
      }
      ct = 3;
    }
  }
  function zm() {
    if (ct === 4 || ct === 3) {
      ct = 0, ki();
      var e = Ra, t = Kl, a = ta, l = mm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? ct = 5 : (ct = 0, Kl = Ra = null, wm(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (u === 0 && (Ta = null), Ju(a), t = t.stateNode, $t && typeof $t.onCommitFiberRoot == "function")
        try {
          $t.onCommitFiberRoot(
            Rt,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = B.T, u = J.p, J.p = 2, B.T = null;
        try {
          for (var c = e.onRecoverableError, p = 0; p < l.length; p++) {
            var y = l[p];
            c(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          B.T = t, J.p = u;
        }
      }
      (ta & 3) !== 0 && ko(), On(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === zc ? Ir++ : (Ir = 0, zc = e) : Ir = 0, ei(0);
    }
  }
  function wm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Br(t)));
  }
  function ko() {
    return Om(), Mm(), zm(), _m();
  }
  function _m() {
    if (ct !== 5) return !1;
    var e = Ra, t = Oc;
    Oc = 0;
    var a = Ju(ta), l = B.T, u = J.p;
    try {
      J.p = 32 > a ? 32 : a, B.T = null, a = Mc, Mc = null;
      var c = Ra, p = ta;
      if (ct = 0, Kl = Ra = null, ta = 0, (Me & 6) !== 0) throw Error(o(331));
      var y = Me;
      if (Me |= 4, dm(c.current), sm(
        c,
        c.current,
        p,
        a
      ), Me = y, ei(0, !1), $t && typeof $t.onPostCommitFiberRoot == "function")
        try {
          $t.onPostCommitFiberRoot(Rt, c);
        } catch {
        }
      return !0;
    } finally {
      J.p = u, B.T = l, wm(e, t);
    }
  }
  function Nm(e, t, a) {
    t = ln(a, t), t = oc(e.stateNode, t, 2), e = va(e, t, 2), e !== null && (Sr(e, 2), On(e));
  }
  function Be(e, t, a) {
    if (e.tag === 3)
      Nm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Nm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ta === null || !Ta.has(l))) {
            e = ln(a, e), a = Dp(2), l = va(t, a, 2), l !== null && (Bp(
              a,
              l,
              t,
              e
            ), Sr(l, 2), On(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nc(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Nb();
      var u = /* @__PURE__ */ new Set();
      l.set(t, u);
    } else
      u = l.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), l.set(t, u));
    u.has(a) || (Tc = !0, u.add(a), e = Lb.bind(null, e, t, a), t.then(e, e));
  }
  function Lb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, $e === e && (Ce & a) === a && (Pe === 4 || Pe === 3 && (Ce & 62914560) === Ce && 300 > St() - Do ? (Me & 2) === 0 && Zl(e, 0) : Rc |= a, Ql === Ce && (Ql = 0)), On(e);
  }
  function Dm(e, t) {
    t === 0 && (t = Od()), e = Fa(e, t), e !== null && (Sr(e, t), On(e));
  }
  function Hb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Dm(e, a);
  }
  function kb(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(t), Dm(e, a);
  }
  function $b(e, t) {
    return en(e, t);
  }
  var $o = null, Fl = null, Dc = !1, Yo = !1, Bc = !1, Oa = 0;
  function On(e) {
    e !== Fl && e.next === null && (Fl === null ? $o = Fl = e : Fl = Fl.next = e), Yo = !0, Dc || (Dc = !0, qb());
  }
  function ei(e, t) {
    if (!Bc && Yo) {
      Bc = !0;
      do
        for (var a = !1, l = $o; l !== null; ) {
          if (e !== 0) {
            var u = l.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var p = l.suspendedLanes, y = l.pingedLanes;
              c = (1 << 31 - Yt(42 | e) + 1) - 1, c &= u & ~(p & ~y), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, Lm(l, c));
          } else
            c = Ce, c = Vi(
              l,
              l === $e ? c : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (c & 3) === 0 || br(l, c) || (a = !0, Lm(l, c));
          l = l.next;
        }
      while (a);
      Bc = !1;
    }
  }
  function Yb() {
    Bm();
  }
  function Bm() {
    Yo = Dc = !1;
    var e = 0;
    Oa !== 0 && Wb() && (e = Oa);
    for (var t = St(), a = null, l = $o; l !== null; ) {
      var u = l.next, c = jm(l, t);
      c === 0 ? (l.next = null, a === null ? $o = u : a.next = u, u === null && (Fl = a)) : (a = l, (e !== 0 || (c & 3) !== 0) && (Yo = !0)), l = u;
    }
    ct !== 0 && ct !== 5 || ei(e), Oa !== 0 && (Oa = 0);
  }
  function jm(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var p = 31 - Yt(c), y = 1 << p, M = u[p];
      M === -1 ? ((y & a) === 0 || (y & l) !== 0) && (u[p] = pv(y, t)) : M <= t && (e.expiredLanes |= y), c &= ~y;
    }
    if (t = $e, a = Ce, a = Vi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (De === 2 || De === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Ga(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || br(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Ga(l), Ju(a)) {
        case 2:
        case 8:
          a = vr;
          break;
        case 32:
          a = lt;
          break;
        case 268435456:
          a = Et;
          break;
        default:
          a = lt;
      }
      return l = Um.bind(null, e), a = en(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Ga(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Um(e, t) {
    if (ct !== 0 && ct !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (ko() && e.callbackNode !== a)
      return null;
    var l = Ce;
    return l = Vi(
      e,
      e === $e ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (ym(e, l, t), jm(e, St()), e.callbackNode != null && e.callbackNode === a ? Um.bind(null, e) : null);
  }
  function Lm(e, t) {
    if (ko()) return null;
    ym(e, t, !0);
  }
  function qb() {
    e1(function() {
      (Me & 6) !== 0 ? en(
        yr,
        Yb
      ) : Bm();
    });
  }
  function jc() {
    if (Oa === 0) {
      var e = jl;
      e === 0 && (e = Yi, Yi <<= 1, (Yi & 261888) === 0 && (Yi = 256)), Oa = e;
    }
    return Oa;
  }
  function Hm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Zi("" + e);
  }
  function km(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Gb(e, t, a, l, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var c = Hm(
        (u[zt] || null).action
      ), p = l.submitter;
      p && (t = (t = p[zt] || null) ? Hm(t.formAction) : p.getAttribute("formAction"), t !== null && (c = t, p = null));
      var y = new Wi(
        "action",
        "action",
        null,
        l,
        u
      );
      e.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Oa !== 0) {
                  var M = p ? km(u, p) : new FormData(u);
                  tc(
                    a,
                    {
                      pending: !0,
                      data: M,
                      method: u.method,
                      action: c
                    },
                    null,
                    M
                  );
                }
              } else
                typeof c == "function" && (y.preventDefault(), M = p ? km(u, p) : new FormData(u), tc(
                  a,
                  {
                    pending: !0,
                    data: M,
                    method: u.method,
                    action: c
                  },
                  c,
                  M
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Uc = 0; Uc < vs.length; Uc++) {
    var Lc = vs[Uc], Vb = Lc.toLowerCase(), Xb = Lc[0].toUpperCase() + Lc.slice(1);
    bn(
      Vb,
      "on" + Xb
    );
  }
  bn(gh, "onAnimationEnd"), bn(yh, "onAnimationIteration"), bn(vh, "onAnimationStart"), bn("dblclick", "onDoubleClick"), bn("focusin", "onFocus"), bn("focusout", "onBlur"), bn(ob, "onTransitionRun"), bn(ub, "onTransitionStart"), bn(sb, "onTransitionCancel"), bn(bh, "onTransitionEnd"), xl("onMouseEnter", ["mouseout", "mouseover"]), xl("onMouseLeave", ["mouseout", "mouseover"]), xl("onPointerEnter", ["pointerout", "pointerover"]), xl("onPointerLeave", ["pointerout", "pointerover"]), Qa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Qa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Qa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Qa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Qa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Qa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ti = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Qb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti)
  );
  function $m(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], u = l.event;
      l = l.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var p = l.length - 1; 0 <= p; p--) {
            var y = l[p], M = y.instance, H = y.currentTarget;
            if (y = y.listener, M !== c && u.isPropagationStopped())
              break e;
            c = y, u.currentTarget = H;
            try {
              c(u);
            } catch (X) {
              to(X);
            }
            u.currentTarget = null, c = M;
          }
        else
          for (p = 0; p < l.length; p++) {
            if (y = l[p], M = y.instance, H = y.currentTarget, y = y.listener, M !== c && u.isPropagationStopped())
              break e;
            c = y, u.currentTarget = H;
            try {
              c(u);
            } catch (X) {
              to(X);
            }
            u.currentTarget = null, c = M;
          }
      }
    }
  }
  function Ee(e, t) {
    var a = t[Fu];
    a === void 0 && (a = t[Fu] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (Ym(t, e, 2, !1), a.add(l));
  }
  function Hc(e, t, a) {
    var l = 0;
    t && (l |= 4), Ym(
      a,
      e,
      l,
      t
    );
  }
  var qo = "_reactListening" + Math.random().toString(36).slice(2);
  function kc(e) {
    if (!e[qo]) {
      e[qo] = !0, Bd.forEach(function(a) {
        a !== "selectionchange" && (Qb.has(a) || Hc(a, !1, e), Hc(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[qo] || (t[qo] = !0, Hc("selectionchange", !1, t));
    }
  }
  function Ym(e, t, a, l) {
    switch (gg(t)) {
      case 2:
        var u = S1;
        break;
      case 8:
        u = x1;
        break;
      default:
        u = ef;
    }
    a = u.bind(
      null,
      t,
      a,
      e
    ), u = void 0, !rs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), l ? u !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, a, !0) : u !== void 0 ? e.addEventListener(t, a, {
      passive: u
    }) : e.addEventListener(t, a, !1);
  }
  function $c(e, t, a, l, u) {
    var c = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var p = l.tag;
        if (p === 3 || p === 4) {
          var y = l.stateNode.containerInfo;
          if (y === u) break;
          if (p === 4)
            for (p = l.return; p !== null; ) {
              var M = p.tag;
              if ((M === 3 || M === 4) && p.stateNode.containerInfo === u)
                return;
              p = p.return;
            }
          for (; y !== null; ) {
            if (p = vl(y), p === null) return;
            if (M = p.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              l = c = p;
              continue e;
            }
            y = y.parentNode;
          }
        }
        l = l.return;
      }
    Qd(function() {
      var H = c, X = as(a), F = [];
      e: {
        var k = Sh.get(e);
        if (k !== void 0) {
          var G = Wi, oe = e;
          switch (e) {
            case "keypress":
              if (Fi(a) === 0) break e;
            case "keydown":
            case "keyup":
              G = kv;
              break;
            case "focusin":
              oe = "focus", G = ss;
              break;
            case "focusout":
              oe = "blur", G = ss;
              break;
            case "beforeblur":
            case "afterblur":
              G = ss;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              G = Jd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = Ov;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = qv;
              break;
            case gh:
            case yh:
            case vh:
              G = wv;
              break;
            case bh:
              G = Vv;
              break;
            case "scroll":
            case "scrollend":
              G = Rv;
              break;
            case "wheel":
              G = Qv;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = Nv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = Pd;
              break;
            case "toggle":
            case "beforetoggle":
              G = Zv;
          }
          var he = (t & 4) !== 0, Le = !he && (e === "scroll" || e === "scrollend"), j = he ? k !== null ? k + "Capture" : null : k;
          he = [];
          for (var w = H, L; w !== null; ) {
            var Z = w;
            if (L = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || L === null || j === null || (Z = Cr(w, j), Z != null && he.push(
              ni(w, Z, L)
            )), Le) break;
            w = w.return;
          }
          0 < he.length && (k = new G(
            k,
            oe,
            null,
            a,
            X
          ), F.push({ event: k, listeners: he }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (k = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", k && a !== ns && (oe = a.relatedTarget || a.fromElement) && (vl(oe) || oe[yl]))
            break e;
          if ((G || k) && (k = X.window === X ? X : (k = X.ownerDocument) ? k.defaultView || k.parentWindow : window, G ? (oe = a.relatedTarget || a.toElement, G = H, oe = oe ? vl(oe) : null, oe !== null && (Le = f(oe), he = oe.tag, oe !== Le || he !== 5 && he !== 27 && he !== 6) && (oe = null)) : (G = null, oe = H), G !== oe)) {
            if (he = Jd, Z = "onMouseLeave", j = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (he = Pd, Z = "onPointerLeave", j = "onPointerEnter", w = "pointer"), Le = G == null ? k : Er(G), L = oe == null ? k : Er(oe), k = new he(
              Z,
              w + "leave",
              G,
              a,
              X
            ), k.target = Le, k.relatedTarget = L, Z = null, vl(X) === H && (he = new he(
              j,
              w + "enter",
              oe,
              a,
              X
            ), he.target = L, he.relatedTarget = Le, Z = he), Le = Z, G && oe)
              t: {
                for (he = Kb, j = G, w = oe, L = 0, Z = j; Z; Z = he(Z))
                  L++;
                Z = 0;
                for (var se = w; se; se = he(se))
                  Z++;
                for (; 0 < L - Z; )
                  j = he(j), L--;
                for (; 0 < Z - L; )
                  w = he(w), Z--;
                for (; L--; ) {
                  if (j === w || w !== null && j === w.alternate) {
                    he = j;
                    break t;
                  }
                  j = he(j), w = he(w);
                }
                he = null;
              }
            else he = null;
            G !== null && qm(
              F,
              k,
              G,
              he,
              !1
            ), oe !== null && Le !== null && qm(
              F,
              Le,
              oe,
              he,
              !0
            );
          }
        }
        e: {
          if (k = H ? Er(H) : window, G = k.nodeName && k.nodeName.toLowerCase(), G === "select" || G === "input" && k.type === "file")
            var Ae = rh;
          else if (ah(k))
            if (ih)
              Ae = lb;
            else {
              Ae = nb;
              var ue = tb;
            }
          else
            G = k.nodeName, !G || G.toLowerCase() !== "input" || k.type !== "checkbox" && k.type !== "radio" ? H && ts(H.elementType) && (Ae = rh) : Ae = ab;
          if (Ae && (Ae = Ae(e, H))) {
            lh(
              F,
              Ae,
              a,
              X
            );
            break e;
          }
          ue && ue(e, k, H), e === "focusout" && H && k.type === "number" && H.memoizedProps.value != null && es(k, "number", k.value);
        }
        switch (ue = H ? Er(H) : window, e) {
          case "focusin":
            (ah(ue) || ue.contentEditable === "true") && (Ol = ue, ms = H, _r = null);
            break;
          case "focusout":
            _r = ms = Ol = null;
            break;
          case "mousedown":
            gs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gs = !1, ph(F, a, X);
            break;
          case "selectionchange":
            if (ib) break;
          case "keydown":
          case "keyup":
            ph(F, a, X);
        }
        var be;
        if (fs)
          e: {
            switch (e) {
              case "compositionstart":
                var Te = "onCompositionStart";
                break e;
              case "compositionend":
                Te = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Te = "onCompositionUpdate";
                break e;
            }
            Te = void 0;
          }
        else
          Al ? th(e, a) && (Te = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Te = "onCompositionStart");
        Te && (Wd && a.locale !== "ko" && (Al || Te !== "onCompositionStart" ? Te === "onCompositionEnd" && Al && (be = Kd()) : (fa = X, is = "value" in fa ? fa.value : fa.textContent, Al = !0)), ue = Go(H, Te), 0 < ue.length && (Te = new Fd(
          Te,
          e,
          null,
          a,
          X
        ), F.push({ event: Te, listeners: ue }), be ? Te.data = be : (be = nh(a), be !== null && (Te.data = be)))), (be = Fv ? Pv(e, a) : Wv(e, a)) && (Te = Go(H, "onBeforeInput"), 0 < Te.length && (ue = new Fd(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          X
        ), F.push({
          event: ue,
          listeners: Te
        }), ue.data = be)), Gb(
          F,
          e,
          H,
          a,
          X
        );
      }
      $m(F, t);
    });
  }
  function ni(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Go(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Cr(e, a), u != null && l.unshift(
        ni(e, u, c)
      ), u = Cr(e, t), u != null && l.push(
        ni(e, u, c)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Kb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function qm(e, t, a, l, u) {
    for (var c = t._reactName, p = []; a !== null && a !== l; ) {
      var y = a, M = y.alternate, H = y.stateNode;
      if (y = y.tag, M !== null && M === l) break;
      y !== 5 && y !== 26 && y !== 27 || H === null || (M = H, u ? (H = Cr(a, c), H != null && p.unshift(
        ni(a, H, M)
      )) : u || (H = Cr(a, c), H != null && p.push(
        ni(a, H, M)
      ))), a = a.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Zb = /\r\n?/g, Jb = /\u0000|\uFFFD/g;
  function Gm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Zb, `
`).replace(Jb, "");
  }
  function Vm(e, t) {
    return t = Gm(t), Gm(e) === t;
  }
  function Ue(e, t, a, l, u, c) {
    switch (a) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Cl(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Cl(e, "" + l);
        break;
      case "className":
        Qi(e, "class", l);
        break;
      case "tabIndex":
        Qi(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Qi(e, a, l);
        break;
      case "style":
        Vd(e, l, c);
        break;
      case "data":
        if (t !== "object") {
          Qi(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Zi("" + l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (a === "formAction" ? (t !== "input" && Ue(e, t, "name", u.name, u, null), Ue(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ue(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ue(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ue(e, t, "encType", u.encType, u, null), Ue(e, t, "method", u.method, u, null), Ue(e, t, "target", u.target, u, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Zi("" + l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = $n);
        break;
      case "onScroll":
        l != null && Ee("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ee("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Zi("" + l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "" + l) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        Ee("beforetoggle", e), Ee("toggle", e), Xi(e, "popover", l);
        break;
      case "xlinkActuate":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Xi(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Cv.get(a) || a, Xi(e, a, l));
    }
  }
  function Yc(e, t, a, l, u, c) {
    switch (a) {
      case "style":
        Vd(e, l, c);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Cl(e, l) : (typeof l == "number" || typeof l == "bigint") && Cl(e, "" + l);
        break;
      case "onScroll":
        l != null && Ee("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Ee("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = $n);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!jd.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), c = e[zt] || null, c = c != null ? c[a] : null, typeof c == "function" && e.removeEventListener(t, c, u), typeof l == "function")) {
              typeof c != "function" && c !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, u);
              break e;
            }
            a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Xi(e, a, l);
          }
    }
  }
  function vt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ee("error", e), Ee("load", e);
        var l = !1, u = !1, c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var p = a[c];
            if (p != null)
              switch (c) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ue(e, t, c, p, a, null);
              }
          }
        u && Ue(e, t, "srcSet", a.srcSet, a, null), l && Ue(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ee("invalid", e);
        var y = c = p = u = null, M = null, H = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var X = a[l];
            if (X != null)
              switch (l) {
                case "name":
                  u = X;
                  break;
                case "type":
                  p = X;
                  break;
                case "checked":
                  M = X;
                  break;
                case "defaultChecked":
                  H = X;
                  break;
                case "value":
                  c = X;
                  break;
                case "defaultValue":
                  y = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Ue(e, t, l, X, a, null);
              }
          }
        $d(
          e,
          c,
          y,
          M,
          H,
          p,
          u,
          !1
        );
        return;
      case "select":
        Ee("invalid", e), l = p = c = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (y = a[u], y != null))
            switch (u) {
              case "value":
                c = y;
                break;
              case "defaultValue":
                p = y;
                break;
              case "multiple":
                l = y;
              default:
                Ue(e, t, u, y, a, null);
            }
        t = c, a = p, e.multiple = !!l, t != null ? El(e, !!l, t, !1) : a != null && El(e, !!l, a, !0);
        return;
      case "textarea":
        Ee("invalid", e), c = u = l = null;
        for (p in a)
          if (a.hasOwnProperty(p) && (y = a[p], y != null))
            switch (p) {
              case "value":
                l = y;
                break;
              case "defaultValue":
                u = y;
                break;
              case "children":
                c = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(o(91));
                break;
              default:
                Ue(e, t, p, y, a, null);
            }
        qd(e, l, u, c);
        return;
      case "option":
        for (M in a)
          if (a.hasOwnProperty(M) && (l = a[M], l != null))
            switch (M) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ue(e, t, M, l, a, null);
            }
        return;
      case "dialog":
        Ee("beforetoggle", e), Ee("toggle", e), Ee("cancel", e), Ee("close", e);
        break;
      case "iframe":
      case "object":
        Ee("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ti.length; l++)
          Ee(ti[l], e);
        break;
      case "image":
        Ee("error", e), Ee("load", e);
        break;
      case "details":
        Ee("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ee("error", e), Ee("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (H in a)
          if (a.hasOwnProperty(H) && (l = a[H], l != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ue(e, t, H, l, a, null);
            }
        return;
      default:
        if (ts(t)) {
          for (X in a)
            a.hasOwnProperty(X) && (l = a[X], l !== void 0 && Yc(
              e,
              t,
              X,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (y in a)
      a.hasOwnProperty(y) && (l = a[y], l != null && Ue(e, t, y, l, a, null));
  }
  function Fb(e, t, a, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, c = null, p = null, y = null, M = null, H = null, X = null;
        for (G in a) {
          var F = a[G];
          if (a.hasOwnProperty(G) && F != null)
            switch (G) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = F;
              default:
                l.hasOwnProperty(G) || Ue(e, t, G, null, l, F);
            }
        }
        for (var k in l) {
          var G = l[k];
          if (F = a[k], l.hasOwnProperty(k) && (G != null || F != null))
            switch (k) {
              case "type":
                c = G;
                break;
              case "name":
                u = G;
                break;
              case "checked":
                H = G;
                break;
              case "defaultChecked":
                X = G;
                break;
              case "value":
                p = G;
                break;
              case "defaultValue":
                y = G;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (G != null)
                  throw Error(o(137, t));
                break;
              default:
                G !== F && Ue(
                  e,
                  t,
                  k,
                  G,
                  l,
                  F
                );
            }
        }
        Iu(
          e,
          p,
          y,
          M,
          H,
          X,
          c,
          u
        );
        return;
      case "select":
        G = p = y = k = null;
        for (c in a)
          if (M = a[c], a.hasOwnProperty(c) && M != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                G = M;
              default:
                l.hasOwnProperty(c) || Ue(
                  e,
                  t,
                  c,
                  null,
                  l,
                  M
                );
            }
        for (u in l)
          if (c = l[u], M = a[u], l.hasOwnProperty(u) && (c != null || M != null))
            switch (u) {
              case "value":
                k = c;
                break;
              case "defaultValue":
                y = c;
                break;
              case "multiple":
                p = c;
              default:
                c !== M && Ue(
                  e,
                  t,
                  u,
                  c,
                  l,
                  M
                );
            }
        t = y, a = p, l = G, k != null ? El(e, !!a, k, !1) : !!l != !!a && (t != null ? El(e, !!a, t, !0) : El(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        G = k = null;
        for (y in a)
          if (u = a[y], a.hasOwnProperty(y) && u != null && !l.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ue(e, t, y, null, l, u);
            }
        for (p in l)
          if (u = l[p], c = a[p], l.hasOwnProperty(p) && (u != null || c != null))
            switch (p) {
              case "value":
                k = u;
                break;
              case "defaultValue":
                G = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== c && Ue(e, t, p, u, l, c);
            }
        Yd(e, k, G);
        return;
      case "option":
        for (var oe in a)
          if (k = a[oe], a.hasOwnProperty(oe) && k != null && !l.hasOwnProperty(oe))
            switch (oe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ue(
                  e,
                  t,
                  oe,
                  null,
                  l,
                  k
                );
            }
        for (M in l)
          if (k = l[M], G = a[M], l.hasOwnProperty(M) && k !== G && (k != null || G != null))
            switch (M) {
              case "selected":
                e.selected = k && typeof k != "function" && typeof k != "symbol";
                break;
              default:
                Ue(
                  e,
                  t,
                  M,
                  k,
                  l,
                  G
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var he in a)
          k = a[he], a.hasOwnProperty(he) && k != null && !l.hasOwnProperty(he) && Ue(e, t, he, null, l, k);
        for (H in l)
          if (k = l[H], G = a[H], l.hasOwnProperty(H) && k !== G && (k != null || G != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(o(137, t));
                break;
              default:
                Ue(
                  e,
                  t,
                  H,
                  k,
                  l,
                  G
                );
            }
        return;
      default:
        if (ts(t)) {
          for (var Le in a)
            k = a[Le], a.hasOwnProperty(Le) && k !== void 0 && !l.hasOwnProperty(Le) && Yc(
              e,
              t,
              Le,
              void 0,
              l,
              k
            );
          for (X in l)
            k = l[X], G = a[X], !l.hasOwnProperty(X) || k === G || k === void 0 && G === void 0 || Yc(
              e,
              t,
              X,
              k,
              l,
              G
            );
          return;
        }
    }
    for (var j in a)
      k = a[j], a.hasOwnProperty(j) && k != null && !l.hasOwnProperty(j) && Ue(e, t, j, null, l, k);
    for (F in l)
      k = l[F], G = a[F], !l.hasOwnProperty(F) || k === G || k == null && G == null || Ue(e, t, F, k, l, G);
  }
  function Xm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Pb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var u = a[l], c = u.transferSize, p = u.initiatorType, y = u.duration;
        if (c && y && Xm(p)) {
          for (p = 0, y = u.responseEnd, l += 1; l < a.length; l++) {
            var M = a[l], H = M.startTime;
            if (H > y) break;
            var X = M.transferSize, F = M.initiatorType;
            X && Xm(F) && (M = M.responseEnd, p += X * (M < y ? 1 : (y - H) / (M - H)));
          }
          if (--l, t += 8 * (c + p) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var qc = null, Gc = null;
  function Vo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Qm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Km(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Vc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Xc = null;
  function Wb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Xc ? !1 : (Xc = e, !0) : (Xc = null, !1);
  }
  var Zm = typeof setTimeout == "function" ? setTimeout : void 0, Ib = typeof clearTimeout == "function" ? clearTimeout : void 0, Jm = typeof Promise == "function" ? Promise : void 0, e1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Jm < "u" ? function(e) {
    return Jm.resolve(null).then(e).catch(t1);
  } : Zm;
  function t1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ma(e) {
    return e === "head";
  }
  function Fm(e, t) {
    var a = t, l = 0;
    do {
      var u = a.nextSibling;
      if (e.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(u), er(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          ai(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, ai(a);
          for (var c = a.firstChild; c; ) {
            var p = c.nextSibling, y = c.nodeName;
            c[xr] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = p;
          }
        } else
          a === "body" && ai(e.ownerDocument.body);
      a = u;
    } while (a);
    er(t);
  }
  function Pm(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function Qc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Qc(a), Pu(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function n1(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[xr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = cn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function a1(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Kc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Zc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function l1(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function cn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Jc = null;
  function Im(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return cn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function eg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function tg(e, t, a) {
    switch (t = Vo(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function ai(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Pu(e);
  }
  var fn = /* @__PURE__ */ new Map(), ng = /* @__PURE__ */ new Set();
  function Xo(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var na = J.d;
  J.d = {
    f: r1,
    r: i1,
    D: o1,
    C: u1,
    L: s1,
    m: c1,
    X: d1,
    S: f1,
    M: h1
  };
  function r1() {
    var e = na.f(), t = Uo();
    return e || t;
  }
  function i1(e) {
    var t = bl(e);
    t !== null && t.tag === 5 && t.type === "form" ? bp(t) : na.r(e);
  }
  var Pl = typeof document > "u" ? null : document;
  function ag(e, t, a) {
    var l = Pl;
    if (l && typeof t == "string" && t) {
      var u = nn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), ng.has(u) || (ng.add(u), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(u) === null && (t = l.createElement("link"), vt(t, "link", e), ft(t), l.head.appendChild(t)));
    }
  }
  function o1(e) {
    na.D(e), ag("dns-prefetch", e, null);
  }
  function u1(e, t) {
    na.C(e, t), ag("preconnect", e, t);
  }
  function s1(e, t, a) {
    na.L(e, t, a);
    var l = Pl;
    if (l && e && t) {
      var u = 'link[rel="preload"][as="' + nn(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + nn(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + nn(
        a.imageSizes
      ) + '"]')) : u += '[href="' + nn(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Wl(e);
          break;
        case "script":
          c = Il(e);
      }
      fn.has(c) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), fn.set(c, e), l.querySelector(u) !== null || t === "style" && l.querySelector(li(c)) || t === "script" && l.querySelector(ri(c)) || (t = l.createElement("link"), vt(t, "link", e), ft(t), l.head.appendChild(t)));
    }
  }
  function c1(e, t) {
    na.m(e, t);
    var a = Pl;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + nn(l) + '"][href="' + nn(e) + '"]', c = u;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Il(e);
      }
      if (!fn.has(c) && (e = b({ rel: "modulepreload", href: e }, t), fn.set(c, e), a.querySelector(u) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ri(c)))
              return;
        }
        l = a.createElement("link"), vt(l, "link", e), ft(l), a.head.appendChild(l);
      }
    }
  }
  function f1(e, t, a) {
    na.S(e, t, a);
    var l = Pl;
    if (l && e) {
      var u = Sl(l).hoistableStyles, c = Wl(e);
      t = t || "default";
      var p = u.get(c);
      if (!p) {
        var y = { loading: 0, preload: null };
        if (p = l.querySelector(
          li(c)
        ))
          y.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = fn.get(c)) && Fc(e, a);
          var M = p = l.createElement("link");
          ft(M), vt(M, "link", e), M._p = new Promise(function(H, X) {
            M.onload = H, M.onerror = X;
          }), M.addEventListener("load", function() {
            y.loading |= 1;
          }), M.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Qo(p, t, l);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: y
        }, u.set(c, p);
      }
    }
  }
  function d1(e, t) {
    na.X(e, t);
    var a = Pl;
    if (a && e) {
      var l = Sl(a).hoistableScripts, u = Il(e), c = l.get(u);
      c || (c = a.querySelector(ri(u)), c || (e = b({ src: e, async: !0 }, t), (t = fn.get(u)) && Pc(e, t), c = a.createElement("script"), ft(c), vt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(u, c));
    }
  }
  function h1(e, t) {
    na.M(e, t);
    var a = Pl;
    if (a && e) {
      var l = Sl(a).hoistableScripts, u = Il(e), c = l.get(u);
      c || (c = a.querySelector(ri(u)), c || (e = b({ src: e, async: !0, type: "module" }, t), (t = fn.get(u)) && Pc(e, t), c = a.createElement("script"), ft(c), vt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(u, c));
    }
  }
  function lg(e, t, a, l) {
    var u = (u = de.current) ? Xo(u) : null;
    if (!u) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Wl(a.href), a = Sl(
          u
        ).hoistableStyles, l = a.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Wl(a.href);
          var c = Sl(
            u
          ).hoistableStyles, p = c.get(e);
          if (p || (u = u.ownerDocument || u, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, p), (c = u.querySelector(
            li(e)
          )) && !c._p && (p.instance = c, p.state.loading = 5), fn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, fn.set(e, a), c || p1(
            u,
            e,
            a,
            p.state
          ))), t && l === null)
            throw Error(o(528, ""));
          return p;
        }
        if (t && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Il(a), a = Sl(
          u
        ).hoistableScripts, l = a.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Wl(e) {
    return 'href="' + nn(e) + '"';
  }
  function li(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function rg(e) {
    return b({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function p1(e, t, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), vt(t, "link", a), ft(t), e.head.appendChild(t));
  }
  function Il(e) {
    return '[src="' + nn(e) + '"]';
  }
  function ri(e) {
    return "script[async]" + e;
  }
  function ig(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + nn(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ft(l), l;
          var u = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ft(l), vt(l, "style", u), Qo(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          u = Wl(a.href);
          var c = e.querySelector(
            li(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, ft(c), c;
          l = rg(a), (u = fn.get(u)) && Fc(l, u), c = (e.ownerDocument || e).createElement("link"), ft(c);
          var p = c;
          return p._p = new Promise(function(y, M) {
            p.onload = y, p.onerror = M;
          }), vt(c, "link", l), t.state.loading |= 4, Qo(c, a.precedence, e), t.instance = c;
        case "script":
          return c = Il(a.src), (u = e.querySelector(
            ri(c)
          )) ? (t.instance = u, ft(u), u) : (l = a, (u = fn.get(c)) && (l = b({}, a), Pc(l, u)), e = e.ownerDocument || e, u = e.createElement("script"), ft(u), vt(u, "link", l), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Qo(l, a.precedence, e));
    return t.instance;
  }
  function Qo(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = l.length ? l[l.length - 1] : null, c = u, p = 0; p < l.length; p++) {
      var y = l[p];
      if (y.dataset.precedence === t) c = y;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Fc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Pc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ko = null;
  function og(e, t, a) {
    if (Ko === null) {
      var l = /* @__PURE__ */ new Map(), u = Ko = /* @__PURE__ */ new Map();
      u.set(a, l);
    } else
      u = Ko, l = u.get(a), l || (l = /* @__PURE__ */ new Map(), u.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), u = 0; u < a.length; u++) {
      var c = a[u];
      if (!(c[xr] || c[pt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = c.getAttribute(t) || "";
        p = e + p;
        var y = l.get(p);
        y ? y.push(c) : l.set(p, [c]);
      }
    }
    return l;
  }
  function ug(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function m1(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function sg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function g1(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = Wl(l.href), c = t.querySelector(
          li(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Zo.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, ft(c);
          return;
        }
        c = t.ownerDocument || t, l = rg(l), (u = fn.get(u)) && Fc(l, u), c = c.createElement("link"), ft(c);
        var p = c;
        p._p = new Promise(function(y, M) {
          p.onload = y, p.onerror = M;
        }), vt(c, "link", l), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Zo.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Wc = 0;
  function y1(e, t) {
    return e.stylesheets && e.count === 0 && Fo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Wc === 0 && (Wc = 62500 * Pb());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > Wc ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(u);
      };
    } : null;
  }
  function Zo() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Fo(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Jo = null;
  function Fo(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Jo = /* @__PURE__ */ new Map(), t.forEach(v1, e), Jo = null, Zo.call(e));
  }
  function v1(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Jo.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Jo.set(e, a);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var p = u[c];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (a.set(p.dataset.precedence, p), l = p);
        }
        l && a.set(null, l);
      }
      u = t.instance, p = u.getAttribute("data-precedence"), c = a.get(p) || l, c === l && a.set(null, u), a.set(p, u), this.count++, l = Zo.bind(this), u.addEventListener("load", l), u.addEventListener("error", l), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ii = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function b1(e, t, a, l, u, c, p, y, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ku(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ku(0), this.hiddenUpdates = Ku(null), this.identifierPrefix = l, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function cg(e, t, a, l, u, c, p, y, M, H, X, F) {
    return e = new b1(
      e,
      t,
      a,
      p,
      M,
      H,
      X,
      F,
      y
    ), t = 1, c === !0 && (t |= 24), c = Gt(3, null, null, t), e.current = c, c.stateNode = e, t = _s(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, js(c), e;
  }
  function fg(e) {
    return e ? (e = wl, e) : wl;
  }
  function dg(e, t, a, l, u, c) {
    u = fg(u), l.context === null ? l.context = u : l.pendingContext = u, l = ya(t), l.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (l.callback = c), a = va(e, l, t), a !== null && (jt(a, e, t), Hr(a, e, t));
  }
  function hg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Ic(e, t) {
    hg(e, t), (e = e.alternate) && hg(e, t);
  }
  function pg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Fa(e, 67108864);
      t !== null && jt(t, e, 67108864), Ic(e, 67108864);
    }
  }
  function mg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Zt();
      t = Zu(t);
      var a = Fa(e, t);
      a !== null && jt(a, e, t), Ic(e, t);
    }
  }
  var Po = !0;
  function S1(e, t, a, l) {
    var u = B.T;
    B.T = null;
    var c = J.p;
    try {
      J.p = 2, ef(e, t, a, l);
    } finally {
      J.p = c, B.T = u;
    }
  }
  function x1(e, t, a, l) {
    var u = B.T;
    B.T = null;
    var c = J.p;
    try {
      J.p = 8, ef(e, t, a, l);
    } finally {
      J.p = c, B.T = u;
    }
  }
  function ef(e, t, a, l) {
    if (Po) {
      var u = tf(l);
      if (u === null)
        $c(
          e,
          t,
          l,
          Wo,
          a
        ), yg(e, l);
      else if (C1(
        u,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (yg(e, l), t & 4 && -1 < E1.indexOf(e)) {
        for (; u !== null; ) {
          var c = bl(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var p = Xa(c.pendingLanes);
                  if (p !== 0) {
                    var y = c;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; p; ) {
                      var M = 1 << 31 - Yt(p);
                      y.entanglements[1] |= M, p &= ~M;
                    }
                    On(c), (Me & 6) === 0 && (Bo = St() + 500, ei(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = Fa(c, 2), y !== null && jt(y, c, 2), Uo(), Ic(c, 2);
            }
          if (c = tf(l), c === null && $c(
            e,
            t,
            l,
            Wo,
            a
          ), c === u) break;
          u = c;
        }
        u !== null && l.stopPropagation();
      } else
        $c(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function tf(e) {
    return e = as(e), nf(e);
  }
  var Wo = null;
  function nf(e) {
    if (Wo = null, e = vl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Wo = e, null;
  }
  function gg(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch ($i()) {
          case yr:
            return 2;
          case vr:
            return 8;
          case lt:
          case xt:
            return 32;
          case Et:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var af = !1, za = null, wa = null, _a = null, oi = /* @__PURE__ */ new Map(), ui = /* @__PURE__ */ new Map(), Na = [], E1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function yg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        za = null;
        break;
      case "dragenter":
      case "dragleave":
        wa = null;
        break;
      case "mouseover":
      case "mouseout":
        _a = null;
        break;
      case "pointerover":
      case "pointerout":
        oi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ui.delete(t.pointerId);
    }
  }
  function si(e, t, a, l, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = bl(t), t !== null && pg(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function C1(e, t, a, l, u) {
    switch (t) {
      case "focusin":
        return za = si(
          za,
          e,
          t,
          a,
          l,
          u
        ), !0;
      case "dragenter":
        return wa = si(
          wa,
          e,
          t,
          a,
          l,
          u
        ), !0;
      case "mouseover":
        return _a = si(
          _a,
          e,
          t,
          a,
          l,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return oi.set(
          c,
          si(
            oi.get(c) || null,
            e,
            t,
            a,
            l,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, ui.set(
          c,
          si(
            ui.get(c) || null,
            e,
            t,
            a,
            l,
            u
          )
        ), !0;
    }
    return !1;
  }
  function vg(e) {
    var t = vl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Nd(e.priority, function() {
              mg(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(a), t !== null) {
            e.blockedOn = t, Nd(e.priority, function() {
              mg(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Io(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = tf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        ns = l, a.target.dispatchEvent(l), ns = null;
      } else
        return t = bl(a), t !== null && pg(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function bg(e, t, a) {
    Io(e) && a.delete(t);
  }
  function T1() {
    af = !1, za !== null && Io(za) && (za = null), wa !== null && Io(wa) && (wa = null), _a !== null && Io(_a) && (_a = null), oi.forEach(bg), ui.forEach(bg);
  }
  function eu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, af || (af = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      T1
    )));
  }
  var tu = null;
  function Sg(e) {
    tu !== e && (tu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        tu === e && (tu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], u = e[t + 2];
          if (typeof l != "function") {
            if (nf(l || a) === null)
              continue;
            break;
          }
          var c = bl(a);
          c !== null && (e.splice(t, 3), t -= 3, tc(
            c,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: l
            },
            l,
            u
          ));
        }
      }
    ));
  }
  function er(e) {
    function t(M) {
      return eu(M, e);
    }
    za !== null && eu(za, e), wa !== null && eu(wa, e), _a !== null && eu(_a, e), oi.forEach(t), ui.forEach(t);
    for (var a = 0; a < Na.length; a++) {
      var l = Na[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Na.length && (a = Na[0], a.blockedOn === null); )
      vg(a), a.blockedOn === null && Na.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var u = a[l], c = a[l + 1], p = u[zt] || null;
        if (typeof c == "function")
          p || Sg(a);
        else if (p) {
          var y = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, p = c[zt] || null)
              y = p.formAction;
            else if (nf(u) !== null) continue;
          } else y = p.action;
          typeof y == "function" ? a[l + 1] = y : (a.splice(l, 3), l -= 3), Sg(a);
        }
      }
  }
  function xg() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(p) {
            return u = p;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function lf(e) {
    this._internalRoot = e;
  }
  nu.prototype.render = lf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var a = t.current, l = Zt();
    dg(a, l, e, t, null, null);
  }, nu.prototype.unmount = lf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      dg(e.current, 2, null, e, null, null), Uo(), t[yl] = null;
    }
  };
  function nu(e) {
    this._internalRoot = e;
  }
  nu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _d();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Na.length && t !== 0 && t < Na[a].priority; a++) ;
      Na.splice(a, 0, e), a === 0 && vg(e);
    }
  };
  var Eg = r.version;
  if (Eg !== "19.2.8")
    throw Error(
      o(
        527,
        Eg,
        "19.2.8"
      )
    );
  J.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = g(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var R1 = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var au = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!au.isDisabled && au.supportsFiber)
      try {
        Rt = au.inject(
          R1
        ), $t = au;
      } catch {
      }
  }
  return mi.createRoot = function(e, t) {
    if (!s(e)) throw Error(o(299));
    var a = !1, l = "", u = zp, c = wp, p = _p;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = cg(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      u,
      c,
      p,
      xg
    ), e[yl] = t.current, kc(e), new lf(t);
  }, mi.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(o(299));
    var l = !1, u = "", c = zp, p = wp, y = _p, M = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (p = a.onCaughtError), a.onRecoverableError !== void 0 && (y = a.onRecoverableError), a.formState !== void 0 && (M = a.formState)), t = cg(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      u,
      M,
      c,
      p,
      y,
      xg
    ), t.context = fg(null), a = t.current, l = Zt(), l = Zu(l), u = ya(l), u.callback = null, va(a, u, l), a = l, t.current.lanes = a, Sr(t, a), On(t), e[yl] = t.current, kc(e), new nu(t);
  }, mi.version = "19.2.8", mi;
}
var Ry;
function eT() {
  if (Ry) return Ef.exports;
  Ry = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), Ef.exports = IC(), Ef.exports;
}
var tT = eT();
const nT = /* @__PURE__ */ Vf(tT);
function aT() {
  return j0;
}
const Ot = nC;
function It(n) {
  return eC(n);
}
function lT(n) {
  return Wt("MuiSvgIcon", n);
}
Lt("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const rT = (n) => {
  const {
    color: r,
    fontSize: i,
    classes: o
  } = n, s = {
    root: ["root", r !== "inherit" && `color${pe(r)}`, `fontSize${pe(i)}`]
  };
  return gn(s, lT, o);
}, iT = Ge("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, i.color !== "inherit" && r[`color${pe(i.color)}`], r[`fontSize${pe(i.fontSize)}`]];
  }
})(Ot(({
  theme: n
}) => {
  var r, i, o, s, f, d, h, m, g, v, b, T, A, R;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    flexShrink: 0,
    transition: (s = (r = n.transitions) == null ? void 0 : r.create) == null ? void 0 : s.call(r, "fill", {
      duration: (o = (i = (n.vars ?? n).transitions) == null ? void 0 : i.duration) == null ? void 0 : o.shorter
    }),
    variants: [
      {
        props: (E) => !E.hasSvgAsChild,
        style: {
          // the <svg> will define the property that has `currentColor`
          // for example heroicons uses fill="none" and stroke="currentColor"
          fill: "currentColor"
        }
      },
      {
        props: {
          fontSize: "inherit"
        },
        style: {
          fontSize: "inherit"
        }
      },
      {
        props: {
          fontSize: "small"
        },
        style: {
          fontSize: ((d = (f = n.typography) == null ? void 0 : f.pxToRem) == null ? void 0 : d.call(f, 20)) || "1.25rem"
        }
      },
      {
        props: {
          fontSize: "medium"
        },
        style: {
          fontSize: ((m = (h = n.typography) == null ? void 0 : h.pxToRem) == null ? void 0 : m.call(h, 24)) || "1.5rem"
        }
      },
      {
        props: {
          fontSize: "large"
        },
        style: {
          fontSize: ((v = (g = n.typography) == null ? void 0 : g.pxToRem) == null ? void 0 : v.call(g, 35)) || "2.1875rem"
        }
      },
      // TODO v5 deprecate color prop, v6 remove for sx
      ...Object.entries((n.vars ?? n).palette).filter(([, E]) => E && E.main).map(([E]) => {
        var z, N;
        return {
          props: {
            color: E
          },
          style: {
            color: (N = (z = (n.vars ?? n).palette) == null ? void 0 : z[E]) == null ? void 0 : N.main
          }
        };
      }),
      {
        props: {
          color: "action"
        },
        style: {
          color: (T = (b = (n.vars ?? n).palette) == null ? void 0 : b.action) == null ? void 0 : T.active
        }
      },
      {
        props: {
          color: "disabled"
        },
        style: {
          color: (R = (A = (n.vars ?? n).palette) == null ? void 0 : A.action) == null ? void 0 : R.disabled
        }
      },
      {
        props: {
          color: "inherit"
        },
        style: {
          color: void 0
        }
      }
    ]
  };
})), Hf = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiSvgIcon"
  }), {
    children: s,
    className: f,
    color: d = "inherit",
    component: h = "svg",
    fontSize: m = "medium",
    htmlColor: g,
    inheritViewBox: v = !1,
    titleAccess: b,
    viewBox: T = "0 0 24 24",
    ...A
  } = o, R = /* @__PURE__ */ x.isValidElement(s) && s.type === "svg", E = {
    ...o,
    color: d,
    component: h,
    fontSize: m,
    instanceFontSize: r.fontSize,
    inheritViewBox: v,
    viewBox: T,
    hasSvgAsChild: R
  }, z = {};
  v || (z.viewBox = T);
  const N = rT(E);
  return /* @__PURE__ */ O.jsxs(iT, {
    as: h,
    className: _e(N.root, f),
    focusable: "false",
    color: g,
    "aria-hidden": b ? void 0 : !0,
    role: b ? "img" : void 0,
    ref: i,
    ...z,
    ...A,
    ...R && s.props,
    ownerState: E,
    children: [R ? s.props.children : s, b ? /* @__PURE__ */ O.jsx("title", {
      children: b
    }) : null]
  });
});
Hf.muiName = "SvgIcon";
function Qu(n, r) {
  function i(o, s) {
    return /* @__PURE__ */ O.jsx(Hf, {
      "data-testid": `${r}Icon`,
      ref: s,
      ...o,
      children: n
    });
  }
  return i.muiName = Hf.muiName, /* @__PURE__ */ x.memo(/* @__PURE__ */ x.forwardRef(i));
}
function oT(n, r) {
  if (!n)
    return r;
  if (typeof n == "function" || typeof r == "function")
    return (s) => {
      const f = typeof r == "function" ? r(s) : r, d = typeof n == "function" ? n({
        ...s,
        ...f
      }) : n, h = _e(s == null ? void 0 : s.className, f == null ? void 0 : f.className, d == null ? void 0 : d.className);
      return {
        ...f,
        ...d,
        ...!!h && {
          className: h
        },
        ...(f == null ? void 0 : f.style) && (d == null ? void 0 : d.style) && {
          style: {
            ...f.style,
            ...d.style
          }
        },
        ...(f == null ? void 0 : f.sx) && (d == null ? void 0 : d.sx) && {
          sx: [...Array.isArray(f.sx) ? f.sx : [f.sx], ...Array.isArray(d.sx) ? d.sx : [d.sx]]
        }
      };
    };
  const i = r, o = _e(i == null ? void 0 : i.className, n == null ? void 0 : n.className);
  return {
    ...r,
    ...n,
    ...!!o && {
      className: o
    },
    ...(i == null ? void 0 : i.style) && (n == null ? void 0 : n.style) && {
      style: {
        ...i.style,
        ...n.style
      }
    },
    ...(i == null ? void 0 : i.sx) && (n == null ? void 0 : n.sx) && {
      sx: [...Array.isArray(i.sx) ? i.sx : [i.sx], ...Array.isArray(n.sx) ? n.sx : [n.sx]]
    }
  };
}
function lv(n, r) {
  if (n == null) return {};
  var i = {};
  for (var o in n) if ({}.hasOwnProperty.call(n, o)) {
    if (r.indexOf(o) !== -1) continue;
    i[o] = n[o];
  }
  return i;
}
function kf(n, r) {
  return kf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(i, o) {
    return i.__proto__ = o, i;
  }, kf(n, r);
}
function rv(n, r) {
  n.prototype = Object.create(r.prototype), n.prototype.constructor = n, kf(n, r);
}
const Ay = {
  disabled: !1
}, Ru = fe.createContext(null);
var uT = function(r) {
  return r.scrollTop;
}, vi = "unmounted", cl = "exited", fl = "entering", or = "entered", $f = "exiting", Hn = /* @__PURE__ */ (function(n) {
  rv(r, n);
  function r(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = s, h = d && !d.isMounting ? o.enter : o.appear, m;
    return f.appearStatus = null, o.in ? h ? (m = cl, f.appearStatus = fl) : m = or : o.unmountOnExit || o.mountOnEnter ? m = vi : m = cl, f.state = {
      status: m
    }, f.nextCallback = null, f;
  }
  r.getDerivedStateFromProps = function(s, f) {
    var d = s.in;
    return d && f.status === vi ? {
      status: cl
    } : null;
  };
  var i = r.prototype;
  return i.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, i.componentDidUpdate = function(s) {
    var f = null;
    if (s !== this.props) {
      var d = this.state.status;
      this.props.in ? d !== fl && d !== or && (f = fl) : (d === fl || d === or) && (f = $f);
    }
    this.updateStatus(!1, f);
  }, i.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, i.getTimeouts = function() {
    var s = this.props.timeout, f, d, h;
    return f = d = h = s, s != null && typeof s != "number" && (f = s.exit, d = s.enter, h = s.appear !== void 0 ? s.appear : d), {
      exit: f,
      enter: d,
      appear: h
    };
  }, i.updateStatus = function(s, f) {
    if (s === void 0 && (s = !1), f !== null)
      if (this.cancelNextCallback(), f === fl) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var d = this.props.nodeRef ? this.props.nodeRef.current : ru.findDOMNode(this);
          d && uT(d);
        }
        this.performEnter(s);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === cl && this.setState({
      status: vi
    });
  }, i.performEnter = function(s) {
    var f = this, d = this.props.enter, h = this.context ? this.context.isMounting : s, m = this.props.nodeRef ? [h] : [ru.findDOMNode(this), h], g = m[0], v = m[1], b = this.getTimeouts(), T = h ? b.appear : b.enter;
    if (!s && !d || Ay.disabled) {
      this.safeSetState({
        status: or
      }, function() {
        f.props.onEntered(g);
      });
      return;
    }
    this.props.onEnter(g, v), this.safeSetState({
      status: fl
    }, function() {
      f.props.onEntering(g, v), f.onTransitionEnd(T, function() {
        f.safeSetState({
          status: or
        }, function() {
          f.props.onEntered(g, v);
        });
      });
    });
  }, i.performExit = function() {
    var s = this, f = this.props.exit, d = this.getTimeouts(), h = this.props.nodeRef ? void 0 : ru.findDOMNode(this);
    if (!f || Ay.disabled) {
      this.safeSetState({
        status: cl
      }, function() {
        s.props.onExited(h);
      });
      return;
    }
    this.props.onExit(h), this.safeSetState({
      status: $f
    }, function() {
      s.props.onExiting(h), s.onTransitionEnd(d.exit, function() {
        s.safeSetState({
          status: cl
        }, function() {
          s.props.onExited(h);
        });
      });
    });
  }, i.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, i.safeSetState = function(s, f) {
    f = this.setNextCallback(f), this.setState(s, f);
  }, i.setNextCallback = function(s) {
    var f = this, d = !0;
    return this.nextCallback = function(h) {
      d && (d = !1, f.nextCallback = null, s(h));
    }, this.nextCallback.cancel = function() {
      d = !1;
    }, this.nextCallback;
  }, i.onTransitionEnd = function(s, f) {
    this.setNextCallback(f);
    var d = this.props.nodeRef ? this.props.nodeRef.current : ru.findDOMNode(this), h = s == null && !this.props.addEndListener;
    if (!d || h) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var m = this.props.nodeRef ? [this.nextCallback] : [d, this.nextCallback], g = m[0], v = m[1];
      this.props.addEndListener(g, v);
    }
    s != null && setTimeout(this.nextCallback, s);
  }, i.render = function() {
    var s = this.state.status;
    if (s === vi)
      return null;
    var f = this.props, d = f.children;
    f.in, f.mountOnEnter, f.unmountOnExit, f.appear, f.enter, f.exit, f.timeout, f.addEndListener, f.onEnter, f.onEntering, f.onEntered, f.onExit, f.onExiting, f.onExited, f.nodeRef;
    var h = lv(f, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ fe.createElement(Ru.Provider, {
        value: null
      }, typeof d == "function" ? d(s, h) : fe.cloneElement(fe.Children.only(d), h))
    );
  }, r;
})(fe.Component);
Hn.contextType = Ru;
Hn.propTypes = {};
function ir() {
}
Hn.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: ir,
  onEntering: ir,
  onEntered: ir,
  onExit: ir,
  onExiting: ir,
  onExited: ir
};
Hn.UNMOUNTED = vi;
Hn.EXITED = cl;
Hn.ENTERING = fl;
Hn.ENTERED = or;
Hn.EXITING = $f;
function sT(n) {
  if (n === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return n;
}
function Td(n, r) {
  var i = function(f) {
    return r && x.isValidElement(f) ? r(f) : f;
  }, o = /* @__PURE__ */ Object.create(null);
  return n && x.Children.map(n, function(s) {
    return s;
  }).forEach(function(s) {
    o[s.key] = i(s);
  }), o;
}
function cT(n, r) {
  n = n || {}, r = r || {};
  function i(v) {
    return v in r ? r[v] : n[v];
  }
  var o = /* @__PURE__ */ Object.create(null), s = [];
  for (var f in n)
    f in r ? s.length && (o[f] = s, s = []) : s.push(f);
  var d, h = {};
  for (var m in r) {
    if (o[m])
      for (d = 0; d < o[m].length; d++) {
        var g = o[m][d];
        h[o[m][d]] = i(g);
      }
    h[m] = i(m);
  }
  for (d = 0; d < s.length; d++)
    h[s[d]] = i(s[d]);
  return h;
}
function hl(n, r, i) {
  return i[r] != null ? i[r] : n.props[r];
}
function fT(n, r) {
  return Td(n.children, function(i) {
    return x.cloneElement(i, {
      onExited: r.bind(null, i),
      in: !0,
      appear: hl(i, "appear", n),
      enter: hl(i, "enter", n),
      exit: hl(i, "exit", n)
    });
  });
}
function dT(n, r, i) {
  var o = Td(n.children), s = cT(r, o);
  return Object.keys(s).forEach(function(f) {
    var d = s[f];
    if (x.isValidElement(d)) {
      var h = f in r, m = f in o, g = r[f], v = x.isValidElement(g) && !g.props.in;
      m && (!h || v) ? s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: !0,
        exit: hl(d, "exit", n),
        enter: hl(d, "enter", n)
      }) : !m && h && !v ? s[f] = x.cloneElement(d, {
        in: !1
      }) : m && h && x.isValidElement(g) && (s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: g.props.in,
        exit: hl(d, "exit", n),
        enter: hl(d, "enter", n)
      }));
    }
  }), s;
}
var hT = Object.values || function(n) {
  return Object.keys(n).map(function(r) {
    return n[r];
  });
}, pT = {
  component: "div",
  childFactory: function(r) {
    return r;
  }
}, Rd = /* @__PURE__ */ (function(n) {
  rv(r, n);
  function r(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = f.handleExited.bind(sT(f));
    return f.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: d,
      firstRender: !0
    }, f;
  }
  var i = r.prototype;
  return i.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, i.componentWillUnmount = function() {
    this.mounted = !1;
  }, r.getDerivedStateFromProps = function(s, f) {
    var d = f.children, h = f.handleExited, m = f.firstRender;
    return {
      children: m ? fT(s, h) : dT(s, d, h),
      firstRender: !1
    };
  }, i.handleExited = function(s, f) {
    var d = Td(this.props.children);
    s.key in d || (s.props.onExited && s.props.onExited(f), this.mounted && this.setState(function(h) {
      var m = Eu({}, h.children);
      return delete m[s.key], {
        children: m
      };
    }));
  }, i.render = function() {
    var s = this.props, f = s.component, d = s.childFactory, h = lv(s, ["component", "childFactory"]), m = this.state.contextValue, g = hT(this.state.children).map(d);
    return delete h.appear, delete h.enter, delete h.exit, f === null ? /* @__PURE__ */ fe.createElement(Ru.Provider, {
      value: m
    }, g) : /* @__PURE__ */ fe.createElement(Ru.Provider, {
      value: m
    }, /* @__PURE__ */ fe.createElement(f, h, g));
  }, r;
})(fe.Component);
Rd.propTypes = {};
Rd.defaultProps = pT;
const iv = (n) => n.scrollTop;
function Au(n, r) {
  const {
    timeout: i,
    easing: o,
    style: s = {}
  } = n;
  return {
    duration: s.transitionDuration ?? (typeof i == "number" ? i : i[r.mode] || 0),
    easing: s.transitionTimingFunction ?? (typeof o == "object" ? o[r.mode] : o),
    delay: s.transitionDelay
  };
}
function mT(n) {
  return Wt("MuiPaper", n);
}
Lt("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const gT = (n) => {
  const {
    square: r,
    elevation: i,
    variant: o,
    classes: s
  } = n, f = {
    root: ["root", o, !r && "rounded", o === "elevation" && `elevation${i}`]
  };
  return gn(f, mT, s);
}, yT = Ge("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, r[i.variant], !i.square && r.rounded, i.variant === "elevation" && r[`elevation${i.elevation}`]];
  }
})(Ot(({
  theme: n
}) => ({
  backgroundColor: (n.vars || n).palette.background.paper,
  color: (n.vars || n).palette.text.primary,
  transition: n.transitions.create("box-shadow"),
  variants: [{
    props: ({
      ownerState: r
    }) => !r.square,
    style: {
      borderRadius: n.shape.borderRadius
    }
  }, {
    props: {
      variant: "outlined"
    },
    style: {
      border: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: {
      variant: "elevation"
    },
    style: {
      boxShadow: "var(--Paper-shadow)",
      backgroundImage: "var(--Paper-overlay)"
    }
  }]
}))), vT = /* @__PURE__ */ x.forwardRef(function(r, i) {
  var A;
  const o = It({
    props: r,
    name: "MuiPaper"
  }), s = Hi(), {
    className: f,
    component: d = "div",
    elevation: h = 1,
    square: m = !1,
    variant: g = "elevation",
    ...v
  } = o, b = {
    ...o,
    component: d,
    elevation: h,
    square: m,
    variant: g
  }, T = gT(b);
  return /* @__PURE__ */ O.jsx(yT, {
    as: d,
    ownerState: b,
    className: _e(T.root, f),
    ref: i,
    ...v,
    style: {
      ...g === "elevation" && {
        "--Paper-shadow": (s.vars || s).shadows[h],
        ...s.vars && {
          "--Paper-overlay": (A = s.vars.overlays) == null ? void 0 : A[h]
        },
        ...!s.vars && s.palette.mode === "dark" && {
          "--Paper-overlay": `linear-gradient(${Nn("#fff", Lf(h))}, ${Nn("#fff", Lf(h))})`
        }
      },
      ...v.style
    }
  });
});
function Dn(n, r) {
  const {
    className: i,
    elementType: o,
    ownerState: s,
    externalForwardedProps: f,
    internalForwardedProps: d,
    shouldForwardComponentProp: h = !1,
    ...m
  } = r, {
    component: g,
    slots: v = {
      [n]: void 0
    },
    slotProps: b = {
      [n]: void 0
    },
    ...T
  } = f, A = v[n] || o, R = X2(b[n], s), {
    props: {
      component: E,
      ...z
    },
    internalRef: N
  } = V2({
    className: i,
    ...m,
    externalForwardedProps: n === "root" ? T : void 0,
    externalSlotProps: R
  }), Y = $a(N, R == null ? void 0 : R.ref, r.ref), D = n === "root" ? E || g : E, U = G2(A, {
    ...n === "root" && !g && !v[n] && d,
    ...n !== "root" && !v[n] && d,
    ...z,
    ...D && !h && {
      as: D
    },
    ...D && h && {
      component: D
    },
    ref: Y
  }, s);
  return [A, U];
}
class Ou {
  constructor() {
    ci(this, "mountEffect", () => {
      this.shouldMount && !this.didMount && this.ref.current !== null && (this.didMount = !0, this.mounted.resolve());
    });
    this.ref = {
      current: null
    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null;
  }
  /** React ref to the ripple instance */
  /** If the ripple component should be mounted */
  /** Promise that resolves when the ripple component is mounted */
  /** If the ripple component has been mounted */
  /** React state hook setter */
  static create() {
    return new Ou();
  }
  static use() {
    const r = G0(Ou.create).current, [i, o] = x.useState(!1);
    return r.shouldMount = i, r.setShouldMount = o, x.useEffect(r.mountEffect, [i]), r;
  }
  mount() {
    return this.mounted || (this.mounted = ST(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  /* Ripple API */
  start(...r) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.start(...r);
    });
  }
  stop(...r) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.stop(...r);
    });
  }
  pulsate(...r) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.pulsate(...r);
    });
  }
}
function bT() {
  return Ou.use();
}
function ST() {
  let n, r;
  const i = new Promise((o, s) => {
    n = o, r = s;
  });
  return i.resolve = n, i.reject = r, i;
}
function xT(n) {
  const {
    className: r,
    classes: i,
    pulsate: o = !1,
    rippleX: s,
    rippleY: f,
    rippleSize: d,
    in: h,
    onExited: m,
    timeout: g
  } = n, [v, b] = x.useState(!1), T = _e(r, i.ripple, i.rippleVisible, o && i.ripplePulsate), A = {
    width: d,
    height: d,
    top: -(d / 2) + f,
    left: -(d / 2) + s
  }, R = _e(i.child, v && i.childLeaving, o && i.childPulsate);
  return !h && !v && b(!0), x.useEffect(() => {
    if (!h && m != null) {
      const E = setTimeout(m, g);
      return () => {
        clearTimeout(E);
      };
    }
  }, [m, h, g]), /* @__PURE__ */ O.jsx("span", {
    className: T,
    style: A,
    children: /* @__PURE__ */ O.jsx("span", {
      className: R
    })
  });
}
const dn = Lt("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), Yf = 550, ET = 80, CT = Bi`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, TT = Bi`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, RT = Bi`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`, AT = Ge("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), OT = Ge(xT, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})`
  opacity: 0;
  position: absolute;

  &.${dn.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${CT};
    animation-duration: ${Yf}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  &.${dn.ripplePulsate} {
    animation-duration: ${({
  theme: n
}) => n.transitions.duration.shorter}ms;
  }

  & .${dn.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${dn.childLeaving} {
    opacity: 0;
    animation-name: ${TT};
    animation-duration: ${Yf}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  & .${dn.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${RT};
    animation-duration: 2500ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`, MT = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiTouchRipple"
  }), {
    center: s = !1,
    classes: f = {},
    className: d,
    ...h
  } = o, [m, g] = x.useState([]), v = x.useRef(0), b = x.useRef(null);
  x.useEffect(() => {
    b.current && (b.current(), b.current = null);
  }, [m]);
  const T = x.useRef(!1), A = $2(), R = x.useRef(null), E = x.useRef(null), z = x.useCallback((U) => {
    const {
      pulsate: _,
      rippleX: V,
      rippleY: $,
      rippleSize: W,
      cb: P
    } = U;
    g((S) => [...S, /* @__PURE__ */ O.jsx(OT, {
      classes: {
        ripple: _e(f.ripple, dn.ripple),
        rippleVisible: _e(f.rippleVisible, dn.rippleVisible),
        ripplePulsate: _e(f.ripplePulsate, dn.ripplePulsate),
        child: _e(f.child, dn.child),
        childLeaving: _e(f.childLeaving, dn.childLeaving),
        childPulsate: _e(f.childPulsate, dn.childPulsate)
      },
      timeout: Yf,
      pulsate: _,
      rippleX: V,
      rippleY: $,
      rippleSize: W
    }, v.current)]), v.current += 1, b.current = P;
  }, [f]), N = x.useCallback((U = {}, _ = {}, V = () => {
  }) => {
    const {
      pulsate: $ = !1,
      center: W = s || _.pulsate,
      fakeElement: P = !1
      // For test purposes
    } = _;
    if ((U == null ? void 0 : U.type) === "mousedown" && T.current) {
      T.current = !1;
      return;
    }
    (U == null ? void 0 : U.type) === "touchstart" && (T.current = !0);
    const S = P ? null : E.current, K = S ? S.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let te, ae, ie;
    if (W || U === void 0 || U.clientX === 0 && U.clientY === 0 || !U.clientX && !U.touches)
      te = Math.round(K.width / 2), ae = Math.round(K.height / 2);
    else {
      const {
        clientX: le,
        clientY: B
      } = U.touches && U.touches.length > 0 ? U.touches[0] : U;
      te = Math.round(le - K.left), ae = Math.round(B - K.top);
    }
    if (W)
      ie = Math.sqrt((2 * K.width ** 2 + K.height ** 2) / 3), ie % 2 === 0 && (ie += 1);
    else {
      const le = Math.max(Math.abs((S ? S.clientWidth : 0) - te), te) * 2 + 2, B = Math.max(Math.abs((S ? S.clientHeight : 0) - ae), ae) * 2 + 2;
      ie = Math.sqrt(le ** 2 + B ** 2);
    }
    U != null && U.touches ? R.current === null && (R.current = () => {
      z({
        pulsate: $,
        rippleX: te,
        rippleY: ae,
        rippleSize: ie,
        cb: V
      });
    }, A.start(ET, () => {
      R.current && (R.current(), R.current = null);
    })) : z({
      pulsate: $,
      rippleX: te,
      rippleY: ae,
      rippleSize: ie,
      cb: V
    });
  }, [s, z, A]), Y = x.useCallback(() => {
    N({}, {
      pulsate: !0
    });
  }, [N]), D = x.useCallback((U, _) => {
    if (A.clear(), (U == null ? void 0 : U.type) === "touchend" && R.current) {
      R.current(), R.current = null, A.start(0, () => {
        D(U, _);
      });
      return;
    }
    R.current = null, g((V) => V.length > 0 ? V.slice(1) : V), b.current = _;
  }, [A]);
  return x.useImperativeHandle(i, () => ({
    pulsate: Y,
    start: N,
    stop: D
  }), [Y, N, D]), /* @__PURE__ */ O.jsx(AT, {
    className: _e(dn.root, f.root, d),
    ref: E,
    ...h,
    children: /* @__PURE__ */ O.jsx(Rd, {
      component: null,
      exit: !0,
      children: m
    })
  });
});
function zT(n) {
  return Wt("MuiButtonBase", n);
}
const wT = Lt("MuiButtonBase", ["root", "disabled", "focusVisible"]), _T = (n) => {
  const {
    disabled: r,
    focusVisible: i,
    focusVisibleClassName: o,
    classes: s
  } = n, d = gn({
    root: ["root", r && "disabled", i && "focusVisible"]
  }, zT, s);
  return i && o && (d.root += ` ${o}`), d;
}, NT = Ge("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (n, r) => r.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${wT.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Ad = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiButtonBase"
  }), {
    action: s,
    centerRipple: f = !1,
    children: d,
    className: h,
    component: m = "button",
    disabled: g = !1,
    disableRipple: v = !1,
    disableTouchRipple: b = !1,
    focusRipple: T = !1,
    focusVisibleClassName: A,
    LinkComponent: R = "a",
    onBlur: E,
    onClick: z,
    onContextMenu: N,
    onDragLeave: Y,
    onFocus: D,
    onFocusVisible: U,
    onKeyDown: _,
    onKeyUp: V,
    onMouseDown: $,
    onMouseLeave: W,
    onMouseUp: P,
    onTouchEnd: S,
    onTouchMove: K,
    onTouchStart: te,
    tabIndex: ae = 0,
    TouchRippleProps: ie,
    touchRippleRef: le,
    type: B,
    ...J
  } = o, ee = x.useRef(null), re = bT(), me = $a(re.ref, le), [C, q] = x.useState(!1);
  g && C && q(!1), x.useImperativeHandle(s, () => ({
    focusVisible: () => {
      q(!0), ee.current.focus();
    }
  }), []);
  const I = re.shouldMount && !v && !g;
  x.useEffect(() => {
    C && T && !v && re.pulsate();
  }, [v, T, C, re]);
  const ne = la(re, "start", $, b), ce = la(re, "stop", N, b), de = la(re, "stop", Y, b), Se = la(re, "stop", P, b), Je = la(re, "stop", (ge) => {
    C && ge.preventDefault(), W && W(ge);
  }, b), ke = la(re, "start", te, b), yn = la(re, "stop", S, b), ht = la(re, "stop", K, b), Ht = la(re, "stop", (ge) => {
    uy(ge.target) || q(!1), E && E(ge);
  }, !1), Ya = cr((ge) => {
    ee.current || (ee.current = ge.currentTarget), uy(ge.target) && (q(!0), U && U(ge)), D && D(ge);
  }), Mt = () => {
    const ge = ee.current;
    return m && m !== "button" && !(ge.tagName === "A" && ge.href);
  }, qa = cr((ge) => {
    T && !ge.repeat && C && ge.key === " " && re.stop(ge, () => {
      re.start(ge);
    }), ge.target === ge.currentTarget && Mt() && ge.key === " " && ge.preventDefault(), _ && _(ge), ge.target === ge.currentTarget && Mt() && ge.key === "Enter" && !g && (ge.preventDefault(), z && z(ge));
  }), ua = cr((ge) => {
    T && ge.key === " " && C && !ge.defaultPrevented && re.stop(ge, () => {
      re.pulsate(ge);
    }), V && V(ge), z && ge.target === ge.currentTarget && Mt() && ge.key === " " && !ge.defaultPrevented && z(ge);
  });
  let Cn = m;
  Cn === "button" && (J.href || J.to) && (Cn = R);
  const et = {};
  Cn === "button" ? (et.type = B === void 0 ? "button" : B, et.disabled = g) : (!J.href && !J.to && (et.role = "button"), g && (et["aria-disabled"] = g));
  const vn = $a(i, ee), en = {
    ...o,
    centerRipple: f,
    component: m,
    disabled: g,
    disableRipple: v,
    disableTouchRipple: b,
    focusRipple: T,
    tabIndex: ae,
    focusVisible: C
  }, Ga = _T(en);
  return /* @__PURE__ */ O.jsxs(NT, {
    as: Cn,
    className: _e(Ga.root, h),
    ownerState: en,
    onBlur: Ht,
    onClick: z,
    onContextMenu: ce,
    onFocus: Ya,
    onKeyDown: qa,
    onKeyUp: ua,
    onMouseDown: ne,
    onMouseLeave: Je,
    onMouseUp: Se,
    onDragLeave: de,
    onTouchEnd: yn,
    onTouchMove: ht,
    onTouchStart: ke,
    ref: vn,
    tabIndex: g ? -1 : ae,
    type: B,
    ...et,
    ...J,
    children: [d, I ? /* @__PURE__ */ O.jsx(MT, {
      ref: me,
      center: f,
      ...ie
    }) : null]
  });
});
function la(n, r, i, o = !1) {
  return cr((s) => (i && i(s), o || n[r](s), !0));
}
function DT(n) {
  return typeof n.main == "string";
}
function BT(n, r = []) {
  if (!DT(n))
    return !1;
  for (const i of r)
    if (!n.hasOwnProperty(i) || typeof n[i] != "string")
      return !1;
  return !0;
}
function gl(n = []) {
  return ([, r]) => r && BT(r, n);
}
function jT(n) {
  return Wt("MuiCircularProgress", n);
}
Lt("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const Ba = 44, qf = Bi`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, Gf = Bi`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, UT = typeof qf != "string" ? od`
        animation: ${qf} 1.4s linear infinite;
      ` : null, LT = typeof Gf != "string" ? od`
        animation: ${Gf} 1.4s ease-in-out infinite;
      ` : null, HT = (n) => {
  const {
    classes: r,
    variant: i,
    color: o,
    disableShrink: s
  } = n, f = {
    root: ["root", i, `color${pe(o)}`],
    svg: ["svg"],
    circle: ["circle", `circle${pe(i)}`, s && "circleDisableShrink"]
  };
  return gn(f, jT, r);
}, kT = Ge("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, r[i.variant], r[`color${pe(i.color)}`]];
  }
})(Ot(({
  theme: n
}) => ({
  display: "inline-block",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("transform")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: UT || {
      animation: `${qf} 1.4s linear infinite`
    }
  }, ...Object.entries(n.palette).filter(gl()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (n.vars || n).palette[r].main
    }
  }))]
}))), $T = Ge("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (n, r) => r.svg
})({
  display: "block"
  // Keeps the progress centered
}), YT = Ge("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.circle, r[`circle${pe(i.variant)}`], i.disableShrink && r.circleDisableShrink];
  }
})(Ot(({
  theme: n
}) => ({
  stroke: "currentColor",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("stroke-dashoffset")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: {
      // Some default value that looks fine waiting for the animation to kicks in.
      strokeDasharray: "80px, 200px",
      strokeDashoffset: 0
      // Add the unit to fix a Edge 16 and below bug.
    }
  }, {
    props: ({
      ownerState: r
    }) => r.variant === "indeterminate" && !r.disableShrink,
    style: LT || {
      // At runtime for Pigment CSS, `bufferAnimation` will be null and the generated keyframe will be used.
      animation: `${Gf} 1.4s ease-in-out infinite`
    }
  }]
}))), ov = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiCircularProgress"
  }), {
    className: s,
    color: f = "primary",
    disableShrink: d = !1,
    size: h = 40,
    style: m,
    thickness: g = 3.6,
    value: v = 0,
    variant: b = "indeterminate",
    ...T
  } = o, A = {
    ...o,
    color: f,
    disableShrink: d,
    size: h,
    thickness: g,
    value: v,
    variant: b
  }, R = HT(A), E = {}, z = {}, N = {};
  if (b === "determinate") {
    const Y = 2 * Math.PI * ((Ba - g) / 2);
    E.strokeDasharray = Y.toFixed(3), N["aria-valuenow"] = Math.round(v), E.strokeDashoffset = `${((100 - v) / 100 * Y).toFixed(3)}px`, z.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ O.jsx(kT, {
    className: _e(R.root, s),
    style: {
      width: h,
      height: h,
      ...z,
      ...m
    },
    ownerState: A,
    ref: i,
    role: "progressbar",
    ...N,
    ...T,
    children: /* @__PURE__ */ O.jsx($T, {
      className: R.svg,
      ownerState: A,
      viewBox: `${Ba / 2} ${Ba / 2} ${Ba} ${Ba}`,
      children: /* @__PURE__ */ O.jsx(YT, {
        className: R.circle,
        style: E,
        ownerState: A,
        cx: Ba,
        cy: Ba,
        r: (Ba - g) / 2,
        fill: "none",
        strokeWidth: g
      })
    })
  });
});
function qT(n) {
  return Wt("MuiIconButton", n);
}
const Oy = Lt("MuiIconButton", ["root", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorError", "colorInfo", "colorSuccess", "colorWarning", "edgeStart", "edgeEnd", "sizeSmall", "sizeMedium", "sizeLarge", "loading", "loadingIndicator", "loadingWrapper"]), GT = (n) => {
  const {
    classes: r,
    disabled: i,
    color: o,
    edge: s,
    size: f,
    loading: d
  } = n, h = {
    root: ["root", d && "loading", i && "disabled", o !== "default" && `color${pe(o)}`, s && `edge${pe(s)}`, `size${pe(f)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  };
  return gn(h, qT, r);
}, VT = Ge(Ad, {
  name: "MuiIconButton",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, i.loading && r.loading, i.color !== "default" && r[`color${pe(i.color)}`], i.edge && r[`edge${pe(i.edge)}`], r[`size${pe(i.size)}`]];
  }
})(Ot(({
  theme: n
}) => ({
  textAlign: "center",
  flex: "0 0 auto",
  fontSize: n.typography.pxToRem(24),
  padding: 8,
  borderRadius: "50%",
  color: (n.vars || n).palette.action.active,
  transition: n.transitions.create("background-color", {
    duration: n.transitions.duration.shortest
  }),
  variants: [{
    props: (r) => !r.disableRipple,
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${n.vars.palette.action.activeChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.action.active, n.palette.action.hoverOpacity),
      "&:hover": {
        backgroundColor: "var(--IconButton-hoverBg)",
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }
    }
  }, {
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -12
    }
  }, {
    props: {
      edge: "start",
      size: "small"
    },
    style: {
      marginLeft: -3
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -12
    }
  }, {
    props: {
      edge: "end",
      size: "small"
    },
    style: {
      marginRight: -3
    }
  }]
})), Ot(({
  theme: n
}) => ({
  variants: [{
    props: {
      color: "inherit"
    },
    style: {
      color: "inherit"
    }
  }, ...Object.entries(n.palette).filter(gl()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (n.vars || n).palette[r].main
    }
  })), ...Object.entries(n.palette).filter(gl()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${(n.vars || n).palette[r].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn((n.vars || n).palette[r].main, n.palette.action.hoverOpacity)
    }
  })), {
    props: {
      size: "small"
    },
    style: {
      padding: 5,
      fontSize: n.typography.pxToRem(18)
    }
  }, {
    props: {
      size: "large"
    },
    style: {
      padding: 12,
      fontSize: n.typography.pxToRem(28)
    }
  }],
  [`&.${Oy.disabled}`]: {
    backgroundColor: "transparent",
    color: (n.vars || n).palette.action.disabled
  },
  [`&.${Oy.loading}`]: {
    color: "transparent"
  }
}))), XT = Ge("span", {
  name: "MuiIconButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, r) => r.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  color: (n.vars || n).palette.action.disabled,
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }]
})), QT = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiIconButton"
  }), {
    edge: s = !1,
    children: f,
    className: d,
    color: h = "default",
    disabled: m = !1,
    disableFocusRipple: g = !1,
    size: v = "medium",
    id: b,
    loading: T = null,
    loadingIndicator: A,
    ...R
  } = o, E = vd(b), z = A ?? /* @__PURE__ */ O.jsx(ov, {
    "aria-labelledby": E,
    color: "inherit",
    size: 16
  }), N = {
    ...o,
    edge: s,
    color: h,
    disabled: m,
    disableFocusRipple: g,
    loading: T,
    loadingIndicator: z,
    size: v
  }, Y = GT(N);
  return /* @__PURE__ */ O.jsxs(VT, {
    id: T ? E : b,
    className: _e(Y.root, d),
    centerRipple: !0,
    focusRipple: !g,
    disabled: m || T,
    ref: i,
    ...R,
    ownerState: N,
    children: [typeof T == "boolean" && // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ O.jsx("span", {
      className: Y.loadingWrapper,
      style: {
        display: "contents"
      },
      children: /* @__PURE__ */ O.jsx(XT, {
        className: Y.loadingIndicator,
        ownerState: N,
        children: T && z
      })
    }), f]
  });
});
function KT(n) {
  return Wt("MuiTypography", n);
}
Lt("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const ZT = {
  primary: !0,
  secondary: !0,
  error: !0,
  info: !0,
  success: !0,
  warning: !0,
  textPrimary: !0,
  textSecondary: !0,
  textDisabled: !0
}, JT = aT(), FT = (n) => {
  const {
    align: r,
    gutterBottom: i,
    noWrap: o,
    paragraph: s,
    variant: f,
    classes: d
  } = n, h = {
    root: ["root", f, n.align !== "inherit" && `align${pe(r)}`, i && "gutterBottom", o && "noWrap", s && "paragraph"]
  };
  return gn(h, KT, d);
}, PT = Ge("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, i.variant && r[i.variant], i.align !== "inherit" && r[`align${pe(i.align)}`], i.noWrap && r.noWrap, i.gutterBottom && r.gutterBottom, i.paragraph && r.paragraph];
  }
})(Ot(({
  theme: n
}) => {
  var r;
  return {
    margin: 0,
    variants: [{
      props: {
        variant: "inherit"
      },
      style: {
        // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
        font: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    }, ...Object.entries(n.typography).filter(([i, o]) => i !== "inherit" && o && typeof o == "object").map(([i, o]) => ({
      props: {
        variant: i
      },
      style: o
    })), ...Object.entries(n.palette).filter(gl()).map(([i]) => ({
      props: {
        color: i
      },
      style: {
        color: (n.vars || n).palette[i].main
      }
    })), ...Object.entries(((r = n.palette) == null ? void 0 : r.text) || {}).filter(([, i]) => typeof i == "string").map(([i]) => ({
      props: {
        color: `text${pe(i)}`
      },
      style: {
        color: (n.vars || n).palette.text[i]
      }
    })), {
      props: ({
        ownerState: i
      }) => i.align !== "inherit",
      style: {
        textAlign: "var(--Typography-textAlign)"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.noWrap,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.gutterBottom,
      style: {
        marginBottom: "0.35em"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.paragraph,
      style: {
        marginBottom: 16
      }
    }]
  };
})), My = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, WT = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const {
    color: o,
    ...s
  } = It({
    props: r,
    name: "MuiTypography"
  }), f = !ZT[o], d = JT({
    ...s,
    ...f && {
      color: o
    }
  }), {
    align: h = "inherit",
    className: m,
    component: g,
    gutterBottom: v = !1,
    noWrap: b = !1,
    paragraph: T = !1,
    variant: A = "body1",
    variantMapping: R = My,
    ...E
  } = d, z = {
    ...d,
    align: h,
    color: o,
    className: m,
    component: g,
    gutterBottom: v,
    noWrap: b,
    paragraph: T,
    variant: A,
    variantMapping: R
  }, N = g || (T ? "p" : R[A] || My[A]) || "span", Y = FT(z);
  return /* @__PURE__ */ O.jsx(PT, {
    as: N,
    ref: i,
    className: _e(Y.root, m),
    ...E,
    ownerState: z,
    style: {
      ...h !== "inherit" && {
        "--Typography-textAlign": h
      },
      ...E.style
    }
  });
});
function IT(n) {
  return typeof n == "function" ? n() : n;
}
const eR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const {
    children: o,
    container: s,
    disablePortal: f = !1
  } = r, [d, h] = x.useState(null), m = $a(/* @__PURE__ */ x.isValidElement(o) ? Vu(o) : null, i);
  if (dr(() => {
    f || h(IT(s) || document.body);
  }, [s, f]), dr(() => {
    if (d && !f)
      return ly(i, d), () => {
        ly(i, null);
      };
  }, [i, d, f]), f) {
    if (/* @__PURE__ */ x.isValidElement(o)) {
      const g = {
        ref: m
      };
      return /* @__PURE__ */ x.cloneElement(o, g);
    }
    return o;
  }
  return d && /* @__PURE__ */ h0.createPortal(o, d);
}), tR = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, nR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = Hi(), s = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: f,
    appear: d = !0,
    children: h,
    easing: m,
    in: g,
    onEnter: v,
    onEntered: b,
    onEntering: T,
    onExit: A,
    onExited: R,
    onExiting: E,
    style: z,
    timeout: N = s,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: Y = Hn,
    ...D
  } = r, U = x.useRef(null), _ = $a(U, Vu(h), i), V = (ie) => (le) => {
    if (ie) {
      const B = U.current;
      le === void 0 ? ie(B) : ie(B, le);
    }
  }, $ = V(T), W = V((ie, le) => {
    iv(ie);
    const B = Au({
      style: z,
      timeout: N,
      easing: m
    }, {
      mode: "enter"
    });
    ie.style.webkitTransition = o.transitions.create("opacity", B), ie.style.transition = o.transitions.create("opacity", B), v && v(ie, le);
  }), P = V(b), S = V(E), K = V((ie) => {
    const le = Au({
      style: z,
      timeout: N,
      easing: m
    }, {
      mode: "exit"
    });
    ie.style.webkitTransition = o.transitions.create("opacity", le), ie.style.transition = o.transitions.create("opacity", le), A && A(ie);
  }), te = V(R), ae = (ie) => {
    f && f(U.current, ie);
  };
  return /* @__PURE__ */ O.jsx(Y, {
    appear: d,
    in: g,
    nodeRef: U,
    onEnter: W,
    onEntered: P,
    onEntering: $,
    onExit: K,
    onExited: te,
    onExiting: S,
    addEndListener: ae,
    timeout: N,
    ...D,
    children: (ie, {
      ownerState: le,
      ...B
    }) => /* @__PURE__ */ x.cloneElement(h, {
      style: {
        opacity: 0,
        visibility: ie === "exited" && !g ? "hidden" : void 0,
        ...tR[ie],
        ...z,
        ...h.props.style
      },
      ref: _,
      ...B
    })
  });
});
function aR(n) {
  return Wt("MuiBackdrop", n);
}
Lt("MuiBackdrop", ["root", "invisible"]);
const lR = (n) => {
  const {
    classes: r,
    invisible: i
  } = n;
  return gn({
    root: ["root", i && "invisible"]
  }, aR, r);
}, rR = Ge("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, i.invisible && r.invisible];
  }
})({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent",
  variants: [{
    props: {
      invisible: !0
    },
    style: {
      backgroundColor: "transparent"
    }
  }]
}), iR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiBackdrop"
  }), {
    children: s,
    className: f,
    component: d = "div",
    invisible: h = !1,
    open: m,
    components: g = {},
    componentsProps: v = {},
    slotProps: b = {},
    slots: T = {},
    TransitionComponent: A,
    transitionDuration: R,
    ...E
  } = o, z = {
    ...o,
    component: d,
    invisible: h
  }, N = lR(z), Y = {
    transition: A,
    root: g.Root,
    ...T
  }, D = {
    ...v,
    ...b
  }, U = {
    slots: Y,
    slotProps: D
  }, [_, V] = Dn("root", {
    elementType: rR,
    externalForwardedProps: U,
    className: _e(N.root, f),
    ownerState: z
  }), [$, W] = Dn("transition", {
    elementType: nR,
    externalForwardedProps: U,
    ownerState: z
  });
  return /* @__PURE__ */ O.jsx($, {
    in: m,
    timeout: R,
    ...E,
    ...W,
    children: /* @__PURE__ */ O.jsx(_, {
      "aria-hidden": !0,
      ...V,
      classes: N,
      ref: i,
      children: s
    })
  });
});
function oR(n) {
  const {
    badgeContent: r,
    invisible: i = !1,
    max: o = 99,
    showZero: s = !1
  } = n, f = V0({
    badgeContent: r,
    max: o
  });
  let d = i;
  i === !1 && r === 0 && !s && (d = !0);
  const {
    badgeContent: h,
    max: m = o
  } = d ? f : n, g = h && Number(h) > m ? `${m}+` : h;
  return {
    badgeContent: h,
    invisible: d,
    max: m,
    displayValue: g
  };
}
function uR(n) {
  return Wt("MuiBadge", n);
}
const ja = Lt("MuiBadge", [
  "root",
  "badge",
  "dot",
  "standard",
  "anchorOriginTopRight",
  "anchorOriginBottomRight",
  "anchorOriginTopLeft",
  "anchorOriginBottomLeft",
  "invisible",
  "colorError",
  "colorInfo",
  "colorPrimary",
  "colorSecondary",
  "colorSuccess",
  "colorWarning",
  "overlapRectangular",
  "overlapCircular",
  // TODO: v6 remove the overlap value from these class keys
  "anchorOriginTopLeftCircular",
  "anchorOriginTopLeftRectangular",
  "anchorOriginTopRightCircular",
  "anchorOriginTopRightRectangular",
  "anchorOriginBottomLeftCircular",
  "anchorOriginBottomLeftRectangular",
  "anchorOriginBottomRightCircular",
  "anchorOriginBottomRightRectangular"
]), Rf = 10, Af = 4, sR = (n) => {
  const {
    color: r,
    anchorOrigin: i,
    invisible: o,
    overlap: s,
    variant: f,
    classes: d = {}
  } = n, h = {
    root: ["root"],
    badge: ["badge", f, o && "invisible", `anchorOrigin${pe(i.vertical)}${pe(i.horizontal)}`, `anchorOrigin${pe(i.vertical)}${pe(i.horizontal)}${pe(s)}`, `overlap${pe(s)}`, r !== "default" && `color${pe(r)}`]
  };
  return gn(h, uR, d);
}, cR = Ge("span", {
  name: "MuiBadge",
  slot: "Root",
  overridesResolver: (n, r) => r.root
})({
  position: "relative",
  display: "inline-flex",
  // For correct alignment with the text.
  verticalAlign: "middle",
  flexShrink: 0
}), fR = Ge("span", {
  name: "MuiBadge",
  slot: "Badge",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.badge, r[i.variant], r[`anchorOrigin${pe(i.anchorOrigin.vertical)}${pe(i.anchorOrigin.horizontal)}${pe(i.overlap)}`], i.color !== "default" && r[`color${pe(i.color)}`], i.invisible && r.invisible];
  }
})(Ot(({
  theme: n
}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  position: "absolute",
  boxSizing: "border-box",
  fontFamily: n.typography.fontFamily,
  fontWeight: n.typography.fontWeightMedium,
  fontSize: n.typography.pxToRem(12),
  minWidth: Rf * 2,
  lineHeight: 1,
  padding: "0 6px",
  height: Rf * 2,
  borderRadius: Rf,
  zIndex: 1,
  // Render the badge on top of potential ripples.
  transition: n.transitions.create("transform", {
    easing: n.transitions.easing.easeInOut,
    duration: n.transitions.duration.enteringScreen
  }),
  variants: [...Object.entries(n.palette).filter(gl(["contrastText"])).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      backgroundColor: (n.vars || n).palette[r].main,
      color: (n.vars || n).palette[r].contrastText
    }
  })), {
    props: {
      variant: "dot"
    },
    style: {
      borderRadius: Af,
      height: Af * 2,
      minWidth: Af * 2,
      padding: 0
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "right" && r.overlap === "rectangular",
    style: {
      top: 0,
      right: 0,
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "right" && r.overlap === "rectangular",
    style: {
      bottom: 0,
      right: 0,
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "left" && r.overlap === "rectangular",
    style: {
      top: 0,
      left: 0,
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "left" && r.overlap === "rectangular",
    style: {
      bottom: 0,
      left: 0,
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "right" && r.overlap === "circular",
    style: {
      top: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "right" && r.overlap === "circular",
    style: {
      bottom: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "left" && r.overlap === "circular",
    style: {
      top: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "left" && r.overlap === "circular",
    style: {
      bottom: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${ja.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: {
      invisible: !0
    },
    style: {
      transition: n.transitions.create("transform", {
        easing: n.transitions.easing.easeInOut,
        duration: n.transitions.duration.leavingScreen
      })
    }
  }]
})));
function zy(n) {
  return {
    vertical: (n == null ? void 0 : n.vertical) ?? "top",
    horizontal: (n == null ? void 0 : n.horizontal) ?? "right"
  };
}
const dR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiBadge"
  }), {
    anchorOrigin: s,
    className: f,
    classes: d,
    component: h,
    components: m = {},
    componentsProps: g = {},
    children: v,
    overlap: b = "rectangular",
    color: T = "default",
    invisible: A = !1,
    max: R = 99,
    badgeContent: E,
    slots: z,
    slotProps: N,
    showZero: Y = !1,
    variant: D = "standard",
    ...U
  } = o, {
    badgeContent: _,
    invisible: V,
    max: $,
    displayValue: W
  } = oR({
    max: R,
    invisible: A,
    badgeContent: E,
    showZero: Y
  }), P = V0({
    anchorOrigin: zy(s),
    color: T,
    overlap: b,
    variant: D,
    badgeContent: E
  }), S = V || _ == null && D !== "dot", {
    color: K = T,
    overlap: te = b,
    anchorOrigin: ae,
    variant: ie = D
  } = S ? P : o, le = zy(ae), B = ie !== "dot" ? W : void 0, J = {
    ...o,
    badgeContent: _,
    invisible: S,
    max: $,
    displayValue: B,
    showZero: Y,
    anchorOrigin: le,
    color: K,
    overlap: te,
    variant: ie
  }, ee = sR(J), re = {
    slots: {
      root: (z == null ? void 0 : z.root) ?? m.Root,
      badge: (z == null ? void 0 : z.badge) ?? m.Badge
    },
    slotProps: {
      root: (N == null ? void 0 : N.root) ?? g.root,
      badge: (N == null ? void 0 : N.badge) ?? g.badge
    }
  }, [me, C] = Dn("root", {
    elementType: cR,
    externalForwardedProps: {
      ...re,
      ...U
    },
    ownerState: J,
    className: _e(ee.root, f),
    ref: i,
    additionalProps: {
      as: h
    }
  }), [q, I] = Dn("badge", {
    elementType: fR,
    externalForwardedProps: re,
    ownerState: J,
    className: ee.badge
  });
  return /* @__PURE__ */ O.jsxs(me, {
    ...C,
    children: [v, /* @__PURE__ */ O.jsx(q, {
      ...I,
      children: B
    })]
  });
}), hR = Lt("MuiBox", ["root"]), pR = Oi(), wy = g2({
  themeId: Bn,
  defaultTheme: pR,
  defaultClassName: hR.root,
  generateClassName: U0.generate
});
function mR(n) {
  return Wt("MuiButton", n);
}
const sl = Lt("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]), gR = /* @__PURE__ */ x.createContext({}), yR = /* @__PURE__ */ x.createContext(void 0), vR = (n) => {
  const {
    color: r,
    disableElevation: i,
    fullWidth: o,
    size: s,
    variant: f,
    loading: d,
    loadingPosition: h,
    classes: m
  } = n, g = {
    root: ["root", d && "loading", f, `${f}${pe(r)}`, `size${pe(s)}`, `${f}Size${pe(s)}`, `color${pe(r)}`, i && "disableElevation", o && "fullWidth", d && `loadingPosition${pe(h)}`],
    startIcon: ["icon", "startIcon", `iconSize${pe(s)}`],
    endIcon: ["icon", "endIcon", `iconSize${pe(s)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  }, v = gn(g, mR, m);
  return {
    ...m,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...v
  };
}, uv = [{
  props: {
    size: "small"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }
}, {
  props: {
    size: "medium"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }
}, {
  props: {
    size: "large"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }
}], bR = Ge(Ad, {
  shouldForwardProp: (n) => Xu(n) || n === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, r[i.variant], r[`${i.variant}${pe(i.color)}`], r[`size${pe(i.size)}`], r[`${i.variant}Size${pe(i.size)}`], i.color === "inherit" && r.colorInherit, i.disableElevation && r.disableElevation, i.fullWidth && r.fullWidth, i.loading && r.loading];
  }
})(Ot(({
  theme: n
}) => {
  const r = n.palette.mode === "light" ? n.palette.grey[300] : n.palette.grey[800], i = n.palette.mode === "light" ? n.palette.grey.A100 : n.palette.grey[700];
  return {
    ...n.typography.button,
    minWidth: 64,
    padding: "6px 16px",
    border: 0,
    borderRadius: (n.vars || n).shape.borderRadius,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: n.transitions.duration.short
    }),
    "&:hover": {
      textDecoration: "none"
    },
    [`&.${sl.disabled}`]: {
      color: (n.vars || n).palette.action.disabled
    },
    variants: [{
      props: {
        variant: "contained"
      },
      style: {
        color: "var(--variant-containedColor)",
        backgroundColor: "var(--variant-containedBg)",
        boxShadow: (n.vars || n).shadows[2],
        "&:hover": {
          boxShadow: (n.vars || n).shadows[4],
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            boxShadow: (n.vars || n).shadows[2]
          }
        },
        "&:active": {
          boxShadow: (n.vars || n).shadows[8]
        },
        [`&.${sl.focusVisible}`]: {
          boxShadow: (n.vars || n).shadows[6]
        },
        [`&.${sl.disabled}`]: {
          color: (n.vars || n).palette.action.disabled,
          boxShadow: (n.vars || n).shadows[0],
          backgroundColor: (n.vars || n).palette.action.disabledBackground
        }
      }
    }, {
      props: {
        variant: "outlined"
      },
      style: {
        padding: "5px 15px",
        border: "1px solid currentColor",
        borderColor: "var(--variant-outlinedBorder, currentColor)",
        backgroundColor: "var(--variant-outlinedBg)",
        color: "var(--variant-outlinedColor)",
        [`&.${sl.disabled}`]: {
          border: `1px solid ${(n.vars || n).palette.action.disabledBackground}`
        }
      }
    }, {
      props: {
        variant: "text"
      },
      style: {
        padding: "6px 8px",
        color: "var(--variant-textColor)",
        backgroundColor: "var(--variant-textBg)"
      }
    }, ...Object.entries(n.palette).filter(gl()).map(([o]) => ({
      props: {
        color: o
      },
      style: {
        "--variant-textColor": (n.vars || n).palette[o].main,
        "--variant-outlinedColor": (n.vars || n).palette[o].main,
        "--variant-outlinedBorder": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / 0.5)` : Nn(n.palette[o].main, 0.5),
        "--variant-containedColor": (n.vars || n).palette[o].contrastText,
        "--variant-containedBg": (n.vars || n).palette[o].main,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": (n.vars || n).palette[o].dark,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette[o].main, n.palette.action.hoverOpacity),
            "--variant-outlinedBorder": (n.vars || n).palette[o].main,
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette[o].main, n.palette.action.hoverOpacity)
          }
        }
      }
    })), {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit",
        borderColor: "currentColor",
        "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedBg : r,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedHoverBg : i,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.text.primary, n.palette.action.hoverOpacity),
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.text.primary, n.palette.action.hoverOpacity)
          }
        }
      }
    }, {
      props: {
        size: "small",
        variant: "text"
      },
      style: {
        padding: "4px 5px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "text"
      },
      style: {
        padding: "8px 11px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "outlined"
      },
      style: {
        padding: "3px 9px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "outlined"
      },
      style: {
        padding: "7px 21px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "contained"
      },
      style: {
        padding: "4px 10px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "contained"
      },
      style: {
        padding: "8px 22px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        disableElevation: !0
      },
      style: {
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none"
        },
        [`&.${sl.focusVisible}`]: {
          boxShadow: "none"
        },
        "&:active": {
          boxShadow: "none"
        },
        [`&.${sl.disabled}`]: {
          boxShadow: "none"
        }
      }
    }, {
      props: {
        fullWidth: !0
      },
      style: {
        width: "100%"
      }
    }, {
      props: {
        loadingPosition: "center"
      },
      style: {
        transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
          duration: n.transitions.duration.short
        }),
        [`&.${sl.loading}`]: {
          color: "transparent"
        }
      }
    }]
  };
})), SR = Ge("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.startIcon, i.loading && r.startIconLoadingStart, r[`iconSize${pe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginLeft: -2
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginRight: -8
    }
  }, ...uv]
})), xR = Ge("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.endIcon, i.loading && r.endIconLoadingEnd, r[`iconSize${pe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginRight: -2
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginLeft: -8
    }
  }, ...uv]
})), ER = Ge("span", {
  name: "MuiButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, r) => r.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }, {
    props: {
      loadingPosition: "start"
    },
    style: {
      left: 14
    }
  }, {
    props: {
      loadingPosition: "start",
      size: "small"
    },
    style: {
      left: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "start"
    },
    style: {
      left: 6
    }
  }, {
    props: {
      loadingPosition: "center"
    },
    style: {
      left: "50%",
      transform: "translate(-50%)",
      color: (n.vars || n).palette.action.disabled
    }
  }, {
    props: {
      loadingPosition: "end"
    },
    style: {
      right: 14
    }
  }, {
    props: {
      loadingPosition: "end",
      size: "small"
    },
    style: {
      right: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "end"
    },
    style: {
      right: 6
    }
  }, {
    props: {
      loadingPosition: "start",
      fullWidth: !0
    },
    style: {
      position: "relative",
      left: -10
    }
  }, {
    props: {
      loadingPosition: "end",
      fullWidth: !0
    },
    style: {
      position: "relative",
      right: -10
    }
  }]
})), _y = Ge("span", {
  name: "MuiButton",
  slot: "LoadingIconPlaceholder",
  overridesResolver: (n, r) => r.loadingIconPlaceholder
})({
  display: "inline-block",
  width: "1em",
  height: "1em"
}), cu = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = x.useContext(gR), s = x.useContext(yR), f = Ri(o, r), d = It({
    props: f,
    name: "MuiButton"
  }), {
    children: h,
    color: m = "primary",
    component: g = "button",
    className: v,
    disabled: b = !1,
    disableElevation: T = !1,
    disableFocusRipple: A = !1,
    endIcon: R,
    focusVisibleClassName: E,
    fullWidth: z = !1,
    id: N,
    loading: Y = null,
    loadingIndicator: D,
    loadingPosition: U = "center",
    size: _ = "medium",
    startIcon: V,
    type: $,
    variant: W = "text",
    ...P
  } = d, S = vd(N), K = D ?? /* @__PURE__ */ O.jsx(ov, {
    "aria-labelledby": S,
    color: "inherit",
    size: 16
  }), te = {
    ...d,
    color: m,
    component: g,
    disabled: b,
    disableElevation: T,
    disableFocusRipple: A,
    fullWidth: z,
    loading: Y,
    loadingIndicator: K,
    loadingPosition: U,
    size: _,
    type: $,
    variant: W
  }, ae = vR(te), ie = (V || Y && U === "start") && /* @__PURE__ */ O.jsx(SR, {
    className: ae.startIcon,
    ownerState: te,
    children: V || /* @__PURE__ */ O.jsx(_y, {
      className: ae.loadingIconPlaceholder,
      ownerState: te
    })
  }), le = (R || Y && U === "end") && /* @__PURE__ */ O.jsx(xR, {
    className: ae.endIcon,
    ownerState: te,
    children: R || /* @__PURE__ */ O.jsx(_y, {
      className: ae.loadingIconPlaceholder,
      ownerState: te
    })
  }), B = s || "", J = typeof Y == "boolean" ? (
    // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ O.jsx("span", {
      className: ae.loadingWrapper,
      style: {
        display: "contents"
      },
      children: Y && /* @__PURE__ */ O.jsx(ER, {
        className: ae.loadingIndicator,
        ownerState: te,
        children: K
      })
    })
  ) : null;
  return /* @__PURE__ */ O.jsxs(bR, {
    ownerState: te,
    className: _e(o.className, ae.root, v, B),
    component: g,
    disabled: b || Y,
    focusRipple: !A,
    focusVisibleClassName: _e(ae.focusVisible, E),
    ref: i,
    type: $,
    id: Y ? S : N,
    ...P,
    classes: ae,
    children: [ie, U !== "end" && J, h, U === "end" && J, le]
  });
});
function CR(n) {
  const r = ml(n);
  return r.body === n ? hr(n).innerWidth > r.documentElement.clientWidth : n.scrollHeight > n.clientHeight;
}
function Si(n, r) {
  r ? n.setAttribute("aria-hidden", "true") : n.removeAttribute("aria-hidden");
}
function Ny(n) {
  return parseInt(hr(n).getComputedStyle(n).paddingRight, 10) || 0;
}
function TR(n) {
  const i = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].includes(n.tagName), o = n.tagName === "INPUT" && n.getAttribute("type") === "hidden";
  return i || o;
}
function Dy(n, r, i, o, s) {
  const f = [r, i, ...o];
  [].forEach.call(n.children, (d) => {
    const h = !f.includes(d), m = !TR(d);
    h && m && Si(d, s);
  });
}
function Of(n, r) {
  let i = -1;
  return n.some((o, s) => r(o) ? (i = s, !0) : !1), i;
}
function RR(n, r) {
  const i = [], o = n.container;
  if (!r.disableScrollLock) {
    if (CR(o)) {
      const d = Y2(hr(o));
      i.push({
        value: o.style.paddingRight,
        property: "padding-right",
        el: o
      }), o.style.paddingRight = `${Ny(o) + d}px`;
      const h = ml(o).querySelectorAll(".mui-fixed");
      [].forEach.call(h, (m) => {
        i.push({
          value: m.style.paddingRight,
          property: "padding-right",
          el: m
        }), m.style.paddingRight = `${Ny(m) + d}px`;
      });
    }
    let f;
    if (o.parentNode instanceof DocumentFragment)
      f = ml(o).body;
    else {
      const d = o.parentElement, h = hr(o);
      f = (d == null ? void 0 : d.nodeName) === "HTML" && h.getComputedStyle(d).overflowY === "scroll" ? d : o;
    }
    i.push({
      value: f.style.overflow,
      property: "overflow",
      el: f
    }, {
      value: f.style.overflowX,
      property: "overflow-x",
      el: f
    }, {
      value: f.style.overflowY,
      property: "overflow-y",
      el: f
    }), f.style.overflow = "hidden";
  }
  return () => {
    i.forEach(({
      value: f,
      el: d,
      property: h
    }) => {
      f ? d.style.setProperty(h, f) : d.style.removeProperty(h);
    });
  };
}
function AR(n) {
  const r = [];
  return [].forEach.call(n.children, (i) => {
    i.getAttribute("aria-hidden") === "true" && r.push(i);
  }), r;
}
class OR {
  constructor() {
    this.modals = [], this.containers = [];
  }
  add(r, i) {
    let o = this.modals.indexOf(r);
    if (o !== -1)
      return o;
    o = this.modals.length, this.modals.push(r), r.modalRef && Si(r.modalRef, !1);
    const s = AR(i);
    Dy(i, r.mount, r.modalRef, s, !0);
    const f = Of(this.containers, (d) => d.container === i);
    return f !== -1 ? (this.containers[f].modals.push(r), o) : (this.containers.push({
      modals: [r],
      container: i,
      restore: null,
      hiddenSiblings: s
    }), o);
  }
  mount(r, i) {
    const o = Of(this.containers, (f) => f.modals.includes(r)), s = this.containers[o];
    s.restore || (s.restore = RR(s, i));
  }
  remove(r, i = !0) {
    const o = this.modals.indexOf(r);
    if (o === -1)
      return o;
    const s = Of(this.containers, (d) => d.modals.includes(r)), f = this.containers[s];
    if (f.modals.splice(f.modals.indexOf(r), 1), this.modals.splice(o, 1), f.modals.length === 0)
      f.restore && f.restore(), r.modalRef && Si(r.modalRef, i), Dy(f.container, r.mount, r.modalRef, f.hiddenSiblings, !1), this.containers.splice(s, 1);
    else {
      const d = f.modals[f.modals.length - 1];
      d.modalRef && Si(d.modalRef, !1);
    }
    return o;
  }
  isTopModal(r) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === r;
  }
}
const MR = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function zR(n) {
  const r = parseInt(n.getAttribute("tabindex") || "", 10);
  return Number.isNaN(r) ? n.contentEditable === "true" || (n.nodeName === "AUDIO" || n.nodeName === "VIDEO" || n.nodeName === "DETAILS") && n.getAttribute("tabindex") === null ? 0 : n.tabIndex : r;
}
function wR(n) {
  if (n.tagName !== "INPUT" || n.type !== "radio" || !n.name)
    return !1;
  const r = (o) => n.ownerDocument.querySelector(`input[type="radio"]${o}`);
  let i = r(`[name="${n.name}"]:checked`);
  return i || (i = r(`[name="${n.name}"]`)), i !== n;
}
function _R(n) {
  return !(n.disabled || n.tagName === "INPUT" && n.type === "hidden" || wR(n));
}
function NR(n) {
  const r = [], i = [];
  return Array.from(n.querySelectorAll(MR)).forEach((o, s) => {
    const f = zR(o);
    f === -1 || !_R(o) || (f === 0 ? r.push(o) : i.push({
      documentOrder: s,
      tabIndex: f,
      node: o
    }));
  }), i.sort((o, s) => o.tabIndex === s.tabIndex ? o.documentOrder - s.documentOrder : o.tabIndex - s.tabIndex).map((o) => o.node).concat(r);
}
function DR() {
  return !0;
}
function BR(n) {
  const {
    children: r,
    disableAutoFocus: i = !1,
    disableEnforceFocus: o = !1,
    disableRestoreFocus: s = !1,
    getTabbable: f = NR,
    isEnabled: d = DR,
    open: h
  } = n, m = x.useRef(!1), g = x.useRef(null), v = x.useRef(null), b = x.useRef(null), T = x.useRef(null), A = x.useRef(!1), R = x.useRef(null), E = $a(Vu(r), R), z = x.useRef(null);
  x.useEffect(() => {
    !h || !R.current || (A.current = !i);
  }, [i, h]), x.useEffect(() => {
    if (!h || !R.current)
      return;
    const D = ml(R.current);
    return R.current.contains(D.activeElement) || (R.current.hasAttribute("tabIndex") || R.current.setAttribute("tabIndex", "-1"), A.current && R.current.focus()), () => {
      s || (b.current && b.current.focus && (m.current = !0, b.current.focus()), b.current = null);
    };
  }, [h]), x.useEffect(() => {
    if (!h || !R.current)
      return;
    const D = ml(R.current), U = ($) => {
      z.current = $, !(o || !d() || $.key !== "Tab") && D.activeElement === R.current && $.shiftKey && (m.current = !0, v.current && v.current.focus());
    }, _ = () => {
      var P, S;
      const $ = R.current;
      if ($ === null)
        return;
      if (!D.hasFocus() || !d() || m.current) {
        m.current = !1;
        return;
      }
      if ($.contains(D.activeElement) || o && D.activeElement !== g.current && D.activeElement !== v.current)
        return;
      if (D.activeElement !== T.current)
        T.current = null;
      else if (T.current !== null)
        return;
      if (!A.current)
        return;
      let W = [];
      if ((D.activeElement === g.current || D.activeElement === v.current) && (W = f(R.current)), W.length > 0) {
        const K = !!((P = z.current) != null && P.shiftKey && ((S = z.current) == null ? void 0 : S.key) === "Tab"), te = W[0], ae = W[W.length - 1];
        typeof te != "string" && typeof ae != "string" && (K ? ae.focus() : te.focus());
      } else
        $.focus();
    };
    D.addEventListener("focusin", _), D.addEventListener("keydown", U, !0);
    const V = setInterval(() => {
      D.activeElement && D.activeElement.tagName === "BODY" && _();
    }, 50);
    return () => {
      clearInterval(V), D.removeEventListener("focusin", _), D.removeEventListener("keydown", U, !0);
    };
  }, [i, o, s, d, h, f]);
  const N = (D) => {
    b.current === null && (b.current = D.relatedTarget), A.current = !0, T.current = D.target;
    const U = r.props.onFocus;
    U && U(D);
  }, Y = (D) => {
    b.current === null && (b.current = D.relatedTarget), A.current = !0;
  };
  return /* @__PURE__ */ O.jsxs(x.Fragment, {
    children: [/* @__PURE__ */ O.jsx("div", {
      tabIndex: h ? 0 : -1,
      onFocus: Y,
      ref: g,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ x.cloneElement(r, {
      ref: E,
      onFocus: N
    }), /* @__PURE__ */ O.jsx("div", {
      tabIndex: h ? 0 : -1,
      onFocus: Y,
      ref: v,
      "data-testid": "sentinelEnd"
    })]
  });
}
function jR(n) {
  return typeof n == "function" ? n() : n;
}
function UR(n) {
  return n ? n.props.hasOwnProperty("in") : !1;
}
const By = () => {
}, fu = new OR();
function LR(n) {
  const {
    container: r,
    disableEscapeKeyDown: i = !1,
    disableScrollLock: o = !1,
    closeAfterTransition: s = !1,
    onTransitionEnter: f,
    onTransitionExited: d,
    children: h,
    onClose: m,
    open: g,
    rootRef: v
  } = n, b = x.useRef({}), T = x.useRef(null), A = x.useRef(null), R = $a(A, v), [E, z] = x.useState(!g), N = UR(h);
  let Y = !0;
  (n["aria-hidden"] === "false" || n["aria-hidden"] === !1) && (Y = !1);
  const D = () => ml(T.current), U = () => (b.current.modalRef = A.current, b.current.mount = T.current, b.current), _ = () => {
    fu.mount(U(), {
      disableScrollLock: o
    }), A.current && (A.current.scrollTop = 0);
  }, V = cr(() => {
    const le = jR(r) || D().body;
    fu.add(U(), le), A.current && _();
  }), $ = () => fu.isTopModal(U()), W = cr((le) => {
    T.current = le, le && (g && $() ? _() : A.current && Si(A.current, Y));
  }), P = x.useCallback(() => {
    fu.remove(U(), Y);
  }, [Y]);
  x.useEffect(() => () => {
    P();
  }, [P]), x.useEffect(() => {
    g ? V() : (!N || !s) && P();
  }, [g, P, N, s, V]);
  const S = (le) => (B) => {
    var J;
    (J = le.onKeyDown) == null || J.call(le, B), !(B.key !== "Escape" || B.which === 229 || // Wait until IME is settled.
    !$()) && (i || (B.stopPropagation(), m && m(B, "escapeKeyDown")));
  }, K = (le) => (B) => {
    var J;
    (J = le.onClick) == null || J.call(le, B), B.target === B.currentTarget && m && m(B, "backdropClick");
  };
  return {
    getRootProps: (le = {}) => {
      const B = X0(n);
      delete B.onTransitionEnter, delete B.onTransitionExited;
      const J = {
        ...B,
        ...le
      };
      return {
        /*
         * Marking an element with the role presentation indicates to assistive technology
         * that this element should be ignored; it exists to support the web application and
         * is not meant for humans to interact with directly.
         * https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-static-element-interactions.md
         */
        role: "presentation",
        ...J,
        onKeyDown: S(J),
        ref: R
      };
    },
    getBackdropProps: (le = {}) => {
      const B = le;
      return {
        "aria-hidden": !0,
        ...B,
        onClick: K(B),
        open: g
      };
    },
    getTransitionProps: () => {
      const le = () => {
        z(!1), f && f();
      }, B = () => {
        z(!0), d && d(), s && P();
      };
      return {
        onEnter: ay(le, (h == null ? void 0 : h.props.onEnter) ?? By),
        onExited: ay(B, (h == null ? void 0 : h.props.onExited) ?? By)
      };
    },
    rootRef: R,
    portalRef: W,
    isTopModal: $,
    exited: E,
    hasTransition: N
  };
}
function HR(n) {
  return Wt("MuiModal", n);
}
Lt("MuiModal", ["root", "hidden", "backdrop"]);
const kR = (n) => {
  const {
    open: r,
    exited: i,
    classes: o
  } = n;
  return gn({
    root: ["root", !r && i && "hidden"],
    backdrop: ["backdrop"]
  }, HR, o);
}, $R = Ge("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, !i.open && i.exited && r.hidden];
  }
})(Ot(({
  theme: n
}) => ({
  position: "fixed",
  zIndex: (n.vars || n).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  variants: [{
    props: ({
      ownerState: r
    }) => !r.open && r.exited,
    style: {
      visibility: "hidden"
    }
  }]
}))), YR = Ge(iR, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (n, r) => r.backdrop
})({
  zIndex: -1
}), qR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    name: "MuiModal",
    props: r
  }), {
    BackdropComponent: s = YR,
    BackdropProps: f,
    classes: d,
    className: h,
    closeAfterTransition: m = !1,
    children: g,
    container: v,
    component: b,
    components: T = {},
    componentsProps: A = {},
    disableAutoFocus: R = !1,
    disableEnforceFocus: E = !1,
    disableEscapeKeyDown: z = !1,
    disablePortal: N = !1,
    disableRestoreFocus: Y = !1,
    disableScrollLock: D = !1,
    hideBackdrop: U = !1,
    keepMounted: _ = !1,
    onBackdropClick: V,
    onClose: $,
    onTransitionEnter: W,
    onTransitionExited: P,
    open: S,
    slotProps: K = {},
    slots: te = {},
    // eslint-disable-next-line react/prop-types
    theme: ae,
    ...ie
  } = o, le = {
    ...o,
    closeAfterTransition: m,
    disableAutoFocus: R,
    disableEnforceFocus: E,
    disableEscapeKeyDown: z,
    disablePortal: N,
    disableRestoreFocus: Y,
    disableScrollLock: D,
    hideBackdrop: U,
    keepMounted: _
  }, {
    getRootProps: B,
    getBackdropProps: J,
    getTransitionProps: ee,
    portalRef: re,
    isTopModal: me,
    exited: C,
    hasTransition: q
  } = LR({
    ...le,
    rootRef: i
  }), I = {
    ...le,
    exited: C
  }, ne = kR(I), ce = {};
  if (g.props.tabIndex === void 0 && (ce.tabIndex = "-1"), q) {
    const {
      onEnter: ht,
      onExited: Ht
    } = ee();
    ce.onEnter = ht, ce.onExited = Ht;
  }
  const de = {
    slots: {
      root: T.Root,
      backdrop: T.Backdrop,
      ...te
    },
    slotProps: {
      ...A,
      ...K
    }
  }, [Se, Je] = Dn("root", {
    ref: i,
    elementType: $R,
    externalForwardedProps: {
      ...de,
      ...ie,
      component: b
    },
    getSlotProps: B,
    ownerState: I,
    className: _e(h, ne == null ? void 0 : ne.root, !I.open && I.exited && (ne == null ? void 0 : ne.hidden))
  }), [ke, yn] = Dn("backdrop", {
    ref: f == null ? void 0 : f.ref,
    elementType: s,
    externalForwardedProps: de,
    shouldForwardComponentProp: !0,
    additionalProps: f,
    getSlotProps: (ht) => J({
      ...ht,
      onClick: (Ht) => {
        V && V(Ht), ht != null && ht.onClick && ht.onClick(Ht);
      }
    }),
    className: _e(f == null ? void 0 : f.className, ne == null ? void 0 : ne.backdrop),
    ownerState: I
  });
  return !_ && !S && (!q || C) ? null : /* @__PURE__ */ O.jsx(eR, {
    ref: re,
    container: v,
    disablePortal: N,
    children: /* @__PURE__ */ O.jsxs(Se, {
      ...Je,
      children: [!U && s ? /* @__PURE__ */ O.jsx(ke, {
        ...yn
      }) : null, /* @__PURE__ */ O.jsx(BR, {
        disableEnforceFocus: E,
        disableAutoFocus: R,
        disableRestoreFocus: Y,
        isEnabled: me,
        open: S,
        children: /* @__PURE__ */ x.cloneElement(g, ce)
      })]
    })
  });
});
function GR(n, r, i) {
  const o = r.getBoundingClientRect(), s = i && i.getBoundingClientRect(), f = hr(r);
  let d;
  if (r.fakeTransform)
    d = r.fakeTransform;
  else {
    const g = f.getComputedStyle(r);
    d = g.getPropertyValue("-webkit-transform") || g.getPropertyValue("transform");
  }
  let h = 0, m = 0;
  if (d && d !== "none" && typeof d == "string") {
    const g = d.split("(")[1].split(")")[0].split(",");
    h = parseInt(g[4], 10), m = parseInt(g[5], 10);
  }
  return n === "left" ? s ? `translateX(${s.right + h - o.left}px)` : `translateX(${f.innerWidth + h - o.left}px)` : n === "right" ? s ? `translateX(-${o.right - s.left - h}px)` : `translateX(-${o.left + o.width - h}px)` : n === "up" ? s ? `translateY(${s.bottom + m - o.top}px)` : `translateY(${f.innerHeight + m - o.top}px)` : s ? `translateY(-${o.top - s.top + o.height - m}px)` : `translateY(-${o.top + o.height - m}px)`;
}
function VR(n) {
  return typeof n == "function" ? n() : n;
}
function du(n, r, i) {
  const o = VR(i), s = GR(n, r, o);
  s && (r.style.webkitTransform = s, r.style.transform = s);
}
const XR = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = Hi(), s = {
    enter: o.transitions.easing.easeOut,
    exit: o.transitions.easing.sharp
  }, f = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: d,
    appear: h = !0,
    children: m,
    container: g,
    direction: v = "down",
    easing: b = s,
    in: T,
    onEnter: A,
    onEntered: R,
    onEntering: E,
    onExit: z,
    onExited: N,
    onExiting: Y,
    style: D,
    timeout: U = f,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: _ = Hn,
    ...V
  } = r, $ = x.useRef(null), W = $a(Vu(m), $, i), P = (ee) => (re) => {
    ee && (re === void 0 ? ee($.current) : ee($.current, re));
  }, S = P((ee, re) => {
    du(v, ee, g), iv(ee), A && A(ee, re);
  }), K = P((ee, re) => {
    const me = Au({
      timeout: U,
      style: D,
      easing: b
    }, {
      mode: "enter"
    });
    ee.style.webkitTransition = o.transitions.create("-webkit-transform", {
      ...me
    }), ee.style.transition = o.transitions.create("transform", {
      ...me
    }), ee.style.webkitTransform = "none", ee.style.transform = "none", E && E(ee, re);
  }), te = P(R), ae = P(Y), ie = P((ee) => {
    const re = Au({
      timeout: U,
      style: D,
      easing: b
    }, {
      mode: "exit"
    });
    ee.style.webkitTransition = o.transitions.create("-webkit-transform", re), ee.style.transition = o.transitions.create("transform", re), du(v, ee, g), z && z(ee);
  }), le = P((ee) => {
    ee.style.webkitTransition = "", ee.style.transition = "", N && N(ee);
  }), B = (ee) => {
    d && d($.current, ee);
  }, J = x.useCallback(() => {
    $.current && du(v, $.current, g);
  }, [v, g]);
  return x.useEffect(() => {
    if (T || v === "down" || v === "right")
      return;
    const ee = j2(() => {
      $.current && du(v, $.current, g);
    }), re = hr($.current);
    return re.addEventListener("resize", ee), () => {
      ee.clear(), re.removeEventListener("resize", ee);
    };
  }, [v, T, g]), x.useEffect(() => {
    T || J();
  }, [T, J]), /* @__PURE__ */ O.jsx(_, {
    nodeRef: $,
    onEnter: S,
    onEntered: te,
    onEntering: K,
    onExit: ie,
    onExited: le,
    onExiting: ae,
    addEndListener: B,
    appear: h,
    in: T,
    timeout: U,
    ...V,
    children: (ee, {
      ownerState: re,
      ...me
    }) => /* @__PURE__ */ x.cloneElement(m, {
      ref: W,
      style: {
        visibility: ee === "exited" && !T ? "hidden" : void 0,
        ...D,
        ...m.props.style
      },
      ...me
    })
  });
});
function QR(n) {
  return Wt("MuiDrawer", n);
}
Lt("MuiDrawer", ["root", "docked", "paper", "anchorLeft", "anchorRight", "anchorTop", "anchorBottom", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
const sv = (n, r) => {
  const {
    ownerState: i
  } = n;
  return [r.root, (i.variant === "permanent" || i.variant === "persistent") && r.docked, r.modal];
}, KR = (n) => {
  const {
    classes: r,
    anchor: i,
    variant: o
  } = n, s = {
    root: ["root", `anchor${pe(i)}`],
    docked: [(o === "permanent" || o === "persistent") && "docked"],
    modal: ["modal"],
    paper: ["paper", `paperAnchor${pe(i)}`, o !== "temporary" && `paperAnchorDocked${pe(i)}`]
  };
  return gn(s, QR, r);
}, ZR = Ge(qR, {
  name: "MuiDrawer",
  slot: "Root",
  overridesResolver: sv
})(Ot(({
  theme: n
}) => ({
  zIndex: (n.vars || n).zIndex.drawer
}))), JR = Ge("div", {
  shouldForwardProp: Xu,
  name: "MuiDrawer",
  slot: "Docked",
  skipVariantsResolver: !1,
  overridesResolver: sv
})({
  flex: "0 0 auto"
}), FR = Ge(vT, {
  name: "MuiDrawer",
  slot: "Paper",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.paper, r[`paperAnchor${pe(i.anchor)}`], i.variant !== "temporary" && r[`paperAnchorDocked${pe(i.anchor)}`]];
  }
})(Ot(({
  theme: n
}) => ({
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  flex: "1 0 auto",
  zIndex: (n.vars || n).zIndex.drawer,
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch",
  // temporary style
  position: "fixed",
  top: 0,
  // We disable the focus ring for mouse, touch and keyboard users.
  // At some point, it would be better to keep it for keyboard users.
  // :focus-ring CSS pseudo-class will help.
  outline: 0,
  variants: [{
    props: {
      anchor: "left"
    },
    style: {
      left: 0
    }
  }, {
    props: {
      anchor: "top"
    },
    style: {
      top: 0,
      left: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: {
      anchor: "right"
    },
    style: {
      right: 0
    }
  }, {
    props: {
      anchor: "bottom"
    },
    style: {
      top: "auto",
      left: 0,
      bottom: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "left" && r.variant !== "temporary",
    style: {
      borderRight: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "top" && r.variant !== "temporary",
    style: {
      borderBottom: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "right" && r.variant !== "temporary",
    style: {
      borderLeft: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "bottom" && r.variant !== "temporary",
    style: {
      borderTop: `1px solid ${(n.vars || n).palette.divider}`
    }
  }]
}))), cv = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
};
function PR(n) {
  return ["left", "right"].includes(n);
}
function WR({
  direction: n
}, r) {
  return n === "rtl" && PR(r) ? cv[r] : r;
}
const jy = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiDrawer"
  }), s = Hi(), f = P2(), d = {
    enter: s.transitions.duration.enteringScreen,
    exit: s.transitions.duration.leavingScreen
  }, {
    anchor: h = "left",
    BackdropProps: m,
    children: g,
    className: v,
    elevation: b = 16,
    hideBackdrop: T = !1,
    ModalProps: {
      BackdropProps: A,
      ...R
    } = {},
    onClose: E,
    open: z = !1,
    PaperProps: N = {},
    SlideProps: Y,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: D,
    transitionDuration: U = d,
    variant: _ = "temporary",
    slots: V = {},
    slotProps: $ = {},
    ...W
  } = o, P = x.useRef(!1);
  x.useEffect(() => {
    P.current = !0;
  }, []);
  const S = WR({
    direction: f ? "rtl" : "ltr"
  }, h), te = {
    ...o,
    anchor: h,
    elevation: b,
    open: z,
    variant: _,
    ...W
  }, ae = KR(te), ie = {
    slots: {
      transition: D,
      ...V
    },
    slotProps: {
      paper: N,
      transition: Y,
      ...$,
      backdrop: oT($.backdrop || {
        ...m,
        ...A
      }, {
        transitionDuration: U
      })
    }
  }, [le, B] = Dn("root", {
    ref: i,
    elementType: ZR,
    className: _e(ae.root, ae.modal, v),
    shouldForwardComponentProp: !0,
    ownerState: te,
    externalForwardedProps: {
      ...ie,
      ...W,
      ...R
    },
    additionalProps: {
      open: z,
      onClose: E,
      hideBackdrop: T,
      slots: {
        backdrop: ie.slots.backdrop
      },
      slotProps: {
        backdrop: ie.slotProps.backdrop
      }
    }
  }), [J, ee] = Dn("paper", {
    elementType: FR,
    shouldForwardComponentProp: !0,
    className: _e(ae.paper, N.className),
    ownerState: te,
    externalForwardedProps: ie,
    additionalProps: {
      elevation: _ === "temporary" ? b : 0,
      square: !0
    }
  }), [re, me] = Dn("docked", {
    elementType: JR,
    ref: i,
    className: _e(ae.root, ae.docked, v),
    ownerState: te,
    externalForwardedProps: ie,
    additionalProps: W
    // pass `other` here because `DockedSlot` is also a root slot for some variants
  }), [C, q] = Dn("transition", {
    elementType: XR,
    ownerState: te,
    externalForwardedProps: ie,
    additionalProps: {
      in: z,
      direction: cv[S],
      timeout: U,
      appear: P.current
    }
  }), I = /* @__PURE__ */ O.jsx(J, {
    ...ee,
    children: g
  });
  if (_ === "permanent")
    return /* @__PURE__ */ O.jsx(re, {
      ...me,
      children: I
    });
  const ne = /* @__PURE__ */ O.jsx(C, {
    ...q,
    children: I
  });
  return _ === "persistent" ? /* @__PURE__ */ O.jsx(re, {
    ...me,
    children: ne
  }) : /* @__PURE__ */ O.jsx(le, {
    ...B,
    children: ne
  });
});
function IR(n) {
  return Wt("MuiFab", n);
}
const Uy = Lt("MuiFab", ["root", "primary", "secondary", "extended", "circular", "focusVisible", "disabled", "colorInherit", "sizeSmall", "sizeMedium", "sizeLarge", "info", "error", "warning", "success"]), e5 = (n) => {
  const {
    color: r,
    variant: i,
    classes: o,
    size: s
  } = n, f = {
    root: ["root", i, `size${pe(s)}`, r === "inherit" ? "colorInherit" : r]
  }, d = gn(f, IR, o);
  return {
    ...o,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...d
  };
}, t5 = Ge(Ad, {
  name: "MuiFab",
  slot: "Root",
  shouldForwardProp: (n) => Xu(n) || n === "classes",
  overridesResolver: (n, r) => {
    const {
      ownerState: i
    } = n;
    return [r.root, r[i.variant], r[`size${pe(i.size)}`], i.color === "inherit" && r.colorInherit, r[pe(i.size)], r[i.color]];
  }
})(Ot(({
  theme: n
}) => {
  var r, i;
  return {
    ...n.typography.button,
    minHeight: 36,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
      duration: n.transitions.duration.short
    }),
    borderRadius: "50%",
    padding: 0,
    minWidth: 0,
    width: 56,
    height: 56,
    zIndex: (n.vars || n).zIndex.fab,
    boxShadow: (n.vars || n).shadows[6],
    "&:active": {
      boxShadow: (n.vars || n).shadows[12]
    },
    color: n.vars ? n.vars.palette.text.primary : (i = (r = n.palette).getContrastText) == null ? void 0 : i.call(r, n.palette.grey[300]),
    backgroundColor: (n.vars || n).palette.grey[300],
    "&:hover": {
      backgroundColor: (n.vars || n).palette.grey.A100,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (n.vars || n).palette.grey[300]
      },
      textDecoration: "none"
    },
    [`&.${Uy.focusVisible}`]: {
      boxShadow: (n.vars || n).shadows[6]
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        width: 40,
        height: 40
      }
    }, {
      props: {
        size: "medium"
      },
      style: {
        width: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended"
      },
      style: {
        borderRadius: 48 / 2,
        padding: "0 16px",
        width: "auto",
        minHeight: "auto",
        minWidth: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended",
        size: "small"
      },
      style: {
        width: "auto",
        padding: "0 8px",
        borderRadius: 34 / 2,
        minWidth: 34,
        height: 34
      }
    }, {
      props: {
        variant: "extended",
        size: "medium"
      },
      style: {
        width: "auto",
        padding: "0 16px",
        borderRadius: 40 / 2,
        minWidth: 40,
        height: 40
      }
    }, {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit"
      }
    }]
  };
}), Ot(({
  theme: n
}) => ({
  variants: [...Object.entries(n.palette).filter(gl(["dark", "contrastText"])).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (n.vars || n).palette[r].contrastText,
      backgroundColor: (n.vars || n).palette[r].main,
      "&:hover": {
        backgroundColor: (n.vars || n).palette[r].dark,
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: (n.vars || n).palette[r].main
        }
      }
    }
  }))]
})), Ot(({
  theme: n
}) => ({
  [`&.${Uy.disabled}`]: {
    color: (n.vars || n).palette.action.disabled,
    boxShadow: (n.vars || n).shadows[0],
    backgroundColor: (n.vars || n).palette.action.disabledBackground
  }
}))), n5 = /* @__PURE__ */ x.forwardRef(function(r, i) {
  const o = It({
    props: r,
    name: "MuiFab"
  }), {
    children: s,
    className: f,
    color: d = "default",
    component: h = "button",
    disabled: m = !1,
    disableFocusRipple: g = !1,
    focusVisibleClassName: v,
    size: b = "large",
    variant: T = "circular",
    ...A
  } = o, R = {
    ...o,
    color: d,
    component: h,
    disabled: m,
    disableFocusRipple: g,
    size: b,
    variant: T
  }, E = e5(R);
  return /* @__PURE__ */ O.jsx(t5, {
    className: _e(E.root, f),
    component: h,
    disabled: m,
    focusRipple: !g,
    focusVisibleClassName: _e(E.focusVisible, v),
    ownerState: R,
    ref: i,
    ...A,
    classes: E,
    children: s
  });
}), a5 = Y0({
  themeId: Bn
}), l5 = Qu(/* @__PURE__ */ O.jsx("path", {
  d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
}), "Add"), Ly = Qu(/* @__PURE__ */ O.jsx("path", {
  d: "M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"
}), "FilterList"), r5 = Qu([/* @__PURE__ */ O.jsx("path", {
  d: "M15.5 5H11l5 7-5 7h4.5l5-7z"
}, "0"), /* @__PURE__ */ O.jsx("path", {
  d: "M8.5 5H4l5 7-5 7h4.5l5-7z"
}, "1")], "DoubleArrow"), i5 = Qu(/* @__PURE__ */ O.jsx("path", {
  d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close");
function Mu() {
  return Mu = Object.assign ? Object.assign.bind() : function(n) {
    for (var r = 1; r < arguments.length; r++) {
      var i = arguments[r];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, Mu.apply(null, arguments);
}
const o5 = { default: { palette: { mode: "light" }, typography: {}, shape: { borderRadius: 12 } }, light: { components: { MuiTableRow: { styleOverrides: { head: { background: "#EEEEEE" } } } }, palette: { primary: { main: "#F05F40" }, secondary: { main: "#40f0bb" }, mode: "light", background: { default: "#F5F5F5", cardContainer: "#fafafa" }, customShadow: "0px 6px 9px 0px #00000014" }, typography: {}, shape: { borderRadius: 12 } }, dark: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#303030", paper: "#424242", cardContainer: "#424242" }, customShadow: "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)" }, typography: {}, shape: { borderRadius: 12 } }, lightsOut: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#000", paper: "#000", cardContainer: "#000" } }, shadows: Array(25).fill("0px 4px 12px #888888"), typography: {}, shape: { borderRadius: 12 } } };
let Mf = null;
function Hy(n, r, i, o, s) {
  const f = document.getElementById("root");
  Mf || (Mf = nT.createRoot(f));
  const d = location.pathname.indexOf(r) < 0 ? "" : location.pathname.slice(0, location.pathname.indexOf(r));
  Mf.render(fe.createElement(n, { baseURL: r, basename: d, searchData: i, UIOptions: o, deployedBackendURL: s }));
}
function u5(n, r, i) {
  window.onmessage = function(f) {
    if (f.data.type === "dataRefresh") {
      const d = f.data.searchData && f.data.searchData[0];
      Hy(n, r, d, f.data.UIOptions, i);
    }
  }, Hy(n, r, {}, {}, i);
  const o = new ResizeObserver((f) => {
    if (f.length > 0) {
      const d = f[0].target.clientHeight;
      window.parent.postMessage({ type: "resizeIframe", height: d }, "*");
    }
  }), s = document.getElementById("root");
  s && o.observe(s);
}
const s5 = Ge(n5)(({ theme: n }) => ({ zIndex: "5", position: "fixed", bottom: 58, right: 10, opacity: 0.8, width: "48px", height: "48px", [n.breakpoints.up("lg")]: { bottom: 58, right: "calc(100% - 1140px)" } })), ky = Ge("div")(({ theme: n }) => ({ display: "flex", justifyContent: "space-evenly", cursor: "pointer", position: "sticky", bottom: 0, backgroundColor: n.palette.background.default, zIndex: 1e3 }));
var c5 = x.memo((n) => {
  var D;
  const { isMdUp: r } = n, [i, o] = x.useState(r), [s, f] = x.useState(!1);
  x.useEffect(() => {
    o(r);
  }, [r]);
  const { menu: d, componentFullWidth: h, fullHeight: m, applyBtnMdUp: g, applyBtnMdUpOnClick: v, applyBtnSmDown: b, applyBtnSmDownOnClick: T, filters: A, noOfFilters: R, preventAutoClose: E } = n.secondaryMenu, z = () => {
    o(!i), f(!s);
  }, N = (U) => {
    z(), U();
  }, Y = () => {
    z();
  };
  return x.useEffect(() => {
    var U;
    if ((U = n.secondaryMenu) != null && U.menu && document.getElementById("secondaryMenu")) {
      const _ = document.getElementById("secondaryMenu").clientHeight > window.innerHeight;
      n.setHeightOverflow(_);
    }
  }, [(D = n.secondaryMenu) == null ? void 0 : D.menu]), fe.createElement(fe.Fragment, null, !i && fe.createElement(s5, { onClick: z, color: "primary", className: h ? "fabButtonClose" : "fabButton" }, A ? R ? fe.createElement(dR, { badgeContent: R, color: "primary" }, fe.createElement(Ly, null)) : fe.createElement(Ly, null) : fe.createElement(l5, null)), r && i && fe.createElement(jy, { variant: "persistent", anchor: "right", open: i, PaperProps: { elevation: 1, id: "secondaryMenu", sx: { boxSizing: "border-box", paddingTop: "4px", width: i ? "100%" : 0, position: "static", height: m ? "inherit" : "auto" } } }, d, g && v ? fe.createElement(ky, null, fe.createElement(cu, { variant: "outlined", sx: { width: "50%" }, color: "primary", onClick: Y }, "Close"), fe.createElement(cu, { variant: "contained", sx: { width: "50%" }, color: "primary", onClick: () => N(v) }, "Apply")) : fe.createElement(wy, { sx: { display: "flex", padding: "16px", cursor: "pointer" }, onClick: z }, fe.createElement(WT, { variant: "caption" }, "Hide Menu"), fe.createElement(r5, { sx: { color: "grey", width: 16, height: 20 } }))), !r && fe.createElement(jy, { anchor: "right", open: s, onClose: z, PaperProps: { sx: { width: "80%" } } }, fe.createElement("div", { tabIndex: 0, role: "button", onClick: b && T || E ? void 0 : z, onKeyDown: b && T || E ? void 0 : z }, E && fe.createElement(wy, { sx: { display: "flex", justifyContent: "flex-start", padding: "10px" } }, fe.createElement(QT, { onClick: z, edge: "end", "aria-label": "close", size: "large" }, fe.createElement(i5, null))), d, b && T && fe.createElement(ky, null, fe.createElement(cu, { variant: "outlined", color: "primary", style: { width: "50%" }, onClick: Y }, "Close"), fe.createElement(cu, { variant: "contained", color: "primary", style: { width: "50%" }, onClick: () => N(T) }, "Apply")))));
});
const f5 = ({ secondaryMenuProps: n, isMdUp: r }) => {
  const [i, o] = x.useState(!1), [s, f] = x.useState({ scrollPos: 0, top: 0 }), d = x.useRef(null);
  return x.useEffect(() => {
    const h = () => {
      var v;
      const m = (v = d == null ? void 0 : d.current) == null ? void 0 : v.offsetHeight, g = window.innerHeight;
      f((b) => {
        const T = b.scrollPos - window.scrollY;
        let A = b.top + T;
        return A > 0 && (A = 0), A < g - m && (A = g - m), { top: A, scrollPos: window.scrollY };
      });
    };
    return window.addEventListener("scroll", h), () => {
      window.removeEventListener("scroll", h);
    };
  }, []), n && n !== "" && n.menu !== "" ? fe.createElement("div", { ref: d, style: { position: "sticky", top: 0, bottom: "auto", display: "flex", flexDirection: "column", top: i ? s == null ? void 0 : s.top : 0, width: r ? "240px" : 0, height: "100%" } }, fe.createElement(c5, { setHeightOverflow: o, secondaryMenu: n, isMdUp: r })) : null;
}, $y = (n) => ({ MuiCard: { styleOverrides: { root: ({ theme: r }) => {
  var i, o;
  return { backgroundColor: r.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.cardContainer) || "#424242" : void 0, backgroundImage: "none" };
} } }, MuiPaper: { styleOverrides: { root: ({ theme: r }) => {
  var i, o;
  return { backgroundColor: r.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.paper) || "#424242" : void 0, backgroundImage: "none" };
} } } });
class d5 extends x.Component {
  constructor(r) {
    super(r), this.state = { themeName: r.themeName || "light" }, this.themeSource = r.theme || o5;
    const i = this.themeSource[this.state.themeName];
    this.theme = Oi({ ...my(i), components: { ...$y(i) } });
  }
  componentDidUpdate(r) {
    if (this.props.themeName !== r.themeName) {
      const i = this.themeSource[this.props.themeName];
      this.theme = Oi({ ...my(i), components: { ...$y(i) } }), this.setState({ themeName: this.props.themeName });
    }
  }
  render() {
    return fe.createElement(hE, { injectFirst: !0 }, fe.createElement(FC, { theme: this.theme }, this.props.children));
  }
}
const Yy = (n) => {
  var D, U;
  const r = x.useRef(!1), i = l0(), o = Ln(), s = Hi(), f = a5(s.breakpoints.up("md")), [d, h] = x.useState(null), { format: m, UIOptions: g, searchData: v, baseURL: b = "", basename: T = "" } = n, A = m === "fullscreen", R = T + b, { componentStyles: E, ...z } = g || {};
  let N = { setWebsearchHeader: (_) => {
    window.parent.postMessage({ type: "setWebsearchHeader", header: _ }, "*");
  }, secondaryMenu: (_) => {
    h(_);
  }, searchQuery: (_) => {
    window.parent.postMessage({ type: "searchQuery", query: _ }, "*");
  }, switchFullScreen: (_ = !0, V = !1) => {
    window.parent.postMessage({ type: "switchFullScreen", fullScreen: _, navigatedViaRoute: V }, "*");
  }, componentLoaded: () => {
    window.parent.postMessage({ type: "componentLoaded" });
  }, loadAiGeneratedResponse: (_) => new Promise((V, $) => {
    const W = Date.now();
    window.addEventListener("message", function P(S) {
      var K, te;
      ((K = S.data) == null ? void 0 : K.type) === "loadAiGeneratedResponseResult" && ((te = S.data) == null ? void 0 : te.requestId) === W && (window.removeEventListener("message", P), S.data.error ? $(new Error(S.data.error)) : V(S.data.response));
    }), window.parent.postMessage({ type: "loadAiGeneratedResponse", payload: _, requestId: W }, "*");
  }), unload: (_ = "") => {
    window.parent.postMessage({ type: "unload", message: _ });
  } };
  x.useEffect(() => {
    if (!A) return;
    const _ = (V) => {
      V.key !== "/" && V.code !== "Slash" || window.parent.postMessage({ type: "searchShortcutPressed", event: { key: V.key, code: V.code } }, "*");
    };
    return document.addEventListener("keydown", _), () => {
      document.removeEventListener("keydown", _);
    };
  }, [A]), x.useEffect(() => {
    if (n.searchData && n.searchData.componentPath) {
      const _ = n.searchData.componentPath, V = _.startsWith(R) ? _.substring(R.length) : _;
      i(V, { replace: !0 });
    }
  }, [(D = n == null ? void 0 : n.searchData) == null ? void 0 : D.componentPath]), x.useEffect(() => {
    const _ = R + o.pathname + o.search;
    o.pathname, o.search, r.current ? _ && (!n.searchData || !n.searchData.componentPath || n.searchData && n.searchData.componentPath && _ !== n.searchData.componentPath) && window.parent.postMessage({ type: "updateComponentPath", componentPath: _ }, "*") : r.current = !0;
  }, [o == null ? void 0 : o.pathname, o == null ? void 0 : o.search]);
  const Y = v && typeof v == "object" && "componentPath" in v ? (({ componentPath: _, ...V }) => Object.keys(V).length > 0 ? V : {})(v) : v;
  return fe.createElement("div", { style: { display: "flex", position: "relative", flexDirection: "row", width: "100%" } }, fe.createElement("div", { style: { width: f && A && d && d.menu !== "" ? "calc(100% - 400px)" : "100%", maxWidth: f && A && d && d.menu !== "" ? "966px" : "1160px", margin: f && A && ((U = g == null ? void 0 : g.componentStyles) == null ? void 0 : U.margin) || "" } }, fe.createElement(n.comp, Mu({}, n, { UIOptions: z, searchData: Y, messageHandlers: N }))), A ? ((_, V) => fe.createElement(f5, { secondaryMenuProps: _, isMdUp: V }))(d, f) : null);
}, h5 = (n) => {
  const r = (i) => {
    let { quickPanel: o, basename: s, searchData: f, UIOptions: d, ...h } = i ? { ...i } : {};
    o = o || !0, s = s || "", h.search = h.search || ((v) => console.log("New query = ", v));
    const m = f && (typeof f == "object" || Array.isArray(f) && f.length > 0);
    let g = !0;
    try {
      g = window.self !== window.top;
    } catch {
      g = !0;
    }
    return fe.createElement(x.Fragment, null, m || d && d.sandbox || !g ? i.match ? fe.createElement(Yy, i) : fe.createElement(lx, { basename: s + i.baseURL }, fe.createElement(d5, { themeName: d && d.themeName, theme: d && d.theme }, fe.createElement(BS, null, fe.createElement(u0, { path: "*", element: fe.createElement(Yy, Mu({}, i, { comp: n, quickPanel: o, format: d.format })) })))) : fe.createElement(fe.Fragment, null), !m && d && d.sandbox ? fe.createElement("div", { style: { position: "fixed", top: 0, width: "100%", display: "flex", justifyContent: "center", backgroundColor: "red", color: "white" } }, fe.createElement("h6", { style: { margin: "5px" } }, " No search data received. Component will not be loaded... ")) : fe.createElement(fe.Fragment, null));
  };
  return r.initHD = u5, r;
};
(function(n, r) {
  r === void 0 && (r = {});
  var i = r.insertAt;
  if (typeof document < "u") {
    var o = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && o.firstChild ? o.insertBefore(s, o.firstChild) : o.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
})(`/* placeholder animations */
.imgComponentStyles_placeholder__GXJke {
    margin: 0 auto;
    width: 100%;
    height: 18px;
    border-radius: 8px;
    background-color: #eee;
}

@keyframes imgComponentStyles_placeHolderShimmer__5-fnD {
    0% {
        background-position: -468px 0
    }

    100% {
        background-position: 468px 0
    }
}

.imgComponentStyles_animated-background__vGXc6 {
    animation-duration: 1s;
    animation-fill-mode: forwards;
    animation-iteration-count: infinite;
    animation-name: imgComponentStyles_placeHolderShimmer__5-fnD;
    animation-timing-function: linear;
    background: darkgray;
    background: linear-gradient(to right, #eeeeee 15%, #b2b2b2 18%, #eeeeee 33%);
    background-size: 800px 104px;
    height: 100%;
    border-radius: 20px;
    position: relative;
}

/* blinking dot */
@keyframes imgComponentStyles_up-right__Y-xzl {
    0% {
        transform: scale(1);
        opacity: .25
    }

    50% {
        transform: scale (1, 5);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: .25;
    }
}

.imgComponentStyles_border__Lvjsc {
    border-radius: 50%;
    width: 8px;
    height: 8px;
    opacity: .25;
}

.imgComponentStyles_dot-animation__T9Onq {
    background-color: white;
    position: relative;
    top: -12px;
    left: 30px;
    -webkit-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -moz-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -o-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
}`);
const m5 = h5(j1);
export {
  m5 as default
};
