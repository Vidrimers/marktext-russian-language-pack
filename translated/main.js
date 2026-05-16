/*! For license information please see main.js.LICENSE.txt */
(() => {
  var e = {
      9713: (e) => {
        ((e.exports = function (e, t, n) {
          return (
            t in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports));
      },
      4222: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.getElectronBinding = void 0),
          (t.getElectronBinding = (e) =>
            process._linkedBinding
              ? process._linkedBinding("electron_common_" + e)
              : process.electronBinding
                ? process.electronBinding(e)
                : null));
      },
      897: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.deserialize =
            t.serialize =
            t.isSerializableObject =
            t.isPromise =
              void 0));
        const r = n(2298);
        t.isPromise = function (e) {
          return (
            e &&
            e.then &&
            e.then instanceof Function &&
            e.constructor &&
            e.constructor.reject &&
            e.constructor.reject instanceof Function &&
            e.constructor.resolve &&
            e.constructor.resolve instanceof Function
          );
        };
        const i = [Boolean, Number, String, Date, Error, RegExp, ArrayBuffer];
        function o(e) {
          return (
            null === e || ArrayBuffer.isView(e) || i.some((t) => e instanceof t)
          );
        }
        t.isSerializableObject = o;
        const s = function (e, t) {
          const n = Object.entries(e).map(([e, n]) => [e, t(n)]);
          return Object.fromEntries(n);
        };
        ((t.serialize = function e(t) {
          return t && t.constructor && "NativeImage" === t.constructor.name
            ? (function (e) {
                const t = [],
                  n = e.getScaleFactors();
                if (1 === n.length) {
                  const r = n[0],
                    i = e.getSize(r),
                    o = e.toBitmap({ scaleFactor: r });
                  t.push({ scaleFactor: r, size: i, buffer: o });
                } else
                  for (const r of n) {
                    const n = e.getSize(r),
                      i = e.toDataURL({ scaleFactor: r });
                    t.push({ scaleFactor: r, size: n, dataURL: i });
                  }
                return {
                  __ELECTRON_SERIALIZED_NativeImage__: !0,
                  representations: t,
                };
              })(t)
            : Array.isArray(t)
              ? t.map(e)
              : o(t)
                ? t
                : t instanceof Object
                  ? s(t, e)
                  : t;
        }),
          (t.deserialize = function e(t) {
            return t && t.__ELECTRON_SERIALIZED_NativeImage__
              ? (function (e) {
                  const t = r.nativeImage.createEmpty();
                  if (1 === e.representations.length) {
                    const {
                        buffer: n,
                        size: r,
                        scaleFactor: i,
                      } = e.representations[0],
                      { width: o, height: s } = r;
                    t.addRepresentation({
                      buffer: n,
                      scaleFactor: i,
                      width: o,
                      height: s,
                    });
                  } else
                    for (const n of e.representations) {
                      const { dataURL: e, size: r, scaleFactor: i } = n,
                        { width: o, height: s } = r;
                      t.addRepresentation({
                        dataURL: e,
                        scaleFactor: i,
                        width: o,
                        height: s,
                      });
                    }
                  return t;
                })(t)
              : Array.isArray(t)
                ? t.map(e)
                : o(t)
                  ? t
                  : t instanceof Object
                    ? s(t, e)
                    : t;
          }));
      },
      4879: (e, t, n) => {
        "use strict";
        t.enable = t.initialize = void 0;
        var r = n(2186);
        (Object.defineProperty(t, "initialize", {
          enumerable: !0,
          get: function () {
            return r.initialize;
          },
        }),
          Object.defineProperty(t, "enable", {
            enumerable: !0,
            get: function () {
              return r.enable;
            },
          }));
      },
      869: (e, t) => {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        const n = (e, t) => `${e.id}-${t}`;
        t.default = new (class {
          constructor() {
            ((this.nextId = 0),
              (this.storage = {}),
              (this.owners = {}),
              (this.electronIds = new WeakMap()));
          }
          add(e, t, r) {
            const i = this.saveToStorage(r),
              o = n(e, t);
            let s = this.owners[o];
            return (
              s ||
                ((s = this.owners[o] = new Map()),
                this.registerDeleteListener(e, t)),
              s.has(i) || (s.set(i, 0), this.storage[i].count++),
              s.set(i, s.get(i) + 1),
              i
            );
          }
          get(e) {
            const t = this.storage[e];
            if (null != t) return t.object;
          }
          remove(e, t, r) {
            const i = n(e, t),
              o = this.owners[i];
            if (o && o.has(r)) {
              const e = o.get(r) - 1;
              e <= 0 ? (o.delete(r), this.dereference(r)) : o.set(r, e);
            }
          }
          clear(e, t) {
            const r = n(e, t),
              i = this.owners[r];
            if (i) {
              for (const e of i.keys()) this.dereference(e);
              delete this.owners[r];
            }
          }
          saveToStorage(e) {
            let t = this.electronIds.get(e);
            return (
              t ||
                ((t = ++this.nextId),
                (this.storage[t] = { count: 0, object: e }),
                this.electronIds.set(e, t)),
              t
            );
          }
          dereference(e) {
            const t = this.storage[e];
            null != t &&
              ((t.count -= 1),
              0 === t.count &&
                (this.electronIds.delete(t.object), delete this.storage[e]));
          }
          registerDeleteListener(e, t) {
            const n = t.split("-")[0],
              r = (i, o) => {
                o &&
                  o.toString() === n &&
                  (e.removeListener("render-view-deleted", r),
                  this.clear(e, t));
              };
            e.on("render-view-deleted", r);
          }
        })();
      },
      2186: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.initialize = t.enable = t.isRemoteModuleEnabled = void 0));
        const i = n(2361),
          o = r(n(869)),
          s = n(897),
          a = n(2298),
          l = n(4222).getElectronBinding("v8_util"),
          c = (() => {
            var e, t;
            const n = Number(
              null ===
                (t =
                  null === (e = process.versions.electron) || void 0 === e
                    ? void 0
                    : e.split(".")) || void 0 === t
                ? void 0
                : t[0],
            );
            return Number.isNaN(n) || n < 14;
          })(),
          u = ["length", "name", "arguments", "caller", "prototype"],
          d = new Map(),
          h = new FinalizationRegistry((e) => {
            const t = e.id[0] + "~" + e.id[1],
              n = d.get(t);
            if (
              void 0 !== n &&
              void 0 === n.deref() &&
              (d.delete(t), !e.webContents.isDestroyed())
            )
              try {
                e.webContents.sendToFrame(
                  e.frameId,
                  "REMOTE_RENDERER_RELEASE_CALLBACK",
                  e.id[0],
                  e.id[1],
                );
              } catch (e) {
                console.warn(`sendToFrame() failed: ${e}`);
              }
          });
        function p(e) {
          const t = e[0] + "~" + e[1],
            n = d.get(t);
          if (void 0 !== n) {
            const e = n.deref();
            if (void 0 !== e) return e;
          }
        }
        const f = new WeakMap(),
          m = function (e) {
            let t = Object.getOwnPropertyNames(e);
            return (
              "function" == typeof e && (t = t.filter((e) => !u.includes(e))),
              t.map((t) => {
                const n = Object.getOwnPropertyDescriptor(e, t);
                let r,
                  i = !1;
                return (
                  void 0 === n.get && "function" == typeof e[t]
                    ? (r = "method")
                    : ((n.set || n.writable) && (i = !0), (r = "get")),
                  { name: t, enumerable: n.enumerable, writable: i, type: r }
                );
              })
            );
          },
          g = function (e) {
            const t = Object.getPrototypeOf(e);
            return null === t || t === Object.prototype
              ? null
              : { members: m(t), proto: g(t) };
          },
          w = function (e, t, n, r = !1) {
            let i;
            switch (typeof n) {
              case "object":
                i =
                  n instanceof Buffer
                    ? "buffer"
                    : n && n.constructor && "NativeImage" === n.constructor.name
                      ? "nativeimage"
                      : Array.isArray(n)
                        ? "array"
                        : n instanceof Error
                          ? "error"
                          : s.isSerializableObject(n)
                            ? "value"
                            : s.isPromise(n)
                              ? "promise"
                              : Object.prototype.hasOwnProperty.call(
                                    n,
                                    "callee",
                                  ) && null != n.length
                                ? "array"
                                : r && l.getHiddenValue(n, "simple")
                                  ? "value"
                                  : "object";
                break;
              case "function":
                i = "function";
                break;
              default:
                i = "value";
            }
            return "array" === i
              ? { type: i, members: n.map((n) => w(e, t, n, r)) }
              : "nativeimage" === i
                ? { type: i, value: s.serialize(n) }
                : "object" === i || "function" === i
                  ? {
                      type: i,
                      name: n.constructor ? n.constructor.name : "",
                      id: o.default.add(e, t, n),
                      members: m(n),
                      proto: g(n),
                    }
                  : "buffer" === i
                    ? { type: i, value: n }
                    : "promise" === i
                      ? (n.then(
                          function () {},
                          function () {},
                        ),
                        {
                          type: i,
                          then: w(e, t, function (e, t) {
                            n.then(e, t);
                          }),
                        })
                      : "error" === i
                        ? {
                            type: i,
                            value: n,
                            members: Object.keys(n).map((r) => ({
                              name: r,
                              value: w(e, t, n[r]),
                            })),
                          }
                        : { type: "value", value: n };
          },
          b = function (e) {
            const t = new Error(e);
            throw ((t.code = "EBADRPC"), (t.errno = -72), t);
          },
          y = (e, t) => {
            let n = `Attempting to call a function in a renderer window that has been closed or released.\nFunction provided here: ${f.get(t)}`;
            if (e instanceof i.EventEmitter) {
              const r = e
                .eventNames()
                .filter((n) => e.listeners(n).includes(t));
              r.length > 0 &&
                ((n += `\nRemote event names: ${r.join(", ")}`),
                r.forEach((n) => {
                  e.removeListener(n, t);
                }));
            }
            console.warn(n);
          },
          v = function (e, t, n, r) {
            const i = function (r) {
              switch (r.type) {
                case "nativeimage":
                  return s.deserialize(r.value);
                case "value":
                  return r.value;
                case "remote-object":
                  return o.default.get(r.id);
                case "array":
                  return v(e, t, n, r.value);
                case "buffer":
                  return Buffer.from(
                    r.value.buffer,
                    r.value.byteOffset,
                    r.value.byteLength,
                  );
                case "promise":
                  return Promise.resolve({ then: i(r.then) });
                case "object": {
                  const e =
                    "Object" !== r.name
                      ? Object.create({
                          constructor:
                            ((a = r.name),
                            new Proxy(Object, {
                              get: (e, t, n) =>
                                "name" === t ? a : Reflect.get(e, t, n),
                            })),
                        })
                      : {};
                  for (const { name: t, value: n } of r.members) e[t] = i(n);
                  return e;
                }
                case "function-with-return-value": {
                  const e = i(r.value);
                  return function () {
                    return e;
                  };
                }
                case "function": {
                  const i = [n, r.id],
                    o = p(i);
                  if (void 0 !== o) return o;
                  const s = function (...i) {
                    let o = !1;
                    if (!e.isDestroyed())
                      try {
                        o =
                          !1 !==
                          e.sendToFrame(
                            t,
                            "REMOTE_RENDERER_CALLBACK",
                            n,
                            r.id,
                            w(e, n, i),
                          );
                      } catch (e) {
                        console.warn(`sendToFrame() failed: ${e}`);
                      }
                    o || y(this, s);
                  };
                  return (
                    f.set(s, r.location),
                    Object.defineProperty(s, "length", { value: r.length }),
                    (function (e, t, n, r) {
                      const i = new WeakRef(r),
                        o = e[0] + "~" + e[1];
                      (d.set(o, i),
                        h.register(r, { id: e, webContents: t, frameId: n }));
                    })(i, e, t, s),
                    s
                  );
                }
                default:
                  throw new TypeError(`Unknown type: ${r.type}`);
              }
            };
            return r.map(i);
          },
          E = new WeakMap();
        ((t.isRemoteModuleEnabled = function (e) {
          return (
            c &&
              !E.has(e) &&
              E.set(
                e,
                (function (e) {
                  const t = e.getLastWebPreferences() || {};
                  return null != t.enableRemoteModule && !!t.enableRemoteModule;
                })(e),
              ),
            E.get(e)
          );
        }),
          (t.enable = function (e) {
            E.set(e, !0);
          }));
        const C = function (e, n) {
            a.ipcMain.on(e, (e, r, ...i) => {
              let o;
              if (t.isRemoteModuleEnabled(e.sender)) {
                try {
                  o = n(e, r, ...i);
                } catch (t) {
                  o = { type: "exception", value: w(e.sender, r, t) };
                }
                void 0 !== o && (e.returnValue = o);
              } else
                e.returnValue = {
                  type: "exception",
                  value: w(
                    e.sender,
                    r,
                    new Error(
                      '@electron/remote is disabled for this WebContents. Call require("@electron/remote/main").enable(webContents) to enable it.',
                    ),
                  ),
                };
            });
          },
          _ = function (e, t, ...n) {
            const r = { sender: e, returnValue: void 0, defaultPrevented: !1 };
            return (a.app.emit(t, r, e, ...n), e.emit(t, r, ...n), r);
          },
          A = function (e, t, n) {
            n && console.warn(`WebContents (${e.id}): ${t}`, n);
          };
        let T = !1;
        t.initialize = function () {
          if (T)
            throw new Error("@electron/remote has already been initialized");
          ((T = !0),
            C("REMOTE_BROWSER_WRONG_CONTEXT_ERROR", function (e, t, n, r) {
              const i = p([n, r]);
              void 0 !== i && y(e.sender, i);
            }),
            C("REMOTE_BROWSER_REQUIRE", function (e, t, n, r) {
              A(e.sender, `remote.require('${n}')`, r);
              const i = _(e.sender, "remote-require", n);
              if (void 0 === i.returnValue) {
                if (i.defaultPrevented)
                  throw new Error(`Blocked remote.require('${n}')`);
                i.returnValue = process.mainModule.require(n);
              }
              return w(e.sender, t, i.returnValue);
            }),
            C("REMOTE_BROWSER_GET_BUILTIN", function (e, t, r, i) {
              A(e.sender, `remote.getBuiltin('${r}')`, i);
              const o = _(e.sender, "remote-get-builtin", r);
              if (void 0 === o.returnValue) {
                if (o.defaultPrevented)
                  throw new Error(`Blocked remote.getBuiltin('${r}')`);
                o.returnValue = n(2298)[r];
              }
              return w(e.sender, t, o.returnValue);
            }),
            C("REMOTE_BROWSER_GET_GLOBAL", function (e, t, n, r) {
              A(e.sender, `remote.getGlobal('${n}')`, r);
              const i = _(e.sender, "remote-get-global", n);
              if (void 0 === i.returnValue) {
                if (i.defaultPrevented)
                  throw new Error(`Blocked remote.getGlobal('${n}')`);
                i.returnValue = global[n];
              }
              return w(e.sender, t, i.returnValue);
            }),
            C("REMOTE_BROWSER_GET_CURRENT_WINDOW", function (e, t, n) {
              A(e.sender, "remote.getCurrentWindow()", n);
              const r = _(e.sender, "remote-get-current-window");
              if (void 0 === r.returnValue) {
                if (r.defaultPrevented)
                  throw new Error("Blocked remote.getCurrentWindow()");
                r.returnValue = e.sender.getOwnerBrowserWindow();
              }
              return w(e.sender, t, r.returnValue);
            }),
            C("REMOTE_BROWSER_GET_CURRENT_WEB_CONTENTS", function (e, t, n) {
              A(e.sender, "remote.getCurrentWebContents()", n);
              const r = _(e.sender, "remote-get-current-web-contents");
              if (void 0 === r.returnValue) {
                if (r.defaultPrevented)
                  throw new Error("Blocked remote.getCurrentWebContents()");
                r.returnValue = e.sender;
              }
              return w(e.sender, t, r.returnValue);
            }),
            C("REMOTE_BROWSER_CONSTRUCTOR", function (e, t, n, r) {
              r = v(e.sender, e.frameId, t, r);
              const i = o.default.get(n);
              return (
                null == i &&
                  b(`Cannot call constructor on missing remote object ${n}`),
                w(e.sender, t, new i(...r))
              );
            }),
            C("REMOTE_BROWSER_FUNCTION_CALL", function (e, t, n, r) {
              r = v(e.sender, e.frameId, t, r);
              const i = o.default.get(n);
              null == i &&
                b(`Cannot call function on missing remote object ${n}`);
              try {
                return w(e.sender, t, i(...r), !0);
              } catch (e) {
                const t = new Error(
                  `Could not call remote function '${i.name || "anonymous"}'. Check that the function signature is correct. Underlying error: ${e.message}\nUnderlying stack: ${e.stack}\n`,
                );
                throw ((t.cause = e), t);
              }
            }),
            C("REMOTE_BROWSER_MEMBER_CONSTRUCTOR", function (e, t, n, r, i) {
              i = v(e.sender, e.frameId, t, i);
              const s = o.default.get(n);
              return (
                null == s &&
                  b(
                    `Cannot call constructor '${r}' on missing remote object ${n}`,
                  ),
                w(e.sender, t, new s[r](...i))
              );
            }),
            C("REMOTE_BROWSER_MEMBER_CALL", function (e, t, n, r, i) {
              i = v(e.sender, e.frameId, t, i);
              const s = o.default.get(n);
              null == s &&
                b(`Cannot call method '${r}' on missing remote object ${n}`);
              try {
                return w(e.sender, t, s[r](...i), !0);
              } catch (e) {
                const t = new Error(
                  `Could not call remote method '${r}'. Check that the method signature is correct. Underlying error: ${e.message}\nUnderlying stack: ${e.stack}\n`,
                );
                throw ((t.cause = e), t);
              }
            }),
            C("REMOTE_BROWSER_MEMBER_SET", function (e, t, n, r, i) {
              i = v(e.sender, e.frameId, t, i);
              const s = o.default.get(n);
              return (
                null == s &&
                  b(`Cannot set property '${r}' on missing remote object ${n}`),
                (s[r] = i[0]),
                null
              );
            }),
            C("REMOTE_BROWSER_MEMBER_GET", function (e, t, n, r) {
              const i = o.default.get(n);
              return (
                null == i &&
                  b(`Cannot get property '${r}' on missing remote object ${n}`),
                w(e.sender, t, i[r])
              );
            }),
            C("REMOTE_BROWSER_DEREFERENCE", function (e, t, n) {
              o.default.remove(e.sender, t, n);
            }),
            C(
              "REMOTE_BROWSER_CONTEXT_RELEASE",
              (e, t) => (o.default.clear(e.sender, t), null),
            ));
        };
      },
      8539: (e, t, n) => {
        e.exports = n(4879);
      },
      9463: (e, t, n) => {
        ((t.formatArgs = function (t) {
          if (
            ((t[0] =
              (this.useColors ? "%c" : "") +
              this.namespace +
              (this.useColors ? " %c" : " ") +
              t[0] +
              (this.useColors ? "%c " : " ") +
              "+" +
              e.exports.humanize(this.diff)),
            !this.useColors)
          )
            return;
          const n = "color: " + this.color;
          t.splice(1, 0, n, "color: inherit");
          let r = 0,
            i = 0;
          (t[0].replace(/%[a-zA-Z%]/g, (e) => {
            "%%" !== e && (r++, "%c" === e && (i = r));
          }),
            t.splice(i, 0, n));
        }),
          (t.save = function (e) {
            try {
              e ? t.storage.setItem("debug", e) : t.storage.removeItem("debug");
            } catch (e) {}
          }),
          (t.load = function () {
            let e;
            try {
              e = t.storage.getItem("debug");
            } catch (e) {}
            return (
              !e &&
                "undefined" != typeof process &&
                "env" in process &&
                (e = process.env.DEBUG),
              e
            );
          }),
          (t.useColors = function () {
            return (
              !(
                "undefined" == typeof window ||
                !window.process ||
                ("renderer" !== window.process.type && !window.process.__nwjs)
              ) ||
              (("undefined" == typeof navigator ||
                !navigator.userAgent ||
                !navigator.userAgent
                  .toLowerCase()
                  .match(/(edge|trident)\/(\d+)/)) &&
                (("undefined" != typeof document &&
                  document.documentElement &&
                  document.documentElement.style &&
                  document.documentElement.style.WebkitAppearance) ||
                  ("undefined" != typeof window &&
                    window.console &&
                    (window.console.firebug ||
                      (window.console.exception && window.console.table))) ||
                  ("undefined" != typeof navigator &&
                    navigator.userAgent &&
                    navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) &&
                    parseInt(RegExp.$1, 10) >= 31) ||
                  ("undefined" != typeof navigator &&
                    navigator.userAgent &&
                    navigator.userAgent
                      .toLowerCase()
                      .match(/applewebkit\/(\d+)/))))
            );
          }),
          (t.storage = (function () {
            try {
              return localStorage;
            } catch (e) {}
          })()),
          (t.destroy = (() => {
            let e = !1;
            return () => {
              e ||
                ((e = !0),
                console.warn(
                  "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.",
                ));
            };
          })()),
          (t.colors = [
            "#0000CC",
            "#0000FF",
            "#0033CC",
            "#0033FF",
            "#0066CC",
            "#0066FF",
            "#0099CC",
            "#0099FF",
            "#00CC00",
            "#00CC33",
            "#00CC66",
            "#00CC99",
            "#00CCCC",
            "#00CCFF",
            "#3300CC",
            "#3300FF",
            "#3333CC",
            "#3333FF",
            "#3366CC",
            "#3366FF",
            "#3399CC",
            "#3399FF",
            "#33CC00",
            "#33CC33",
            "#33CC66",
            "#33CC99",
            "#33CCCC",
            "#33CCFF",
            "#6600CC",
            "#6600FF",
            "#6633CC",
            "#6633FF",
            "#66CC00",
            "#66CC33",
            "#9900CC",
            "#9900FF",
            "#9933CC",
            "#9933FF",
            "#99CC00",
            "#99CC33",
            "#CC0000",
            "#CC0033",
            "#CC0066",
            "#CC0099",
            "#CC00CC",
            "#CC00FF",
            "#CC3300",
            "#CC3333",
            "#CC3366",
            "#CC3399",
            "#CC33CC",
            "#CC33FF",
            "#CC6600",
            "#CC6633",
            "#CC9900",
            "#CC9933",
            "#CCCC00",
            "#CCCC33",
            "#FF0000",
            "#FF0033",
            "#FF0066",
            "#FF0099",
            "#FF00CC",
            "#FF00FF",
            "#FF3300",
            "#FF3333",
            "#FF3366",
            "#FF3399",
            "#FF33CC",
            "#FF33FF",
            "#FF6600",
            "#FF6633",
            "#FF9900",
            "#FF9933",
            "#FFCC00",
            "#FFCC33",
          ]),
          (t.log = console.debug || console.log || (() => {})),
          (e.exports = n(8251)(t)));
        const { formatters: r } = e.exports;
        r.j = function (e) {
          try {
            return JSON.stringify(e);
          } catch (e) {
            return "[UnexpectedJSONParseError]: " + e.message;
          }
        };
      },
      8251: (e, t, n) => {
        e.exports = function (e) {
          function t(e) {
            let n,
              i,
              o,
              s = null;
            function a(...e) {
              if (!a.enabled) return;
              const r = a,
                i = Number(new Date()),
                o = i - (n || i);
              ((r.diff = o),
                (r.prev = n),
                (r.curr = i),
                (n = i),
                (e[0] = t.coerce(e[0])),
                "string" != typeof e[0] && e.unshift("%O"));
              let s = 0;
              ((e[0] = e[0].replace(/%([a-zA-Z%])/g, (n, i) => {
                if ("%%" === n) return "%";
                s++;
                const o = t.formatters[i];
                if ("function" == typeof o) {
                  const t = e[s];
                  ((n = o.call(r, t)), e.splice(s, 1), s--);
                }
                return n;
              })),
                t.formatArgs.call(r, e),
                (r.log || t.log).apply(r, e));
            }
            return (
              (a.namespace = e),
              (a.useColors = t.useColors()),
              (a.color = t.selectColor(e)),
              (a.extend = r),
              (a.destroy = t.destroy),
              Object.defineProperty(a, "enabled", {
                enumerable: !0,
                configurable: !1,
                get: () =>
                  null !== s
                    ? s
                    : (i !== t.namespaces &&
                        ((i = t.namespaces), (o = t.enabled(e))),
                      o),
                set: (e) => {
                  s = e;
                },
              }),
              "function" == typeof t.init && t.init(a),
              a
            );
          }
          function r(e, n) {
            const r = t(this.namespace + (void 0 === n ? ":" : n) + e);
            return ((r.log = this.log), r);
          }
          function i(e) {
            return e
              .toString()
              .substring(2, e.toString().length - 2)
              .replace(/\.\*\?$/, "*");
          }
          return (
            (t.debug = t),
            (t.default = t),
            (t.coerce = function (e) {
              return e instanceof Error ? e.stack || e.message : e;
            }),
            (t.disable = function () {
              const e = [
                ...t.names.map(i),
                ...t.skips.map(i).map((e) => "-" + e),
              ].join(",");
              return (t.enable(""), e);
            }),
            (t.enable = function (e) {
              let n;
              (t.save(e), (t.namespaces = e), (t.names = []), (t.skips = []));
              const r = ("string" == typeof e ? e : "").split(/[\s,]+/),
                i = r.length;
              for (n = 0; n < i; n++)
                r[n] &&
                  ("-" === (e = r[n].replace(/\*/g, ".*?"))[0]
                    ? t.skips.push(new RegExp("^" + e.substr(1) + "$"))
                    : t.names.push(new RegExp("^" + e + "$")));
            }),
            (t.enabled = function (e) {
              if ("*" === e[e.length - 1]) return !0;
              let n, r;
              for (n = 0, r = t.skips.length; n < r; n++)
                if (t.skips[n].test(e)) return !1;
              for (n = 0, r = t.names.length; n < r; n++)
                if (t.names[n].test(e)) return !0;
              return !1;
            }),
            (t.humanize = n(1783)),
            (t.destroy = function () {
              console.warn(
                "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.",
              );
            }),
            Object.keys(e).forEach((n) => {
              t[n] = e[n];
            }),
            (t.names = []),
            (t.skips = []),
            (t.formatters = {}),
            (t.selectColor = function (e) {
              let n = 0;
              for (let t = 0; t < e.length; t++)
                ((n = (n << 5) - n + e.charCodeAt(t)), (n |= 0));
              return t.colors[Math.abs(n) % t.colors.length];
            }),
            t.enable(t.load()),
            t
          );
        };
      },
      3538: (e, t, n) => {
        "undefined" == typeof process ||
        "renderer" === process.type ||
        !0 === process.browser ||
        process.__nwjs
          ? (e.exports = n(9463))
          : (e.exports = n(6101));
      },
      6101: (e, t, n) => {
        const r = n(6224),
          i = n(3837);
        ((t.init = function (e) {
          e.inspectOpts = {};
          const n = Object.keys(t.inspectOpts);
          for (let r = 0; r < n.length; r++)
            e.inspectOpts[n[r]] = t.inspectOpts[n[r]];
        }),
          (t.log = function (...e) {
            return process.stderr.write(i.format(...e) + "\n");
          }),
          (t.formatArgs = function (n) {
            const { namespace: r, useColors: i } = this;
            if (i) {
              const t = this.color,
                i = "[3" + (t < 8 ? t : "8;5;" + t),
                o = `  ${i};1m${r} [0m`;
              ((n[0] = o + n[0].split("\n").join("\n" + o)),
                n.push(i + "m+" + e.exports.humanize(this.diff) + "[0m"));
            } else
              n[0] =
                (t.inspectOpts.hideDate ? "" : new Date().toISOString() + " ") +
                r +
                " " +
                n[0];
          }),
          (t.save = function (e) {
            e ? (process.env.DEBUG = e) : delete process.env.DEBUG;
          }),
          (t.load = function () {
            return process.env.DEBUG;
          }),
          (t.useColors = function () {
            return "colors" in t.inspectOpts
              ? Boolean(t.inspectOpts.colors)
              : r.isatty(process.stderr.fd);
          }),
          (t.destroy = i.deprecate(
            () => {},
            "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.",
          )),
          (t.colors = [6, 2, 3, 4, 5, 1]));
        try {
          const e = n(2130);
          e &&
            (e.stderr || e).level >= 2 &&
            (t.colors = [
              20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57,
              62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99,
              112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164,
              165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185,
              196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
              209, 214, 215, 220, 221,
            ]);
        } catch (e) {}
        ((t.inspectOpts = Object.keys(process.env)
          .filter((e) => /^debug_/i.test(e))
          .reduce((e, t) => {
            const n = t
              .substring(6)
              .toLowerCase()
              .replace(/_([a-z])/g, (e, t) => t.toUpperCase());
            let r = process.env[t];
            return (
              (r =
                !!/^(yes|on|true|enabled)$/i.test(r) ||
                (!/^(no|off|false|disabled)$/i.test(r) &&
                  ("null" === r ? null : Number(r)))),
              (e[n] = r),
              e
            );
          }, {})),
          (e.exports = n(8251)(t)));
        const { formatters: o } = e.exports;
        ((o.o = function (e) {
          return (
            (this.inspectOpts.colors = this.useColors),
            i
              .inspect(e, this.inspectOpts)
              .split("\n")
              .map((e) => e.trim())
              .join(" ")
          );
        }),
          (o.O = function (e) {
            return (
              (this.inspectOpts.colors = this.useColors),
              i.inspect(e, this.inspectOpts)
            );
          }));
      },
      1783: (e) => {
        var t = 1e3,
          n = 60 * t,
          r = 60 * n,
          i = 24 * r;
        function o(e, t, n, r) {
          var i = t >= 1.5 * n;
          return Math.round(e / n) + " " + r + (i ? "s" : "");
        }
        e.exports = function (e, s) {
          s = s || {};
          var a,
            l,
            c = typeof e;
          if ("string" === c && e.length > 0)
            return (function (e) {
              if (!((e = String(e)).length > 100)) {
                var o =
                  /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
                    e,
                  );
                if (o) {
                  var s = parseFloat(o[1]);
                  switch ((o[2] || "ms").toLowerCase()) {
                    case "years":
                    case "year":
                    case "yrs":
                    case "yr":
                    case "y":
                      return 315576e5 * s;
                    case "weeks":
                    case "week":
                    case "w":
                      return 6048e5 * s;
                    case "days":
                    case "day":
                    case "d":
                      return s * i;
                    case "hours":
                    case "hour":
                    case "hrs":
                    case "hr":
                    case "h":
                      return s * r;
                    case "minutes":
                    case "minute":
                    case "mins":
                    case "min":
                    case "m":
                      return s * n;
                    case "seconds":
                    case "second":
                    case "secs":
                    case "sec":
                    case "s":
                      return s * t;
                    case "milliseconds":
                    case "millisecond":
                    case "msecs":
                    case "msec":
                    case "ms":
                      return s;
                    default:
                      return;
                  }
                }
              }
            })(e);
          if ("number" === c && isFinite(e))
            return s.long
              ? ((a = e),
                (l = Math.abs(a)) >= i
                  ? o(a, l, i, "day")
                  : l >= r
                    ? o(a, l, r, "hour")
                    : l >= n
                      ? o(a, l, n, "minute")
                      : l >= t
                        ? o(a, l, t, "second")
                        : a + " ms")
              : (function (e) {
                  var o = Math.abs(e);
                  return o >= i
                    ? Math.round(e / i) + "d"
                    : o >= r
                      ? Math.round(e / r) + "h"
                      : o >= n
                        ? Math.round(e / n) + "m"
                        : o >= t
                          ? Math.round(e / t) + "s"
                          : e + "ms";
                })(e);
          throw new Error(
            "val is not a non-empty string or a valid number. val=" +
              JSON.stringify(e),
          );
        };
      },
      7482: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.CancellationError = t.CancellationToken = void 0));
        const r = n(2361);
        class i extends r.EventEmitter {
          constructor(e) {
            (super(),
              (this.parentCancelHandler = null),
              (this._parent = null),
              (this._cancelled = !1),
              null != e && (this.parent = e));
          }
          get cancelled() {
            return (
              this._cancelled ||
              (null != this._parent && this._parent.cancelled)
            );
          }
          set parent(e) {
            (this.removeParentCancelHandler(),
              (this._parent = e),
              (this.parentCancelHandler = () => this.cancel()),
              this._parent.onCancel(this.parentCancelHandler));
          }
          cancel() {
            ((this._cancelled = !0), this.emit("cancel"));
          }
          onCancel(e) {
            this.cancelled ? e() : this.once("cancel", e);
          }
          createPromise(e) {
            if (this.cancelled) return Promise.reject(new o());
            const t = () => {
              if (null != n)
                try {
                  (this.removeListener("cancel", n), (n = null));
                } catch (e) {}
            };
            let n = null;
            return new Promise((t, r) => {
              let i = null;
              ((n = () => {
                try {
                  null != i && (i(), (i = null));
                } finally {
                  r(new o());
                }
              }),
                this.cancelled
                  ? n()
                  : (this.onCancel(n),
                    e(t, r, (e) => {
                      i = e;
                    })));
            })
              .then((e) => (t(), e))
              .catch((e) => {
                throw (t(), e);
              });
          }
          removeParentCancelHandler() {
            const e = this._parent;
            null != e &&
              null != this.parentCancelHandler &&
              (e.removeListener("cancel", this.parentCancelHandler),
              (this.parentCancelHandler = null));
          }
          dispose() {
            try {
              this.removeParentCancelHandler();
            } finally {
              (this.removeAllListeners(), (this._parent = null));
            }
          }
        }
        t.CancellationToken = i;
        class o extends Error {
          constructor() {
            super("cancelled");
          }
        }
        t.CancellationError = o;
      },
      432: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.ProgressCallbackTransform = void 0));
        const r = n(2781);
        class i extends r.Transform {
          constructor(e, t, n) {
            (super(),
              (this.total = e),
              (this.cancellationToken = t),
              (this.onProgress = n),
              (this.start = Date.now()),
              (this.transferred = 0),
              (this.delta = 0),
              (this.nextUpdate = this.start + 1e3));
          }
          _transform(e, t, n) {
            if (this.cancellationToken.cancelled)
              return void n(new Error("cancelled"), null);
            ((this.transferred += e.length), (this.delta += e.length));
            const r = Date.now();
            (r >= this.nextUpdate &&
              this.transferred !== this.total &&
              ((this.nextUpdate = r + 1e3),
              this.onProgress({
                total: this.total,
                delta: this.delta,
                transferred: this.transferred,
                percent: (this.transferred / this.total) * 100,
                bytesPerSecond: Math.round(
                  this.transferred / ((r - this.start) / 1e3),
                ),
              }),
              (this.delta = 0)),
              n(null, e));
          }
          _flush(e) {
            this.cancellationToken.cancelled
              ? e(new Error("cancelled"))
              : (this.onProgress({
                  total: this.total,
                  delta: this.delta,
                  transferred: this.total,
                  percent: 100,
                  bytesPerSecond: Math.round(
                    this.transferred / ((Date.now() - this.start) / 1e3),
                  ),
                }),
                (this.delta = 0),
                e(null));
          }
        }
        t.ProgressCallbackTransform = i;
      },
      4048: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.BintrayClient = void 0));
        const r = n(9252);
        t.BintrayClient = class {
          constructor(e, t, n, r) {
            if (
              ((this.httpExecutor = t),
              (this.cancellationToken = n),
              (this.requestHeaders = null),
              null == e.owner)
            )
              throw new Error("owner is not specified");
            if (null == e.package) throw new Error("package is not specified");
            ((this.repo = e.repo || "generic"),
              (this.packageName = e.package),
              (this.owner = e.owner),
              (this.user = e.user || e.owner),
              (this.component = e.component || null),
              (this.distribution = e.distribution || "stable"),
              (this.auth =
                null == r
                  ? null
                  : `Basic ${Buffer.from(`${this.user}:${r}`).toString("base64")}`),
              (this.basePath = `/packages/${this.owner}/${this.repo}/${this.packageName}`));
          }
          setRequestHeaders(e) {
            this.requestHeaders = e;
          }
          bintrayRequest(e, t, n = null, i, o) {
            return r.parseJson(
              this.httpExecutor.request(
                r.configureRequestOptions(
                  {
                    hostname: "api.bintray.com",
                    path: e,
                    headers: this.requestHeaders || void 0,
                  },
                  t,
                  o,
                ),
                i,
                n,
              ),
            );
          }
          getVersion(e) {
            return this.bintrayRequest(
              `${this.basePath}/versions/${e}`,
              this.auth,
              null,
              this.cancellationToken,
            );
          }
          getVersionFiles(e) {
            return this.bintrayRequest(
              `${this.basePath}/versions/${e}/files`,
              this.auth,
              null,
              this.cancellationToken,
            );
          }
          createVersion(e) {
            return this.bintrayRequest(
              `${this.basePath}/versions`,
              this.auth,
              { name: e },
              this.cancellationToken,
            );
          }
          deleteVersion(e) {
            return this.bintrayRequest(
              `${this.basePath}/versions/${e}`,
              this.auth,
              null,
              this.cancellationToken,
              "DELETE",
            );
          }
        };
      },
      9252: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.safeStringifyJson =
            t.configureRequestOptions =
            t.safeGetHeader =
            t.DigestTransform =
            t.configureRequestUrl =
            t.configureRequestOptionsFromUrl =
            t.HttpExecutor =
            t.parseJson =
            t.HttpError =
            t.createHttpError =
              void 0));
        const r = n(6113),
          i = n(3538),
          o = n(7147),
          s = n(2781),
          a = n(7310),
          l = n(7482),
          c = n(9152),
          u = n(432),
          d = i.default("electron-builder");
        function h(e, t = null) {
          return new f(
            e.statusCode || -1,
            `${e.statusCode} ${e.statusMessage}` +
              (null == t ? "" : "\n" + JSON.stringify(t, null, "  ")) +
              "\nHeaders: " +
              E(e.headers),
            t,
          );
        }
        t.createHttpError = h;
        const p = new Map([
          [429, "Too many requests"],
          [400, "Bad request"],
          [403, "Forbidden"],
          [404, "Not found"],
          [405, "Method not allowed"],
          [406, "Not acceptable"],
          [408, "Request timeout"],
          [413, "Request entity too large"],
          [500, "Internal server error"],
          [502, "Bad gateway"],
          [503, "Service unavailable"],
          [504, "Gateway timeout"],
          [505, "HTTP version not supported"],
        ]);
        class f extends Error {
          constructor(e, t = `HTTP error: ${p.get(e) || e}`, n = null) {
            (super(t),
              (this.statusCode = e),
              (this.description = n),
              (this.name = "HttpError"),
              (this.code = `HTTP_ERROR_${e}`));
          }
          isServerError() {
            return this.statusCode >= 500 && this.statusCode <= 599;
          }
        }
        ((t.HttpError = f),
          (t.parseJson = function (e) {
            return e.then((e) =>
              null == e || 0 === e.length ? null : JSON.parse(e),
            );
          }));
        class m {
          constructor() {
            this.maxRedirects = 10;
          }
          request(e, t = new l.CancellationToken(), n) {
            v(e);
            const r = null == n ? void 0 : JSON.stringify(n),
              i = r ? Buffer.from(r) : void 0;
            if (null != i) {
              d(r);
              const { headers: t, ...n } = e;
              e = {
                method: "post",
                headers: {
                  "Content-Type": "application/json",
                  "Content-Length": i.length,
                  ...t,
                },
                ...n,
              };
            }
            return this.doApiRequest(e, t, (e) => e.end(i));
          }
          doApiRequest(e, t, n, r = 0) {
            return (
              d.enabled && d(`Request: ${E(e)}`),
              t.createPromise((i, o, s) => {
                const a = this.createRequest(e, (s) => {
                  try {
                    this.handleResponse(s, e, t, i, o, r, n);
                  } catch (e) {
                    o(e);
                  }
                });
                (this.addErrorAndTimeoutHandlers(a, o),
                  this.addRedirectHandlers(a, e, o, r, (e) => {
                    this.doApiRequest(e, t, n, r).then(i).catch(o);
                  }),
                  n(a, o),
                  s(() => a.abort()));
              })
            );
          }
          addRedirectHandlers(e, t, n, r, i) {}
          addErrorAndTimeoutHandlers(e, t) {
            (this.addTimeOutHandler(e, t),
              e.on("error", t),
              e.on("aborted", () => {
                t(new Error("Request has been aborted by the server"));
              }));
          }
          handleResponse(e, t, n, r, i, o, s) {
            var a;
            if (
              (d.enabled &&
                d(
                  `Response: ${e.statusCode} ${e.statusMessage}, request options: ${E(t)}`,
                ),
              404 === e.statusCode)
            )
              return void i(
                h(
                  e,
                  `method: ${t.method || "GET"} url: ${t.protocol || "https:"}//${t.hostname}${t.port ? `:${t.port}` : ""}${t.path}\n\nPlease double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.\n`,
                ),
              );
            if (204 === e.statusCode) return void r();
            const l = null !== (a = e.statusCode) && void 0 !== a ? a : 0,
              c = l >= 300 && l < 400,
              u = y(e, "location");
            if (c && null != u)
              return o > this.maxRedirects
                ? void i(this.createMaxRedirectError())
                : void this.doApiRequest(
                    m.prepareRedirectUrlOptions(u, t),
                    n,
                    s,
                    o,
                  )
                    .then(r)
                    .catch(i);
            e.setEncoding("utf8");
            let p = "";
            (e.on("error", i),
              e.on("data", (e) => (p += e)),
              e.on("end", () => {
                try {
                  if (null != e.statusCode && e.statusCode >= 400) {
                    const n = y(e, "content-type"),
                      r =
                        null != n &&
                        (Array.isArray(n)
                          ? null != n.find((e) => e.includes("json"))
                          : n.includes("json"));
                    i(
                      h(
                        e,
                        `method: ${t.method || "GET"} url: ${t.protocol || "https:"}//${t.hostname}${t.port ? `:${t.port}` : ""}${t.path}\n\n          Data:\n          ${r ? JSON.stringify(JSON.parse(p)) : p}\n          `,
                      ),
                    );
                  } else r(0 === p.length ? null : p);
                } catch (e) {
                  i(e);
                }
              }));
          }
          async downloadToBuffer(e, t) {
            return await t.cancellationToken.createPromise((n, r, i) => {
              let o = null;
              const s = { headers: t.headers || void 0, redirect: "manual" };
              (w(e, s),
                v(s),
                this.doDownload(
                  s,
                  {
                    destination: null,
                    options: t,
                    onCancel: i,
                    callback: (e) => {
                      null == e ? n(o) : r(e);
                    },
                    responseHandler: (e, t) => {
                      const n = y(e, "content-length");
                      let r = -1;
                      if (null != n) {
                        const e = parseInt(n, 10);
                        if (e > 0) {
                          if (e > 524288e3)
                            return void t(
                              new Error("Maximum allowed size is 500 MB"),
                            );
                          ((o = Buffer.alloc(e)), (r = 0));
                        }
                      }
                      (e.on("data", (e) => {
                        if (-1 !== r) (e.copy(o, r), (r += e.length));
                        else if (null == o) o = e;
                        else {
                          if (o.length > 524288e3)
                            return void t(
                              new Error("Maximum allowed size is 500 MB"),
                            );
                          o = Buffer.concat([o, e]);
                        }
                      }),
                        e.on("end", () => {
                          null != o && -1 !== r && r !== o.length
                            ? t(
                                new Error(
                                  `Received data length ${r} is not equal to expected ${o.length}`,
                                ),
                              )
                            : t(null);
                        }));
                    },
                  },
                  0,
                ));
            });
          }
          doDownload(e, t, n) {
            const r = this.createRequest(e, (r) => {
              if (r.statusCode >= 400)
                return void t.callback(
                  new Error(
                    `Cannot download "${e.protocol || "https:"}//${e.hostname}${e.path}", status ${r.statusCode}: ${r.statusMessage}`,
                  ),
                );
              r.on("error", t.callback);
              const i = y(r, "location");
              null == i
                ? null == t.responseHandler
                  ? (function (e, t) {
                      if (
                        ((n = y(t, "X-Checksum-Sha2")),
                        (r = e.options.sha2),
                        (i = e.callback),
                        null != n &&
                          null != r &&
                          n !== r &&
                          (i(
                            new Error(
                              `checksum mismatch: expected ${r} but got ${n} (X-Checksum-Sha2 header)`,
                            ),
                          ),
                          1))
                      )
                        return;
                      var n, r, i;
                      const s = [];
                      if (null != e.options.onProgress) {
                        const n = y(t, "content-length");
                        null != n &&
                          s.push(
                            new u.ProgressCallbackTransform(
                              parseInt(n, 10),
                              e.options.cancellationToken,
                              e.options.onProgress,
                            ),
                          );
                      }
                      const a = e.options.sha512;
                      null != a
                        ? s.push(
                            new b(
                              a,
                              "sha512",
                              128 !== a.length ||
                                a.includes("+") ||
                                a.includes("Z") ||
                                a.includes("=")
                                ? "base64"
                                : "hex",
                            ),
                          )
                        : null != e.options.sha2 &&
                          s.push(new b(e.options.sha2, "sha256", "hex"));
                      const l = o.createWriteStream(e.destination);
                      s.push(l);
                      let c = t;
                      for (const t of s)
                        (t.on("error", (t) => {
                          e.options.cancellationToken.cancelled ||
                            e.callback(t);
                        }),
                          (c = c.pipe(t)));
                      l.on("finish", () => {
                        l.close(e.callback);
                      });
                    })(t, r)
                  : t.responseHandler(r, t.callback)
                : n < this.maxRedirects
                  ? this.doDownload(m.prepareRedirectUrlOptions(i, e), t, n++)
                  : t.callback(this.createMaxRedirectError());
            });
            (this.addErrorAndTimeoutHandlers(r, t.callback),
              this.addRedirectHandlers(r, e, t.callback, n, (e) => {
                this.doDownload(e, t, n++);
              }),
              r.end());
          }
          createMaxRedirectError() {
            return new Error(`Too many redirects (> ${this.maxRedirects})`);
          }
          addTimeOutHandler(e, t) {
            e.on("socket", (n) => {
              n.setTimeout(6e4, () => {
                (e.abort(), t(new Error("Request timed out")));
              });
            });
          }
          static prepareRedirectUrlOptions(e, t) {
            const n = g(e, { ...t }),
              r = n.headers;
            if (null == r ? void 0 : r.authorization) {
              const t = new a.URL(e);
              (t.hostname.endsWith(".amazonaws.com") ||
                t.searchParams.has("X-Amz-Credential")) &&
                delete r.authorization;
            }
            return n;
          }
          static retryOnServerError(e, t = 3) {
            for (let n = 0; ; n++)
              try {
                return e();
              } catch (e) {
                if (
                  n < t &&
                  ((e instanceof f && e.isServerError()) || "EPIPE" === e.code)
                )
                  continue;
                throw e;
              }
          }
        }
        function g(e, t) {
          const n = v(t);
          return (w(new a.URL(e), n), n);
        }
        function w(e, t) {
          ((t.protocol = e.protocol),
            (t.hostname = e.hostname),
            e.port ? (t.port = e.port) : t.port && delete t.port,
            (t.path = e.pathname + e.search));
        }
        ((t.HttpExecutor = m),
          (t.configureRequestOptionsFromUrl = g),
          (t.configureRequestUrl = w));
        class b extends s.Transform {
          constructor(e, t = "sha512", n = "base64") {
            (super(),
              (this.expected = e),
              (this.algorithm = t),
              (this.encoding = n),
              (this._actual = null),
              (this.isValidateOnEnd = !0),
              (this.digester = r.createHash(t)));
          }
          get actual() {
            return this._actual;
          }
          _transform(e, t, n) {
            (this.digester.update(e), n(null, e));
          }
          _flush(e) {
            if (
              ((this._actual = this.digester.digest(this.encoding)),
              this.isValidateOnEnd)
            )
              try {
                this.validate();
              } catch (t) {
                return void e(t);
              }
            e(null);
          }
          validate() {
            if (null == this._actual)
              throw c.newError("Not finished yet", "ERR_STREAM_NOT_FINISHED");
            if (this._actual !== this.expected)
              throw c.newError(
                `${this.algorithm} checksum mismatch, expected ${this.expected}, got ${this._actual}`,
                "ERR_CHECKSUM_MISMATCH",
              );
            return null;
          }
        }
        function y(e, t) {
          const n = e.headers[t];
          return null == n
            ? null
            : Array.isArray(n)
              ? 0 === n.length
                ? null
                : n[n.length - 1]
              : n;
        }
        function v(e, t, n) {
          (null != n && (e.method = n), (e.headers = { ...e.headers }));
          const r = e.headers;
          return (
            null != t &&
              (r.authorization =
                t.startsWith("Basic") || t.startsWith("Bearer")
                  ? t
                  : `token ${t}`),
            null == r["User-Agent"] && (r["User-Agent"] = "electron-builder"),
            (null != n && "GET" !== n && null != r["Cache-Control"]) ||
              (r["Cache-Control"] = "no-cache"),
            null == e.protocol &&
              null != process.versions.electron &&
              (e.protocol = "https:"),
            e
          );
        }
        function E(e, t) {
          return JSON.stringify(
            e,
            (e, n) =>
              e.endsWith("Authorization") ||
              e.endsWith("authorization") ||
              e.endsWith("Password") ||
              e.endsWith("PASSWORD") ||
              e.endsWith("Token") ||
              e.includes("password") ||
              e.includes("token") ||
              (null != t && t.has(e))
                ? "<stripped sensitive data>"
                : n,
            2,
          );
        }
        ((t.DigestTransform = b),
          (t.safeGetHeader = y),
          (t.configureRequestOptions = v),
          (t.safeStringifyJson = E));
      },
      9152: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.newError =
            t.asArray =
            t.CURRENT_APP_PACKAGE_FILE_NAME =
            t.CURRENT_APP_INSTALLER_FILE_NAME =
            t.XElement =
            t.parseXml =
            t.ProgressCallbackTransform =
            t.UUID =
            t.parseDn =
            t.githubUrl =
            t.getS3LikeProviderBaseUrl =
            t.configureRequestUrl =
            t.parseJson =
            t.safeStringifyJson =
            t.configureRequestOptionsFromUrl =
            t.configureRequestOptions =
            t.safeGetHeader =
            t.DigestTransform =
            t.HttpExecutor =
            t.createHttpError =
            t.HttpError =
            t.CancellationError =
            t.CancellationToken =
              void 0));
        var r = n(7482);
        (Object.defineProperty(t, "CancellationToken", {
          enumerable: !0,
          get: function () {
            return r.CancellationToken;
          },
        }),
          Object.defineProperty(t, "CancellationError", {
            enumerable: !0,
            get: function () {
              return r.CancellationError;
            },
          }));
        var i = n(9252);
        (Object.defineProperty(t, "HttpError", {
          enumerable: !0,
          get: function () {
            return i.HttpError;
          },
        }),
          Object.defineProperty(t, "createHttpError", {
            enumerable: !0,
            get: function () {
              return i.createHttpError;
            },
          }),
          Object.defineProperty(t, "HttpExecutor", {
            enumerable: !0,
            get: function () {
              return i.HttpExecutor;
            },
          }),
          Object.defineProperty(t, "DigestTransform", {
            enumerable: !0,
            get: function () {
              return i.DigestTransform;
            },
          }),
          Object.defineProperty(t, "safeGetHeader", {
            enumerable: !0,
            get: function () {
              return i.safeGetHeader;
            },
          }),
          Object.defineProperty(t, "configureRequestOptions", {
            enumerable: !0,
            get: function () {
              return i.configureRequestOptions;
            },
          }),
          Object.defineProperty(t, "configureRequestOptionsFromUrl", {
            enumerable: !0,
            get: function () {
              return i.configureRequestOptionsFromUrl;
            },
          }),
          Object.defineProperty(t, "safeStringifyJson", {
            enumerable: !0,
            get: function () {
              return i.safeStringifyJson;
            },
          }),
          Object.defineProperty(t, "parseJson", {
            enumerable: !0,
            get: function () {
              return i.parseJson;
            },
          }),
          Object.defineProperty(t, "configureRequestUrl", {
            enumerable: !0,
            get: function () {
              return i.configureRequestUrl;
            },
          }));
        var o = n(2487);
        (Object.defineProperty(t, "getS3LikeProviderBaseUrl", {
          enumerable: !0,
          get: function () {
            return o.getS3LikeProviderBaseUrl;
          },
        }),
          Object.defineProperty(t, "githubUrl", {
            enumerable: !0,
            get: function () {
              return o.githubUrl;
            },
          }));
        var s = n(5524);
        Object.defineProperty(t, "parseDn", {
          enumerable: !0,
          get: function () {
            return s.parseDn;
          },
        });
        var a = n(391);
        Object.defineProperty(t, "UUID", {
          enumerable: !0,
          get: function () {
            return a.UUID;
          },
        });
        var l = n(432);
        Object.defineProperty(t, "ProgressCallbackTransform", {
          enumerable: !0,
          get: function () {
            return l.ProgressCallbackTransform;
          },
        });
        var c = n(1089);
        (Object.defineProperty(t, "parseXml", {
          enumerable: !0,
          get: function () {
            return c.parseXml;
          },
        }),
          Object.defineProperty(t, "XElement", {
            enumerable: !0,
            get: function () {
              return c.XElement;
            },
          }),
          (t.CURRENT_APP_INSTALLER_FILE_NAME = "installer.exe"),
          (t.CURRENT_APP_PACKAGE_FILE_NAME = "package.7z"),
          (t.asArray = function (e) {
            return null == e ? [] : Array.isArray(e) ? e : [e];
          }),
          (t.newError = function (e, t) {
            const n = new Error(e);
            return ((n.code = t), n);
          }));
      },
      2487: (e, t) => {
        "use strict";
        function n(e, t) {
          return (
            null != t &&
              t.length > 0 &&
              (t.startsWith("/") || (e += "/"), (e += t)),
            e
          );
        }
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.getS3LikeProviderBaseUrl = t.githubUrl = void 0),
          (t.githubUrl = function (e, t = "github.com") {
            return `${e.protocol || "https"}://${e.host || t}`;
          }),
          (t.getS3LikeProviderBaseUrl = function (e) {
            const t = e.provider;
            if ("s3" === t)
              return (function (e) {
                let t;
                if (null != e.endpoint) t = `${e.endpoint}/${e.bucket}`;
                else if (e.bucket.includes(".")) {
                  if (null == e.region)
                    throw new Error(
                      `Bucket name "${e.bucket}" includes a dot, but S3 region is missing`,
                    );
                  t =
                    "us-east-1" === e.region
                      ? `https://s3.amazonaws.com/${e.bucket}`
                      : `https://s3-${e.region}.amazonaws.com/${e.bucket}`;
                } else
                  t =
                    "cn-north-1" === e.region
                      ? `https://${e.bucket}.s3.${e.region}.amazonaws.com.cn`
                      : `https://${e.bucket}.s3.amazonaws.com`;
                return n(t, e.path);
              })(e);
            if ("spaces" === t)
              return (function (e) {
                if (null == e.name) throw new Error("name is missing");
                if (null == e.region) throw new Error("region is missing");
                return n(
                  `https://${e.name}.${e.region}.digitaloceanspaces.com`,
                  e.path,
                );
              })(e);
            throw new Error(`Not supported provider: ${t}`);
          }));
      },
      5524: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.parseDn = void 0),
          (t.parseDn = function (e) {
            let t = !1,
              n = null,
              r = "",
              i = 0;
            e = e.trim();
            const o = new Map();
            for (let s = 0; s <= e.length; s++) {
              if (s === e.length) {
                null !== n && o.set(n, r);
                break;
              }
              const a = e[s];
              if (t) {
                if ('"' === a) {
                  t = !1;
                  continue;
                }
              } else {
                if ('"' === a) {
                  t = !0;
                  continue;
                }
                if ("\\" === a) {
                  s++;
                  const t = parseInt(e.slice(s, s + 2), 16);
                  Number.isNaN(t)
                    ? (r += e[s])
                    : (s++, (r += String.fromCharCode(t)));
                  continue;
                }
                if (null === n && "=" === a) {
                  ((n = r), (r = ""));
                  continue;
                }
                if ("," === a || ";" === a || "+" === a) {
                  (null !== n && o.set(n, r), (n = null), (r = ""));
                  continue;
                }
              }
              if (" " === a && !t) {
                if (0 === r.length) continue;
                if (s > i) {
                  let t = s;
                  for (; " " === e[t]; ) t++;
                  i = t;
                }
                if (
                  i >= e.length ||
                  "," === e[i] ||
                  ";" === e[i] ||
                  (null === n && "=" === e[i]) ||
                  (null !== n && "+" === e[i])
                ) {
                  s = i - 1;
                  continue;
                }
              }
              r += a;
            }
            return o;
          }));
      },
      391: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.nil = t.UUID = void 0));
        const r = n(6113),
          i = n(9152),
          o = r.randomBytes(16);
        o[0] = 1 | o[0];
        const s = {},
          a = [];
        for (let e = 0; e < 256; e++) {
          const t = (e + 256).toString(16).substr(1);
          ((s[t] = e), (a[e] = t));
        }
        class l {
          constructor(e) {
            ((this.ascii = null), (this.binary = null));
            const t = l.check(e);
            if (!t) throw new Error("not a UUID");
            ((this.version = t.version),
              "ascii" === t.format ? (this.ascii = e) : (this.binary = e));
          }
          static v5(e, t) {
            return (function (e, t, n, o, s = u.ASCII) {
              const c = r.createHash(t);
              if ("string" != typeof e && !Buffer.isBuffer(e))
                throw i.newError(
                  "options.name must be either a string or a Buffer",
                  "ERR_INVALID_UUID_NAME",
                );
              (c.update(o), c.update(e));
              const d = c.digest();
              let h;
              switch (s) {
                case u.BINARY:
                  ((d[6] = (15 & d[6]) | n),
                    (d[8] = (63 & d[8]) | 128),
                    (h = d));
                  break;
                case u.OBJECT:
                  ((d[6] = (15 & d[6]) | n),
                    (d[8] = (63 & d[8]) | 128),
                    (h = new l(d)));
                  break;
                default:
                  h =
                    a[d[0]] +
                    a[d[1]] +
                    a[d[2]] +
                    a[d[3]] +
                    "-" +
                    a[d[4]] +
                    a[d[5]] +
                    "-" +
                    a[(15 & d[6]) | n] +
                    a[d[7]] +
                    "-" +
                    a[(63 & d[8]) | 128] +
                    a[d[9]] +
                    "-" +
                    a[d[10]] +
                    a[d[11]] +
                    a[d[12]] +
                    a[d[13]] +
                    a[d[14]] +
                    a[d[15]];
              }
              return h;
            })(e, "sha1", 80, t);
          }
          toString() {
            var e;
            return (
              null == this.ascii &&
                (this.ascii =
                  ((e = this.binary),
                  a[e[0]] +
                    a[e[1]] +
                    a[e[2]] +
                    a[e[3]] +
                    "-" +
                    a[e[4]] +
                    a[e[5]] +
                    "-" +
                    a[e[6]] +
                    a[e[7]] +
                    "-" +
                    a[e[8]] +
                    a[e[9]] +
                    "-" +
                    a[e[10]] +
                    a[e[11]] +
                    a[e[12]] +
                    a[e[13]] +
                    a[e[14]] +
                    a[e[15]])),
              this.ascii
            );
          }
          inspect() {
            return `UUID v${this.version} ${this.toString()}`;
          }
          static check(e, t = 0) {
            if ("string" == typeof e)
              return (
                (e = e.toLowerCase()),
                !!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/.test(e) &&
                  ("00000000-0000-0000-0000-000000000000" === e
                    ? { version: void 0, variant: "nil", format: "ascii" }
                    : {
                        version: (240 & s[e[14] + e[15]]) >> 4,
                        variant: c((224 & s[e[19] + e[20]]) >> 5),
                        format: "ascii",
                      })
              );
            if (Buffer.isBuffer(e)) {
              if (e.length < t + 16) return !1;
              let n = 0;
              for (; n < 16 && 0 === e[t + n]; n++);
              return 16 === n
                ? { version: void 0, variant: "nil", format: "binary" }
                : {
                    version: (240 & e[t + 6]) >> 4,
                    variant: c((224 & e[t + 8]) >> 5),
                    format: "binary",
                  };
            }
            throw i.newError("Unknown type of uuid", "ERR_UNKNOWN_UUID_TYPE");
          }
          static parse(e) {
            const t = Buffer.allocUnsafe(16);
            let n = 0;
            for (let r = 0; r < 16; r++)
              ((t[r] = s[e[n++] + e[n++]]),
                (3 !== r && 5 !== r && 7 !== r && 9 !== r) || (n += 1));
            return t;
          }
        }
        function c(e) {
          switch (e) {
            case 0:
            case 1:
            case 3:
              return "ncs";
            case 4:
            case 5:
              return "rfc4122";
            case 6:
              return "microsoft";
            default:
              return "future";
          }
        }
        var u;
        ((t.UUID = l),
          (l.OID = l.parse("6ba7b812-9dad-11d1-80b4-00c04fd430c8")),
          (function (e) {
            ((e[(e.ASCII = 0)] = "ASCII"),
              (e[(e.BINARY = 1)] = "BINARY"),
              (e[(e.OBJECT = 2)] = "OBJECT"));
          })(u || (u = {})),
          (t.nil = new l("00000000-0000-0000-0000-000000000000")));
      },
      1089: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.parseXml = t.XElement = void 0));
        const r = n(6099),
          i = n(9152);
        class o {
          constructor(e) {
            if (
              ((this.name = e),
              (this.value = ""),
              (this.attributes = null),
              (this.isCData = !1),
              (this.elements = null),
              !e)
            )
              throw i.newError(
                "Element name cannot be empty",
                "ERR_XML_ELEMENT_NAME_EMPTY",
              );
            if (
              !(function (e) {
                return s.test(e);
              })(e)
            )
              throw i.newError(
                `Invalid element name: ${e}`,
                "ERR_XML_ELEMENT_INVALID_NAME",
              );
          }
          attribute(e) {
            const t = null === this.attributes ? null : this.attributes[e];
            if (null == t)
              throw i.newError(
                `No attribute "${e}"`,
                "ERR_XML_MISSED_ATTRIBUTE",
              );
            return t;
          }
          removeAttribute(e) {
            null !== this.attributes && delete this.attributes[e];
          }
          element(e, t = !1, n = null) {
            const r = this.elementOrNull(e, t);
            if (null === r)
              throw i.newError(
                n || `No element "${e}"`,
                "ERR_XML_MISSED_ELEMENT",
              );
            return r;
          }
          elementOrNull(e, t = !1) {
            if (null === this.elements) return null;
            for (const n of this.elements) if (a(n, e, t)) return n;
            return null;
          }
          getElements(e, t = !1) {
            return null === this.elements
              ? []
              : this.elements.filter((n) => a(n, e, t));
          }
          elementValueOrEmpty(e, t = !1) {
            const n = this.elementOrNull(e, t);
            return null === n ? "" : n.value;
          }
        }
        t.XElement = o;
        const s = new RegExp(/^[A-Za-z_][:A-Za-z0-9_-]*$/i);
        function a(e, t, n) {
          const r = e.name;
          return (
            r === t ||
            (!0 === n &&
              r.length === t.length &&
              r.toLowerCase() === t.toLowerCase())
          );
        }
        t.parseXml = function (e) {
          let t = null;
          const n = r.parser(!0, {}),
            i = [];
          return (
            (n.onopentag = (e) => {
              const n = new o(e.name);
              if (((n.attributes = e.attributes), null === t)) t = n;
              else {
                const e = i[i.length - 1];
                (null == e.elements && (e.elements = []), e.elements.push(n));
              }
              i.push(n);
            }),
            (n.onclosetag = () => {
              i.pop();
            }),
            (n.ontext = (e) => {
              i.length > 0 && (i[i.length - 1].value = e);
            }),
            (n.oncdata = (e) => {
              const t = i[i.length - 1];
              ((t.value = e), (t.isCData = !0));
            }),
            (n.onerror = (e) => {
              throw e;
            }),
            n.write(e),
            t
          );
        };
      },
      1639: (e, t, n) => {
        const r = Symbol("SemVer ANY");
        class i {
          static get ANY() {
            return r;
          }
          constructor(e, t) {
            if (((t = o(t)), e instanceof i)) {
              if (e.loose === !!t.loose) return e;
              e = e.value;
            }
            (c("comparator", e, t),
              (this.options = t),
              (this.loose = !!t.loose),
              this.parse(e),
              this.semver === r
                ? (this.value = "")
                : (this.value = this.operator + this.semver.version),
              c("comp", this));
          }
          parse(e) {
            const t = this.options.loose
                ? s[a.COMPARATORLOOSE]
                : s[a.COMPARATOR],
              n = e.match(t);
            if (!n) throw new TypeError(`Invalid comparator: ${e}`);
            ((this.operator = void 0 !== n[1] ? n[1] : ""),
              "=" === this.operator && (this.operator = ""),
              n[2]
                ? (this.semver = new u(n[2], this.options.loose))
                : (this.semver = r));
          }
          toString() {
            return this.value;
          }
          test(e) {
            if (
              (c("Comparator.test", e, this.options.loose),
              this.semver === r || e === r)
            )
              return !0;
            if ("string" == typeof e)
              try {
                e = new u(e, this.options);
              } catch (e) {
                return !1;
              }
            return l(e, this.operator, this.semver, this.options);
          }
          intersects(e, t) {
            if (!(e instanceof i))
              throw new TypeError("a Comparator is required");
            if (
              ((t && "object" == typeof t) ||
                (t = { loose: !!t, includePrerelease: !1 }),
              "" === this.operator)
            )
              return "" === this.value || new d(e.value, t).test(this.value);
            if ("" === e.operator)
              return "" === e.value || new d(this.value, t).test(e.semver);
            const n = !(
                (">=" !== this.operator && ">" !== this.operator) ||
                (">=" !== e.operator && ">" !== e.operator)
              ),
              r = !(
                ("<=" !== this.operator && "<" !== this.operator) ||
                ("<=" !== e.operator && "<" !== e.operator)
              ),
              o = this.semver.version === e.semver.version,
              s = !(
                (">=" !== this.operator && "<=" !== this.operator) ||
                (">=" !== e.operator && "<=" !== e.operator)
              ),
              a =
                l(this.semver, "<", e.semver, t) &&
                (">=" === this.operator || ">" === this.operator) &&
                ("<=" === e.operator || "<" === e.operator),
              c =
                l(this.semver, ">", e.semver, t) &&
                ("<=" === this.operator || "<" === this.operator) &&
                (">=" === e.operator || ">" === e.operator);
            return n || r || (o && s) || a || c;
          }
        }
        e.exports = i;
        const o = n(8276),
          { re: s, t: a } = n(8591),
          l = n(2157),
          c = n(503),
          u = n(9753),
          d = n(7163);
      },
      7163: (e, t, n) => {
        class r {
          constructor(e, t) {
            if (((t = o(t)), e instanceof r))
              return e.loose === !!t.loose &&
                e.includePrerelease === !!t.includePrerelease
                ? e
                : new r(e.raw, t);
            if (e instanceof s)
              return (
                (this.raw = e.value),
                (this.set = [[e]]),
                this.format(),
                this
              );
            if (
              ((this.options = t),
              (this.loose = !!t.loose),
              (this.includePrerelease = !!t.includePrerelease),
              (this.raw = e),
              (this.set = e
                .split(/\s*\|\|\s*/)
                .map((e) => this.parseRange(e.trim()))
                .filter((e) => e.length)),
              !this.set.length)
            )
              throw new TypeError(`Invalid SemVer Range: ${e}`);
            if (this.set.length > 1) {
              const e = this.set[0];
              if (
                ((this.set = this.set.filter((e) => !f(e[0]))),
                0 === this.set.length)
              )
                this.set = [e];
              else if (this.set.length > 1)
                for (const e of this.set)
                  if (1 === e.length && m(e[0])) {
                    this.set = [e];
                    break;
                  }
            }
            this.format();
          }
          format() {
            return (
              (this.range = this.set
                .map((e) => e.join(" ").trim())
                .join("||")
                .trim()),
              this.range
            );
          }
          toString() {
            return this.range;
          }
          parseRange(e) {
            e = e.trim();
            const t = `parseRange:${Object.keys(this.options).join(",")}:${e}`,
              n = i.get(t);
            if (n) return n;
            const r = this.options.loose,
              o = r ? c[u.HYPHENRANGELOOSE] : c[u.HYPHENRANGE];
            ((e = e.replace(o, k(this.options.includePrerelease))),
              a("hyphen replace", e),
              (e = e.replace(c[u.COMPARATORTRIM], d)),
              a("comparator trim", e, c[u.COMPARATORTRIM]),
              (e = (e = (e = e.replace(c[u.TILDETRIM], h)).replace(
                c[u.CARETTRIM],
                p,
              ))
                .split(/\s+/)
                .join(" ")));
            const l = r ? c[u.COMPARATORLOOSE] : c[u.COMPARATOR],
              m = e
                .split(" ")
                .map((e) => w(e, this.options))
                .join(" ")
                .split(/\s+/)
                .map((e) => I(e, this.options))
                .filter(this.options.loose ? (e) => !!e.match(l) : () => !0)
                .map((e) => new s(e, this.options)),
              g = (m.length, new Map());
            for (const e of m) {
              if (f(e)) return [e];
              g.set(e.value, e);
            }
            g.size > 1 && g.has("") && g.delete("");
            const b = [...g.values()];
            return (i.set(t, b), b);
          }
          intersects(e, t) {
            if (!(e instanceof r)) throw new TypeError("a Range is required");
            return this.set.some(
              (n) =>
                g(n, t) &&
                e.set.some(
                  (e) =>
                    g(e, t) &&
                    n.every((n) => e.every((e) => n.intersects(e, t))),
                ),
            );
          }
          test(e) {
            if (!e) return !1;
            if ("string" == typeof e)
              try {
                e = new l(e, this.options);
              } catch (e) {
                return !1;
              }
            for (let t = 0; t < this.set.length; t++)
              if (O(this.set[t], e, this.options)) return !0;
            return !1;
          }
        }
        e.exports = r;
        const i = new (n(9593))({ max: 1e3 }),
          o = n(8276),
          s = n(1639),
          a = n(503),
          l = n(9753),
          {
            re: c,
            t: u,
            comparatorTrimReplace: d,
            tildeTrimReplace: h,
            caretTrimReplace: p,
          } = n(8591),
          f = (e) => "<0.0.0-0" === e.value,
          m = (e) => "" === e.value,
          g = (e, t) => {
            let n = !0;
            const r = e.slice();
            let i = r.pop();
            for (; n && r.length; )
              ((n = r.every((e) => i.intersects(e, t))), (i = r.pop()));
            return n;
          },
          w = (e, t) => (
            a("comp", e, t),
            (e = E(e, t)),
            a("caret", e),
            (e = y(e, t)),
            a("tildes", e),
            (e = _(e, t)),
            a("xrange", e),
            (e = T(e, t)),
            a("stars", e),
            e
          ),
          b = (e) => !e || "x" === e.toLowerCase() || "*" === e,
          y = (e, t) =>
            e
              .trim()
              .split(/\s+/)
              .map((e) => v(e, t))
              .join(" "),
          v = (e, t) => {
            const n = t.loose ? c[u.TILDELOOSE] : c[u.TILDE];
            return e.replace(n, (t, n, r, i, o) => {
              let s;
              return (
                a("tilde", e, t, n, r, i, o),
                b(n)
                  ? (s = "")
                  : b(r)
                    ? (s = `>=${n}.0.0 <${+n + 1}.0.0-0`)
                    : b(i)
                      ? (s = `>=${n}.${r}.0 <${n}.${+r + 1}.0-0`)
                      : o
                        ? (a("replaceTilde pr", o),
                          (s = `>=${n}.${r}.${i}-${o} <${n}.${+r + 1}.0-0`))
                        : (s = `>=${n}.${r}.${i} <${n}.${+r + 1}.0-0`),
                a("tilde return", s),
                s
              );
            });
          },
          E = (e, t) =>
            e
              .trim()
              .split(/\s+/)
              .map((e) => C(e, t))
              .join(" "),
          C = (e, t) => {
            a("caret", e, t);
            const n = t.loose ? c[u.CARETLOOSE] : c[u.CARET],
              r = t.includePrerelease ? "-0" : "";
            return e.replace(n, (t, n, i, o, s) => {
              let l;
              return (
                a("caret", e, t, n, i, o, s),
                b(n)
                  ? (l = "")
                  : b(i)
                    ? (l = `>=${n}.0.0${r} <${+n + 1}.0.0-0`)
                    : b(o)
                      ? (l =
                          "0" === n
                            ? `>=${n}.${i}.0${r} <${n}.${+i + 1}.0-0`
                            : `>=${n}.${i}.0${r} <${+n + 1}.0.0-0`)
                      : s
                        ? (a("replaceCaret pr", s),
                          (l =
                            "0" === n
                              ? "0" === i
                                ? `>=${n}.${i}.${o}-${s} <${n}.${i}.${+o + 1}-0`
                                : `>=${n}.${i}.${o}-${s} <${n}.${+i + 1}.0-0`
                              : `>=${n}.${i}.${o}-${s} <${+n + 1}.0.0-0`))
                        : (a("no pr"),
                          (l =
                            "0" === n
                              ? "0" === i
                                ? `>=${n}.${i}.${o}${r} <${n}.${i}.${+o + 1}-0`
                                : `>=${n}.${i}.${o}${r} <${n}.${+i + 1}.0-0`
                              : `>=${n}.${i}.${o} <${+n + 1}.0.0-0`)),
                a("caret return", l),
                l
              );
            });
          },
          _ = (e, t) => (
            a("replaceXRanges", e, t),
            e
              .split(/\s+/)
              .map((e) => A(e, t))
              .join(" ")
          ),
          A = (e, t) => {
            e = e.trim();
            const n = t.loose ? c[u.XRANGELOOSE] : c[u.XRANGE];
            return e.replace(n, (n, r, i, o, s, l) => {
              a("xRange", e, n, r, i, o, s, l);
              const c = b(i),
                u = c || b(o),
                d = u || b(s),
                h = d;
              return (
                "=" === r && h && (r = ""),
                (l = t.includePrerelease ? "-0" : ""),
                c
                  ? (n = ">" === r || "<" === r ? "<0.0.0-0" : "*")
                  : r && h
                    ? (u && (o = 0),
                      (s = 0),
                      ">" === r
                        ? ((r = ">="),
                          u
                            ? ((i = +i + 1), (o = 0), (s = 0))
                            : ((o = +o + 1), (s = 0)))
                        : "<=" === r &&
                          ((r = "<"), u ? (i = +i + 1) : (o = +o + 1)),
                      "<" === r && (l = "-0"),
                      (n = `${r + i}.${o}.${s}${l}`))
                    : u
                      ? (n = `>=${i}.0.0${l} <${+i + 1}.0.0-0`)
                      : d && (n = `>=${i}.${o}.0${l} <${i}.${+o + 1}.0-0`),
                a("xRange return", n),
                n
              );
            });
          },
          T = (e, t) => (
            a("replaceStars", e, t),
            e.trim().replace(c[u.STAR], "")
          ),
          I = (e, t) => (
            a("replaceGTE0", e, t),
            e.trim().replace(c[t.includePrerelease ? u.GTE0PRE : u.GTE0], "")
          ),
          k = (e) => (t, n, r, i, o, s, a, l, c, u, d, h, p) =>
            `${(n = b(r) ? "" : b(i) ? `>=${r}.0.0${e ? "-0" : ""}` : b(o) ? `>=${r}.${i}.0${e ? "-0" : ""}` : s ? `>=${n}` : `>=${n}${e ? "-0" : ""}`)} ${(l = b(c) ? "" : b(u) ? `<${+c + 1}.0.0-0` : b(d) ? `<${c}.${+u + 1}.0-0` : h ? `<=${c}.${u}.${d}-${h}` : e ? `<${c}.${u}.${+d + 1}-0` : `<=${l}`)}`.trim(),
          O = (e, t, n) => {
            for (let n = 0; n < e.length; n++) if (!e[n].test(t)) return !1;
            if (t.prerelease.length && !n.includePrerelease) {
              for (let n = 0; n < e.length; n++)
                if (
                  (a(e[n].semver),
                  e[n].semver !== s.ANY && e[n].semver.prerelease.length > 0)
                ) {
                  const r = e[n].semver;
                  if (
                    r.major === t.major &&
                    r.minor === t.minor &&
                    r.patch === t.patch
                  )
                    return !0;
                }
              return !1;
            }
            return !0;
          };
      },
      9753: (e, t, n) => {
        const r = n(503),
          { MAX_LENGTH: i, MAX_SAFE_INTEGER: o } = n(3212),
          { re: s, t: a } = n(8591),
          l = n(8276),
          { compareIdentifiers: c } = n(6386);
        class u {
          constructor(e, t) {
            if (((t = l(t)), e instanceof u)) {
              if (
                e.loose === !!t.loose &&
                e.includePrerelease === !!t.includePrerelease
              )
                return e;
              e = e.version;
            } else if ("string" != typeof e)
              throw new TypeError(`Invalid Version: ${e}`);
            if (e.length > i)
              throw new TypeError(`version is longer than ${i} characters`);
            (r("SemVer", e, t),
              (this.options = t),
              (this.loose = !!t.loose),
              (this.includePrerelease = !!t.includePrerelease));
            const n = e.trim().match(t.loose ? s[a.LOOSE] : s[a.FULL]);
            if (!n) throw new TypeError(`Invalid Version: ${e}`);
            if (
              ((this.raw = e),
              (this.major = +n[1]),
              (this.minor = +n[2]),
              (this.patch = +n[3]),
              this.major > o || this.major < 0)
            )
              throw new TypeError("Invalid major version");
            if (this.minor > o || this.minor < 0)
              throw new TypeError("Invalid minor version");
            if (this.patch > o || this.patch < 0)
              throw new TypeError("Invalid patch version");
            (n[4]
              ? (this.prerelease = n[4].split(".").map((e) => {
                  if (/^[0-9]+$/.test(e)) {
                    const t = +e;
                    if (t >= 0 && t < o) return t;
                  }
                  return e;
                }))
              : (this.prerelease = []),
              (this.build = n[5] ? n[5].split(".") : []),
              this.format());
          }
          format() {
            return (
              (this.version = `${this.major}.${this.minor}.${this.patch}`),
              this.prerelease.length &&
                (this.version += `-${this.prerelease.join(".")}`),
              this.version
            );
          }
          toString() {
            return this.version;
          }
          compare(e) {
            if (
              (r("SemVer.compare", this.version, this.options, e),
              !(e instanceof u))
            ) {
              if ("string" == typeof e && e === this.version) return 0;
              e = new u(e, this.options);
            }
            return e.version === this.version
              ? 0
              : this.compareMain(e) || this.comparePre(e);
          }
          compareMain(e) {
            return (
              e instanceof u || (e = new u(e, this.options)),
              c(this.major, e.major) ||
                c(this.minor, e.minor) ||
                c(this.patch, e.patch)
            );
          }
          comparePre(e) {
            if (
              (e instanceof u || (e = new u(e, this.options)),
              this.prerelease.length && !e.prerelease.length)
            )
              return -1;
            if (!this.prerelease.length && e.prerelease.length) return 1;
            if (!this.prerelease.length && !e.prerelease.length) return 0;
            let t = 0;
            do {
              const n = this.prerelease[t],
                i = e.prerelease[t];
              if (
                (r("prerelease compare", t, n, i), void 0 === n && void 0 === i)
              )
                return 0;
              if (void 0 === i) return 1;
              if (void 0 === n) return -1;
              if (n !== i) return c(n, i);
            } while (++t);
          }
          compareBuild(e) {
            e instanceof u || (e = new u(e, this.options));
            let t = 0;
            do {
              const n = this.build[t],
                i = e.build[t];
              if (
                (r("prerelease compare", t, n, i), void 0 === n && void 0 === i)
              )
                return 0;
              if (void 0 === i) return 1;
              if (void 0 === n) return -1;
              if (n !== i) return c(n, i);
            } while (++t);
          }
          inc(e, t) {
            switch (e) {
              case "premajor":
                ((this.prerelease.length = 0),
                  (this.patch = 0),
                  (this.minor = 0),
                  this.major++,
                  this.inc("pre", t));
                break;
              case "preminor":
                ((this.prerelease.length = 0),
                  (this.patch = 0),
                  this.minor++,
                  this.inc("pre", t));
                break;
              case "prepatch":
                ((this.prerelease.length = 0),
                  this.inc("patch", t),
                  this.inc("pre", t));
                break;
              case "prerelease":
                (0 === this.prerelease.length && this.inc("patch", t),
                  this.inc("pre", t));
                break;
              case "major":
                ((0 === this.minor &&
                  0 === this.patch &&
                  0 !== this.prerelease.length) ||
                  this.major++,
                  (this.minor = 0),
                  (this.patch = 0),
                  (this.prerelease = []));
                break;
              case "minor":
                ((0 === this.patch && 0 !== this.prerelease.length) ||
                  this.minor++,
                  (this.patch = 0),
                  (this.prerelease = []));
                break;
              case "patch":
                (0 === this.prerelease.length && this.patch++,
                  (this.prerelease = []));
                break;
              case "pre":
                if (0 === this.prerelease.length) this.prerelease = [0];
                else {
                  let e = this.prerelease.length;
                  for (; --e >= 0; )
                    "number" == typeof this.prerelease[e] &&
                      (this.prerelease[e]++, (e = -2));
                  -1 === e && this.prerelease.push(0);
                }
                t &&
                  (this.prerelease[0] === t
                    ? isNaN(this.prerelease[1]) && (this.prerelease = [t, 0])
                    : (this.prerelease = [t, 0]));
                break;
              default:
                throw new Error(`invalid increment argument: ${e}`);
            }
            return (this.format(), (this.raw = this.version), this);
          }
        }
        e.exports = u;
      },
      8228: (e, t, n) => {
        const r = n(8118);
        e.exports = (e, t) => {
          const n = r(e.trim().replace(/^[=v]+/, ""), t);
          return n ? n.version : null;
        };
      },
      2157: (e, t, n) => {
        const r = n(6208),
          i = n(4722),
          o = n(1607),
          s = n(7839),
          a = n(4319),
          l = n(4834);
        e.exports = (e, t, n, c) => {
          switch (t) {
            case "===":
              return (
                "object" == typeof e && (e = e.version),
                "object" == typeof n && (n = n.version),
                e === n
              );
            case "!==":
              return (
                "object" == typeof e && (e = e.version),
                "object" == typeof n && (n = n.version),
                e !== n
              );
            case "":
            case "=":
            case "==":
              return r(e, n, c);
            case "!=":
              return i(e, n, c);
            case ">":
              return o(e, n, c);
            case ">=":
              return s(e, n, c);
            case "<":
              return a(e, n, c);
            case "<=":
              return l(e, n, c);
            default:
              throw new TypeError(`Invalid operator: ${t}`);
          }
        };
      },
      301: (e, t, n) => {
        const r = n(9753),
          i = n(8118),
          { re: o, t: s } = n(8591);
        e.exports = (e, t) => {
          if (e instanceof r) return e;
          if (("number" == typeof e && (e = String(e)), "string" != typeof e))
            return null;
          let n = null;
          if ((t = t || {}).rtl) {
            let t;
            for (
              ;
              (t = o[s.COERCERTL].exec(e)) &&
              (!n || n.index + n[0].length !== e.length);
            )
              ((n && t.index + t[0].length === n.index + n[0].length) ||
                (n = t),
                (o[s.COERCERTL].lastIndex =
                  t.index + t[1].length + t[2].length));
            o[s.COERCERTL].lastIndex = -1;
          } else n = e.match(o[s.COERCE]);
          return null === n
            ? null
            : i(`${n[2]}.${n[3] || "0"}.${n[4] || "0"}`, t);
        };
      },
      5459: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t, n) => {
          const i = new r(e, n),
            o = new r(t, n);
          return i.compare(o) || i.compareBuild(o);
        };
      },
      3145: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t) => r(e, t, !0);
      },
      5716: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t, n) => new r(e, n).compare(new r(t, n));
      },
      3745: (e, t, n) => {
        const r = n(8118),
          i = n(6208);
        e.exports = (e, t) => {
          if (i(e, t)) return null;
          {
            const n = r(e),
              i = r(t),
              o = n.prerelease.length || i.prerelease.length,
              s = o ? "pre" : "",
              a = o ? "prerelease" : "";
            for (const e in n)
              if (
                ("major" === e || "minor" === e || "patch" === e) &&
                n[e] !== i[e]
              )
                return s + e;
            return a;
          }
        };
      },
      6208: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => 0 === r(e, t, n);
      },
      1607: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => r(e, t, n) > 0;
      },
      7839: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => r(e, t, n) >= 0;
      },
      4603: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t, n, i) => {
          "string" == typeof n && ((i = n), (n = void 0));
          try {
            return new r(e, n).inc(t, i).version;
          } catch (e) {
            return null;
          }
        };
      },
      4319: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => r(e, t, n) < 0;
      },
      4834: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => r(e, t, n) <= 0;
      },
      8913: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t) => new r(e, t).major;
      },
      3273: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t) => new r(e, t).minor;
      },
      4722: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => 0 !== r(e, t, n);
      },
      8118: (e, t, n) => {
        const { MAX_LENGTH: r } = n(3212),
          { re: i, t: o } = n(8591),
          s = n(9753),
          a = n(8276);
        e.exports = (e, t) => {
          if (((t = a(t)), e instanceof s)) return e;
          if ("string" != typeof e) return null;
          if (e.length > r) return null;
          if (!(t.loose ? i[o.LOOSE] : i[o.FULL]).test(e)) return null;
          try {
            return new s(e, t);
          } catch (e) {
            return null;
          }
        };
      },
      5546: (e, t, n) => {
        const r = n(9753);
        e.exports = (e, t) => new r(e, t).patch;
      },
      5502: (e, t, n) => {
        const r = n(8118);
        e.exports = (e, t) => {
          const n = r(e, t);
          return n && n.prerelease.length ? n.prerelease : null;
        };
      },
      8135: (e, t, n) => {
        const r = n(5716);
        e.exports = (e, t, n) => r(t, e, n);
      },
      3072: (e, t, n) => {
        const r = n(5459);
        e.exports = (e, t) => e.sort((e, n) => r(n, e, t));
      },
      6178: (e, t, n) => {
        const r = n(7163);
        e.exports = (e, t, n) => {
          try {
            t = new r(t, n);
          } catch (e) {
            return !1;
          }
          return t.test(e);
        };
      },
      8147: (e, t, n) => {
        const r = n(5459);
        e.exports = (e, t) => e.sort((e, n) => r(e, n, t));
      },
      1051: (e, t, n) => {
        const r = n(8118);
        e.exports = (e, t) => {
          const n = r(e, t);
          return n ? n.version : null;
        };
      },
      6158: (e, t, n) => {
        const r = n(8591);
        e.exports = {
          re: r.re,
          src: r.src,
          tokens: r.t,
          SEMVER_SPEC_VERSION: n(3212).SEMVER_SPEC_VERSION,
          SemVer: n(9753),
          compareIdentifiers: n(6386).compareIdentifiers,
          rcompareIdentifiers: n(6386).rcompareIdentifiers,
          parse: n(8118),
          valid: n(1051),
          clean: n(8228),
          inc: n(4603),
          diff: n(3745),
          major: n(8913),
          minor: n(3273),
          patch: n(5546),
          prerelease: n(5502),
          compare: n(5716),
          rcompare: n(8135),
          compareLoose: n(3145),
          compareBuild: n(5459),
          sort: n(8147),
          rsort: n(3072),
          gt: n(1607),
          lt: n(4319),
          eq: n(6208),
          neq: n(4722),
          gte: n(7839),
          lte: n(4834),
          cmp: n(2157),
          coerce: n(301),
          Comparator: n(1639),
          Range: n(7163),
          satisfies: n(6178),
          toComparators: n(6862),
          maxSatisfying: n(4518),
          minSatisfying: n(1431),
          minVersion: n(4243),
          validRange: n(8281),
          outside: n(2543),
          gtr: n(6565),
          ltr: n(1689),
          intersects: n(6523),
          simplifyRange: n(167),
          subset: n(474),
        };
      },
      3212: (e) => {
        const t = Number.MAX_SAFE_INTEGER || 9007199254740991;
        e.exports = {
          SEMVER_SPEC_VERSION: "2.0.0",
          MAX_LENGTH: 256,
          MAX_SAFE_INTEGER: t,
          MAX_SAFE_COMPONENT_LENGTH: 16,
        };
      },
      503: (e) => {
        const t =
          "object" == typeof process &&
          process.env &&
          process.env.NODE_DEBUG &&
          /\bsemver\b/i.test(process.env.NODE_DEBUG)
            ? (...e) => console.error("SEMVER", ...e)
            : () => {};
        e.exports = t;
      },
      6386: (e) => {
        const t = /^[0-9]+$/,
          n = (e, n) => {
            const r = t.test(e),
              i = t.test(n);
            return (
              r && i && ((e = +e), (n = +n)),
              e === n ? 0 : r && !i ? -1 : i && !r ? 1 : e < n ? -1 : 1
            );
          };
        e.exports = {
          compareIdentifiers: n,
          rcompareIdentifiers: (e, t) => n(t, e),
        };
      },
      8276: (e) => {
        const t = ["includePrerelease", "loose", "rtl"];
        e.exports = (e) =>
          e
            ? "object" != typeof e
              ? { loose: !0 }
              : t.filter((t) => e[t]).reduce((e, t) => ((e[t] = !0), e), {})
            : {};
      },
      8591: (e, t, n) => {
        const { MAX_SAFE_COMPONENT_LENGTH: r } = n(3212),
          i = n(503),
          o = ((t = e.exports = {}).re = []),
          s = (t.src = []),
          a = (t.t = {});
        let l = 0;
        const c = (e, t, n) => {
          const r = l++;
          (i(r, t),
            (a[e] = r),
            (s[r] = t),
            (o[r] = new RegExp(t, n ? "g" : void 0)));
        };
        (c("NUMERICIDENTIFIER", "0|[1-9]\\d*"),
          c("NUMERICIDENTIFIERLOOSE", "[0-9]+"),
          c("NONNUMERICIDENTIFIER", "\\d*[a-zA-Z-][a-zA-Z0-9-]*"),
          c(
            "MAINVERSION",
            `(${s[a.NUMERICIDENTIFIER]})\\.(${s[a.NUMERICIDENTIFIER]})\\.(${s[a.NUMERICIDENTIFIER]})`,
          ),
          c(
            "MAINVERSIONLOOSE",
            `(${s[a.NUMERICIDENTIFIERLOOSE]})\\.(${s[a.NUMERICIDENTIFIERLOOSE]})\\.(${s[a.NUMERICIDENTIFIERLOOSE]})`,
          ),
          c(
            "PRERELEASEIDENTIFIER",
            `(?:${s[a.NUMERICIDENTIFIER]}|${s[a.NONNUMERICIDENTIFIER]})`,
          ),
          c(
            "PRERELEASEIDENTIFIERLOOSE",
            `(?:${s[a.NUMERICIDENTIFIERLOOSE]}|${s[a.NONNUMERICIDENTIFIER]})`,
          ),
          c(
            "PRERELEASE",
            `(?:-(${s[a.PRERELEASEIDENTIFIER]}(?:\\.${s[a.PRERELEASEIDENTIFIER]})*))`,
          ),
          c(
            "PRERELEASELOOSE",
            `(?:-?(${s[a.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${s[a.PRERELEASEIDENTIFIERLOOSE]})*))`,
          ),
          c("BUILDIDENTIFIER", "[0-9A-Za-z-]+"),
          c(
            "BUILD",
            `(?:\\+(${s[a.BUILDIDENTIFIER]}(?:\\.${s[a.BUILDIDENTIFIER]})*))`,
          ),
          c(
            "FULLPLAIN",
            `v?${s[a.MAINVERSION]}${s[a.PRERELEASE]}?${s[a.BUILD]}?`,
          ),
          c("FULL", `^${s[a.FULLPLAIN]}$`),
          c(
            "LOOSEPLAIN",
            `[v=\\s]*${s[a.MAINVERSIONLOOSE]}${s[a.PRERELEASELOOSE]}?${s[a.BUILD]}?`,
          ),
          c("LOOSE", `^${s[a.LOOSEPLAIN]}$`),
          c("GTLT", "((?:<|>)?=?)"),
          c("XRANGEIDENTIFIERLOOSE", `${s[a.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`),
          c("XRANGEIDENTIFIER", `${s[a.NUMERICIDENTIFIER]}|x|X|\\*`),
          c(
            "XRANGEPLAIN",
            `[v=\\s]*(${s[a.XRANGEIDENTIFIER]})(?:\\.(${s[a.XRANGEIDENTIFIER]})(?:\\.(${s[a.XRANGEIDENTIFIER]})(?:${s[a.PRERELEASE]})?${s[a.BUILD]}?)?)?`,
          ),
          c(
            "XRANGEPLAINLOOSE",
            `[v=\\s]*(${s[a.XRANGEIDENTIFIERLOOSE]})(?:\\.(${s[a.XRANGEIDENTIFIERLOOSE]})(?:\\.(${s[a.XRANGEIDENTIFIERLOOSE]})(?:${s[a.PRERELEASELOOSE]})?${s[a.BUILD]}?)?)?`,
          ),
          c("XRANGE", `^${s[a.GTLT]}\\s*${s[a.XRANGEPLAIN]}$`),
          c("XRANGELOOSE", `^${s[a.GTLT]}\\s*${s[a.XRANGEPLAINLOOSE]}$`),
          c(
            "COERCE",
            `(^|[^\\d])(\\d{1,${r}})(?:\\.(\\d{1,${r}}))?(?:\\.(\\d{1,${r}}))?(?:$|[^\\d])`,
          ),
          c("COERCERTL", s[a.COERCE], !0),
          c("LONETILDE", "(?:~>?)"),
          c("TILDETRIM", `(\\s*)${s[a.LONETILDE]}\\s+`, !0),
          (t.tildeTrimReplace = "$1~"),
          c("TILDE", `^${s[a.LONETILDE]}${s[a.XRANGEPLAIN]}$`),
          c("TILDELOOSE", `^${s[a.LONETILDE]}${s[a.XRANGEPLAINLOOSE]}$`),
          c("LONECARET", "(?:\\^)"),
          c("CARETTRIM", `(\\s*)${s[a.LONECARET]}\\s+`, !0),
          (t.caretTrimReplace = "$1^"),
          c("CARET", `^${s[a.LONECARET]}${s[a.XRANGEPLAIN]}$`),
          c("CARETLOOSE", `^${s[a.LONECARET]}${s[a.XRANGEPLAINLOOSE]}$`),
          c("COMPARATORLOOSE", `^${s[a.GTLT]}\\s*(${s[a.LOOSEPLAIN]})$|^$`),
          c("COMPARATOR", `^${s[a.GTLT]}\\s*(${s[a.FULLPLAIN]})$|^$`),
          c(
            "COMPARATORTRIM",
            `(\\s*)${s[a.GTLT]}\\s*(${s[a.LOOSEPLAIN]}|${s[a.XRANGEPLAIN]})`,
            !0,
          ),
          (t.comparatorTrimReplace = "$1$2$3"),
          c(
            "HYPHENRANGE",
            `^\\s*(${s[a.XRANGEPLAIN]})\\s+-\\s+(${s[a.XRANGEPLAIN]})\\s*$`,
          ),
          c(
            "HYPHENRANGELOOSE",
            `^\\s*(${s[a.XRANGEPLAINLOOSE]})\\s+-\\s+(${s[a.XRANGEPLAINLOOSE]})\\s*$`,
          ),
          c("STAR", "(<|>)?=?\\s*\\*"),
          c("GTE0", "^\\s*>=\\s*0.0.0\\s*$"),
          c("GTE0PRE", "^\\s*>=\\s*0.0.0-0\\s*$"));
      },
      6565: (e, t, n) => {
        const r = n(2543);
        e.exports = (e, t, n) => r(e, t, ">", n);
      },
      6523: (e, t, n) => {
        const r = n(7163);
        e.exports = (e, t, n) => (
          (e = new r(e, n)),
          (t = new r(t, n)),
          e.intersects(t)
        );
      },
      1689: (e, t, n) => {
        const r = n(2543);
        e.exports = (e, t, n) => r(e, t, "<", n);
      },
      4518: (e, t, n) => {
        const r = n(9753),
          i = n(7163);
        e.exports = (e, t, n) => {
          let o = null,
            s = null,
            a = null;
          try {
            a = new i(t, n);
          } catch (e) {
            return null;
          }
          return (
            e.forEach((e) => {
              a.test(e) &&
                ((o && -1 !== s.compare(e)) || ((o = e), (s = new r(o, n))));
            }),
            o
          );
        };
      },
      1431: (e, t, n) => {
        const r = n(9753),
          i = n(7163);
        e.exports = (e, t, n) => {
          let o = null,
            s = null,
            a = null;
          try {
            a = new i(t, n);
          } catch (e) {
            return null;
          }
          return (
            e.forEach((e) => {
              a.test(e) &&
                ((o && 1 !== s.compare(e)) || ((o = e), (s = new r(o, n))));
            }),
            o
          );
        };
      },
      4243: (e, t, n) => {
        const r = n(9753),
          i = n(7163),
          o = n(1607);
        e.exports = (e, t) => {
          e = new i(e, t);
          let n = new r("0.0.0");
          if (e.test(n)) return n;
          if (((n = new r("0.0.0-0")), e.test(n))) return n;
          n = null;
          for (let t = 0; t < e.set.length; ++t) {
            const i = e.set[t];
            let s = null;
            (i.forEach((e) => {
              const t = new r(e.semver.version);
              switch (e.operator) {
                case ">":
                  (0 === t.prerelease.length ? t.patch++ : t.prerelease.push(0),
                    (t.raw = t.format()));
                case "":
                case ">=":
                  (s && !o(t, s)) || (s = t);
                  break;
                case "<":
                case "<=":
                  break;
                default:
                  throw new Error(`Unexpected operation: ${e.operator}`);
              }
            }),
              !s || (n && !o(n, s)) || (n = s));
          }
          return n && e.test(n) ? n : null;
        };
      },
      2543: (e, t, n) => {
        const r = n(9753),
          i = n(1639),
          { ANY: o } = i,
          s = n(7163),
          a = n(6178),
          l = n(1607),
          c = n(4319),
          u = n(4834),
          d = n(7839);
        e.exports = (e, t, n, h) => {
          let p, f, m, g, w;
          switch (((e = new r(e, h)), (t = new s(t, h)), n)) {
            case ">":
              ((p = l), (f = u), (m = c), (g = ">"), (w = ">="));
              break;
            case "<":
              ((p = c), (f = d), (m = l), (g = "<"), (w = "<="));
              break;
            default:
              throw new TypeError('Must provide a hilo val of "<" or ">"');
          }
          if (a(e, t, h)) return !1;
          for (let n = 0; n < t.set.length; ++n) {
            const r = t.set[n];
            let s = null,
              a = null;
            if (
              (r.forEach((e) => {
                (e.semver === o && (e = new i(">=0.0.0")),
                  (s = s || e),
                  (a = a || e),
                  p(e.semver, s.semver, h)
                    ? (s = e)
                    : m(e.semver, a.semver, h) && (a = e));
              }),
              s.operator === g || s.operator === w)
            )
              return !1;
            if ((!a.operator || a.operator === g) && f(e, a.semver)) return !1;
            if (a.operator === w && m(e, a.semver)) return !1;
          }
          return !0;
        };
      },
      167: (e, t, n) => {
        const r = n(6178),
          i = n(5716);
        e.exports = (e, t, n) => {
          const o = [];
          let s = null,
            a = null;
          const l = e.sort((e, t) => i(e, t, n));
          for (const e of l)
            r(e, t, n)
              ? ((a = e), s || (s = e))
              : (a && o.push([s, a]), (a = null), (s = null));
          s && o.push([s, null]);
          const c = [];
          for (const [e, t] of o)
            e === t
              ? c.push(e)
              : t || e !== l[0]
                ? t
                  ? e === l[0]
                    ? c.push(`<=${t}`)
                    : c.push(`${e} - ${t}`)
                  : c.push(`>=${e}`)
                : c.push("*");
          const u = c.join(" || "),
            d = "string" == typeof t.raw ? t.raw : String(t);
          return u.length < d.length ? u : t;
        };
      },
      474: (e, t, n) => {
        const r = n(7163),
          i = n(1639),
          { ANY: o } = i,
          s = n(6178),
          a = n(5716),
          l = (e, t, n) => {
            if (e === t) return !0;
            if (1 === e.length && e[0].semver === o) {
              if (1 === t.length && t[0].semver === o) return !0;
              e = n.includePrerelease
                ? [new i(">=0.0.0-0")]
                : [new i(">=0.0.0")];
            }
            if (1 === t.length && t[0].semver === o) {
              if (n.includePrerelease) return !0;
              t = [new i(">=0.0.0")];
            }
            const r = new Set();
            let l, d, h, p, f, m, g;
            for (const t of e)
              ">" === t.operator || ">=" === t.operator
                ? (l = c(l, t, n))
                : "<" === t.operator || "<=" === t.operator
                  ? (d = u(d, t, n))
                  : r.add(t.semver);
            if (r.size > 1) return null;
            if (l && d) {
              if (((h = a(l.semver, d.semver, n)), h > 0)) return null;
              if (0 === h && (">=" !== l.operator || "<=" !== d.operator))
                return null;
            }
            for (const e of r) {
              if (l && !s(e, String(l), n)) return null;
              if (d && !s(e, String(d), n)) return null;
              for (const r of t) if (!s(e, String(r), n)) return !1;
              return !0;
            }
            let w =
                !(!d || n.includePrerelease || !d.semver.prerelease.length) &&
                d.semver,
              b =
                !(!l || n.includePrerelease || !l.semver.prerelease.length) &&
                l.semver;
            w &&
              1 === w.prerelease.length &&
              "<" === d.operator &&
              0 === w.prerelease[0] &&
              (w = !1);
            for (const e of t) {
              if (
                ((g = g || ">" === e.operator || ">=" === e.operator),
                (m = m || "<" === e.operator || "<=" === e.operator),
                l)
              )
                if (
                  (b &&
                    e.semver.prerelease &&
                    e.semver.prerelease.length &&
                    e.semver.major === b.major &&
                    e.semver.minor === b.minor &&
                    e.semver.patch === b.patch &&
                    (b = !1),
                  ">" === e.operator || ">=" === e.operator)
                ) {
                  if (((p = c(l, e, n)), p === e && p !== l)) return !1;
                } else if (">=" === l.operator && !s(l.semver, String(e), n))
                  return !1;
              if (d)
                if (
                  (w &&
                    e.semver.prerelease &&
                    e.semver.prerelease.length &&
                    e.semver.major === w.major &&
                    e.semver.minor === w.minor &&
                    e.semver.patch === w.patch &&
                    (w = !1),
                  "<" === e.operator || "<=" === e.operator)
                ) {
                  if (((f = u(d, e, n)), f === e && f !== d)) return !1;
                } else if ("<=" === d.operator && !s(d.semver, String(e), n))
                  return !1;
              if (!e.operator && (d || l) && 0 !== h) return !1;
            }
            return !(
              (l && m && !d && 0 !== h) ||
              (d && g && !l && 0 !== h) ||
              b ||
              w
            );
          },
          c = (e, t, n) => {
            if (!e) return t;
            const r = a(e.semver, t.semver, n);
            return r > 0
              ? e
              : r < 0 || (">" === t.operator && ">=" === e.operator)
                ? t
                : e;
          },
          u = (e, t, n) => {
            if (!e) return t;
            const r = a(e.semver, t.semver, n);
            return r < 0
              ? e
              : r > 0 || ("<" === t.operator && "<=" === e.operator)
                ? t
                : e;
          };
        e.exports = (e, t, n = {}) => {
          if (e === t) return !0;
          ((e = new r(e, n)), (t = new r(t, n)));
          let i = !1;
          e: for (const r of e.set) {
            for (const e of t.set) {
              const t = l(r, e, n);
              if (((i = i || null !== t), t)) continue e;
            }
            if (i) return !1;
          }
          return !0;
        };
      },
      6862: (e, t, n) => {
        const r = n(7163);
        e.exports = (e, t) =>
          new r(e, t).set.map((e) =>
            e
              .map((e) => e.value)
              .join(" ")
              .trim()
              .split(" "),
          );
      },
      8281: (e, t, n) => {
        const r = n(7163);
        e.exports = (e, t) => {
          try {
            return new r(e, t).range || "*";
          } catch (e) {
            return null;
          }
        };
      },
      6110: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.getAppCacheDir = void 0));
        const r = n(1017),
          i = n(2037);
        t.getAppCacheDir = function () {
          const e = i.homedir();
          let t;
          return (
            (t =
              "win32" === process.platform
                ? process.env.LOCALAPPDATA || r.join(e, "AppData", "Local")
                : "darwin" === process.platform
                  ? r.join(e, "Library", "Application Support", "Caches")
                  : process.env.XDG_CACHE_HOME || r.join(e, ".cache")),
            t
          );
        };
      },
      3405: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.AppImageUpdater = void 0));
        const r = n(9152),
          i = n(2081),
          o = n(4857),
          s = n(7147),
          a = n(1017),
          l = n(4502),
          c = n(3458),
          u = n(7430),
          d = n(2310);
        class h extends l.BaseUpdater {
          constructor(e, t) {
            super(e, t);
          }
          isUpdaterActive() {
            return null == process.env.APPIMAGE
              ? (null == process.env.SNAP
                  ? this._logger.warn(
                      "APPIMAGE env is not defined, current application is not an AppImage",
                    )
                  : this._logger.info(
                      "SNAP env is defined, updater is disabled",
                    ),
                !1)
              : super.isUpdaterActive();
          }
          doDownloadUpdate(e) {
            const t = e.updateInfoAndProvider.provider,
              n = d.findFile(
                t.resolveFiles(e.updateInfoAndProvider.info),
                "AppImage",
              );
            return this.executeDownload({
              fileExtension: "AppImage",
              fileInfo: n,
              downloadUpdateOptions: e,
              task: async (i, s) => {
                const a = process.env.APPIMAGE;
                if (null == a)
                  throw r.newError(
                    "APPIMAGE env is not defined",
                    "ERR_UPDATER_OLD_FILE_NOT_FOUND",
                  );
                let l = !1;
                try {
                  const r = {
                    newUrl: n.url,
                    oldFile: a,
                    logger: this._logger,
                    newFile: i,
                    isUseMultipleRangeRequest: t.isUseMultipleRangeRequest,
                    requestHeaders: e.requestHeaders,
                    cancellationToken: e.cancellationToken,
                  };
                  (this.listenerCount(u.DOWNLOAD_PROGRESS) > 0 &&
                    (r.onProgress = (e) => this.emit(u.DOWNLOAD_PROGRESS, e)),
                    await new c.FileWithEmbeddedBlockMapDifferentialDownloader(
                      n.info,
                      this.httpExecutor,
                      r,
                    ).download());
                } catch (e) {
                  (this._logger.error(
                    `Cannot download differentially, fallback to full download: ${e.stack || e}`,
                  ),
                    (l = "linux" === process.platform));
                }
                (l && (await this.httpExecutor.download(n.url, i, s)),
                  await o.chmod(i, 493));
              },
            });
          }
          doInstall(e) {
            const t = process.env.APPIMAGE;
            if (null == t)
              throw r.newError(
                "APPIMAGE env is not defined",
                "ERR_UPDATER_OLD_FILE_NOT_FOUND",
              );
            let n;
            s.unlinkSync(t);
            const o = a.basename(t);
            ((n =
              a.basename(e.installerPath) !== o && /\d+\.\d+\.\d+/.test(o)
                ? a.join(a.dirname(t), a.basename(e.installerPath))
                : t),
              i.execFileSync("mv", ["-f", e.installerPath, n]),
              n !== t && this.emit("appimage-filename-updated", n));
            const l = { ...process.env, APPIMAGE_SILENT_INSTALL: "true" };
            return (
              e.isForceRunAfter
                ? i
                    .spawn(n, [], { detached: !0, stdio: "ignore", env: l })
                    .unref()
                : ((l.APPIMAGE_EXIT_AFTER_INSTALL = "true"),
                  i.execFileSync(n, [], { env: l })),
              !0
            );
          }
        }
        t.AppImageUpdater = h;
      },
      8459: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.NoOpLogger = t.AppUpdater = void 0));
        const r = n(9152),
          i = n(6113),
          o = n(2361),
          s = n(4857),
          a = n(3292),
          l = n(3320),
          c = n(8218),
          u = n(1017),
          d = n(6158),
          h = n(2837),
          p = n(6431),
          f = n(1890),
          m = n(1554),
          g = n(7430),
          w = n(4985);
        class b extends o.EventEmitter {
          constructor(e, t) {
            (super(),
              (this.autoDownload = !0),
              (this.autoInstallOnAppQuit = !0),
              (this.allowPrerelease = !1),
              (this.fullChangelog = !1),
              (this.allowDowngrade = !1),
              (this._channel = null),
              (this.downloadedUpdateHelper = null),
              (this.requestHeaders = null),
              (this._logger = console),
              (this.signals = new g.UpdaterSignal(this)),
              (this._appUpdateConfigPath = null),
              (this.clientPromise = null),
              (this.stagingUserIdPromise = new c.Lazy(() =>
                this.getOrCreateStagingUserId(),
              )),
              (this.configOnDisk = new c.Lazy(() => this.loadUpdateConfig())),
              (this.checkForUpdatesPromise = null),
              (this.updateInfoAndProvider = null),
              (this._testOnlyOptions = null),
              this.on("error", (e) => {
                this._logger.error(`Error: ${e.stack || e.message}`);
              }),
              null == t
                ? ((this.app = new p.ElectronAppAdapter()),
                  (this.httpExecutor = new f.ElectronHttpExecutor((e, t) =>
                    this.emit("login", e, t),
                  )))
                : ((this.app = t), (this.httpExecutor = null)));
            const n = this.app.version,
              i = d.parse(n);
            if (null == i)
              throw r.newError(
                `App version is not a valid semver version: "${n}"`,
                "ERR_UPDATER_INVALID_VERSION",
              );
            ((this.currentVersion = i),
              (this.allowPrerelease = (function (e) {
                const t = d.prerelease(e);
                return null != t && t.length > 0;
              })(i)),
              null != e &&
                (this.setFeedURL(e),
                "string" != typeof e &&
                  e.requestHeaders &&
                  (this.requestHeaders = e.requestHeaders)));
          }
          get channel() {
            return this._channel;
          }
          set channel(e) {
            if (null != this._channel) {
              if ("string" != typeof e)
                throw r.newError(
                  `Channel must be a string, but got: ${e}`,
                  "ERR_UPDATER_INVALID_CHANNEL",
                );
              if (0 === e.length)
                throw r.newError(
                  "Channel must be not an empty string",
                  "ERR_UPDATER_INVALID_CHANNEL",
                );
            }
            ((this._channel = e), (this.allowDowngrade = !0));
          }
          addAuthHeader(e) {
            this.requestHeaders = Object.assign({}, this.requestHeaders, {
              authorization: e,
            });
          }
          get netSession() {
            return f.getNetSession();
          }
          get logger() {
            return this._logger;
          }
          set logger(e) {
            this._logger = null == e ? new y() : e;
          }
          set updateConfigPath(e) {
            ((this.clientPromise = null),
              (this._appUpdateConfigPath = e),
              (this.configOnDisk = new c.Lazy(() => this.loadUpdateConfig())));
          }
          getFeedURL() {
            return "Deprecated. Do not use it.";
          }
          setFeedURL(e) {
            const t = this.createProviderRuntimeOptions();
            let n;
            ((n =
              "string" == typeof e
                ? new m.GenericProvider({ provider: "generic", url: e }, this, {
                    ...t,
                    isUseMultipleRangeRequest:
                      w.isUrlProbablySupportMultiRangeRequests(e),
                  })
                : w.createClient(e, this, t)),
              (this.clientPromise = Promise.resolve(n)));
          }
          checkForUpdates() {
            let e = this.checkForUpdatesPromise;
            if (null != e)
              return (
                this._logger.info("Checking for update (already in progress)"),
                e
              );
            const t = () => (this.checkForUpdatesPromise = null);
            return (
              this._logger.info("Checking for update"),
              (e = this.doCheckForUpdates()
                .then((e) => (t(), e))
                .catch((e) => {
                  throw (
                    t(),
                    this.emit(
                      "error",
                      e,
                      `Cannot check for updates: ${(e.stack || e).toString()}`,
                    ),
                    e
                  );
                })),
              (this.checkForUpdatesPromise = e),
              e
            );
          }
          isUpdaterActive() {
            return (
              !!this.app.isPackaged ||
              (this._logger.info(
                "Skip checkForUpdatesAndNotify because application is not packed",
              ),
              !1)
            );
          }
          checkForUpdatesAndNotify(e) {
            return this.isUpdaterActive()
              ? this.checkForUpdates().then((t) => {
                  const r = t.downloadPromise;
                  return null == r
                    ? (null != this._logger.debug &&
                        this._logger.debug(
                          "checkForUpdatesAndNotify called, downloadPromise is null",
                        ),
                      t)
                    : (r.then(() => {
                        const r = b.formatDownloadNotification(
                          t.updateInfo.version,
                          this.app.name,
                          e,
                        );
                        new (n(2298).Notification)(r).show();
                      }),
                      t);
                })
              : Promise.resolve(null);
          }
          static formatDownloadNotification(e, t, n) {
            return (
              null == n &&
                (n = {
                  title: "A new update is ready to install",
                  body: "{appName} version {version} has been downloaded and will be automatically installed on exit",
                }),
              {
                title: n.title.replace("{appName}", t).replace("{version}", e),
                body: n.body.replace("{appName}", t).replace("{version}", e),
              }
            );
          }
          async isStagingMatch(e) {
            const t = e.stagingPercentage;
            let n = t;
            if (null == n) return !0;
            if (((n = parseInt(n, 10)), isNaN(n)))
              return (this._logger.warn(`Staging percentage is NaN: ${t}`), !0);
            n /= 100;
            const i = await this.stagingUserIdPromise.value,
              o = r.UUID.parse(i).readUInt32BE(12) / 4294967295;
            return (
              this._logger.info(
                `Staging percentage: ${n}, percentage: ${o}, user id: ${i}`,
              ),
              o < n
            );
          }
          computeFinalHeaders(e) {
            return (
              null != this.requestHeaders &&
                Object.assign(e, this.requestHeaders),
              e
            );
          }
          async isUpdateAvailable(e) {
            const t = d.parse(e.version);
            if (null == t)
              throw r.newError(
                `This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: "${e.version}"`,
                "ERR_UPDATER_INVALID_VERSION",
              );
            const n = this.currentVersion;
            if (d.eq(t, n)) return !1;
            if (!(await this.isStagingMatch(e))) return !1;
            const i = d.gt(t, n),
              o = d.lt(t, n);
            return !!i || (this.allowDowngrade && o);
          }
          async getUpdateInfoAndProvider() {
            (await this.app.whenReady(),
              null == this.clientPromise &&
                (this.clientPromise = this.configOnDisk.value.then((e) =>
                  w.createClient(e, this, this.createProviderRuntimeOptions()),
                )));
            const e = await this.clientPromise,
              t = await this.stagingUserIdPromise.value;
            return (
              e.setRequestHeaders(
                this.computeFinalHeaders({ "x-user-staging-id": t }),
              ),
              { info: await e.getLatestVersion(), provider: e }
            );
          }
          createProviderRuntimeOptions() {
            return {
              isUseMultipleRangeRequest: !0,
              platform:
                null == this._testOnlyOptions
                  ? process.platform
                  : this._testOnlyOptions.platform,
              executor: this.httpExecutor,
            };
          }
          async doCheckForUpdates() {
            this.emit("checking-for-update");
            const e = await this.getUpdateInfoAndProvider(),
              t = e.info;
            if (!(await this.isUpdateAvailable(t)))
              return (
                this._logger.info(
                  `Update for version ${this.currentVersion} is not available (latest version: ${t.version}, downgrade is ${this.allowDowngrade ? "allowed" : "disallowed"}).`,
                ),
                this.emit("update-not-available", t),
                { versionInfo: t, updateInfo: t }
              );
            ((this.updateInfoAndProvider = e), this.onUpdateAvailable(t));
            const n = new r.CancellationToken();
            return {
              versionInfo: t,
              updateInfo: t,
              cancellationToken: n,
              downloadPromise: this.autoDownload
                ? this.downloadUpdate(n)
                : null,
            };
          }
          onUpdateAvailable(e) {
            (this._logger.info(
              `Found version ${e.version} (url: ${r
                .asArray(e.files)
                .map((e) => e.url)
                .join(", ")})`,
            ),
              this.emit("update-available", e));
          }
          downloadUpdate(e = new r.CancellationToken()) {
            const t = this.updateInfoAndProvider;
            if (null == t) {
              const e = new Error("Please check update first");
              return (this.dispatchError(e), Promise.reject(e));
            }
            this._logger.info(
              `Downloading update from ${r
                .asArray(t.info.files)
                .map((e) => e.url)
                .join(", ")}`,
            );
            const n = (e) => {
              if (!(e instanceof r.CancellationError))
                try {
                  this.dispatchError(e);
                } catch (e) {
                  this._logger.warn(
                    `Cannot dispatch error event: ${e.stack || e}`,
                  );
                }
              return e;
            };
            try {
              return this.doDownloadUpdate({
                updateInfoAndProvider: t,
                requestHeaders: this.computeRequestHeaders(t.provider),
                cancellationToken: e,
              }).catch((e) => {
                throw n(e);
              });
            } catch (e) {
              return Promise.reject(n(e));
            }
          }
          dispatchError(e) {
            this.emit("error", e, (e.stack || e).toString());
          }
          dispatchUpdateDownloaded(e) {
            this.emit(g.UPDATE_DOWNLOADED, e);
          }
          async loadUpdateConfig() {
            return (
              null == this._appUpdateConfigPath &&
                (this._appUpdateConfigPath = this.app.appUpdateConfigPath),
              l.load(await a.readFile(this._appUpdateConfigPath, "utf-8"))
            );
          }
          computeRequestHeaders(e) {
            const t = e.fileExtraDownloadHeaders;
            if (null != t) {
              const e = this.requestHeaders;
              return null == e ? t : { ...t, ...e };
            }
            return this.computeFinalHeaders({ accept: "*/*" });
          }
          async getOrCreateStagingUserId() {
            const e = u.join(this.app.userDataPath, ".updaterId");
            try {
              const t = await a.readFile(e, "utf-8");
              if (r.UUID.check(t)) return t;
              this._logger.warn(
                `Staging user id file exists, but content was invalid: ${t}`,
              );
            } catch (e) {
              "ENOENT" !== e.code &&
                this._logger.warn(
                  `Couldn't read staging user ID, creating a blank one: ${e}`,
                );
            }
            const t = r.UUID.v5(i.randomBytes(4096), r.UUID.OID);
            this._logger.info(`Generated new staging user ID: ${t}`);
            try {
              await s.outputFile(e, t);
            } catch (e) {
              this._logger.warn(`Couldn't write out staging user ID: ${e}`);
            }
            return t;
          }
          get isAddNoCacheQuery() {
            const e = this.requestHeaders;
            if (null == e) return !0;
            for (const t of Object.keys(e)) {
              const e = t.toLowerCase();
              if ("authorization" === e || "private-token" === e) return !1;
            }
            return !0;
          }
          async getOrCreateDownloadHelper() {
            let e = this.downloadedUpdateHelper;
            if (null == e) {
              const t = (await this.configOnDisk.value).updaterCacheDirName,
                n = this._logger;
              null == t &&
                n.error(
                  "updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?",
                );
              const r = u.join(this.app.baseCachePath, t || this.app.name);
              (null != n.debug && n.debug(`updater cache dir: ${r}`),
                (e = new h.DownloadedUpdateHelper(r)),
                (this.downloadedUpdateHelper = e));
            }
            return e;
          }
          async executeDownload(e) {
            const t = e.fileInfo,
              n = {
                headers: e.downloadUpdateOptions.requestHeaders,
                cancellationToken: e.downloadUpdateOptions.cancellationToken,
                sha2: t.info.sha2,
                sha512: t.info.sha512,
              };
            this.listenerCount(g.DOWNLOAD_PROGRESS) > 0 &&
              (n.onProgress = (e) => this.emit(g.DOWNLOAD_PROGRESS, e));
            const i = e.downloadUpdateOptions.updateInfoAndProvider.info,
              o = i.version,
              s = t.packageInfo,
              l = await this.getOrCreateDownloadHelper(),
              c = l.cacheDirForPendingUpdate;
            await a.mkdir(c, { recursive: !0 });
            const d = (function () {
              const t = decodeURIComponent(e.fileInfo.url.pathname);
              return t.endsWith(`.${e.fileExtension}`)
                ? u.posix.basename(t)
                : `update.${e.fileExtension}`;
            })();
            let p = u.join(c, d);
            const f =
                null == s
                  ? null
                  : u.join(c, `package-${o}${u.extname(s.path) || ".7z"}`),
              m = async (n) => (
                await l.setDownloadedFile(p, f, i, t, d, n),
                await e.done({ ...i, downloadedFile: p }),
                null == f ? [p] : [p, f]
              ),
              w = this._logger,
              b = await l.validateDownloadedPath(p, i, t, w);
            if (null != b) return ((p = b), await m(!1));
            const y = async () => (
                await l.clear().catch(() => {}),
                await a.unlink(p).catch(() => {})
              ),
              v = await h.createTempUpdateFile(`temp-${d}`, c, w);
            try {
              (await e.task(v, n, f, y), await a.rename(v, p));
            } catch (e) {
              throw (
                await y(),
                e instanceof r.CancellationError &&
                  (w.info("cancelled"), this.emit("update-cancelled", i)),
                e
              );
            }
            return (
              w.info(`New version ${o} has been downloaded to ${p}`),
              await m(!0)
            );
          }
        }
        t.AppUpdater = b;
        class y {
          info(e) {}
          warn(e) {}
          error(e) {}
        }
        t.NoOpLogger = y;
      },
      4502: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.BaseUpdater = void 0));
        const r = n(8459);
        class i extends r.AppUpdater {
          constructor(e, t) {
            (super(e, t),
              (this.quitAndInstallCalled = !1),
              (this.quitHandlerAdded = !1));
          }
          quitAndInstall(e = !1, t = !1) {
            (this._logger.info("Install on explicit quitAndInstall"),
              this.install(e, !e || t)
                ? setImmediate(() => {
                    (n(2298).autoUpdater.emit("before-quit-for-update"),
                      this.app.quit());
                  })
                : (this.quitAndInstallCalled = !1));
          }
          executeDownload(e) {
            return super.executeDownload({
              ...e,
              done: (e) => (
                this.dispatchUpdateDownloaded(e),
                this.addQuitHandler(),
                Promise.resolve()
              ),
            });
          }
          install(e, t) {
            if (this.quitAndInstallCalled)
              return (
                this._logger.warn(
                  "install call ignored: quitAndInstallCalled is set to true",
                ),
                !1
              );
            const n = this.downloadedUpdateHelper,
              r = null == n ? null : n.file,
              i = null == n ? null : n.downloadedFileInfo;
            if (null == r || null == i)
              return (
                this.dispatchError(
                  new Error(
                    "No valid update available, can't quit and install",
                  ),
                ),
                !1
              );
            this.quitAndInstallCalled = !0;
            try {
              return (
                this._logger.info(
                  `Install: isSilent: ${e}, isForceRunAfter: ${t}`,
                ),
                this.doInstall({
                  installerPath: r,
                  isSilent: e,
                  isForceRunAfter: t,
                  isAdminRightsRequired: i.isAdminRightsRequired,
                })
              );
            } catch (e) {
              return (this.dispatchError(e), !1);
            }
          }
          addQuitHandler() {
            !this.quitHandlerAdded &&
              this.autoInstallOnAppQuit &&
              ((this.quitHandlerAdded = !0),
              this.app.onQuit((e) => {
                this.quitAndInstallCalled
                  ? this._logger.info(
                      "Update installer has already been triggered. Quitting application.",
                    )
                  : this.autoInstallOnAppQuit
                    ? 0 === e
                      ? (this._logger.info("Auto install update on quit"),
                        this.install(!0, !1))
                      : this._logger.info(
                          `Update will be not installed on quit because application is quitting with exit code ${e}`,
                        )
                    : this._logger.info(
                        "Update will not be installed on quit because autoInstallOnAppQuit is set to false.",
                      );
              }));
          }
        }
        t.BaseUpdater = i;
      },
      2837: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.createTempUpdateFile = t.DownloadedUpdateHelper = void 0));
        const r = n(6113),
          i = n(7147),
          o = n(2307),
          s = n(4857),
          a = n(1017);
        ((t.DownloadedUpdateHelper = class {
          constructor(e) {
            ((this.cacheDir = e),
              (this._file = null),
              (this._packageFile = null),
              (this.versionInfo = null),
              (this.fileInfo = null),
              (this._downloadedFileInfo = null));
          }
          get downloadedFileInfo() {
            return this._downloadedFileInfo;
          }
          get file() {
            return this._file;
          }
          get packageFile() {
            return this._packageFile;
          }
          get cacheDirForPendingUpdate() {
            return a.join(this.cacheDir, "pending");
          }
          async validateDownloadedPath(e, t, n, r) {
            if (
              null != this.versionInfo &&
              this.file === e &&
              null != this.fileInfo
            )
              return o(this.versionInfo, t) &&
                o(this.fileInfo.info, n.info) &&
                (await s.pathExists(e))
                ? e
                : null;
            const i = await this.getValidCachedUpdateFile(n, r);
            return null === i
              ? null
              : (r.info(`Update has already been downloaded to ${e}).`),
                (this._file = i),
                i);
          }
          async setDownloadedFile(e, t, n, r, i, o) {
            ((this._file = e),
              (this._packageFile = t),
              (this.versionInfo = n),
              (this.fileInfo = r),
              (this._downloadedFileInfo = {
                fileName: i,
                sha512: r.info.sha512,
                isAdminRightsRequired: !0 === r.info.isAdminRightsRequired,
              }),
              o &&
                (await s.outputJson(
                  this.getUpdateInfoFile(),
                  this._downloadedFileInfo,
                )));
          }
          async clear() {
            ((this._file = null),
              (this._packageFile = null),
              (this.versionInfo = null),
              (this.fileInfo = null),
              await this.cleanCacheDirForPendingUpdate());
          }
          async cleanCacheDirForPendingUpdate() {
            try {
              await s.emptyDir(this.cacheDirForPendingUpdate);
            } catch (e) {}
          }
          async getValidCachedUpdateFile(e, t) {
            var n;
            const o = this.getUpdateInfoFile();
            if (!(await s.pathExists(o))) return null;
            let l;
            try {
              l = await s.readJson(o);
            } catch (e) {
              let n = "No cached update info available";
              return (
                "ENOENT" !== e.code &&
                  (await this.cleanCacheDirForPendingUpdate(),
                  (n += ` (error on read: ${e.message})`)),
                t.info(n),
                null
              );
            }
            if (
              null === (n = null !== (null == l ? void 0 : l.fileName)) ||
              void 0 === n ||
              !n
            )
              return (
                t.warn(
                  "Cached update info is corrupted: no fileName, directory for cached update will be cleaned",
                ),
                await this.cleanCacheDirForPendingUpdate(),
                null
              );
            if (e.info.sha512 !== l.sha512)
              return (
                t.info(
                  `Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${l.sha512}, expected: ${e.info.sha512}. Directory for cached update will be cleaned`,
                ),
                await this.cleanCacheDirForPendingUpdate(),
                null
              );
            const c = a.join(this.cacheDirForPendingUpdate, l.fileName);
            if (!(await s.pathExists(c)))
              return (t.info("Cached update file doesn't exist"), null);
            const u = await (function (e, t = "sha512", n = "base64", o) {
              return new Promise((s, a) => {
                const l = r.createHash(t);
                (l.on("error", a).setEncoding(n),
                  i
                    .createReadStream(e, { ...o, highWaterMark: 1048576 })
                    .on("error", a)
                    .on("end", () => {
                      (l.end(), s(l.read()));
                    })
                    .pipe(l, { end: !1 }));
              });
            })(c);
            return e.info.sha512 !== u
              ? (t.warn(
                  `Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${u}, expected: ${e.info.sha512}`,
                ),
                await this.cleanCacheDirForPendingUpdate(),
                null)
              : ((this._downloadedFileInfo = l), c);
          }
          getUpdateInfoFile() {
            return a.join(this.cacheDirForPendingUpdate, "update-info.json");
          }
        }),
          (t.createTempUpdateFile = async function (e, t, n) {
            let r = 0,
              i = a.join(t, e);
            for (let o = 0; o < 3; o++)
              try {
                return (await s.unlink(i), i);
              } catch (o) {
                if ("ENOENT" === o.code) return i;
                (n.warn(`Error on remove temp update file: ${o}`),
                  (i = a.join(t, `${r++}-${e}`)));
              }
            return i;
          }));
      },
      6431: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.ElectronAppAdapter = void 0));
        const r = n(1017),
          i = n(6110);
        t.ElectronAppAdapter = class {
          constructor(e = n(2298).app) {
            this.app = e;
          }
          whenReady() {
            return this.app.whenReady();
          }
          get version() {
            return this.app.getVersion();
          }
          get name() {
            return this.app.getName();
          }
          get isPackaged() {
            return !0 === this.app.isPackaged;
          }
          get appUpdateConfigPath() {
            return this.isPackaged
              ? r.join(process.resourcesPath, "app-update.yml")
              : r.join(this.app.getAppPath(), "dev-app-update.yml");
          }
          get userDataPath() {
            return this.app.getPath("userData");
          }
          get baseCachePath() {
            return i.getAppCacheDir();
          }
          quit() {
            this.app.quit();
          }
          onQuit(e) {
            this.app.once("quit", (t, n) => e(n));
          }
        };
      },
      5741: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.MacUpdater = void 0));
        const r = n(9152),
          i = n(4857),
          o = n(7147),
          s = n(3685),
          a = n(8459),
          l = n(2310),
          c = n(2081);
        class u extends a.AppUpdater {
          constructor(e, t) {
            (super(e, t),
              (this.nativeUpdater = n(2298).autoUpdater),
              (this.squirrelDownloadedUpdate = !1),
              this.nativeUpdater.on("error", (e) => {
                (this._logger.warn(e), this.emit("error", e));
              }),
              this.nativeUpdater.on("update-downloaded", () => {
                this.squirrelDownloadedUpdate = !0;
              }));
          }
          debug(e) {
            null != this._logger.debug && this._logger.debug(e);
          }
          async doDownloadUpdate(e) {
            let t = e.updateInfoAndProvider.provider.resolveFiles(
              e.updateInfoAndProvider.info,
            );
            const n = this._logger;
            let i = !1;
            try {
              (this.debug("Checking for macOS Rosetta environment"),
                (i = c
                  .execFileSync("sysctl", ["sysctl.proc_translated"], {
                    encoding: "utf8",
                  })
                  .includes("sysctl.proc_translated: 1")),
                n.info(
                  `Checked for macOS Rosetta environment (isRosetta=${i})`,
                ));
            } catch (e) {
              n.warn(
                `sysctl shell command to check for macOS Rosetta environment failed: ${e}`,
              );
            }
            let o = !1;
            try {
              this.debug("Checking for arm64 in uname");
              const e = c
                .execFileSync("uname", ["-a"], { encoding: "utf8" })
                .includes("ARM");
              (n.info(`Checked 'uname -a': arm64=${e}`), (o = o || e));
            } catch (e) {
              n.warn(`uname shell command to check for arm64 failed: ${e}`);
            }
            o = o || "arm64" === process.arch || i;
            const s = (e) => {
              var t;
              return (
                e.url.pathname.includes("arm64") ||
                (null === (t = e.info.url) || void 0 === t
                  ? void 0
                  : t.includes("arm64"))
              );
            };
            t =
              o && t.some(s)
                ? t.filter((e) => o === s(e))
                : t.filter((e) => !s(e));
            const a = l.findFile(t, "zip", ["pkg", "dmg"]);
            if (null == a)
              throw r.newError(
                `ZIP file not provided: ${r.safeStringifyJson(t)}`,
                "ERR_UPDATER_ZIP_FILE_NOT_FOUND",
              );
            return this.executeDownload({
              fileExtension: "zip",
              fileInfo: a,
              downloadUpdateOptions: e,
              task: (e, t) => this.httpExecutor.download(a.url, e, t),
              done: (e) => this.updateDownloaded(a, e),
            });
          }
          async updateDownloaded(e, t) {
            var n;
            const r = t.downloadedFile,
              a =
                null !== (n = e.info.size) && void 0 !== n
                  ? n
                  : (await i.stat(r)).size,
              l = this._logger,
              c = `fileToProxy=${e.url.href}`;
            this.debug(`Creating proxy server for native Squirrel.Mac (${c})`);
            const u = s.createServer();
            function d() {
              return `http://127.0.0.1:${u.address().port}`;
            }
            return (
              this.debug(
                `Proxy server for native Squirrel.Mac is created (${c})`,
              ),
              u.on("close", () => {
                l.info(`Proxy server for native Squirrel.Mac is closed (${c})`);
              }),
              await new Promise((e, n) => {
                const i = `/${Date.now().toString(16)}-${Math.floor(9999 * Math.random()).toString(16)}.zip`;
                (u.on("request", (t, s) => {
                  const c = t.url;
                  if ((l.info(`${c} requested`), "/" === c)) {
                    const e = Buffer.from(`{ "url": "${d()}${i}" }`);
                    return (
                      s.writeHead(200, {
                        "Content-Type": "application/json",
                        "Content-Length": e.length,
                      }),
                      void s.end(e)
                    );
                  }
                  if (!c.startsWith(i))
                    return (
                      l.warn(`${c} requested, but not supported`),
                      s.writeHead(404),
                      void s.end()
                    );
                  l.info(`${i} requested by Squirrel.Mac, pipe ${r}`);
                  let h = !1;
                  s.on("finish", () => {
                    try {
                      setImmediate(() => u.close());
                    } finally {
                      h ||
                        (this.nativeUpdater.removeListener("error", n), e([]));
                    }
                  });
                  const p = o.createReadStream(r);
                  (p.on("error", (e) => {
                    try {
                      s.end();
                    } catch (e) {
                      l.warn(`cannot end response: ${e}`);
                    }
                    ((h = !0),
                      this.nativeUpdater.removeListener("error", n),
                      n(new Error(`Cannot pipe "${r}": ${e}`)));
                  }),
                    s.writeHead(200, {
                      "Content-Type": "application/zip",
                      "Content-Length": a,
                    }),
                    p.pipe(s));
                }),
                  this.debug(
                    `Proxy server for native Squirrel.Mac is starting to listen (${c})`,
                  ),
                  u.listen(0, "127.0.0.1", () => {
                    (this.debug(
                      `Proxy server for native Squirrel.Mac is listening (address=${d()}, ${c})`,
                    ),
                      this.nativeUpdater.setFeedURL({
                        url: d(),
                        headers: { "Cache-Control": "no-cache" },
                      }),
                      this.dispatchUpdateDownloaded(t),
                      this.autoInstallOnAppQuit
                        ? (this.nativeUpdater.once("error", n),
                          this.nativeUpdater.checkForUpdates())
                        : e([]));
                  }));
              })
            );
          }
          quitAndInstall() {
            this.squirrelDownloadedUpdate
              ? this.nativeUpdater.quitAndInstall()
              : (this.nativeUpdater.on("update-downloaded", () => {
                  this.nativeUpdater.quitAndInstall();
                }),
                this.autoInstallOnAppQuit ||
                  this.nativeUpdater.checkForUpdates());
          }
        }
        t.MacUpdater = u;
      },
      3023: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.NsisUpdater = void 0));
        const r = n(9152),
          i = n(2081),
          o = n(1017),
          s = n(4502),
          a = n(3458),
          l = n(8334),
          c = n(7430),
          u = n(1293),
          d = n(2310),
          h = n(4857),
          p = n(6659),
          f = n(7310),
          m = n(9796);
        class g extends s.BaseUpdater {
          constructor(e, t) {
            super(e, t);
          }
          doDownloadUpdate(e) {
            const t = e.updateInfoAndProvider.provider,
              n = d.findFile(
                t.resolveFiles(e.updateInfoAndProvider.info),
                "exe",
              );
            return this.executeDownload({
              fileExtension: "exe",
              downloadUpdateOptions: e,
              fileInfo: n,
              task: async (i, o, s, a) => {
                const l = n.packageInfo,
                  c = null != l && null != s;
                (c || (await this.differentialDownloadInstaller(n, e, i, t))) &&
                  (await this.httpExecutor.download(n.url, i, o));
                const u = await this.verifySignature(i);
                if (null != u)
                  throw (
                    await a(),
                    r.newError(
                      `New version ${e.updateInfoAndProvider.info.version} is not signed by the application owner: ${u}`,
                      "ERR_UPDATER_INVALID_SIGNATURE",
                    )
                  );
                if (
                  c &&
                  (await this.differentialDownloadWebPackage(e, l, s, t))
                )
                  try {
                    await this.httpExecutor.download(new f.URL(l.path), s, {
                      headers: e.requestHeaders,
                      cancellationToken: e.cancellationToken,
                      sha512: l.sha512,
                    });
                  } catch (e) {
                    try {
                      await h.unlink(s);
                    } catch (e) {}
                    throw e;
                  }
              },
            });
          }
          async verifySignature(e) {
            let t;
            try {
              if (
                ((t = (await this.configOnDisk.value).publisherName), null == t)
              )
                return null;
            } catch (e) {
              if ("ENOENT" === e.code) return null;
              throw e;
            }
            return await p.verifySignature(
              Array.isArray(t) ? t : [t],
              e,
              this._logger,
            );
          }
          doInstall(e) {
            const t = ["--updated"];
            (e.isSilent && t.push("/S"),
              e.isForceRunAfter && t.push("--force-run"));
            const n =
              null == this.downloadedUpdateHelper
                ? null
                : this.downloadedUpdateHelper.packageFile;
            null != n && t.push(`--package-file=${n}`);
            const r = () => {
              w(
                o.join(process.resourcesPath, "elevate.exe"),
                [e.installerPath].concat(t),
              ).catch((e) => this.dispatchError(e));
            };
            return e.isAdminRightsRequired
              ? (this._logger.info(
                  "isAdminRightsRequired is set to true, run installer using elevate.exe",
                ),
                r(),
                !0)
              : (w(e.installerPath, t).catch((e) => {
                  const t = e.code;
                  (this._logger.info(
                    `Cannot run installer: error code: ${t}, error message: "${e.message}", will be executed again using elevate if EACCES"`,
                  ),
                    "UNKNOWN" === t || "EACCES" === t
                      ? r()
                      : this.dispatchError(e));
                }),
                !0);
          }
          async differentialDownloadInstaller(e, t, n, i) {
            try {
              if (
                null != this._testOnlyOptions &&
                !this._testOnlyOptions.isUseDifferentialDownload
              )
                return !0;
              const s = u.blockmapFiles(
                e.url,
                this.app.version,
                t.updateInfoAndProvider.info.version,
              );
              this._logger.info(
                `Download block maps (old: "${s[0]}", new: ${s[1]})`,
              );
              const a = async (e) => {
                  const n = await this.httpExecutor.downloadToBuffer(e, {
                    headers: t.requestHeaders,
                    cancellationToken: t.cancellationToken,
                  });
                  if (null == n || 0 === n.length)
                    throw new Error(`Blockmap "${e.href}" is empty`);
                  try {
                    return JSON.parse(m.gunzipSync(n).toString());
                  } catch (t) {
                    throw new Error(
                      `Cannot parse blockmap "${e.href}", error: ${t}`,
                    );
                  }
                },
                d = {
                  newUrl: e.url,
                  oldFile: o.join(
                    this.downloadedUpdateHelper.cacheDir,
                    r.CURRENT_APP_INSTALLER_FILE_NAME,
                  ),
                  logger: this._logger,
                  newFile: n,
                  isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
                  requestHeaders: t.requestHeaders,
                  cancellationToken: t.cancellationToken,
                };
              this.listenerCount(c.DOWNLOAD_PROGRESS) > 0 &&
                (d.onProgress = (e) => this.emit(c.DOWNLOAD_PROGRESS, e));
              const h = await Promise.all(s.map((e) => a(e)));
              return (
                await new l.GenericDifferentialDownloader(
                  e.info,
                  this.httpExecutor,
                  d,
                ).download(h[0], h[1]),
                !1
              );
            } catch (e) {
              if (
                (this._logger.error(
                  `Cannot download differentially, fallback to full download: ${e.stack || e}`,
                ),
                null != this._testOnlyOptions)
              )
                throw e;
              return !0;
            }
          }
          async differentialDownloadWebPackage(e, t, n, i) {
            if (null == t.blockMapSize) return !0;
            try {
              const s = {
                newUrl: new f.URL(t.path),
                oldFile: o.join(
                  this.downloadedUpdateHelper.cacheDir,
                  r.CURRENT_APP_PACKAGE_FILE_NAME,
                ),
                logger: this._logger,
                newFile: n,
                requestHeaders: this.requestHeaders,
                isUseMultipleRangeRequest: i.isUseMultipleRangeRequest,
                cancellationToken: e.cancellationToken,
              };
              (this.listenerCount(c.DOWNLOAD_PROGRESS) > 0 &&
                (s.onProgress = (e) => this.emit(c.DOWNLOAD_PROGRESS, e)),
                await new a.FileWithEmbeddedBlockMapDifferentialDownloader(
                  t,
                  this.httpExecutor,
                  s,
                ).download());
            } catch (e) {
              return (
                this._logger.error(
                  `Cannot download differentially, fallback to full download: ${e.stack || e}`,
                ),
                "win32" === process.platform
              );
            }
            return !1;
          }
        }
        async function w(e, t) {
          return new Promise((n, r) => {
            try {
              const o = i.spawn(e, t, { detached: !0, stdio: "ignore" });
              (o.on("error", (e) => {
                r(e);
              }),
                o.unref(),
                void 0 !== o.pid && n(!0));
            } catch (e) {
              r(e);
            }
          });
        }
        t.NsisUpdater = g;
      },
      3125: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DataSplitter = t.copyData = void 0));
        const r = n(9152),
          i = n(7147),
          o = n(2781),
          s = n(7777),
          a = Buffer.from("\r\n\r\n");
        var l;
        function c(e, t, n, r, o) {
          const s = i.createReadStream("", {
            fd: n,
            autoClose: !1,
            start: e.start,
            end: e.end - 1,
          });
          (s.on("error", r), s.once("end", o), s.pipe(t, { end: !1 }));
        }
        (!(function (e) {
          ((e[(e.INIT = 0)] = "INIT"),
            (e[(e.HEADER = 1)] = "HEADER"),
            (e[(e.BODY = 2)] = "BODY"));
        })(l || (l = {})),
          (t.copyData = c));
        class u extends o.Writable {
          constructor(e, t, n, r, i, o) {
            (super(),
              (this.out = e),
              (this.options = t),
              (this.partIndexToTaskIndex = n),
              (this.partIndexToLength = i),
              (this.finishHandler = o),
              (this.partIndex = -1),
              (this.headerListBuffer = null),
              (this.readState = l.INIT),
              (this.ignoreByteCount = 0),
              (this.remainingPartDataCount = 0),
              (this.actualPartLength = 0),
              (this.boundaryLength = r.length + 4),
              (this.ignoreByteCount = this.boundaryLength - 2));
          }
          get isFinished() {
            return this.partIndex === this.partIndexToLength.length;
          }
          _write(e, t, n) {
            this.isFinished
              ? console.error(`Trailing ignored data: ${e.length} bytes`)
              : this.handleData(e).then(n).catch(n);
          }
          async handleData(e) {
            let t = 0;
            if (0 !== this.ignoreByteCount && 0 !== this.remainingPartDataCount)
              throw r.newError(
                "Internal error",
                "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH",
              );
            if (this.ignoreByteCount > 0) {
              const n = Math.min(this.ignoreByteCount, e.length);
              ((this.ignoreByteCount -= n), (t = n));
            } else if (this.remainingPartDataCount > 0) {
              const n = Math.min(this.remainingPartDataCount, e.length);
              ((this.remainingPartDataCount -= n),
                await this.processPartData(e, 0, n),
                (t = n));
            }
            if (t !== e.length) {
              if (this.readState === l.HEADER) {
                const n = this.searchHeaderListEnd(e, t);
                if (-1 === n) return;
                ((t = n),
                  (this.readState = l.BODY),
                  (this.headerListBuffer = null));
              }
              for (;;) {
                if (this.readState === l.BODY) this.readState = l.INIT;
                else {
                  this.partIndex++;
                  let n = this.partIndexToTaskIndex.get(this.partIndex);
                  if (null == n) {
                    if (!this.isFinished)
                      throw r.newError(
                        "taskIndex is null",
                        "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL",
                      );
                    n = this.options.end;
                  }
                  const i =
                    0 === this.partIndex
                      ? this.options.start
                      : this.partIndexToTaskIndex.get(this.partIndex - 1) + 1;
                  if (i < n) await this.copyExistingData(i, n);
                  else if (i > n)
                    throw r.newError(
                      "prevTaskIndex must be < taskIndex",
                      "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED",
                    );
                  if (this.isFinished)
                    return (this.onPartEnd(), void this.finishHandler());
                  if (((t = this.searchHeaderListEnd(e, t)), -1 === t))
                    return void (this.readState = l.HEADER);
                }
                const n = this.partIndexToLength[this.partIndex],
                  i = t + n,
                  o = Math.min(i, e.length);
                if (
                  (await this.processPartStarted(e, t, o),
                  (this.remainingPartDataCount = n - (o - t)),
                  this.remainingPartDataCount > 0)
                )
                  return;
                if (((t = i + this.boundaryLength), t >= e.length))
                  return void (this.ignoreByteCount =
                    this.boundaryLength - (e.length - i));
              }
            }
          }
          copyExistingData(e, t) {
            return new Promise((n, r) => {
              const i = () => {
                if (e === t) return void n();
                const o = this.options.tasks[e];
                o.kind === s.OperationKind.COPY
                  ? c(o, this.out, this.options.oldFileFd, r, () => {
                      (e++, i());
                    })
                  : r(new Error("Task kind must be COPY"));
              };
              i();
            });
          }
          searchHeaderListEnd(e, t) {
            const n = e.indexOf(a, t);
            if (-1 !== n) return n + a.length;
            const r = 0 === t ? e : e.slice(t);
            return (
              null == this.headerListBuffer
                ? (this.headerListBuffer = r)
                : (this.headerListBuffer = Buffer.concat([
                    this.headerListBuffer,
                    r,
                  ])),
              -1
            );
          }
          onPartEnd() {
            const e = this.partIndexToLength[this.partIndex - 1];
            if (this.actualPartLength !== e)
              throw r.newError(
                `Expected length: ${e} differs from actual: ${this.actualPartLength}`,
                "ERR_DATA_SPLITTER_LENGTH_MISMATCH",
              );
            this.actualPartLength = 0;
          }
          processPartStarted(e, t, n) {
            return (
              0 !== this.partIndex && this.onPartEnd(),
              this.processPartData(e, t, n)
            );
          }
          processPartData(e, t, n) {
            this.actualPartLength += n - t;
            const r = this.out;
            return r.write(0 === t && e.length === n ? e : e.slice(t, n))
              ? Promise.resolve()
              : new Promise((e, t) => {
                  (r.on("error", t),
                    r.once("drain", () => {
                      (r.removeListener("error", t), e());
                    }));
                });
          }
        }
        t.DataSplitter = u;
      },
      8144: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DifferentialDownloader = void 0));
        const r = n(9152),
          i = n(4857),
          o = n(7147),
          s = n(3125),
          a = n(7310),
          l = n(7777),
          c = n(2150),
          u = n(1385);
        function d(e, t = " KB") {
          return new Intl.NumberFormat("en").format((e / 1024).toFixed(2)) + t;
        }
        t.DifferentialDownloader = class {
          constructor(e, t, n) {
            ((this.blockAwareFileInfo = e),
              (this.httpExecutor = t),
              (this.options = n),
              (this.fileMetadataBuffer = null),
              (this.logger = n.logger));
          }
          createRequestOptions() {
            const e = {
              headers: { ...this.options.requestHeaders, accept: "*/*" },
            };
            return (
              r.configureRequestUrl(this.options.newUrl, e),
              r.configureRequestOptions(e),
              e
            );
          }
          doDownload(e, t) {
            if (e.version !== t.version)
              throw new Error(
                `version is different (${e.version} - ${t.version}), full download is required`,
              );
            const n = this.logger,
              r = l.computeOperations(e, t, n);
            null != n.debug && n.debug(JSON.stringify(r, null, 2));
            let i = 0,
              o = 0;
            for (const e of r) {
              const t = e.end - e.start;
              e.kind === l.OperationKind.DOWNLOAD ? (i += t) : (o += t);
            }
            const s = this.blockAwareFileInfo.size;
            if (
              i +
                o +
                (null == this.fileMetadataBuffer
                  ? 0
                  : this.fileMetadataBuffer.length) !==
              s
            )
              throw new Error(
                `Internal error, size mismatch: downloadSize: ${i}, copySize: ${o}, newSize: ${s}`,
              );
            return (
              n.info(
                `Full: ${d(s)}, To download: ${d(i)} (${Math.round(i / (s / 100))}%)`,
              ),
              this.downloadFile(r)
            );
          }
          downloadFile(e) {
            const t = [],
              n = () =>
                Promise.all(
                  t.map((e) =>
                    i.close(e.descriptor).catch((t) => {
                      this.logger.error(`cannot close file "${e.path}": ${t}`);
                    }),
                  ),
                );
            return this.doDownloadFile(e, t)
              .then(n)
              .catch((e) =>
                n()
                  .catch((t) => {
                    try {
                      this.logger.error(`cannot close files: ${t}`);
                    } catch (e) {
                      try {
                        console.error(e);
                      } catch (e) {}
                    }
                    throw e;
                  })
                  .then(() => {
                    throw e;
                  }),
              );
          }
          async doDownloadFile(e, t) {
            const n = await i.open(this.options.oldFile, "r");
            t.push({ descriptor: n, path: this.options.oldFile });
            const d = await i.open(this.options.newFile, "w");
            t.push({ descriptor: d, path: this.options.newFile });
            const h = o.createWriteStream(this.options.newFile, { fd: d });
            await new Promise((i, o) => {
              const d = [];
              let p;
              if (
                !this.options.isUseMultipleRangeRequest &&
                this.options.onProgress
              ) {
                const t = [];
                let n = 0;
                for (const r of e)
                  r.kind === l.OperationKind.DOWNLOAD &&
                    (t.push(r.end - r.start), (n += r.end - r.start));
                const r = { expectedByteCounts: t, grandTotal: n };
                ((p = new u.ProgressDifferentialDownloadCallbackTransform(
                  r,
                  this.options.cancellationToken,
                  this.options.onProgress,
                )),
                  d.push(p));
              }
              const f = new r.DigestTransform(this.blockAwareFileInfo.sha512);
              ((f.isValidateOnEnd = !1),
                d.push(f),
                h.on("finish", () => {
                  h.close(() => {
                    t.splice(1, 1);
                    try {
                      f.validate();
                    } catch (e) {
                      return void o(e);
                    }
                    i(void 0);
                  });
                }),
                d.push(h));
              let m = null;
              for (const e of d)
                (e.on("error", o), (m = null == m ? e : m.pipe(e)));
              const g = d[0];
              let w;
              if (this.options.isUseMultipleRangeRequest)
                return (
                  (w = c.executeTasksUsingMultipleRangeRequests(
                    this,
                    e,
                    g,
                    n,
                    o,
                  )),
                  void w(0)
                );
              let b = 0,
                y = null;
              this.logger.info(`Differential download: ${this.options.newUrl}`);
              const v = this.createRequestOptions();
              ((v.redirect = "manual"),
                (w = (t) => {
                  var i, c;
                  if (t >= e.length)
                    return (
                      null != this.fileMetadataBuffer &&
                        g.write(this.fileMetadataBuffer),
                      void g.end()
                    );
                  const u = e[t++];
                  if (u.kind === l.OperationKind.COPY)
                    return (
                      p && p.beginFileCopy(),
                      void s.copyData(u, g, n, o, () => w(t))
                    );
                  const d = `bytes=${u.start}-${u.end - 1}`;
                  ((v.headers.range = d),
                    null ===
                      (c =
                        null === (i = this.logger) || void 0 === i
                          ? void 0
                          : i.debug) ||
                      void 0 === c ||
                      c.call(i, `download range: ${d}`),
                    p && p.beginRangeDownload());
                  const h = this.httpExecutor.createRequest(v, (e) => {
                    (e.statusCode >= 400 && o(r.createHttpError(e)),
                      e.pipe(g, { end: !1 }),
                      e.once("end", () => {
                        (p && p.endRangeDownload(),
                          100 == ++b
                            ? ((b = 0), setTimeout(() => w(t), 1e3))
                            : w(t));
                      }));
                  });
                  (h.on("redirect", (e, t, n) => {
                    (this.logger.info(
                      `Redirect to ${(function (e) {
                        const t = e.indexOf("?");
                        return t < 0 ? e : e.substring(0, t);
                      })(n)}`,
                    ),
                      (y = n),
                      r.configureRequestUrl(new a.URL(y), v),
                      h.followRedirect());
                  }),
                    this.httpExecutor.addErrorAndTimeoutHandlers(h, o),
                    h.end());
                }),
                w(0));
            });
          }
          async readRemoteBytes(e, t) {
            const n = Buffer.allocUnsafe(t + 1 - e),
              r = this.createRequestOptions();
            r.headers.range = `bytes=${e}-${t}`;
            let i = 0;
            if (
              (await this.request(r, (e) => {
                (e.copy(n, i), (i += e.length));
              }),
              i !== n.length)
            )
              throw new Error(
                `Received data length ${i} is not equal to expected ${n.length}`,
              );
            return n;
          }
          request(e, t) {
            return new Promise((n, r) => {
              const i = this.httpExecutor.createRequest(e, (e) => {
                c.checkIsRangesSupported(e, r) &&
                  (e.on("data", t), e.on("end", () => n()));
              });
              (this.httpExecutor.addErrorAndTimeoutHandlers(i, r), i.end());
            });
          }
        };
      },
      3458: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.FileWithEmbeddedBlockMapDifferentialDownloader = void 0));
        const r = n(4857),
          i = n(8144),
          o = n(9796);
        class s extends i.DifferentialDownloader {
          async download() {
            const e = this.blockAwareFileInfo,
              t = e.size,
              n = t - (e.blockMapSize + 4);
            this.fileMetadataBuffer = await this.readRemoteBytes(n, t - 1);
            const i = a(
              this.fileMetadataBuffer.slice(
                0,
                this.fileMetadataBuffer.length - 4,
              ),
            );
            await this.doDownload(
              await (async function (e) {
                const t = await r.open(e, "r");
                try {
                  const e = (await r.fstat(t)).size,
                    n = Buffer.allocUnsafe(4);
                  await r.read(t, n, 0, n.length, e - n.length);
                  const i = Buffer.allocUnsafe(n.readUInt32BE(0));
                  return (
                    await r.read(t, i, 0, i.length, e - n.length - i.length),
                    await r.close(t),
                    a(i)
                  );
                } catch (e) {
                  throw (await r.close(t), e);
                }
              })(this.options.oldFile),
              i,
            );
          }
        }
        function a(e) {
          return JSON.parse(o.inflateRawSync(e).toString());
        }
        t.FileWithEmbeddedBlockMapDifferentialDownloader = s;
      },
      8334: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.GenericDifferentialDownloader = void 0));
        const r = n(8144);
        class i extends r.DifferentialDownloader {
          download(e, t) {
            return this.doDownload(e, t);
          }
        }
        t.GenericDifferentialDownloader = i;
      },
      1385: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.ProgressDifferentialDownloadCallbackTransform = void 0));
        const r = n(2781);
        var i;
        !(function (e) {
          ((e[(e.COPY = 0)] = "COPY"), (e[(e.DOWNLOAD = 1)] = "DOWNLOAD"));
        })(i || (i = {}));
        class o extends r.Transform {
          constructor(e, t, n) {
            (super(),
              (this.progressDifferentialDownloadInfo = e),
              (this.cancellationToken = t),
              (this.onProgress = n),
              (this.start = Date.now()),
              (this.transferred = 0),
              (this.delta = 0),
              (this.expectedBytes = 0),
              (this.index = 0),
              (this.operationType = i.COPY),
              (this.nextUpdate = this.start + 1e3));
          }
          _transform(e, t, n) {
            if (this.cancellationToken.cancelled)
              return void n(new Error("cancelled"), null);
            if (this.operationType == i.COPY) return void n(null, e);
            ((this.transferred += e.length), (this.delta += e.length));
            const r = Date.now();
            (r >= this.nextUpdate &&
              this.transferred !== this.expectedBytes &&
              this.transferred !==
                this.progressDifferentialDownloadInfo.grandTotal &&
              ((this.nextUpdate = r + 1e3),
              this.onProgress({
                total: this.progressDifferentialDownloadInfo.grandTotal,
                delta: this.delta,
                transferred: this.transferred,
                percent:
                  (this.transferred /
                    this.progressDifferentialDownloadInfo.grandTotal) *
                  100,
                bytesPerSecond: Math.round(
                  this.transferred / ((r - this.start) / 1e3),
                ),
              }),
              (this.delta = 0)),
              n(null, e));
          }
          beginFileCopy() {
            this.operationType = i.COPY;
          }
          beginRangeDownload() {
            ((this.operationType = i.DOWNLOAD),
              (this.expectedBytes +=
                this.progressDifferentialDownloadInfo.expectedByteCounts[
                  this.index++
                ]));
          }
          endRangeDownload() {
            this.transferred !==
              this.progressDifferentialDownloadInfo.grandTotal &&
              this.onProgress({
                total: this.progressDifferentialDownloadInfo.grandTotal,
                delta: this.delta,
                transferred: this.transferred,
                percent:
                  (this.transferred /
                    this.progressDifferentialDownloadInfo.grandTotal) *
                  100,
                bytesPerSecond: Math.round(
                  this.transferred / ((Date.now() - this.start) / 1e3),
                ),
              });
          }
          _flush(e) {
            this.cancellationToken.cancelled
              ? e(new Error("cancelled"))
              : (this.onProgress({
                  total: this.progressDifferentialDownloadInfo.grandTotal,
                  delta: this.delta,
                  transferred: this.transferred,
                  percent: 100,
                  bytesPerSecond: Math.round(
                    this.transferred / ((Date.now() - this.start) / 1e3),
                  ),
                }),
                (this.delta = 0),
                (this.transferred = 0),
                e(null));
          }
        }
        t.ProgressDifferentialDownloadCallbackTransform = o;
      },
      7777: (e, t) => {
        "use strict";
        var n;
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.computeOperations = t.OperationKind = void 0),
          (function (e) {
            ((e[(e.COPY = 0)] = "COPY"), (e[(e.DOWNLOAD = 1)] = "DOWNLOAD"));
          })((n = t.OperationKind || (t.OperationKind = {}))),
          (t.computeOperations = function (e, t, r) {
            const s = o(e.files),
              a = o(t.files);
            let l = null;
            const c = t.files[0],
              u = [],
              d = c.name,
              h = s.get(d);
            if (null == h) throw new Error(`no file ${d} in old blockmap`);
            const p = a.get(d);
            let f = 0;
            const { checksumToOffset: m, checksumToOldSize: g } = (function (
              e,
              t,
              n,
            ) {
              const r = new Map(),
                i = new Map();
              let o = t;
              for (let t = 0; t < e.checksums.length; t++) {
                const s = e.checksums[t],
                  a = e.sizes[t],
                  l = i.get(s);
                if (void 0 === l) (r.set(s, o), i.set(s, a));
                else if (null != n.debug) {
                  const e =
                    l === a ? "(same size)" : `(size: ${l}, this size: ${a})`;
                  n.debug(
                    `${s} duplicated in blockmap ${e}, it doesn't lead to broken differential downloader, just corresponding block will be skipped)`,
                  );
                }
                o += a;
              }
              return { checksumToOffset: r, checksumToOldSize: i };
            })(s.get(d), h.offset, r);
            let w = c.offset;
            for (let e = 0; e < p.checksums.length; w += p.sizes[e], e++) {
              const t = p.sizes[e],
                o = p.checksums[e];
              let s = m.get(o);
              (null != s &&
                g.get(o) !== t &&
                (r.warn(
                  `Checksum ("${o}") matches, but size differs (old: ${g.get(o)}, new: ${t})`,
                ),
                (s = void 0)),
                void 0 === s
                  ? (f++,
                    null != l && l.kind === n.DOWNLOAD && l.end === w
                      ? (l.end += t)
                      : ((l = { kind: n.DOWNLOAD, start: w, end: w + t }),
                        i(l, u, o, e)))
                  : null != l && l.kind === n.COPY && l.end === s
                    ? (l.end += t)
                    : ((l = { kind: n.COPY, start: s, end: s + t }),
                      i(l, u, o, e)));
            }
            return (
              f > 0 &&
                r.info(
                  `File${"file" === c.name ? "" : " " + c.name} has ${f} changed blocks`,
                ),
              u
            );
          }));
        const r =
          "true" ===
          process.env.DIFFERENTIAL_DOWNLOAD_PLAN_BUILDER_VALIDATE_RANGES;
        function i(e, t, i, o) {
          if (r && 0 !== t.length) {
            const r = t[t.length - 1];
            if (r.kind === e.kind && e.start < r.end && e.start > r.start) {
              const t = [r.start, r.end, e.start, e.end].reduce((e, t) =>
                e < t ? e : t,
              );
              throw new Error(
                `operation (block index: ${o}, checksum: ${i}, kind: ${n[e.kind]}) overlaps previous operation (checksum: ${i}):\nabs: ${r.start} until ${r.end} and ${e.start} until ${e.end}\nrel: ${r.start - t} until ${r.end - t} and ${e.start - t} until ${e.end - t}`,
              );
            }
          }
          t.push(e);
        }
        function o(e) {
          const t = new Map();
          for (const n of e) t.set(n.name, n);
          return t;
        }
      },
      2150: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.checkIsRangesSupported = t.executeTasksUsingMultipleRangeRequests =
            void 0));
        const r = n(9152),
          i = n(3125),
          o = n(7777);
        function s(e, t) {
          if (e.statusCode >= 400) return (t(r.createHttpError(e)), !1);
          if (206 !== e.statusCode) {
            const n = r.safeGetHeader(e, "accept-ranges");
            if (null == n || "none" === n)
              return (
                t(
                  new Error(
                    `Server doesn't support Accept-Ranges (response code ${e.statusCode})`,
                  ),
                ),
                !1
              );
          }
          return !0;
        }
        ((t.executeTasksUsingMultipleRangeRequests = function (e, t, n, a, l) {
          const c = (u) => {
            if (u >= t.length)
              return (
                null != e.fileMetadataBuffer && n.write(e.fileMetadataBuffer),
                void n.end()
              );
            const d = u + 1e3;
            !(function (e, t, n, a, l) {
              let c = "bytes=",
                u = 0;
              const d = new Map(),
                h = [];
              for (let e = t.start; e < t.end; e++) {
                const n = t.tasks[e];
                n.kind === o.OperationKind.DOWNLOAD &&
                  ((c += `${n.start}-${n.end - 1}, `),
                  d.set(u, e),
                  u++,
                  h.push(n.end - n.start));
              }
              if (u <= 1) {
                const r = (c) => {
                  if (c >= t.end) return void a();
                  const u = t.tasks[c++];
                  if (u.kind === o.OperationKind.COPY)
                    i.copyData(u, n, t.oldFileFd, l, () => r(c));
                  else {
                    const t = e.createRequestOptions();
                    t.headers.Range = `bytes=${u.start}-${u.end - 1}`;
                    const i = e.httpExecutor.createRequest(t, (e) => {
                      s(e, l) &&
                        (e.pipe(n, { end: !1 }), e.once("end", () => r(c)));
                    });
                    (e.httpExecutor.addErrorAndTimeoutHandlers(i, l), i.end());
                  }
                };
                return void r(t.start);
              }
              const p = e.createRequestOptions();
              p.headers.Range = c.substring(0, c.length - 2);
              const f = e.httpExecutor.createRequest(p, (e) => {
                if (!s(e, l)) return;
                const o = r.safeGetHeader(e, "content-type"),
                  c =
                    /^multipart\/.+?(?:; boundary=(?:(?:"(.+)")|(?:([^\s]+))))$/i.exec(
                      o,
                    );
                if (null == c)
                  return void l(
                    new Error(
                      `Content-Type "multipart/byteranges" is expected, but got "${o}"`,
                    ),
                  );
                const u = new i.DataSplitter(n, t, d, c[1] || c[2], h, a);
                (u.on("error", l),
                  e.pipe(u),
                  e.on("end", () => {
                    setTimeout(() => {
                      (f.abort(),
                        l(
                          new Error(
                            "Response ends without calling any handlers",
                          ),
                        ));
                    }, 1e4);
                  }));
              });
              (e.httpExecutor.addErrorAndTimeoutHandlers(f, l), f.end());
            })(
              e,
              { tasks: t, start: u, end: Math.min(t.length, d), oldFileFd: a },
              n,
              () => c(d),
              l,
            );
          };
          return c;
        }),
          (t.checkIsRangesSupported = s));
      },
      1890: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.ElectronHttpExecutor =
            t.getNetSession =
            t.NET_SESSION_NAME =
              void 0));
        const r = n(9152);
        function i() {
          return n(2298).session.fromPartition(t.NET_SESSION_NAME, {
            cache: !1,
          });
        }
        ((t.NET_SESSION_NAME = "electron-updater"), (t.getNetSession = i));
        class o extends r.HttpExecutor {
          constructor(e) {
            (super(),
              (this.proxyLoginCallback = e),
              (this.cachedSession = null));
          }
          async download(e, t, n) {
            return await n.cancellationToken.createPromise((i, o, s) => {
              const a = { headers: n.headers || void 0, redirect: "manual" };
              (r.configureRequestUrl(e, a),
                r.configureRequestOptions(a),
                this.doDownload(
                  a,
                  {
                    destination: t,
                    options: n,
                    onCancel: s,
                    callback: (e) => {
                      null == e ? i(t) : o(e);
                    },
                    responseHandler: null,
                  },
                  0,
                ));
            });
          }
          createRequest(e, t) {
            (e.headers &&
              e.headers.Host &&
              ((e.host = e.headers.Host), delete e.headers.Host),
              null == this.cachedSession && (this.cachedSession = i()));
            const r = n(2298).net.request({
              ...e,
              session: this.cachedSession,
            });
            return (
              r.on("response", t),
              null != this.proxyLoginCallback &&
                r.on("login", this.proxyLoginCallback),
              r
            );
          }
          addRedirectHandlers(e, t, n, i, o) {
            e.on("redirect", (s, a, l) => {
              (e.abort(),
                i > this.maxRedirects
                  ? n(this.createMaxRedirectError())
                  : o(r.HttpExecutor.prepareRedirectUrlOptions(l, t)));
            });
          }
        }
        t.ElectronHttpExecutor = o;
      },
      7430: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.UpdaterSignal =
            t.UPDATE_DOWNLOADED =
            t.DOWNLOAD_PROGRESS =
            t.NsisUpdater =
            t.MacUpdater =
            t.AppImageUpdater =
            t.Provider =
            t.CancellationToken =
            t.NoOpLogger =
            t.AppUpdater =
              void 0));
        const r = n(9152);
        Object.defineProperty(t, "CancellationToken", {
          enumerable: !0,
          get: function () {
            return r.CancellationToken;
          },
        });
        var i = n(8459);
        (Object.defineProperty(t, "AppUpdater", {
          enumerable: !0,
          get: function () {
            return i.AppUpdater;
          },
        }),
          Object.defineProperty(t, "NoOpLogger", {
            enumerable: !0,
            get: function () {
              return i.NoOpLogger;
            },
          }));
        var o = n(2310);
        Object.defineProperty(t, "Provider", {
          enumerable: !0,
          get: function () {
            return o.Provider;
          },
        });
        var s = n(3405);
        Object.defineProperty(t, "AppImageUpdater", {
          enumerable: !0,
          get: function () {
            return s.AppImageUpdater;
          },
        });
        var a = n(5741);
        Object.defineProperty(t, "MacUpdater", {
          enumerable: !0,
          get: function () {
            return a.MacUpdater;
          },
        });
        var l = n(3023);
        let c;
        function u(e, t, n) {
          e.on(t, n);
        }
        (Object.defineProperty(t, "NsisUpdater", {
          enumerable: !0,
          get: function () {
            return l.NsisUpdater;
          },
        }),
          Object.defineProperty(t, "autoUpdater", {
            enumerable: !0,
            get: () =>
              c ||
              ((c =
                "win32" === process.platform
                  ? new (n(3023).NsisUpdater)()
                  : "darwin" === process.platform
                    ? new (n(5741).MacUpdater)()
                    : new (n(3405).AppImageUpdater)()),
              c),
          }),
          (t.DOWNLOAD_PROGRESS = "download-progress"),
          (t.UPDATE_DOWNLOADED = "update-downloaded"),
          (t.UpdaterSignal = class {
            constructor(e) {
              this.emitter = e;
            }
            login(e) {
              u(this.emitter, "login", e);
            }
            progress(e) {
              u(this.emitter, t.DOWNLOAD_PROGRESS, e);
            }
            updateDownloaded(e) {
              u(this.emitter, t.UPDATE_DOWNLOADED, e);
            }
            updateCancelled(e) {
              u(this.emitter, "update-cancelled", e);
            }
          }));
      },
      4985: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.createClient = t.isUrlProbablySupportMultiRangeRequests = void 0));
        const r = n(9152),
          i = n(6552),
          o = n(5494),
          s = n(1554),
          a = n(4184),
          l = n(3933),
          c = n(7268);
        function u(e) {
          return !e.includes("s3.amazonaws.com");
        }
        ((t.isUrlProbablySupportMultiRangeRequests = u),
          (t.createClient = function (e, t, n) {
            if ("string" == typeof e)
              throw r.newError(
                "Please pass PublishConfiguration object",
                "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION",
              );
            const d = e.provider;
            switch (d) {
              case "github": {
                const r = e,
                  i =
                    (r.private
                      ? process.env.GH_TOKEN || process.env.GITHUB_TOKEN
                      : null) || r.token;
                return null == i
                  ? new a.GitHubProvider(r, t, n)
                  : new c.PrivateGitHubProvider(r, t, i, n);
              }
              case "bitbucket":
                return new o.BitbucketProvider(e, t, n);
              case "keygen":
                return new l.KeygenProvider(e, t, n);
              case "s3":
              case "spaces":
                return new s.GenericProvider(
                  {
                    provider: "generic",
                    url: r.getS3LikeProviderBaseUrl(e),
                    channel: e.channel || null,
                  },
                  t,
                  { ...n, isUseMultipleRangeRequest: !1 },
                );
              case "generic": {
                const r = e;
                return new s.GenericProvider(r, t, {
                  ...n,
                  isUseMultipleRangeRequest:
                    !1 !== r.useMultipleRangeRequest && u(r.url),
                });
              }
              case "bintray":
                return new i.BintrayProvider(e, n);
              case "custom": {
                const i = e,
                  o = i.updateProvider;
                if (!o)
                  throw r.newError(
                    "Custom provider not specified",
                    "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION",
                  );
                return new o(i, t, n);
              }
              default:
                throw r.newError(
                  `Unsupported provider: ${d}`,
                  "ERR_UPDATER_UNSUPPORTED_PROVIDER",
                );
            }
          }));
      },
      6552: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.BintrayProvider = void 0));
        const r = n(9152),
          i = n(4048),
          o = n(7310),
          s = n(1293),
          a = n(2310);
        class l extends a.Provider {
          constructor(e, t) {
            (super(t),
              (this.client = new i.BintrayClient(
                e,
                t.executor,
                new r.CancellationToken(),
              )),
              (this.baseUrl = s.newBaseUrl(
                `https://dl.bintray.com/${this.client.owner}/${this.client.repo}`,
              )));
          }
          setRequestHeaders(e) {
            (super.setRequestHeaders(e), this.client.setRequestHeaders(e));
          }
          async getLatestVersion() {
            try {
              const e = await this.client.getVersion("_latest"),
                t = s.getChannelFilename(this.getDefaultChannelName()),
                n = await this.client.getVersionFiles(e.name),
                i = n.find(
                  (e) => e.name.endsWith(`_${t}`) || e.name.endsWith(`-${t}`),
                );
              if (null == i)
                throw r.newError(
                  `Cannot find channel file "${t}", existing files:\n${n.map((e) => JSON.stringify(e, null, 2)).join(",\n")}`,
                  "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND",
                );
              const l = new o.URL(
                `https://dl.bintray.com/${this.client.owner}/${this.client.repo}/${i.name}`,
              );
              return a.parseUpdateInfo(await this.httpRequest(l), t, l);
            } catch (e) {
              if ("statusCode" in e && 404 === e.statusCode)
                throw r.newError(
                  `No latest version, please ensure that user, package and repository correctly configured. Or at least one version is published. ${e.stack || e.message}`,
                  "ERR_UPDATER_LATEST_VERSION_NOT_FOUND",
                );
              throw e;
            }
          }
          resolveFiles(e) {
            return a.resolveFiles(e, this.baseUrl);
          }
        }
        t.BintrayProvider = l;
      },
      5494: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.BitbucketProvider = void 0));
        const r = n(9152),
          i = n(1293),
          o = n(2310);
        class s extends o.Provider {
          constructor(e, t, n) {
            (super({ ...n, isUseMultipleRangeRequest: !1 }),
              (this.configuration = e),
              (this.updater = t));
            const { owner: r, slug: o } = e;
            this.baseUrl = i.newBaseUrl(
              `https://api.bitbucket.org/2.0/repositories/${r}/${o}/downloads`,
            );
          }
          get channel() {
            return (
              this.updater.channel || this.configuration.channel || "latest"
            );
          }
          async getLatestVersion() {
            const e = new r.CancellationToken(),
              t = i.getChannelFilename(this.getCustomChannelName(this.channel)),
              n = i.newUrlFromBase(
                t,
                this.baseUrl,
                this.updater.isAddNoCacheQuery,
              );
            try {
              const r = await this.httpRequest(n, void 0, e);
              return o.parseUpdateInfo(r, t, n);
            } catch (e) {
              throw r.newError(
                `Unable to find latest version on ${this.toString()}, please ensure release exists: ${e.stack || e.message}`,
                "ERR_UPDATER_LATEST_VERSION_NOT_FOUND",
              );
            }
          }
          resolveFiles(e) {
            return o.resolveFiles(e, this.baseUrl);
          }
          toString() {
            const { owner: e, slug: t } = this.configuration;
            return `Bitbucket (owner: ${e}, slug: ${t}, channel: ${this.channel})`;
          }
        }
        t.BitbucketProvider = s;
      },
      1554: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.GenericProvider = void 0));
        const r = n(9152),
          i = n(1293),
          o = n(2310);
        class s extends o.Provider {
          constructor(e, t, n) {
            (super(n),
              (this.configuration = e),
              (this.updater = t),
              (this.baseUrl = i.newBaseUrl(this.configuration.url)));
          }
          get channel() {
            const e = this.updater.channel || this.configuration.channel;
            return null == e
              ? this.getDefaultChannelName()
              : this.getCustomChannelName(e);
          }
          async getLatestVersion() {
            const e = i.getChannelFilename(this.channel),
              t = i.newUrlFromBase(
                e,
                this.baseUrl,
                this.updater.isAddNoCacheQuery,
              );
            for (let n = 0; ; n++)
              try {
                return o.parseUpdateInfo(await this.httpRequest(t), e, t);
              } catch (t) {
                if (t instanceof r.HttpError && 404 === t.statusCode)
                  throw r.newError(
                    `Cannot find channel "${e}" update info: ${t.stack || t.message}`,
                    "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND",
                  );
                if ("ECONNREFUSED" === t.code && n < 3) {
                  await new Promise((e, t) => {
                    try {
                      setTimeout(e, 1e3 * n);
                    } catch (e) {
                      t(e);
                    }
                  });
                  continue;
                }
                throw t;
              }
          }
          resolveFiles(e) {
            return o.resolveFiles(e, this.baseUrl);
          }
        }
        t.GenericProvider = s;
      },
      4184: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.computeReleaseNotes =
            t.GitHubProvider =
            t.BaseGitHubProvider =
              void 0));
        const r = n(9152),
          i = n(6158),
          o = n(7310),
          s = n(1293),
          a = n(2310),
          l = /\/tag\/([^/]+)$/;
        class c extends a.Provider {
          constructor(e, t, n) {
            (super({ ...n, isUseMultipleRangeRequest: !1 }),
              (this.options = e),
              (this.baseUrl = s.newBaseUrl(r.githubUrl(e, t))));
            const i = "github.com" === t ? "api.github.com" : t;
            this.baseApiUrl = s.newBaseUrl(r.githubUrl(e, i));
          }
          computeGithubBasePath(e) {
            const t = this.options.host;
            return null != t && "github.com" !== t && "api.github.com" !== t
              ? `/api/v3${e}`
              : e;
          }
        }
        function u(e) {
          const t = e.elementValueOrEmpty("content");
          return "No content." === t ? "" : t;
        }
        function d(e, t, n, r) {
          if (!t) return u(r);
          const o = [];
          for (const t of n.getElements("entry")) {
            const n = /\/tag\/v?([^/]+)$/.exec(
              t.element("link").attribute("href"),
            )[1];
            i.lt(e, n) && o.push({ version: n, note: u(t) });
          }
          return o.sort((e, t) => i.rcompare(e.version, t.version));
        }
        ((t.BaseGitHubProvider = c),
          (t.GitHubProvider = class extends c {
            constructor(e, t, n) {
              (super(e, "github.com", n),
                (this.options = e),
                (this.updater = t));
            }
            async getLatestVersion() {
              const e = new r.CancellationToken(),
                t = await this.httpRequest(
                  s.newUrlFromBase(`${this.basePath}.atom`, this.baseUrl),
                  {
                    accept:
                      "application/xml, application/atom+xml, text/xml, */*",
                  },
                  e,
                ),
                n = r.parseXml(t);
              let i,
                o = n.element("entry", !1, "No published versions on GitHub");
              try {
                if (this.updater.allowPrerelease)
                  i = l.exec(o.element("link").attribute("href"))[1];
                else {
                  i = await this.getLatestTagName(e);
                  for (const e of n.getElements("entry"))
                    if (l.exec(e.element("link").attribute("href"))[1] === i) {
                      o = e;
                      break;
                    }
                }
              } catch (e) {
                throw r.newError(
                  `Cannot parse releases feed: ${e.stack || e.message},\nXML:\n${t}`,
                  "ERR_UPDATER_INVALID_RELEASE_FEED",
                );
              }
              if (null == i)
                throw r.newError(
                  "No published versions on GitHub",
                  "ERR_UPDATER_NO_PUBLISHED_VERSIONS",
                );
              const c = s.getChannelFilename(this.getDefaultChannelName()),
                u = s.newUrlFromBase(
                  this.getBaseDownloadPath(i, c),
                  this.baseUrl,
                ),
                h = this.createRequestOptions(u);
              let p;
              try {
                p = await this.executor.request(h, e);
              } catch (e) {
                if (
                  !this.updater.allowPrerelease &&
                  e instanceof r.HttpError &&
                  404 === e.statusCode
                )
                  throw r.newError(
                    `Cannot find ${c} in the latest release artifacts (${u}): ${e.stack || e.message}`,
                    "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND",
                  );
                throw e;
              }
              const f = a.parseUpdateInfo(p, c, u);
              return (
                null == f.releaseName &&
                  (f.releaseName = o.elementValueOrEmpty("title")),
                null == f.releaseNotes &&
                  (f.releaseNotes = d(
                    this.updater.currentVersion,
                    this.updater.fullChangelog,
                    n,
                    o,
                  )),
                { tag: i, ...f }
              );
            }
            async getLatestTagName(e) {
              const t = this.options,
                n =
                  null == t.host || "github.com" === t.host
                    ? s.newUrlFromBase(`${this.basePath}/latest`, this.baseUrl)
                    : new o.URL(
                        `${this.computeGithubBasePath(`/repos/${t.owner}/${t.repo}/releases`)}/latest`,
                        this.baseApiUrl,
                      );
              try {
                const t = await this.httpRequest(
                  n,
                  { Accept: "application/json" },
                  e,
                );
                return null == t ? null : JSON.parse(t).tag_name;
              } catch (e) {
                throw r.newError(
                  `Unable to find latest version on GitHub (${n}), please ensure a production release exists: ${e.stack || e.message}`,
                  "ERR_UPDATER_LATEST_VERSION_NOT_FOUND",
                );
              }
            }
            get basePath() {
              return `/${this.options.owner}/${this.options.repo}/releases`;
            }
            resolveFiles(e) {
              return a.resolveFiles(e, this.baseUrl, (t) =>
                this.getBaseDownloadPath(e.tag, t.replace(/ /g, "-")),
              );
            }
            getBaseDownloadPath(e, t) {
              return `${this.basePath}/download/${e}/${t}`;
            }
          }),
          (t.computeReleaseNotes = d));
      },
      3933: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.KeygenProvider = void 0));
        const r = n(9152),
          i = n(1293),
          o = n(2310);
        class s extends o.Provider {
          constructor(e, t, n) {
            (super({ ...n, isUseMultipleRangeRequest: !1 }),
              (this.configuration = e),
              (this.updater = t),
              (this.baseUrl = i.newBaseUrl(
                `https://api.keygen.sh/v1/accounts/${this.configuration.account}/artifacts`,
              )));
          }
          get channel() {
            return (
              this.updater.channel || this.configuration.channel || "stable"
            );
          }
          async getLatestVersion() {
            const e = new r.CancellationToken(),
              t = i.getChannelFilename(this.getCustomChannelName(this.channel)),
              n = i.newUrlFromBase(
                t,
                this.baseUrl,
                this.updater.isAddNoCacheQuery,
              );
            try {
              const r = await this.httpRequest(
                n,
                { Accept: "application/vnd.api+json" },
                e,
              );
              return o.parseUpdateInfo(r, t, n);
            } catch (e) {
              throw r.newError(
                `Unable to find latest version on ${this.toString()}, please ensure release exists: ${e.stack || e.message}`,
                "ERR_UPDATER_LATEST_VERSION_NOT_FOUND",
              );
            }
          }
          resolveFiles(e) {
            return o.resolveFiles(e, this.baseUrl);
          }
          toString() {
            const { account: e, product: t, platform: n } = this.configuration;
            return `Keygen (account: ${e}, product: ${t}, platform: ${n}, channel: ${this.channel})`;
          }
        }
        t.KeygenProvider = s;
      },
      7268: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.PrivateGitHubProvider = void 0));
        const r = n(9152),
          i = n(3320),
          o = n(1017),
          s = n(7310),
          a = n(1293),
          l = n(4184),
          c = n(2310);
        class u extends l.BaseGitHubProvider {
          constructor(e, t, n, r) {
            (super(e, "api.github.com", r),
              (this.updater = t),
              (this.token = n));
          }
          createRequestOptions(e, t) {
            const n = super.createRequestOptions(e, t);
            return ((n.redirect = "manual"), n);
          }
          async getLatestVersion() {
            const e = new r.CancellationToken(),
              t = a.getChannelFilename(this.getDefaultChannelName()),
              n = await this.getLatestVersionInfo(e),
              o = n.assets.find((e) => e.name === t);
            if (null == o)
              throw r.newError(
                `Cannot find ${t} in the release ${n.html_url || n.name}`,
                "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND",
              );
            const l = new s.URL(o.url);
            let c;
            try {
              c = i.load(
                await this.httpRequest(
                  l,
                  this.configureHeaders("application/octet-stream"),
                  e,
                ),
              );
            } catch (e) {
              if (e instanceof r.HttpError && 404 === e.statusCode)
                throw r.newError(
                  `Cannot find ${t} in the latest release artifacts (${l}): ${e.stack || e.message}`,
                  "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND",
                );
              throw e;
            }
            return ((c.assets = n.assets), c);
          }
          get fileExtraDownloadHeaders() {
            return this.configureHeaders("application/octet-stream");
          }
          configureHeaders(e) {
            return { accept: e, authorization: `token ${this.token}` };
          }
          async getLatestVersionInfo(e) {
            const t = this.updater.allowPrerelease;
            let n = this.basePath;
            t || (n = `${n}/latest`);
            const i = a.newUrlFromBase(n, this.baseUrl);
            try {
              const n = JSON.parse(
                await this.httpRequest(
                  i,
                  this.configureHeaders("application/vnd.github.v3+json"),
                  e,
                ),
              );
              return t ? n.find((e) => e.prerelease) || n[0] : n;
            } catch (e) {
              throw r.newError(
                `Unable to find latest version on GitHub (${i}), please ensure a production release exists: ${e.stack || e.message}`,
                "ERR_UPDATER_LATEST_VERSION_NOT_FOUND",
              );
            }
          }
          get basePath() {
            return this.computeGithubBasePath(
              `/repos/${this.options.owner}/${this.options.repo}/releases`,
            );
          }
          resolveFiles(e) {
            return c.getFileList(e).map((t) => {
              const n = o.posix.basename(t.url).replace(/ /g, "-"),
                i = e.assets.find((e) => null != e && e.name === n);
              if (null == i)
                throw r.newError(
                  `Cannot find asset "${n}" in: ${JSON.stringify(e.assets, null, 2)}`,
                  "ERR_UPDATER_ASSET_NOT_FOUND",
                );
              return { url: new s.URL(i.url), info: t };
            });
          }
        }
        t.PrivateGitHubProvider = u;
      },
      2310: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.resolveFiles =
            t.getFileList =
            t.parseUpdateInfo =
            t.findFile =
            t.Provider =
              void 0));
        const r = n(9152),
          i = n(3320),
          o = n(1293);
        function s(e) {
          const t = e.files;
          if (null != t && t.length > 0) return t;
          if (null != e.path)
            return [{ url: e.path, sha2: e.sha2, sha512: e.sha512 }];
          throw r.newError(
            `No files provided: ${r.safeStringifyJson(e)}`,
            "ERR_UPDATER_NO_FILES_PROVIDED",
          );
        }
        ((t.Provider = class {
          constructor(e) {
            ((this.runtimeOptions = e),
              (this.requestHeaders = null),
              (this.executor = e.executor));
          }
          get isUseMultipleRangeRequest() {
            return !1 !== this.runtimeOptions.isUseMultipleRangeRequest;
          }
          getChannelFilePrefix() {
            if ("linux" === this.runtimeOptions.platform) {
              const e = process.env.TEST_UPDATER_ARCH || process.arch;
              return "-linux" + ("x64" === e ? "" : `-${e}`);
            }
            return "darwin" === this.runtimeOptions.platform ? "-mac" : "";
          }
          getDefaultChannelName() {
            return this.getCustomChannelName("latest");
          }
          getCustomChannelName(e) {
            return `${e}${this.getChannelFilePrefix()}`;
          }
          get fileExtraDownloadHeaders() {
            return null;
          }
          setRequestHeaders(e) {
            this.requestHeaders = e;
          }
          httpRequest(e, t, n) {
            return this.executor.request(this.createRequestOptions(e, t), n);
          }
          createRequestOptions(e, t) {
            const n = {};
            return (
              null == this.requestHeaders
                ? null != t && (n.headers = t)
                : (n.headers =
                    null == t
                      ? this.requestHeaders
                      : { ...this.requestHeaders, ...t }),
              r.configureRequestUrl(e, n),
              n
            );
          }
        }),
          (t.findFile = function (e, t, n) {
            if (0 === e.length)
              throw r.newError(
                "No files provided",
                "ERR_UPDATER_NO_FILES_PROVIDED",
              );
            const i = e.find((e) =>
              e.url.pathname.toLowerCase().endsWith(`.${t}`),
            );
            return null != i
              ? i
              : null == n
                ? e[0]
                : e.find(
                    (e) =>
                      !n.some((t) =>
                        e.url.pathname.toLowerCase().endsWith(`.${t}`),
                      ),
                  );
          }),
          (t.parseUpdateInfo = function (e, t, n) {
            if (null == e)
              throw r.newError(
                `Cannot parse update info from ${t} in the latest release artifacts (${n}): rawData: null`,
                "ERR_UPDATER_INVALID_UPDATE_INFO",
              );
            let o;
            try {
              o = i.load(e);
            } catch (i) {
              throw r.newError(
                `Cannot parse update info from ${t} in the latest release artifacts (${n}): ${i.stack || i.message}, rawData: ${e}`,
                "ERR_UPDATER_INVALID_UPDATE_INFO",
              );
            }
            return o;
          }),
          (t.getFileList = s),
          (t.resolveFiles = function (e, t, n = (e) => e) {
            const i = s(e).map((e) => {
                if (null == e.sha2 && null == e.sha512)
                  throw r.newError(
                    `Update info doesn't contain nor sha256 neither sha512 checksum: ${r.safeStringifyJson(e)}`,
                    "ERR_UPDATER_NO_CHECKSUM",
                  );
                return { url: o.newUrlFromBase(n(e.url), t), info: e };
              }),
              a = e.packages,
              l = null == a ? null : a[process.arch] || a.ia32;
            return (
              null != l &&
                (i[0].packageInfo = {
                  ...l,
                  path: o.newUrlFromBase(n(l.path), t).href,
                }),
              i
            );
          }));
      },
      1293: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.blockmapFiles =
            t.getChannelFilename =
            t.newUrlFromBase =
            t.newBaseUrl =
              void 0));
        const r = n(7310),
          i = n(1658);
        function o(e, t, n = !1) {
          const i = new r.URL(e, t),
            o = t.search;
          return (
            null != o && 0 !== o.length
              ? (i.search = o)
              : n && (i.search = `noCache=${Date.now().toString(32)}`),
            i
          );
        }
        ((t.newBaseUrl = function (e) {
          const t = new r.URL(e);
          return (t.pathname.endsWith("/") || (t.pathname += "/"), t);
        }),
          (t.newUrlFromBase = o),
          (t.getChannelFilename = function (e) {
            return `${e}.yml`;
          }),
          (t.blockmapFiles = function (e, t, n) {
            const r = o(`${e.pathname}.blockmap`, e);
            return [
              o(`${e.pathname.replace(new RegExp(i(n), "g"), t)}.blockmap`, e),
              r,
            ];
          }));
      },
      6659: (e, t, n) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.verifySignature = void 0));
        const r = n(9152),
          i = n(2081),
          o = n(2037);
        t.verifySignature = function (e, t, n) {
          return new Promise((s) => {
            const a = t.replace(/'/g, "''").replace(/`/g, "``");
            i.execFile(
              "powershell.exe",
              [
                "-NoProfile",
                "-NonInteractive",
                "-InputFormat",
                "None",
                "-Command",
                `Get-AuthenticodeSignature '${a}' | ConvertTo-Json -Compress | ForEach-Object { [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($_)) }`,
              ],
              { timeout: 2e4 },
              (t, a, l) => {
                try {
                  if (null != t || l)
                    return (
                      (function (e, t, n) {
                        if (
                          (function () {
                            const e = o.release();
                            return e.startsWith("6.") && !e.startsWith("6.3");
                          })()
                        )
                          e.warn(
                            `Cannot execute Get-AuthenticodeSignature: ${t || n}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`,
                          );
                        else {
                          try {
                            i.execFileSync(
                              "powershell.exe",
                              [
                                "-NoProfile",
                                "-NonInteractive",
                                "-Command",
                                "ConvertTo-Json test",
                              ],
                              { timeout: 1e4 },
                            );
                          } catch (t) {
                            return void e.warn(
                              `Cannot execute ConvertTo-Json: ${t.message}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`,
                            );
                          }
                          if (null != t) throw t;
                          n &&
                            e.warn(
                              `Cannot execute Get-AuthenticodeSignature, stderr: ${n}. Ignoring signature validation due to unknown stderr.`,
                            );
                        }
                      })(n, t, l),
                      void s(null)
                    );
                  const c = (function (e) {
                    const t = JSON.parse(e);
                    (delete t.PrivateKey,
                      delete t.IsOSBinary,
                      delete t.SignatureType);
                    const n = t.SignerCertificate;
                    return (
                      null != n &&
                        (delete n.Archived,
                        delete n.Extensions,
                        delete n.Handle,
                        delete n.HasPrivateKey,
                        delete n.SubjectName),
                      delete t.Path,
                      t
                    );
                  })(Buffer.from(a, "base64").toString("utf-8"));
                  if (0 === c.Status) {
                    const t = r.parseDn(c.SignerCertificate.Subject).get("CN");
                    if (e.includes(t)) return void s(null);
                  }
                  const u =
                    `publisherNames: ${e.join(" | ")}, raw info: ` +
                    JSON.stringify(
                      c,
                      (e, t) => ("RawData" === e ? void 0 : t),
                      2,
                    );
                  (n.warn(
                    `Sign verification failed, installer signed with incorrect certificate: ${u}`,
                  ),
                    s(u));
                } catch (e) {
                  return (
                    n.warn(
                      `Cannot execute Get-AuthenticodeSignature: ${t}. Ignoring signature validation due to unknown error.`,
                    ),
                    void s(null)
                  );
                }
              },
            );
          });
        };
      },
      3320: (e, t, n) => {
        "use strict";
        var r = n(7990),
          i = n(3150);
        function o(e, t) {
          return function () {
            throw new Error(
              "Function yaml." +
                e +
                " is removed in js-yaml 4. Use yaml." +
                t +
                " instead, which is now safe by default.",
            );
          };
        }
        ((e.exports.Type = n(1364)),
          (e.exports.Schema = n(7657)),
          (e.exports.FAILSAFE_SCHEMA = n(4795)),
          (e.exports.JSON_SCHEMA = n(5966)),
          (e.exports.CORE_SCHEMA = n(9471)),
          (e.exports.DEFAULT_SCHEMA = n(6601)),
          (e.exports.load = r.load),
          (e.exports.loadAll = r.loadAll),
          (e.exports.dump = i.dump),
          (e.exports.YAMLException = n(8425)),
          (e.exports.types = {
            binary: n(3531),
            float: n(5215),
            map: n(945),
            null: n(151),
            pairs: n(6879),
            set: n(4982),
            timestamp: n(2156),
            bool: n(8771),
            int: n(1518),
            merge: n(7452),
            omap: n(1605),
            seq: n(6451),
            str: n(48),
          }),
          (e.exports.safeLoad = o("safeLoad", "load")),
          (e.exports.safeLoadAll = o("safeLoadAll", "loadAll")),
          (e.exports.safeDump = o("safeDump", "dump")));
      },
      8347: (e) => {
        "use strict";
        function t(e) {
          return null == e;
        }
        ((e.exports.isNothing = t),
          (e.exports.isObject = function (e) {
            return "object" == typeof e && null !== e;
          }),
          (e.exports.toArray = function (e) {
            return Array.isArray(e) ? e : t(e) ? [] : [e];
          }),
          (e.exports.repeat = function (e, t) {
            var n,
              r = "";
            for (n = 0; n < t; n += 1) r += e;
            return r;
          }),
          (e.exports.isNegativeZero = function (e) {
            return 0 === e && Number.NEGATIVE_INFINITY === 1 / e;
          }),
          (e.exports.extend = function (e, t) {
            var n, r, i, o;
            if (t)
              for (n = 0, r = (o = Object.keys(t)).length; n < r; n += 1)
                e[(i = o[n])] = t[i];
            return e;
          }));
      },
      3150: (e, t, n) => {
        "use strict";
        var r = n(8347),
          i = n(8425),
          o = n(6601),
          s = Object.prototype.toString,
          a = Object.prototype.hasOwnProperty,
          l = 65279,
          c = {
            0: "\\0",
            7: "\\a",
            8: "\\b",
            9: "\\t",
            10: "\\n",
            11: "\\v",
            12: "\\f",
            13: "\\r",
            27: "\\e",
            34: '\\"',
            92: "\\\\",
            133: "\\N",
            160: "\\_",
            8232: "\\L",
            8233: "\\P",
          },
          u = [
            "y",
            "Y",
            "yes",
            "Yes",
            "YES",
            "on",
            "On",
            "ON",
            "n",
            "N",
            "no",
            "No",
            "NO",
            "off",
            "Off",
            "OFF",
          ],
          d = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
        function h(e) {
          var t, n, o;
          if (((t = e.toString(16).toUpperCase()), e <= 255))
            ((n = "x"), (o = 2));
          else if (e <= 65535) ((n = "u"), (o = 4));
          else {
            if (!(e <= 4294967295))
              throw new i(
                "code point within a string may not be greater than 0xFFFFFFFF",
              );
            ((n = "U"), (o = 8));
          }
          return "\\" + n + r.repeat("0", o - t.length) + t;
        }
        function p(e) {
          ((this.schema = e.schema || o),
            (this.indent = Math.max(1, e.indent || 2)),
            (this.noArrayIndent = e.noArrayIndent || !1),
            (this.skipInvalid = e.skipInvalid || !1),
            (this.flowLevel = r.isNothing(e.flowLevel) ? -1 : e.flowLevel),
            (this.styleMap = (function (e, t) {
              var n, r, i, o, s, l, c;
              if (null === t) return {};
              for (
                n = {}, i = 0, o = (r = Object.keys(t)).length;
                i < o;
                i += 1
              )
                ((s = r[i]),
                  (l = String(t[s])),
                  "!!" === s.slice(0, 2) &&
                    (s = "tag:yaml.org,2002:" + s.slice(2)),
                  (c = e.compiledTypeMap.fallback[s]) &&
                    a.call(c.styleAliases, l) &&
                    (l = c.styleAliases[l]),
                  (n[s] = l));
              return n;
            })(this.schema, e.styles || null)),
            (this.sortKeys = e.sortKeys || !1),
            (this.lineWidth = e.lineWidth || 80),
            (this.noRefs = e.noRefs || !1),
            (this.noCompatMode = e.noCompatMode || !1),
            (this.condenseFlow = e.condenseFlow || !1),
            (this.quotingType = '"' === e.quotingType ? 2 : 1),
            (this.forceQuotes = e.forceQuotes || !1),
            (this.replacer =
              "function" == typeof e.replacer ? e.replacer : null),
            (this.implicitTypes = this.schema.compiledImplicit),
            (this.explicitTypes = this.schema.compiledExplicit),
            (this.tag = null),
            (this.result = ""),
            (this.duplicates = []),
            (this.usedDuplicates = null));
        }
        function f(e, t) {
          for (
            var n, i = r.repeat(" ", t), o = 0, s = -1, a = "", l = e.length;
            o < l;
          )
            (-1 === (s = e.indexOf("\n", o))
              ? ((n = e.slice(o)), (o = l))
              : ((n = e.slice(o, s + 1)), (o = s + 1)),
              n.length && "\n" !== n && (a += i),
              (a += n));
          return a;
        }
        function m(e, t) {
          return "\n" + r.repeat(" ", e.indent * t);
        }
        function g(e) {
          return 32 === e || 9 === e;
        }
        function w(e) {
          return (
            (32 <= e && e <= 126) ||
            (161 <= e && e <= 55295 && 8232 !== e && 8233 !== e) ||
            (57344 <= e && e <= 65533 && e !== l) ||
            (65536 <= e && e <= 1114111)
          );
        }
        function b(e) {
          return w(e) && e !== l && 13 !== e && 10 !== e;
        }
        function y(e, t, n) {
          var r = b(e),
            i = r && !g(e);
          return (
            ((n
              ? r
              : r &&
                44 !== e &&
                91 !== e &&
                93 !== e &&
                123 !== e &&
                125 !== e) &&
              35 !== e &&
              !(58 === t && !i)) ||
            (b(t) && !g(t) && 35 === e) ||
            (58 === t && i)
          );
        }
        function v(e, t) {
          var n,
            r = e.charCodeAt(t);
          return r >= 55296 &&
            r <= 56319 &&
            t + 1 < e.length &&
            (n = e.charCodeAt(t + 1)) >= 56320 &&
            n <= 57343
            ? 1024 * (r - 55296) + n - 56320 + 65536
            : r;
        }
        function E(e) {
          return /^\n* /.test(e);
        }
        function C(e, t, n, r, o) {
          e.dump = (function () {
            if (0 === t.length) return 2 === e.quotingType ? '""' : "''";
            if (!e.noCompatMode && (-1 !== u.indexOf(t) || d.test(t)))
              return 2 === e.quotingType ? '"' + t + '"' : "'" + t + "'";
            var s = e.indent * Math.max(1, n),
              a =
                -1 === e.lineWidth
                  ? -1
                  : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s),
              p = r || (e.flowLevel > -1 && n >= e.flowLevel);
            switch (
              (function (e, t, n, r, i, o, s, a) {
                var c,
                  u,
                  d = 0,
                  h = null,
                  p = !1,
                  f = !1,
                  m = -1 !== r,
                  b = -1,
                  C =
                    w((u = v(e, 0))) &&
                    u !== l &&
                    !g(u) &&
                    45 !== u &&
                    63 !== u &&
                    58 !== u &&
                    44 !== u &&
                    91 !== u &&
                    93 !== u &&
                    123 !== u &&
                    125 !== u &&
                    35 !== u &&
                    38 !== u &&
                    42 !== u &&
                    33 !== u &&
                    124 !== u &&
                    61 !== u &&
                    62 !== u &&
                    39 !== u &&
                    34 !== u &&
                    37 !== u &&
                    64 !== u &&
                    96 !== u &&
                    (function (e) {
                      return !g(e) && 58 !== e;
                    })(v(e, e.length - 1));
                if (t || s)
                  for (c = 0; c < e.length; d >= 65536 ? (c += 2) : c++) {
                    if (!w((d = v(e, c)))) return 5;
                    ((C = C && y(d, h, a)), (h = d));
                  }
                else {
                  for (c = 0; c < e.length; d >= 65536 ? (c += 2) : c++) {
                    if (10 === (d = v(e, c)))
                      ((p = !0),
                        m &&
                          ((f = f || (c - b - 1 > r && " " !== e[b + 1])),
                          (b = c)));
                    else if (!w(d)) return 5;
                    ((C = C && y(d, h, a)), (h = d));
                  }
                  f = f || (m && c - b - 1 > r && " " !== e[b + 1]);
                }
                return p || f
                  ? n > 9 && E(e)
                    ? 5
                    : s
                      ? 2 === o
                        ? 5
                        : 2
                      : f
                        ? 4
                        : 3
                  : !C || s || i(e)
                    ? 2 === o
                      ? 5
                      : 2
                    : 1;
              })(
                t,
                p,
                e.indent,
                a,
                function (t) {
                  return (function (e, t) {
                    var n, r;
                    for (n = 0, r = e.implicitTypes.length; n < r; n += 1)
                      if (e.implicitTypes[n].resolve(t)) return !0;
                    return !1;
                  })(e, t);
                },
                e.quotingType,
                e.forceQuotes && !r,
                o,
              )
            ) {
              case 1:
                return t;
              case 2:
                return "'" + t.replace(/'/g, "''") + "'";
              case 3:
                return "|" + _(t, e.indent) + A(f(t, s));
              case 4:
                return (
                  ">" +
                  _(t, e.indent) +
                  A(
                    f(
                      (function (e, t) {
                        for (
                          var n,
                            r,
                            i,
                            o = /(\n+)([^\n]*)/g,
                            s =
                              ((i =
                                -1 !== (i = e.indexOf("\n")) ? i : e.length),
                              (o.lastIndex = i),
                              T(e.slice(0, i), t)),
                            a = "\n" === e[0] || " " === e[0];
                          (r = o.exec(e));
                        ) {
                          var l = r[1],
                            c = r[2];
                          ((n = " " === c[0]),
                            (s +=
                              l + (a || n || "" === c ? "" : "\n") + T(c, t)),
                            (a = n));
                        }
                        return s;
                      })(t, a),
                      s,
                    ),
                  )
                );
              case 5:
                return (
                  '"' +
                  (function (e) {
                    for (
                      var t, n = "", r = 0, i = 0;
                      i < e.length;
                      r >= 65536 ? (i += 2) : i++
                    )
                      ((r = v(e, i)),
                        !(t = c[r]) && w(r)
                          ? ((n += e[i]), r >= 65536 && (n += e[i + 1]))
                          : (n += t || h(r)));
                    return n;
                  })(t) +
                  '"'
                );
              default:
                throw new i("impossible error: invalid scalar style");
            }
          })();
        }
        function _(e, t) {
          var n = E(e) ? String(t) : "",
            r = "\n" === e[e.length - 1];
          return (
            n +
            (!r || ("\n" !== e[e.length - 2] && "\n" !== e)
              ? r
                ? ""
                : "-"
              : "+") +
            "\n"
          );
        }
        function A(e) {
          return "\n" === e[e.length - 1] ? e.slice(0, -1) : e;
        }
        function T(e, t) {
          if ("" === e || " " === e[0]) return e;
          for (
            var n, r, i = / [^ ]/g, o = 0, s = 0, a = 0, l = "";
            (n = i.exec(e));
          )
            ((a = n.index) - o > t &&
              ((r = s > o ? s : a), (l += "\n" + e.slice(o, r)), (o = r + 1)),
              (s = a));
          return (
            (l += "\n"),
            e.length - o > t && s > o
              ? (l += e.slice(o, s) + "\n" + e.slice(s + 1))
              : (l += e.slice(o)),
            l.slice(1)
          );
        }
        function I(e, t, n, r) {
          var i,
            o,
            s,
            a = "",
            l = e.tag;
          for (i = 0, o = n.length; i < o; i += 1)
            ((s = n[i]),
              e.replacer && (s = e.replacer.call(n, String(i), s)),
              (O(e, t + 1, s, !0, !0, !1, !0) ||
                (void 0 === s && O(e, t + 1, null, !0, !0, !1, !0))) &&
                ((r && "" === a) || (a += m(e, t)),
                e.dump && 10 === e.dump.charCodeAt(0)
                  ? (a += "-")
                  : (a += "- "),
                (a += e.dump)));
          ((e.tag = l), (e.dump = a || "[]"));
        }
        function k(e, t, n) {
          var r, o, l, c, u, d;
          for (
            l = 0, c = (o = n ? e.explicitTypes : e.implicitTypes).length;
            l < c;
            l += 1
          )
            if (
              ((u = o[l]).instanceOf || u.predicate) &&
              (!u.instanceOf ||
                ("object" == typeof t && t instanceof u.instanceOf)) &&
              (!u.predicate || u.predicate(t))
            ) {
              if (
                (n
                  ? u.multi && u.representName
                    ? (e.tag = u.representName(t))
                    : (e.tag = u.tag)
                  : (e.tag = "?"),
                u.represent)
              ) {
                if (
                  ((d = e.styleMap[u.tag] || u.defaultStyle),
                  "[object Function]" === s.call(u.represent))
                )
                  r = u.represent(t, d);
                else {
                  if (!a.call(u.represent, d))
                    throw new i(
                      "!<" +
                        u.tag +
                        '> tag resolver accepts not "' +
                        d +
                        '" style',
                    );
                  r = u.represent[d](t, d);
                }
                e.dump = r;
              }
              return !0;
            }
          return !1;
        }
        function O(e, t, n, r, o, a, l) {
          ((e.tag = null), (e.dump = n), k(e, n, !1) || k(e, n, !0));
          var c,
            u = s.call(e.dump),
            d = r;
          r && (r = e.flowLevel < 0 || e.flowLevel > t);
          var h,
            p,
            f = "[object Object]" === u || "[object Array]" === u;
          if (
            (f && (p = -1 !== (h = e.duplicates.indexOf(n))),
            ((null !== e.tag && "?" !== e.tag) ||
              p ||
              (2 !== e.indent && t > 0)) &&
              (o = !1),
            p && e.usedDuplicates[h])
          )
            e.dump = "*ref_" + h;
          else {
            if (
              (f && p && !e.usedDuplicates[h] && (e.usedDuplicates[h] = !0),
              "[object Object]" === u)
            )
              r && 0 !== Object.keys(e.dump).length
                ? ((function (e, t, n, r) {
                    var o,
                      s,
                      a,
                      l,
                      c,
                      u,
                      d = "",
                      h = e.tag,
                      p = Object.keys(n);
                    if (!0 === e.sortKeys) p.sort();
                    else if ("function" == typeof e.sortKeys)
                      p.sort(e.sortKeys);
                    else if (e.sortKeys)
                      throw new i("sortKeys must be a boolean or a function");
                    for (o = 0, s = p.length; o < s; o += 1)
                      ((u = ""),
                        (r && "" === d) || (u += m(e, t)),
                        (l = n[(a = p[o])]),
                        e.replacer && (l = e.replacer.call(n, a, l)),
                        O(e, t + 1, a, !0, !0, !0) &&
                          ((c =
                            (null !== e.tag && "?" !== e.tag) ||
                            (e.dump && e.dump.length > 1024)) &&
                            (e.dump && 10 === e.dump.charCodeAt(0)
                              ? (u += "?")
                              : (u += "? ")),
                          (u += e.dump),
                          c && (u += m(e, t)),
                          O(e, t + 1, l, !0, c) &&
                            (e.dump && 10 === e.dump.charCodeAt(0)
                              ? (u += ":")
                              : (u += ": "),
                            (d += u += e.dump))));
                    ((e.tag = h), (e.dump = d || "{}"));
                  })(e, t, e.dump, o),
                  p && (e.dump = "&ref_" + h + e.dump))
                : ((function (e, t, n) {
                    var r,
                      i,
                      o,
                      s,
                      a,
                      l = "",
                      c = e.tag,
                      u = Object.keys(n);
                    for (r = 0, i = u.length; r < i; r += 1)
                      ((a = ""),
                        "" !== l && (a += ", "),
                        e.condenseFlow && (a += '"'),
                        (s = n[(o = u[r])]),
                        e.replacer && (s = e.replacer.call(n, o, s)),
                        O(e, t, o, !1, !1) &&
                          (e.dump.length > 1024 && (a += "? "),
                          (a +=
                            e.dump +
                            (e.condenseFlow ? '"' : "") +
                            ":" +
                            (e.condenseFlow ? "" : " ")),
                          O(e, t, s, !1, !1) && (l += a += e.dump)));
                    ((e.tag = c), (e.dump = "{" + l + "}"));
                  })(e, t, e.dump),
                  p && (e.dump = "&ref_" + h + " " + e.dump));
            else if ("[object Array]" === u)
              r && 0 !== e.dump.length
                ? (e.noArrayIndent && !l && t > 0
                    ? I(e, t - 1, e.dump, o)
                    : I(e, t, e.dump, o),
                  p && (e.dump = "&ref_" + h + e.dump))
                : ((function (e, t, n) {
                    var r,
                      i,
                      o,
                      s = "",
                      a = e.tag;
                    for (r = 0, i = n.length; r < i; r += 1)
                      ((o = n[r]),
                        e.replacer && (o = e.replacer.call(n, String(r), o)),
                        (O(e, t, o, !1, !1) ||
                          (void 0 === o && O(e, t, null, !1, !1))) &&
                          ("" !== s && (s += "," + (e.condenseFlow ? "" : " ")),
                          (s += e.dump)));
                    ((e.tag = a), (e.dump = "[" + s + "]"));
                  })(e, t, e.dump),
                  p && (e.dump = "&ref_" + h + " " + e.dump));
            else {
              if ("[object String]" !== u) {
                if ("[object Undefined]" === u) return !1;
                if (e.skipInvalid) return !1;
                throw new i("unacceptable kind of an object to dump " + u);
              }
              "?" !== e.tag && C(e, e.dump, t, a, d);
            }
            null !== e.tag &&
              "?" !== e.tag &&
              ((c = encodeURI(
                "!" === e.tag[0] ? e.tag.slice(1) : e.tag,
              ).replace(/!/g, "%21")),
              (c =
                "!" === e.tag[0]
                  ? "!" + c
                  : "tag:yaml.org,2002:" === c.slice(0, 18)
                    ? "!!" + c.slice(18)
                    : "!<" + c + ">"),
              (e.dump = c + " " + e.dump));
          }
          return !0;
        }
        function R(e, t) {
          var n,
            r,
            i = [],
            o = [];
          for (S(e, i, o), n = 0, r = o.length; n < r; n += 1)
            t.duplicates.push(i[o[n]]);
          t.usedDuplicates = new Array(r);
        }
        function S(e, t, n) {
          var r, i, o;
          if (null !== e && "object" == typeof e)
            if (-1 !== (i = t.indexOf(e))) -1 === n.indexOf(i) && n.push(i);
            else if ((t.push(e), Array.isArray(e)))
              for (i = 0, o = e.length; i < o; i += 1) S(e[i], t, n);
            else
              for (i = 0, o = (r = Object.keys(e)).length; i < o; i += 1)
                S(e[r[i]], t, n);
        }
        e.exports.dump = function (e, t) {
          var n = new p((t = t || {}));
          n.noRefs || R(e, n);
          var r = e;
          return (
            n.replacer && (r = n.replacer.call({ "": r }, "", r)),
            O(n, 0, r, !0, !0) ? n.dump + "\n" : ""
          );
        };
      },
      8425: (e) => {
        "use strict";
        function t(e, t) {
          var n = "",
            r = e.reason || "(unknown reason)";
          return e.mark
            ? (e.mark.name && (n += 'in "' + e.mark.name + '" '),
              (n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")"),
              !t && e.mark.snippet && (n += "\n\n" + e.mark.snippet),
              r + " " + n)
            : r;
        }
        function n(e, n) {
          (Error.call(this),
            (this.name = "YAMLException"),
            (this.reason = e),
            (this.mark = n),
            (this.message = t(this, !1)),
            Error.captureStackTrace
              ? Error.captureStackTrace(this, this.constructor)
              : (this.stack = new Error().stack || ""));
        }
        ((n.prototype = Object.create(Error.prototype)),
          (n.prototype.constructor = n),
          (n.prototype.toString = function (e) {
            return this.name + ": " + t(this, e);
          }),
          (e.exports = n));
      },
      7990: (e, t, n) => {
        "use strict";
        var r = n(8347),
          i = n(8425),
          o = n(192),
          s = n(6601),
          a = Object.prototype.hasOwnProperty,
          l =
            /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
          c = /[\x85\u2028\u2029]/,
          u = /[,\[\]\{\}]/,
          d = /^(?:!|!!|![a-z\-]+!)$/i,
          h =
            /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
        function p(e) {
          return Object.prototype.toString.call(e);
        }
        function f(e) {
          return 10 === e || 13 === e;
        }
        function m(e) {
          return 9 === e || 32 === e;
        }
        function g(e) {
          return 9 === e || 32 === e || 10 === e || 13 === e;
        }
        function w(e) {
          return 44 === e || 91 === e || 93 === e || 123 === e || 125 === e;
        }
        function b(e) {
          var t;
          return 48 <= e && e <= 57
            ? e - 48
            : 97 <= (t = 32 | e) && t <= 102
              ? t - 97 + 10
              : -1;
        }
        function y(e) {
          return 48 === e
            ? "\0"
            : 97 === e
              ? ""
              : 98 === e
                ? "\b"
                : 116 === e || 9 === e
                  ? "\t"
                  : 110 === e
                    ? "\n"
                    : 118 === e
                      ? "\v"
                      : 102 === e
                        ? "\f"
                        : 114 === e
                          ? "\r"
                          : 101 === e
                            ? ""
                            : 32 === e
                              ? " "
                              : 34 === e
                                ? '"'
                                : 47 === e
                                  ? "/"
                                  : 92 === e
                                    ? "\\"
                                    : 78 === e
                                      ? ""
                                      : 95 === e
                                        ? " "
                                        : 76 === e
                                          ? "\u2028"
                                          : 80 === e
                                            ? "\u2029"
                                            : "";
        }
        function v(e) {
          return e <= 65535
            ? String.fromCharCode(e)
            : String.fromCharCode(
                55296 + ((e - 65536) >> 10),
                56320 + ((e - 65536) & 1023),
              );
        }
        for (var E = new Array(256), C = new Array(256), _ = 0; _ < 256; _++)
          ((E[_] = y(_) ? 1 : 0), (C[_] = y(_)));
        function A(e, t) {
          ((this.input = e),
            (this.filename = t.filename || null),
            (this.schema = t.schema || s),
            (this.onWarning = t.onWarning || null),
            (this.legacy = t.legacy || !1),
            (this.json = t.json || !1),
            (this.listener = t.listener || null),
            (this.implicitTypes = this.schema.compiledImplicit),
            (this.typeMap = this.schema.compiledTypeMap),
            (this.length = e.length),
            (this.position = 0),
            (this.line = 0),
            (this.lineStart = 0),
            (this.lineIndent = 0),
            (this.firstTabInLine = -1),
            (this.documents = []));
        }
        function T(e, t) {
          var n = {
            name: e.filename,
            buffer: e.input.slice(0, -1),
            position: e.position,
            line: e.line,
            column: e.position - e.lineStart,
          };
          return ((n.snippet = o(n)), new i(t, n));
        }
        function I(e, t) {
          throw T(e, t);
        }
        function k(e, t) {
          e.onWarning && e.onWarning.call(null, T(e, t));
        }
        var O = {
          YAML: function (e, t, n) {
            var r, i, o;
            (null !== e.version && I(e, "duplication of %YAML directive"),
              1 !== n.length &&
                I(e, "YAML directive accepts exactly one argument"),
              null === (r = /^([0-9]+)\.([0-9]+)$/.exec(n[0])) &&
                I(e, "ill-formed argument of the YAML directive"),
              (i = parseInt(r[1], 10)),
              (o = parseInt(r[2], 10)),
              1 !== i && I(e, "unacceptable YAML version of the document"),
              (e.version = n[0]),
              (e.checkLineBreaks = o < 2),
              1 !== o &&
                2 !== o &&
                k(e, "unsupported YAML version of the document"));
          },
          TAG: function (e, t, n) {
            var r, i;
            (2 !== n.length &&
              I(e, "TAG directive accepts exactly two arguments"),
              (r = n[0]),
              (i = n[1]),
              d.test(r) ||
                I(
                  e,
                  "ill-formed tag handle (first argument) of the TAG directive",
                ),
              a.call(e.tagMap, r) &&
                I(
                  e,
                  'there is a previously declared suffix for "' +
                    r +
                    '" tag handle',
                ),
              h.test(i) ||
                I(
                  e,
                  "ill-formed tag prefix (second argument) of the TAG directive",
                ));
            try {
              i = decodeURIComponent(i);
            } catch (t) {
              I(e, "tag prefix is malformed: " + i);
            }
            e.tagMap[r] = i;
          },
        };
        function R(e, t, n, r) {
          var i, o, s, a;
          if (t < n) {
            if (((a = e.input.slice(t, n)), r))
              for (i = 0, o = a.length; i < o; i += 1)
                9 === (s = a.charCodeAt(i)) ||
                  (32 <= s && s <= 1114111) ||
                  I(e, "expected valid JSON character");
            else
              l.test(a) && I(e, "the stream contains non-printable characters");
            e.result += a;
          }
        }
        function S(e, t, n, i) {
          var o, s, l, c;
          for (
            r.isObject(n) ||
              I(
                e,
                "cannot merge mappings; the provided source object is unacceptable",
              ),
              l = 0,
              c = (o = Object.keys(n)).length;
            l < c;
            l += 1
          )
            ((s = o[l]), a.call(t, s) || ((t[s] = n[s]), (i[s] = !0)));
        }
        function M(e, t, n, r, i, o, s, l, c) {
          var u, d;
          if (Array.isArray(i))
            for (
              u = 0, d = (i = Array.prototype.slice.call(i)).length;
              u < d;
              u += 1
            )
              (Array.isArray(i[u]) &&
                I(e, "nested arrays are not supported inside keys"),
                "object" == typeof i &&
                  "[object Object]" === p(i[u]) &&
                  (i[u] = "[object Object]"));
          if (
            ("object" == typeof i &&
              "[object Object]" === p(i) &&
              (i = "[object Object]"),
            (i = String(i)),
            null === t && (t = {}),
            "tag:yaml.org,2002:merge" === r)
          )
            if (Array.isArray(o))
              for (u = 0, d = o.length; u < d; u += 1) S(e, t, o[u], n);
            else S(e, t, o, n);
          else
            (e.json ||
              a.call(n, i) ||
              !a.call(t, i) ||
              ((e.line = s || e.line),
              (e.lineStart = l || e.lineStart),
              (e.position = c || e.position),
              I(e, "duplicated mapping key")),
              "__proto__" === i
                ? Object.defineProperty(t, i, {
                    configurable: !0,
                    enumerable: !0,
                    writable: !0,
                    value: o,
                  })
                : (t[i] = o),
              delete n[i]);
          return t;
        }
        function x(e) {
          var t;
          (10 === (t = e.input.charCodeAt(e.position))
            ? e.position++
            : 13 === t
              ? (e.position++,
                10 === e.input.charCodeAt(e.position) && e.position++)
              : I(e, "a line break is expected"),
            (e.line += 1),
            (e.lineStart = e.position),
            (e.firstTabInLine = -1));
        }
        function P(e, t, n) {
          for (var r = 0, i = e.input.charCodeAt(e.position); 0 !== i; ) {
            for (; m(i); )
              (9 === i &&
                -1 === e.firstTabInLine &&
                (e.firstTabInLine = e.position),
                (i = e.input.charCodeAt(++e.position)));
            if (t && 35 === i)
              do {
                i = e.input.charCodeAt(++e.position);
              } while (10 !== i && 13 !== i && 0 !== i);
            if (!f(i)) break;
            for (
              x(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0;
              32 === i;
            )
              (e.lineIndent++, (i = e.input.charCodeAt(++e.position)));
          }
          return (
            -1 !== n &&
              0 !== r &&
              e.lineIndent < n &&
              k(e, "deficient indentation"),
            r
          );
        }
        function D(e) {
          var t,
            n = e.position;
          return !(
            (45 !== (t = e.input.charCodeAt(n)) && 46 !== t) ||
            t !== e.input.charCodeAt(n + 1) ||
            t !== e.input.charCodeAt(n + 2) ||
            ((n += 3), 0 !== (t = e.input.charCodeAt(n)) && !g(t))
          );
        }
        function N(e, t) {
          1 === t
            ? (e.result += " ")
            : t > 1 && (e.result += r.repeat("\n", t - 1));
        }
        function F(e, t) {
          var n,
            r,
            i = e.tag,
            o = e.anchor,
            s = [],
            a = !1;
          if (-1 !== e.firstTabInLine) return !1;
          for (
            null !== e.anchor && (e.anchorMap[e.anchor] = s),
              r = e.input.charCodeAt(e.position);
            0 !== r &&
            (-1 !== e.firstTabInLine &&
              ((e.position = e.firstTabInLine),
              I(e, "tab characters must not be used in indentation")),
            45 === r) &&
            g(e.input.charCodeAt(e.position + 1));
          )
            if (((a = !0), e.position++, P(e, !0, -1) && e.lineIndent <= t))
              (s.push(null), (r = e.input.charCodeAt(e.position)));
            else if (
              ((n = e.line),
              L(e, t, 3, !1, !0),
              s.push(e.result),
              P(e, !0, -1),
              (r = e.input.charCodeAt(e.position)),
              (e.line === n || e.lineIndent > t) && 0 !== r)
            )
              I(e, "bad indentation of a sequence entry");
            else if (e.lineIndent < t) break;
          return (
            !!a &&
            ((e.tag = i),
            (e.anchor = o),
            (e.kind = "sequence"),
            (e.result = s),
            !0)
          );
        }
        function U(e) {
          var t,
            n,
            r,
            i,
            o = !1,
            s = !1;
          if (33 !== (i = e.input.charCodeAt(e.position))) return !1;
          if (
            (null !== e.tag && I(e, "duplication of a tag property"),
            60 === (i = e.input.charCodeAt(++e.position))
              ? ((o = !0), (i = e.input.charCodeAt(++e.position)))
              : 33 === i
                ? ((s = !0), (n = "!!"), (i = e.input.charCodeAt(++e.position)))
                : (n = "!"),
            (t = e.position),
            o)
          ) {
            do {
              i = e.input.charCodeAt(++e.position);
            } while (0 !== i && 62 !== i);
            e.position < e.length
              ? ((r = e.input.slice(t, e.position)),
                (i = e.input.charCodeAt(++e.position)))
              : I(e, "unexpected end of the stream within a verbatim tag");
          } else {
            for (; 0 !== i && !g(i); )
              (33 === i &&
                (s
                  ? I(e, "tag suffix cannot contain exclamation marks")
                  : ((n = e.input.slice(t - 1, e.position + 1)),
                    d.test(n) ||
                      I(e, "named tag handle cannot contain such characters"),
                    (s = !0),
                    (t = e.position + 1))),
                (i = e.input.charCodeAt(++e.position)));
            ((r = e.input.slice(t, e.position)),
              u.test(r) &&
                I(e, "tag suffix cannot contain flow indicator characters"));
          }
          r &&
            !h.test(r) &&
            I(e, "tag name cannot contain such characters: " + r);
          try {
            r = decodeURIComponent(r);
          } catch (t) {
            I(e, "tag name is malformed: " + r);
          }
          return (
            o
              ? (e.tag = r)
              : a.call(e.tagMap, n)
                ? (e.tag = e.tagMap[n] + r)
                : "!" === n
                  ? (e.tag = "!" + r)
                  : "!!" === n
                    ? (e.tag = "tag:yaml.org,2002:" + r)
                    : I(e, 'undeclared tag handle "' + n + '"'),
            !0
          );
        }
        function $(e) {
          var t, n;
          if (38 !== (n = e.input.charCodeAt(e.position))) return !1;
          for (
            null !== e.anchor && I(e, "duplication of an anchor property"),
              n = e.input.charCodeAt(++e.position),
              t = e.position;
            0 !== n && !g(n) && !w(n);
          )
            n = e.input.charCodeAt(++e.position);
          return (
            e.position === t &&
              I(
                e,
                "name of an anchor node must contain at least one character",
              ),
            (e.anchor = e.input.slice(t, e.position)),
            !0
          );
        }
        function L(e, t, n, i, o) {
          var s,
            l,
            c,
            u,
            d,
            h,
            p,
            y,
            _,
            A = 1,
            T = !1,
            k = !1;
          if (
            (null !== e.listener && e.listener("open", e),
            (e.tag = null),
            (e.anchor = null),
            (e.kind = null),
            (e.result = null),
            (s = l = c = 4 === n || 3 === n),
            i &&
              P(e, !0, -1) &&
              ((T = !0),
              e.lineIndent > t
                ? (A = 1)
                : e.lineIndent === t
                  ? (A = 0)
                  : e.lineIndent < t && (A = -1)),
            1 === A)
          )
            for (; U(e) || $(e); )
              P(e, !0, -1)
                ? ((T = !0),
                  (c = s),
                  e.lineIndent > t
                    ? (A = 1)
                    : e.lineIndent === t
                      ? (A = 0)
                      : e.lineIndent < t && (A = -1))
                : (c = !1);
          if (
            (c && (c = T || o),
            (1 !== A && 4 !== n) ||
              ((y = 1 === n || 2 === n ? t : t + 1),
              (_ = e.position - e.lineStart),
              1 === A
                ? (c &&
                    (F(e, _) ||
                      (function (e, t, n) {
                        var r,
                          i,
                          o,
                          s,
                          a,
                          l,
                          c,
                          u = e.tag,
                          d = e.anchor,
                          h = {},
                          p = Object.create(null),
                          f = null,
                          w = null,
                          b = null,
                          y = !1,
                          v = !1;
                        if (-1 !== e.firstTabInLine) return !1;
                        for (
                          null !== e.anchor && (e.anchorMap[e.anchor] = h),
                            c = e.input.charCodeAt(e.position);
                          0 !== c;
                        ) {
                          if (
                            (y ||
                              -1 === e.firstTabInLine ||
                              ((e.position = e.firstTabInLine),
                              I(
                                e,
                                "tab characters must not be used in indentation",
                              )),
                            (r = e.input.charCodeAt(e.position + 1)),
                            (o = e.line),
                            (63 !== c && 58 !== c) || !g(r))
                          ) {
                            if (
                              ((s = e.line),
                              (a = e.lineStart),
                              (l = e.position),
                              !L(e, n, 2, !1, !0))
                            )
                              break;
                            if (e.line === o) {
                              for (c = e.input.charCodeAt(e.position); m(c); )
                                c = e.input.charCodeAt(++e.position);
                              if (58 === c)
                                (g((c = e.input.charCodeAt(++e.position))) ||
                                  I(
                                    e,
                                    "a whitespace character is expected after the key-value separator within a block mapping",
                                  ),
                                  y &&
                                    (M(e, h, p, f, w, null, s, a, l),
                                    (f = w = b = null)),
                                  (v = !0),
                                  (y = !1),
                                  (i = !1),
                                  (f = e.tag),
                                  (w = e.result));
                              else {
                                if (!v)
                                  return ((e.tag = u), (e.anchor = d), !0);
                                I(
                                  e,
                                  "can not read an implicit mapping pair; a colon is missed",
                                );
                              }
                            } else {
                              if (!v) return ((e.tag = u), (e.anchor = d), !0);
                              I(
                                e,
                                "can not read a block mapping entry; a multiline key may not be an implicit key",
                              );
                            }
                          } else
                            (63 === c
                              ? (y &&
                                  (M(e, h, p, f, w, null, s, a, l),
                                  (f = w = b = null)),
                                (v = !0),
                                (y = !0),
                                (i = !0))
                              : y
                                ? ((y = !1), (i = !0))
                                : I(
                                    e,
                                    "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line",
                                  ),
                              (e.position += 1),
                              (c = r));
                          if (
                            ((e.line === o || e.lineIndent > t) &&
                              (y &&
                                ((s = e.line),
                                (a = e.lineStart),
                                (l = e.position)),
                              L(e, t, 4, !0, i) &&
                                (y ? (w = e.result) : (b = e.result)),
                              y ||
                                (M(e, h, p, f, w, b, s, a, l),
                                (f = w = b = null)),
                              P(e, !0, -1),
                              (c = e.input.charCodeAt(e.position))),
                            (e.line === o || e.lineIndent > t) && 0 !== c)
                          )
                            I(e, "bad indentation of a mapping entry");
                          else if (e.lineIndent < t) break;
                        }
                        return (
                          y && M(e, h, p, f, w, null, s, a, l),
                          v &&
                            ((e.tag = u),
                            (e.anchor = d),
                            (e.kind = "mapping"),
                            (e.result = h)),
                          v
                        );
                      })(e, _, y))) ||
                  (function (e, t) {
                    var n,
                      r,
                      i,
                      o,
                      s,
                      a,
                      l,
                      c,
                      u,
                      d,
                      h,
                      p,
                      f = !0,
                      m = e.tag,
                      w = e.anchor,
                      b = Object.create(null);
                    if (91 === (p = e.input.charCodeAt(e.position)))
                      ((s = 93), (c = !1), (o = []));
                    else {
                      if (123 !== p) return !1;
                      ((s = 125), (c = !0), (o = {}));
                    }
                    for (
                      null !== e.anchor && (e.anchorMap[e.anchor] = o),
                        p = e.input.charCodeAt(++e.position);
                      0 !== p;
                    ) {
                      if (
                        (P(e, !0, t),
                        (p = e.input.charCodeAt(e.position)) === s)
                      )
                        return (
                          e.position++,
                          (e.tag = m),
                          (e.anchor = w),
                          (e.kind = c ? "mapping" : "sequence"),
                          (e.result = o),
                          !0
                        );
                      (f
                        ? 44 === p &&
                          I(e, "expected the node content, but found ','")
                        : I(e, "missed comma between flow collection entries"),
                        (h = null),
                        (a = l = !1),
                        63 === p &&
                          g(e.input.charCodeAt(e.position + 1)) &&
                          ((a = l = !0), e.position++, P(e, !0, t)),
                        (n = e.line),
                        (r = e.lineStart),
                        (i = e.position),
                        L(e, t, 1, !1, !0),
                        (d = e.tag),
                        (u = e.result),
                        P(e, !0, t),
                        (p = e.input.charCodeAt(e.position)),
                        (!l && e.line !== n) ||
                          58 !== p ||
                          ((a = !0),
                          (p = e.input.charCodeAt(++e.position)),
                          P(e, !0, t),
                          L(e, t, 1, !1, !0),
                          (h = e.result)),
                        c
                          ? M(e, o, b, d, u, h, n, r, i)
                          : a
                            ? o.push(M(e, null, b, d, u, h, n, r, i))
                            : o.push(u),
                        P(e, !0, t),
                        44 === (p = e.input.charCodeAt(e.position))
                          ? ((f = !0), (p = e.input.charCodeAt(++e.position)))
                          : (f = !1));
                    }
                    I(
                      e,
                      "unexpected end of the stream within a flow collection",
                    );
                  })(e, y)
                  ? (k = !0)
                  : ((l &&
                      (function (e, t) {
                        var n,
                          i,
                          o,
                          s,
                          a,
                          l = 1,
                          c = !1,
                          u = !1,
                          d = t,
                          h = 0,
                          p = !1;
                        if (124 === (s = e.input.charCodeAt(e.position)))
                          i = !1;
                        else {
                          if (62 !== s) return !1;
                          i = !0;
                        }
                        for (e.kind = "scalar", e.result = ""; 0 !== s; )
                          if (
                            43 === (s = e.input.charCodeAt(++e.position)) ||
                            45 === s
                          )
                            1 === l
                              ? (l = 43 === s ? 3 : 2)
                              : I(e, "repeat of a chomping mode identifier");
                          else {
                            if (
                              !(
                                (o = 48 <= (a = s) && a <= 57 ? a - 48 : -1) >=
                                0
                              )
                            )
                              break;
                            0 === o
                              ? I(
                                  e,
                                  "bad explicit indentation width of a block scalar; it cannot be less than one",
                                )
                              : u
                                ? I(
                                    e,
                                    "repeat of an indentation width identifier",
                                  )
                                : ((d = t + o - 1), (u = !0));
                          }
                        if (m(s)) {
                          do {
                            s = e.input.charCodeAt(++e.position);
                          } while (m(s));
                          if (35 === s)
                            do {
                              s = e.input.charCodeAt(++e.position);
                            } while (!f(s) && 0 !== s);
                        }
                        for (; 0 !== s; ) {
                          for (
                            x(e),
                              e.lineIndent = 0,
                              s = e.input.charCodeAt(e.position);
                            (!u || e.lineIndent < d) && 32 === s;
                          )
                            (e.lineIndent++,
                              (s = e.input.charCodeAt(++e.position)));
                          if (
                            (!u && e.lineIndent > d && (d = e.lineIndent), f(s))
                          )
                            h++;
                          else {
                            if (e.lineIndent < d) {
                              3 === l
                                ? (e.result += r.repeat("\n", c ? 1 + h : h))
                                : 1 === l && c && (e.result += "\n");
                              break;
                            }
                            for (
                              i
                                ? m(s)
                                  ? ((p = !0),
                                    (e.result += r.repeat("\n", c ? 1 + h : h)))
                                  : p
                                    ? ((p = !1),
                                      (e.result += r.repeat("\n", h + 1)))
                                    : 0 === h
                                      ? c && (e.result += " ")
                                      : (e.result += r.repeat("\n", h))
                                : (e.result += r.repeat("\n", c ? 1 + h : h)),
                                c = !0,
                                u = !0,
                                h = 0,
                                n = e.position;
                              !f(s) && 0 !== s;
                            )
                              s = e.input.charCodeAt(++e.position);
                            R(e, n, e.position, !1);
                          }
                        }
                        return !0;
                      })(e, y)) ||
                    (function (e, t) {
                      var n, r, i;
                      if (39 !== (n = e.input.charCodeAt(e.position)))
                        return !1;
                      for (
                        e.kind = "scalar",
                          e.result = "",
                          e.position++,
                          r = i = e.position;
                        0 !== (n = e.input.charCodeAt(e.position));
                      )
                        if (39 === n) {
                          if (
                            (R(e, r, e.position, !0),
                            39 !== (n = e.input.charCodeAt(++e.position)))
                          )
                            return !0;
                          ((r = e.position), e.position++, (i = e.position));
                        } else
                          f(n)
                            ? (R(e, r, i, !0),
                              N(e, P(e, !1, t)),
                              (r = i = e.position))
                            : e.position === e.lineStart && D(e)
                              ? I(
                                  e,
                                  "unexpected end of the document within a single quoted scalar",
                                )
                              : (e.position++, (i = e.position));
                      I(
                        e,
                        "unexpected end of the stream within a single quoted scalar",
                      );
                    })(e, y) ||
                    (function (e, t) {
                      var n, r, i, o, s, a, l;
                      if (34 !== (a = e.input.charCodeAt(e.position)))
                        return !1;
                      for (
                        e.kind = "scalar",
                          e.result = "",
                          e.position++,
                          n = r = e.position;
                        0 !== (a = e.input.charCodeAt(e.position));
                      ) {
                        if (34 === a)
                          return (R(e, n, e.position, !0), e.position++, !0);
                        if (92 === a) {
                          if (
                            (R(e, n, e.position, !0),
                            f((a = e.input.charCodeAt(++e.position))))
                          )
                            P(e, !1, t);
                          else if (a < 256 && E[a])
                            ((e.result += C[a]), e.position++);
                          else if (
                            (s =
                              120 === (l = a)
                                ? 2
                                : 117 === l
                                  ? 4
                                  : 85 === l
                                    ? 8
                                    : 0) > 0
                          ) {
                            for (i = s, o = 0; i > 0; i--)
                              (s = b((a = e.input.charCodeAt(++e.position)))) >=
                              0
                                ? (o = (o << 4) + s)
                                : I(e, "expected hexadecimal character");
                            ((e.result += v(o)), e.position++);
                          } else I(e, "unknown escape sequence");
                          n = r = e.position;
                        } else
                          f(a)
                            ? (R(e, n, r, !0),
                              N(e, P(e, !1, t)),
                              (n = r = e.position))
                            : e.position === e.lineStart && D(e)
                              ? I(
                                  e,
                                  "unexpected end of the document within a double quoted scalar",
                                )
                              : (e.position++, (r = e.position));
                      }
                      I(
                        e,
                        "unexpected end of the stream within a double quoted scalar",
                      );
                    })(e, y)
                      ? (k = !0)
                      : (function (e) {
                            var t, n, r;
                            if (42 !== (r = e.input.charCodeAt(e.position)))
                              return !1;
                            for (
                              r = e.input.charCodeAt(++e.position),
                                t = e.position;
                              0 !== r && !g(r) && !w(r);
                            )
                              r = e.input.charCodeAt(++e.position);
                            return (
                              e.position === t &&
                                I(
                                  e,
                                  "name of an alias node must contain at least one character",
                                ),
                              (n = e.input.slice(t, e.position)),
                              a.call(e.anchorMap, n) ||
                                I(e, 'unidentified alias "' + n + '"'),
                              (e.result = e.anchorMap[n]),
                              P(e, !0, -1),
                              !0
                            );
                          })(e)
                        ? ((k = !0),
                          (null === e.tag && null === e.anchor) ||
                            I(e, "alias node should not have any properties"))
                        : (function (e, t, n) {
                            var r,
                              i,
                              o,
                              s,
                              a,
                              l,
                              c,
                              u,
                              d = e.kind,
                              h = e.result;
                            if (
                              g((u = e.input.charCodeAt(e.position))) ||
                              w(u) ||
                              35 === u ||
                              38 === u ||
                              42 === u ||
                              33 === u ||
                              124 === u ||
                              62 === u ||
                              39 === u ||
                              34 === u ||
                              37 === u ||
                              64 === u ||
                              96 === u
                            )
                              return !1;
                            if (
                              (63 === u || 45 === u) &&
                              (g((r = e.input.charCodeAt(e.position + 1))) ||
                                (n && w(r)))
                            )
                              return !1;
                            for (
                              e.kind = "scalar",
                                e.result = "",
                                i = o = e.position,
                                s = !1;
                              0 !== u;
                            ) {
                              if (58 === u) {
                                if (
                                  g((r = e.input.charCodeAt(e.position + 1))) ||
                                  (n && w(r))
                                )
                                  break;
                              } else if (35 === u) {
                                if (g(e.input.charCodeAt(e.position - 1)))
                                  break;
                              } else {
                                if (
                                  (e.position === e.lineStart && D(e)) ||
                                  (n && w(u))
                                )
                                  break;
                                if (f(u)) {
                                  if (
                                    ((a = e.line),
                                    (l = e.lineStart),
                                    (c = e.lineIndent),
                                    P(e, !1, -1),
                                    e.lineIndent >= t)
                                  ) {
                                    ((s = !0),
                                      (u = e.input.charCodeAt(e.position)));
                                    continue;
                                  }
                                  ((e.position = o),
                                    (e.line = a),
                                    (e.lineStart = l),
                                    (e.lineIndent = c));
                                  break;
                                }
                              }
                              (s &&
                                (R(e, i, o, !1),
                                N(e, e.line - a),
                                (i = o = e.position),
                                (s = !1)),
                                m(u) || (o = e.position + 1),
                                (u = e.input.charCodeAt(++e.position)));
                            }
                            return (
                              R(e, i, o, !1),
                              !!e.result || ((e.kind = d), (e.result = h), !1)
                            );
                          })(e, y, 1 === n) &&
                          ((k = !0), null === e.tag && (e.tag = "?")),
                    null !== e.anchor && (e.anchorMap[e.anchor] = e.result))
                : 0 === A && (k = c && F(e, _))),
            null === e.tag)
          )
            null !== e.anchor && (e.anchorMap[e.anchor] = e.result);
          else if ("?" === e.tag) {
            for (
              null !== e.result &&
                "scalar" !== e.kind &&
                I(
                  e,
                  'unacceptable node kind for !<?> tag; it should be "scalar", not "' +
                    e.kind +
                    '"',
                ),
                u = 0,
                d = e.implicitTypes.length;
              u < d;
              u += 1
            )
              if ((p = e.implicitTypes[u]).resolve(e.result)) {
                ((e.result = p.construct(e.result)),
                  (e.tag = p.tag),
                  null !== e.anchor && (e.anchorMap[e.anchor] = e.result));
                break;
              }
          } else if ("!" !== e.tag) {
            if (a.call(e.typeMap[e.kind || "fallback"], e.tag))
              p = e.typeMap[e.kind || "fallback"][e.tag];
            else
              for (
                p = null,
                  u = 0,
                  d = (h = e.typeMap.multi[e.kind || "fallback"]).length;
                u < d;
                u += 1
              )
                if (e.tag.slice(0, h[u].tag.length) === h[u].tag) {
                  p = h[u];
                  break;
                }
            (p || I(e, "unknown tag !<" + e.tag + ">"),
              null !== e.result &&
                p.kind !== e.kind &&
                I(
                  e,
                  "unacceptable node kind for !<" +
                    e.tag +
                    '> tag; it should be "' +
                    p.kind +
                    '", not "' +
                    e.kind +
                    '"',
                ),
              p.resolve(e.result, e.tag)
                ? ((e.result = p.construct(e.result, e.tag)),
                  null !== e.anchor && (e.anchorMap[e.anchor] = e.result))
                : I(
                    e,
                    "cannot resolve a node with !<" + e.tag + "> explicit tag",
                  ));
          }
          return (
            null !== e.listener && e.listener("close", e),
            null !== e.tag || null !== e.anchor || k
          );
        }
        function B(e) {
          var t,
            n,
            r,
            i,
            o = e.position,
            s = !1;
          for (
            e.version = null,
              e.checkLineBreaks = e.legacy,
              e.tagMap = Object.create(null),
              e.anchorMap = Object.create(null);
            0 !== (i = e.input.charCodeAt(e.position)) &&
            (P(e, !0, -1),
            (i = e.input.charCodeAt(e.position)),
            !(e.lineIndent > 0 || 37 !== i));
          ) {
            for (
              s = !0, i = e.input.charCodeAt(++e.position), t = e.position;
              0 !== i && !g(i);
            )
              i = e.input.charCodeAt(++e.position);
            for (
              r = [],
                (n = e.input.slice(t, e.position)).length < 1 &&
                  I(
                    e,
                    "directive name must not be less than one character in length",
                  );
              0 !== i;
            ) {
              for (; m(i); ) i = e.input.charCodeAt(++e.position);
              if (35 === i) {
                do {
                  i = e.input.charCodeAt(++e.position);
                } while (0 !== i && !f(i));
                break;
              }
              if (f(i)) break;
              for (t = e.position; 0 !== i && !g(i); )
                i = e.input.charCodeAt(++e.position);
              r.push(e.input.slice(t, e.position));
            }
            (0 !== i && x(e),
              a.call(O, n)
                ? O[n](e, n, r)
                : k(e, 'unknown document directive "' + n + '"'));
          }
          (P(e, !0, -1),
            0 === e.lineIndent &&
            45 === e.input.charCodeAt(e.position) &&
            45 === e.input.charCodeAt(e.position + 1) &&
            45 === e.input.charCodeAt(e.position + 2)
              ? ((e.position += 3), P(e, !0, -1))
              : s && I(e, "directives end mark is expected"),
            L(e, e.lineIndent - 1, 4, !1, !0),
            P(e, !0, -1),
            e.checkLineBreaks &&
              c.test(e.input.slice(o, e.position)) &&
              k(e, "non-ASCII line breaks are interpreted as content"),
            e.documents.push(e.result),
            e.position === e.lineStart && D(e)
              ? 46 === e.input.charCodeAt(e.position) &&
                ((e.position += 3), P(e, !0, -1))
              : e.position < e.length - 1 &&
                I(e, "end of the stream or a document separator is expected"));
        }
        function j(e, t) {
          ((t = t || {}),
            0 !== (e = String(e)).length &&
              (10 !== e.charCodeAt(e.length - 1) &&
                13 !== e.charCodeAt(e.length - 1) &&
                (e += "\n"),
              65279 === e.charCodeAt(0) && (e = e.slice(1))));
          var n = new A(e, t),
            r = e.indexOf("\0");
          for (
            -1 !== r &&
              ((n.position = r), I(n, "null byte is not allowed in input")),
              n.input += "\0";
            32 === n.input.charCodeAt(n.position);
          )
            ((n.lineIndent += 1), (n.position += 1));
          for (; n.position < n.length - 1; ) B(n);
          return n.documents;
        }
        ((e.exports.loadAll = function (e, t, n) {
          null !== t &&
            "object" == typeof t &&
            void 0 === n &&
            ((n = t), (t = null));
          var r = j(e, n);
          if ("function" != typeof t) return r;
          for (var i = 0, o = r.length; i < o; i += 1) t(r[i]);
        }),
          (e.exports.load = function (e, t) {
            var n = j(e, t);
            if (0 !== n.length) {
              if (1 === n.length) return n[0];
              throw new i(
                "expected a single document in the stream, but found more",
              );
            }
          }));
      },
      7657: (e, t, n) => {
        "use strict";
        var r = n(8425),
          i = n(1364);
        function o(e, t) {
          var n = [];
          return (
            e[t].forEach(function (e) {
              var t = n.length;
              (n.forEach(function (n, r) {
                n.tag === e.tag &&
                  n.kind === e.kind &&
                  n.multi === e.multi &&
                  (t = r);
              }),
                (n[t] = e));
            }),
            n
          );
        }
        function s(e) {
          return this.extend(e);
        }
        ((s.prototype.extend = function (e) {
          var t = [],
            n = [];
          if (e instanceof i) n.push(e);
          else if (Array.isArray(e)) n = n.concat(e);
          else {
            if (
              !e ||
              (!Array.isArray(e.implicit) && !Array.isArray(e.explicit))
            )
              throw new r(
                "Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })",
              );
            (e.implicit && (t = t.concat(e.implicit)),
              e.explicit && (n = n.concat(e.explicit)));
          }
          (t.forEach(function (e) {
            if (!(e instanceof i))
              throw new r(
                "Specified list of YAML types (or a single Type object) contains a non-Type object.",
              );
            if (e.loadKind && "scalar" !== e.loadKind)
              throw new r(
                "There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.",
              );
            if (e.multi)
              throw new r(
                "There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.",
              );
          }),
            n.forEach(function (e) {
              if (!(e instanceof i))
                throw new r(
                  "Specified list of YAML types (or a single Type object) contains a non-Type object.",
                );
            }));
          var a = Object.create(s.prototype);
          return (
            (a.implicit = (this.implicit || []).concat(t)),
            (a.explicit = (this.explicit || []).concat(n)),
            (a.compiledImplicit = o(a, "implicit")),
            (a.compiledExplicit = o(a, "explicit")),
            (a.compiledTypeMap = (function () {
              var e,
                t,
                n = {
                  scalar: {},
                  sequence: {},
                  mapping: {},
                  fallback: {},
                  multi: {
                    scalar: [],
                    sequence: [],
                    mapping: [],
                    fallback: [],
                  },
                };
              function r(e) {
                e.multi
                  ? (n.multi[e.kind].push(e), n.multi.fallback.push(e))
                  : (n[e.kind][e.tag] = n.fallback[e.tag] = e);
              }
              for (e = 0, t = arguments.length; e < t; e += 1)
                arguments[e].forEach(r);
              return n;
            })(a.compiledImplicit, a.compiledExplicit)),
            a
          );
        }),
          (e.exports = s));
      },
      9471: (e, t, n) => {
        "use strict";
        e.exports = n(5966);
      },
      6601: (e, t, n) => {
        "use strict";
        e.exports = n(9471).extend({
          implicit: [n(2156), n(7452)],
          explicit: [n(3531), n(1605), n(6879), n(4982)],
        });
      },
      4795: (e, t, n) => {
        "use strict";
        var r = n(7657);
        e.exports = new r({ explicit: [n(48), n(6451), n(945)] });
      },
      5966: (e, t, n) => {
        "use strict";
        e.exports = n(4795).extend({
          implicit: [n(151), n(8771), n(1518), n(5215)],
        });
      },
      192: (e, t, n) => {
        "use strict";
        var r = n(8347);
        function i(e, t, n, r, i) {
          var o = "",
            s = "",
            a = Math.floor(i / 2) - 1;
          return (
            r - t > a && (t = r - a + (o = " ... ").length),
            n - r > a && (n = r + a - (s = " ...").length),
            {
              str: o + e.slice(t, n).replace(/\t/g, "→") + s,
              pos: r - t + o.length,
            }
          );
        }
        function o(e, t) {
          return r.repeat(" ", t - e.length) + e;
        }
        e.exports = function (e, t) {
          if (((t = Object.create(t || null)), !e.buffer)) return null;
          (t.maxLength || (t.maxLength = 79),
            "number" != typeof t.indent && (t.indent = 1),
            "number" != typeof t.linesBefore && (t.linesBefore = 3),
            "number" != typeof t.linesAfter && (t.linesAfter = 2));
          for (
            var n, s = /\r?\n|\r|\0/g, a = [0], l = [], c = -1;
            (n = s.exec(e.buffer));
          )
            (l.push(n.index),
              a.push(n.index + n[0].length),
              e.position <= n.index && c < 0 && (c = a.length - 2));
          c < 0 && (c = a.length - 1);
          var u,
            d,
            h = "",
            p = Math.min(e.line + t.linesAfter, l.length).toString().length,
            f = t.maxLength - (t.indent + p + 3);
          for (u = 1; u <= t.linesBefore && !(c - u < 0); u++)
            ((d = i(
              e.buffer,
              a[c - u],
              l[c - u],
              e.position - (a[c] - a[c - u]),
              f,
            )),
              (h =
                r.repeat(" ", t.indent) +
                o((e.line - u + 1).toString(), p) +
                " | " +
                d.str +
                "\n" +
                h));
          for (
            d = i(e.buffer, a[c], l[c], e.position, f),
              h +=
                r.repeat(" ", t.indent) +
                o((e.line + 1).toString(), p) +
                " | " +
                d.str +
                "\n",
              h += r.repeat("-", t.indent + p + 3 + d.pos) + "^\n",
              u = 1;
            u <= t.linesAfter && !(c + u >= l.length);
            u++
          )
            ((d = i(
              e.buffer,
              a[c + u],
              l[c + u],
              e.position - (a[c] - a[c + u]),
              f,
            )),
              (h +=
                r.repeat(" ", t.indent) +
                o((e.line + u + 1).toString(), p) +
                " | " +
                d.str +
                "\n"));
          return h.replace(/\n$/, "");
        };
      },
      1364: (e, t, n) => {
        "use strict";
        var r = n(8425),
          i = [
            "kind",
            "multi",
            "resolve",
            "construct",
            "instanceOf",
            "predicate",
            "represent",
            "representName",
            "defaultStyle",
            "styleAliases",
          ],
          o = ["scalar", "sequence", "mapping"];
        e.exports = function (e, t) {
          var n, s;
          if (
            ((t = t || {}),
            Object.keys(t).forEach(function (t) {
              if (-1 === i.indexOf(t))
                throw new r(
                  'Unknown option "' +
                    t +
                    '" is met in definition of "' +
                    e +
                    '" YAML type.',
                );
            }),
            (this.options = t),
            (this.tag = e),
            (this.kind = t.kind || null),
            (this.resolve =
              t.resolve ||
              function () {
                return !0;
              }),
            (this.construct =
              t.construct ||
              function (e) {
                return e;
              }),
            (this.instanceOf = t.instanceOf || null),
            (this.predicate = t.predicate || null),
            (this.represent = t.represent || null),
            (this.representName = t.representName || null),
            (this.defaultStyle = t.defaultStyle || null),
            (this.multi = t.multi || !1),
            (this.styleAliases =
              ((n = t.styleAliases || null),
              (s = {}),
              null !== n &&
                Object.keys(n).forEach(function (e) {
                  n[e].forEach(function (t) {
                    s[String(t)] = e;
                  });
                }),
              s)),
            -1 === o.indexOf(this.kind))
          )
            throw new r(
              'Unknown kind "' +
                this.kind +
                '" is specified for "' +
                e +
                '" YAML type.',
            );
        };
      },
      3531: (e, t, n) => {
        "use strict";
        var r = n(1364),
          i =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
        e.exports = new r("tag:yaml.org,2002:binary", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            var t,
              n,
              r = 0,
              o = e.length,
              s = i;
            for (n = 0; n < o; n++)
              if (!((t = s.indexOf(e.charAt(n))) > 64)) {
                if (t < 0) return !1;
                r += 6;
              }
            return r % 8 == 0;
          },
          construct: function (e) {
            var t,
              n,
              r = e.replace(/[\r\n=]/g, ""),
              o = r.length,
              s = i,
              a = 0,
              l = [];
            for (t = 0; t < o; t++)
              (t % 4 == 0 &&
                t &&
                (l.push((a >> 16) & 255),
                l.push((a >> 8) & 255),
                l.push(255 & a)),
                (a = (a << 6) | s.indexOf(r.charAt(t))));
            return (
              0 == (n = (o % 4) * 6)
                ? (l.push((a >> 16) & 255),
                  l.push((a >> 8) & 255),
                  l.push(255 & a))
                : 18 === n
                  ? (l.push((a >> 10) & 255), l.push((a >> 2) & 255))
                  : 12 === n && l.push((a >> 4) & 255),
              new Uint8Array(l)
            );
          },
          predicate: function (e) {
            return "[object Uint8Array]" === Object.prototype.toString.call(e);
          },
          represent: function (e) {
            var t,
              n,
              r = "",
              o = 0,
              s = e.length,
              a = i;
            for (t = 0; t < s; t++)
              (t % 3 == 0 &&
                t &&
                ((r += a[(o >> 18) & 63]),
                (r += a[(o >> 12) & 63]),
                (r += a[(o >> 6) & 63]),
                (r += a[63 & o])),
                (o = (o << 8) + e[t]));
            return (
              0 == (n = s % 3)
                ? ((r += a[(o >> 18) & 63]),
                  (r += a[(o >> 12) & 63]),
                  (r += a[(o >> 6) & 63]),
                  (r += a[63 & o]))
                : 2 === n
                  ? ((r += a[(o >> 10) & 63]),
                    (r += a[(o >> 4) & 63]),
                    (r += a[(o << 2) & 63]),
                    (r += a[64]))
                  : 1 === n &&
                    ((r += a[(o >> 2) & 63]),
                    (r += a[(o << 4) & 63]),
                    (r += a[64]),
                    (r += a[64])),
              r
            );
          },
        });
      },
      8771: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:bool", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            var t = e.length;
            return (
              (4 === t && ("true" === e || "True" === e || "TRUE" === e)) ||
              (5 === t && ("false" === e || "False" === e || "FALSE" === e))
            );
          },
          construct: function (e) {
            return "true" === e || "True" === e || "TRUE" === e;
          },
          predicate: function (e) {
            return "[object Boolean]" === Object.prototype.toString.call(e);
          },
          represent: {
            lowercase: function (e) {
              return e ? "true" : "false";
            },
            uppercase: function (e) {
              return e ? "TRUE" : "FALSE";
            },
            camelcase: function (e) {
              return e ? "True" : "False";
            },
          },
          defaultStyle: "lowercase",
        });
      },
      5215: (e, t, n) => {
        "use strict";
        var r = n(8347),
          i = n(1364),
          o = new RegExp(
            "^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$",
          ),
          s = /^[-+]?[0-9]+e/;
        e.exports = new i("tag:yaml.org,2002:float", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && !(!o.test(e) || "_" === e[e.length - 1]);
          },
          construct: function (e) {
            var t, n;
            return (
              (n = "-" === (t = e.replace(/_/g, "").toLowerCase())[0] ? -1 : 1),
              "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)),
              ".inf" === t
                ? 1 === n
                  ? Number.POSITIVE_INFINITY
                  : Number.NEGATIVE_INFINITY
                : ".nan" === t
                  ? NaN
                  : n * parseFloat(t, 10)
            );
          },
          predicate: function (e) {
            return (
              "[object Number]" === Object.prototype.toString.call(e) &&
              (e % 1 != 0 || r.isNegativeZero(e))
            );
          },
          represent: function (e, t) {
            var n;
            if (isNaN(e))
              switch (t) {
                case "lowercase":
                  return ".nan";
                case "uppercase":
                  return ".NAN";
                case "camelcase":
                  return ".NaN";
              }
            else if (Number.POSITIVE_INFINITY === e)
              switch (t) {
                case "lowercase":
                  return ".inf";
                case "uppercase":
                  return ".INF";
                case "camelcase":
                  return ".Inf";
              }
            else if (Number.NEGATIVE_INFINITY === e)
              switch (t) {
                case "lowercase":
                  return "-.inf";
                case "uppercase":
                  return "-.INF";
                case "camelcase":
                  return "-.Inf";
              }
            else if (r.isNegativeZero(e)) return "-0.0";
            return ((n = e.toString(10)), s.test(n) ? n.replace("e", ".e") : n);
          },
          defaultStyle: "lowercase",
        });
      },
      1518: (e, t, n) => {
        "use strict";
        var r = n(8347),
          i = n(1364);
        function o(e) {
          return 48 <= e && e <= 55;
        }
        function s(e) {
          return 48 <= e && e <= 57;
        }
        e.exports = new i("tag:yaml.org,2002:int", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            var t,
              n,
              r = e.length,
              i = 0,
              a = !1;
            if (!r) return !1;
            if (
              (("-" !== (t = e[i]) && "+" !== t) || (t = e[++i]), "0" === t)
            ) {
              if (i + 1 === r) return !0;
              if ("b" === (t = e[++i])) {
                for (i++; i < r; i++)
                  if ("_" !== (t = e[i])) {
                    if ("0" !== t && "1" !== t) return !1;
                    a = !0;
                  }
                return a && "_" !== t;
              }
              if ("x" === t) {
                for (i++; i < r; i++)
                  if ("_" !== (t = e[i])) {
                    if (
                      !(
                        (48 <= (n = e.charCodeAt(i)) && n <= 57) ||
                        (65 <= n && n <= 70) ||
                        (97 <= n && n <= 102)
                      )
                    )
                      return !1;
                    a = !0;
                  }
                return a && "_" !== t;
              }
              if ("o" === t) {
                for (i++; i < r; i++)
                  if ("_" !== (t = e[i])) {
                    if (!o(e.charCodeAt(i))) return !1;
                    a = !0;
                  }
                return a && "_" !== t;
              }
            }
            if ("_" === t) return !1;
            for (; i < r; i++)
              if ("_" !== (t = e[i])) {
                if (!s(e.charCodeAt(i))) return !1;
                a = !0;
              }
            return !(!a || "_" === t);
          },
          construct: function (e) {
            var t,
              n = e,
              r = 1;
            if (
              (-1 !== n.indexOf("_") && (n = n.replace(/_/g, "")),
              ("-" !== (t = n[0]) && "+" !== t) ||
                ("-" === t && (r = -1), (t = (n = n.slice(1))[0])),
              "0" === n)
            )
              return 0;
            if ("0" === t) {
              if ("b" === n[1]) return r * parseInt(n.slice(2), 2);
              if ("x" === n[1]) return r * parseInt(n.slice(2), 16);
              if ("o" === n[1]) return r * parseInt(n.slice(2), 8);
            }
            return r * parseInt(n, 10);
          },
          predicate: function (e) {
            return (
              "[object Number]" === Object.prototype.toString.call(e) &&
              e % 1 == 0 &&
              !r.isNegativeZero(e)
            );
          },
          represent: {
            binary: function (e) {
              return e >= 0
                ? "0b" + e.toString(2)
                : "-0b" + e.toString(2).slice(1);
            },
            octal: function (e) {
              return e >= 0
                ? "0o" + e.toString(8)
                : "-0o" + e.toString(8).slice(1);
            },
            decimal: function (e) {
              return e.toString(10);
            },
            hexadecimal: function (e) {
              return e >= 0
                ? "0x" + e.toString(16).toUpperCase()
                : "-0x" + e.toString(16).toUpperCase().slice(1);
            },
          },
          defaultStyle: "decimal",
          styleAliases: {
            binary: [2, "bin"],
            octal: [8, "oct"],
            decimal: [10, "dec"],
            hexadecimal: [16, "hex"],
          },
        });
      },
      945: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:map", {
          kind: "mapping",
          construct: function (e) {
            return null !== e ? e : {};
          },
        });
      },
      7452: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:merge", {
          kind: "scalar",
          resolve: function (e) {
            return "<<" === e || null === e;
          },
        });
      },
      151: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:null", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !0;
            var t = e.length;
            return (
              (1 === t && "~" === e) ||
              (4 === t && ("null" === e || "Null" === e || "NULL" === e))
            );
          },
          construct: function () {
            return null;
          },
          predicate: function (e) {
            return null === e;
          },
          represent: {
            canonical: function () {
              return "~";
            },
            lowercase: function () {
              return "null";
            },
            uppercase: function () {
              return "NULL";
            },
            camelcase: function () {
              return "Null";
            },
            empty: function () {
              return "";
            },
          },
          defaultStyle: "lowercase",
        });
      },
      1605: (e, t, n) => {
        "use strict";
        var r = n(1364),
          i = Object.prototype.hasOwnProperty,
          o = Object.prototype.toString;
        e.exports = new r("tag:yaml.org,2002:omap", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            var t,
              n,
              r,
              s,
              a,
              l = [],
              c = e;
            for (t = 0, n = c.length; t < n; t += 1) {
              if (((r = c[t]), (a = !1), "[object Object]" !== o.call(r)))
                return !1;
              for (s in r)
                if (i.call(r, s)) {
                  if (a) return !1;
                  a = !0;
                }
              if (!a) return !1;
              if (-1 !== l.indexOf(s)) return !1;
              l.push(s);
            }
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : [];
          },
        });
      },
      6879: (e, t, n) => {
        "use strict";
        var r = n(1364),
          i = Object.prototype.toString;
        e.exports = new r("tag:yaml.org,2002:pairs", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            var t,
              n,
              r,
              o,
              s,
              a = e;
            for (s = new Array(a.length), t = 0, n = a.length; t < n; t += 1) {
              if (((r = a[t]), "[object Object]" !== i.call(r))) return !1;
              if (1 !== (o = Object.keys(r)).length) return !1;
              s[t] = [o[0], r[o[0]]];
            }
            return !0;
          },
          construct: function (e) {
            if (null === e) return [];
            var t,
              n,
              r,
              i,
              o,
              s = e;
            for (o = new Array(s.length), t = 0, n = s.length; t < n; t += 1)
              ((r = s[t]), (i = Object.keys(r)), (o[t] = [i[0], r[i[0]]]));
            return o;
          },
        });
      },
      6451: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:seq", {
          kind: "sequence",
          construct: function (e) {
            return null !== e ? e : [];
          },
        });
      },
      4982: (e, t, n) => {
        "use strict";
        var r = n(1364),
          i = Object.prototype.hasOwnProperty;
        e.exports = new r("tag:yaml.org,2002:set", {
          kind: "mapping",
          resolve: function (e) {
            if (null === e) return !0;
            var t,
              n = e;
            for (t in n) if (i.call(n, t) && null !== n[t]) return !1;
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : {};
          },
        });
      },
      48: (e, t, n) => {
        "use strict";
        var r = n(1364);
        e.exports = new r("tag:yaml.org,2002:str", {
          kind: "scalar",
          construct: function (e) {
            return null !== e ? e : "";
          },
        });
      },
      2156: (e, t, n) => {
        "use strict";
        var r = n(1364),
          i = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),
          o = new RegExp(
            "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$",
          );
        e.exports = new r("tag:yaml.org,2002:timestamp", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && (null !== i.exec(e) || null !== o.exec(e));
          },
          construct: function (e) {
            var t,
              n,
              r,
              s,
              a,
              l,
              c,
              u,
              d = 0,
              h = null;
            if ((null === (t = i.exec(e)) && (t = o.exec(e)), null === t))
              throw new Error("Date resolve error");
            if (((n = +t[1]), (r = +t[2] - 1), (s = +t[3]), !t[4]))
              return new Date(Date.UTC(n, r, s));
            if (((a = +t[4]), (l = +t[5]), (c = +t[6]), t[7])) {
              for (d = t[7].slice(0, 3); d.length < 3; ) d += "0";
              d = +d;
            }
            return (
              t[9] &&
                ((h = 6e4 * (60 * +t[10] + +(t[11] || 0))),
                "-" === t[9] && (h = -h)),
              (u = new Date(Date.UTC(n, r, s, a, l, c, d))),
              h && u.setTime(u.getTime() - h),
              u
            );
          },
          instanceOf: Date,
          represent: function (e) {
            return e.toISOString();
          },
        });
      },
      8218: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.Lazy = void 0),
          (t.Lazy = class {
            constructor(e) {
              ((this._value = null), (this.creator = e));
            }
            get hasValue() {
              return null == this.creator;
            }
            get value() {
              if (null == this.creator) return this._value;
              const e = this.creator();
              return ((this.value = e), e);
            }
            set value(e) {
              ((this._value = e), (this.creator = null));
            }
          }));
      },
      1658: (e) => {
        var t = /[\\^$.*+?()[\]{}|]/g,
          n = RegExp(t.source),
          r =
            "object" == typeof global &&
            global &&
            global.Object === Object &&
            global,
          i = "object" == typeof self && self && self.Object === Object && self,
          o = r || i || Function("return this")(),
          s = Object.prototype.toString,
          a = o.Symbol,
          l = a ? a.prototype : void 0,
          c = l ? l.toString : void 0;
        e.exports = function (e) {
          var r;
          return (e =
            null == (r = e)
              ? ""
              : (function (e) {
                  if ("string" == typeof e) return e;
                  if (
                    (function (e) {
                      return (
                        "symbol" == typeof e ||
                        ((function (e) {
                          return !!e && "object" == typeof e;
                        })(e) &&
                          "[object Symbol]" == s.call(e))
                      );
                    })(e)
                  )
                    return c ? c.call(e) : "";
                  var t = e + "";
                  return "0" == t && 1 / e == -1 / 0 ? "-0" : t;
                })(r)) && n.test(e)
            ? e.replace(t, "\\$&")
            : e;
        };
      },
      2307: (e, t, n) => {
        e = n.nmd(e);
        var r = "__lodash_hash_undefined__",
          i = 9007199254740991,
          o = "[object Arguments]",
          s = "[object Array]",
          a = "[object Boolean]",
          l = "[object Date]",
          c = "[object Error]",
          u = "[object Function]",
          d = "[object Map]",
          h = "[object Number]",
          p = "[object Object]",
          f = "[object Promise]",
          m = "[object RegExp]",
          g = "[object Set]",
          w = "[object String]",
          b = "[object WeakMap]",
          y = "[object ArrayBuffer]",
          v = "[object DataView]",
          E = /^\[object .+?Constructor\]$/,
          C = /^(?:0|[1-9]\d*)$/,
          _ = {};
        ((_["[object Float32Array]"] =
          _["[object Float64Array]"] =
          _["[object Int8Array]"] =
          _["[object Int16Array]"] =
          _["[object Int32Array]"] =
          _["[object Uint8Array]"] =
          _["[object Uint8ClampedArray]"] =
          _["[object Uint16Array]"] =
          _["[object Uint32Array]"] =
            !0),
          (_[o] =
            _[s] =
            _[y] =
            _[a] =
            _[v] =
            _[l] =
            _[c] =
            _[u] =
            _[d] =
            _[h] =
            _[p] =
            _[m] =
            _[g] =
            _[w] =
            _[b] =
              !1));
        var A =
            "object" == typeof global &&
            global &&
            global.Object === Object &&
            global,
          T = "object" == typeof self && self && self.Object === Object && self,
          I = A || T || Function("return this")(),
          k = t && !t.nodeType && t,
          O = k && e && !e.nodeType && e,
          R = O && O.exports === k,
          S = R && A.process,
          M = (function () {
            try {
              return S && S.binding && S.binding("util");
            } catch (e) {}
          })(),
          x = M && M.isTypedArray;
        function P(e, t) {
          for (var n = -1, r = null == e ? 0 : e.length; ++n < r; )
            if (t(e[n], n, e)) return !0;
          return !1;
        }
        function D(e) {
          var t = -1,
            n = Array(e.size);
          return (
            e.forEach(function (e, r) {
              n[++t] = [r, e];
            }),
            n
          );
        }
        function N(e) {
          var t = -1,
            n = Array(e.size);
          return (
            e.forEach(function (e) {
              n[++t] = e;
            }),
            n
          );
        }
        var F,
          U,
          $,
          L = Array.prototype,
          B = Function.prototype,
          j = Object.prototype,
          W = I["__core-js_shared__"],
          q = B.toString,
          H = j.hasOwnProperty,
          G = (F = /[^.]+$/.exec((W && W.keys && W.keys.IE_PROTO) || ""))
            ? "Symbol(src)_1." + F
            : "",
          z = j.toString,
          V = RegExp(
            "^" +
              q
                .call(H)
                .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
                .replace(
                  /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                  "$1.*?",
                ) +
              "$",
          ),
          X = R ? I.Buffer : void 0,
          K = I.Symbol,
          Y = I.Uint8Array,
          J = j.propertyIsEnumerable,
          Q = L.splice,
          Z = K ? K.toStringTag : void 0,
          ee = Object.getOwnPropertySymbols,
          te = X ? X.isBuffer : void 0,
          ne =
            ((U = Object.keys),
            ($ = Object),
            function (e) {
              return U($(e));
            }),
          re = Oe(I, "DataView"),
          ie = Oe(I, "Map"),
          oe = Oe(I, "Promise"),
          se = Oe(I, "Set"),
          ae = Oe(I, "WeakMap"),
          le = Oe(Object, "create"),
          ce = xe(re),
          ue = xe(ie),
          de = xe(oe),
          he = xe(se),
          pe = xe(ae),
          fe = K ? K.prototype : void 0,
          me = fe ? fe.valueOf : void 0;
        function ge(e) {
          var t = -1,
            n = null == e ? 0 : e.length;
          for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1]);
          }
        }
        function we(e) {
          var t = -1,
            n = null == e ? 0 : e.length;
          for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1]);
          }
        }
        function be(e) {
          var t = -1,
            n = null == e ? 0 : e.length;
          for (this.clear(); ++t < n; ) {
            var r = e[t];
            this.set(r[0], r[1]);
          }
        }
        function ye(e) {
          var t = -1,
            n = null == e ? 0 : e.length;
          for (this.__data__ = new be(); ++t < n; ) this.add(e[t]);
        }
        function ve(e) {
          var t = (this.__data__ = new we(e));
          this.size = t.size;
        }
        function Ee(e, t) {
          for (var n = e.length; n--; ) if (Pe(e[n][0], t)) return n;
          return -1;
        }
        function Ce(e) {
          return null == e
            ? void 0 === e
              ? "[object Undefined]"
              : "[object Null]"
            : Z && Z in Object(e)
              ? (function (e) {
                  var t = H.call(e, Z),
                    n = e[Z];
                  try {
                    e[Z] = void 0;
                    var r = !0;
                  } catch (e) {}
                  var i = z.call(e);
                  return (r && (t ? (e[Z] = n) : delete e[Z]), i);
                })(e)
              : (function (e) {
                  return z.call(e);
                })(e);
        }
        function _e(e) {
          return Be(e) && Ce(e) == o;
        }
        function Ae(e, t, n, r, i) {
          return (
            e === t ||
            (null == e || null == t || (!Be(e) && !Be(t))
              ? e != e && t != t
              : (function (e, t, n, r, i, u) {
                  var f = Ne(e),
                    b = Ne(t),
                    E = f ? s : Se(e),
                    C = b ? s : Se(t),
                    _ = (E = E == o ? p : E) == p,
                    A = (C = C == o ? p : C) == p,
                    T = E == C;
                  if (T && Fe(e)) {
                    if (!Fe(t)) return !1;
                    ((f = !0), (_ = !1));
                  }
                  if (T && !_)
                    return (
                      u || (u = new ve()),
                      f || je(e)
                        ? Te(e, t, n, r, i, u)
                        : (function (e, t, n, r, i, o, s) {
                            switch (n) {
                              case v:
                                if (
                                  e.byteLength != t.byteLength ||
                                  e.byteOffset != t.byteOffset
                                )
                                  return !1;
                                ((e = e.buffer), (t = t.buffer));
                              case y:
                                return !(
                                  e.byteLength != t.byteLength ||
                                  !o(new Y(e), new Y(t))
                                );
                              case a:
                              case l:
                              case h:
                                return Pe(+e, +t);
                              case c:
                                return (
                                  e.name == t.name && e.message == t.message
                                );
                              case m:
                              case w:
                                return e == t + "";
                              case d:
                                var u = D;
                              case g:
                                var p = 1 & r;
                                if ((u || (u = N), e.size != t.size && !p))
                                  return !1;
                                var f = s.get(e);
                                if (f) return f == t;
                                ((r |= 2), s.set(e, t));
                                var b = Te(u(e), u(t), r, i, o, s);
                                return (s.delete(e), b);
                              case "[object Symbol]":
                                if (me) return me.call(e) == me.call(t);
                            }
                            return !1;
                          })(e, t, E, n, r, i, u)
                    );
                  if (!(1 & n)) {
                    var I = _ && H.call(e, "__wrapped__"),
                      k = A && H.call(t, "__wrapped__");
                    if (I || k) {
                      var O = I ? e.value() : e,
                        R = k ? t.value() : t;
                      return (u || (u = new ve()), i(O, R, n, r, u));
                    }
                  }
                  return (
                    !!T &&
                    (u || (u = new ve()),
                    (function (e, t, n, r, i, o) {
                      var s = 1 & n,
                        a = Ie(e),
                        l = a.length;
                      if (l != Ie(t).length && !s) return !1;
                      for (var c = l; c--; ) {
                        var u = a[c];
                        if (!(s ? u in t : H.call(t, u))) return !1;
                      }
                      var d = o.get(e);
                      if (d && o.get(t)) return d == t;
                      var h = !0;
                      (o.set(e, t), o.set(t, e));
                      for (var p = s; ++c < l; ) {
                        var f = e[(u = a[c])],
                          m = t[u];
                        if (r)
                          var g = s ? r(m, f, u, t, e, o) : r(f, m, u, e, t, o);
                        if (!(void 0 === g ? f === m || i(f, m, n, r, o) : g)) {
                          h = !1;
                          break;
                        }
                        p || (p = "constructor" == u);
                      }
                      if (h && !p) {
                        var w = e.constructor,
                          b = t.constructor;
                        w == b ||
                          !("constructor" in e) ||
                          !("constructor" in t) ||
                          ("function" == typeof w &&
                            w instanceof w &&
                            "function" == typeof b &&
                            b instanceof b) ||
                          (h = !1);
                      }
                      return (o.delete(e), o.delete(t), h);
                    })(e, t, n, r, i, u))
                  );
                })(e, t, n, r, Ae, i))
          );
        }
        function Te(e, t, n, r, i, o) {
          var s = 1 & n,
            a = e.length,
            l = t.length;
          if (a != l && !(s && l > a)) return !1;
          var c = o.get(e);
          if (c && o.get(t)) return c == t;
          var u = -1,
            d = !0,
            h = 2 & n ? new ye() : void 0;
          for (o.set(e, t), o.set(t, e); ++u < a; ) {
            var p = e[u],
              f = t[u];
            if (r) var m = s ? r(f, p, u, t, e, o) : r(p, f, u, e, t, o);
            if (void 0 !== m) {
              if (m) continue;
              d = !1;
              break;
            }
            if (h) {
              if (
                !P(t, function (e, t) {
                  if (((s = t), !h.has(s) && (p === e || i(p, e, n, r, o))))
                    return h.push(t);
                  var s;
                })
              ) {
                d = !1;
                break;
              }
            } else if (p !== f && !i(p, f, n, r, o)) {
              d = !1;
              break;
            }
          }
          return (o.delete(e), o.delete(t), d);
        }
        function Ie(e) {
          return (function (e, t, n) {
            var r = t(e);
            return Ne(e)
              ? r
              : (function (e, t) {
                  for (var n = -1, r = t.length, i = e.length; ++n < r; )
                    e[i + n] = t[n];
                  return e;
                })(r, n(e));
          })(e, We, Re);
        }
        function ke(e, t) {
          var n,
            r,
            i = e.__data__;
          return (
            "string" == (r = typeof (n = t)) ||
            "number" == r ||
            "symbol" == r ||
            "boolean" == r
              ? "__proto__" !== n
              : null === n
          )
            ? i["string" == typeof t ? "string" : "hash"]
            : i.map;
        }
        function Oe(e, t) {
          var n = (function (e, t) {
            return null == e ? void 0 : e[t];
          })(e, t);
          return (function (e) {
            return (
              !(
                !Le(e) ||
                (function (e) {
                  return !!G && G in e;
                })(e)
              ) && (Ue(e) ? V : E).test(xe(e))
            );
          })(n)
            ? n
            : void 0;
        }
        ((ge.prototype.clear = function () {
          ((this.__data__ = le ? le(null) : {}), (this.size = 0));
        }),
          (ge.prototype.delete = function (e) {
            var t = this.has(e) && delete this.__data__[e];
            return ((this.size -= t ? 1 : 0), t);
          }),
          (ge.prototype.get = function (e) {
            var t = this.__data__;
            if (le) {
              var n = t[e];
              return n === r ? void 0 : n;
            }
            return H.call(t, e) ? t[e] : void 0;
          }),
          (ge.prototype.has = function (e) {
            var t = this.__data__;
            return le ? void 0 !== t[e] : H.call(t, e);
          }),
          (ge.prototype.set = function (e, t) {
            var n = this.__data__;
            return (
              (this.size += this.has(e) ? 0 : 1),
              (n[e] = le && void 0 === t ? r : t),
              this
            );
          }),
          (we.prototype.clear = function () {
            ((this.__data__ = []), (this.size = 0));
          }),
          (we.prototype.delete = function (e) {
            var t = this.__data__,
              n = Ee(t, e);
            return !(
              n < 0 ||
              (n == t.length - 1 ? t.pop() : Q.call(t, n, 1), --this.size, 0)
            );
          }),
          (we.prototype.get = function (e) {
            var t = this.__data__,
              n = Ee(t, e);
            return n < 0 ? void 0 : t[n][1];
          }),
          (we.prototype.has = function (e) {
            return Ee(this.__data__, e) > -1;
          }),
          (we.prototype.set = function (e, t) {
            var n = this.__data__,
              r = Ee(n, e);
            return (
              r < 0 ? (++this.size, n.push([e, t])) : (n[r][1] = t),
              this
            );
          }),
          (be.prototype.clear = function () {
            ((this.size = 0),
              (this.__data__ = {
                hash: new ge(),
                map: new (ie || we)(),
                string: new ge(),
              }));
          }),
          (be.prototype.delete = function (e) {
            var t = ke(this, e).delete(e);
            return ((this.size -= t ? 1 : 0), t);
          }),
          (be.prototype.get = function (e) {
            return ke(this, e).get(e);
          }),
          (be.prototype.has = function (e) {
            return ke(this, e).has(e);
          }),
          (be.prototype.set = function (e, t) {
            var n = ke(this, e),
              r = n.size;
            return (n.set(e, t), (this.size += n.size == r ? 0 : 1), this);
          }),
          (ye.prototype.add = ye.prototype.push =
            function (e) {
              return (this.__data__.set(e, r), this);
            }),
          (ye.prototype.has = function (e) {
            return this.__data__.has(e);
          }),
          (ve.prototype.clear = function () {
            ((this.__data__ = new we()), (this.size = 0));
          }),
          (ve.prototype.delete = function (e) {
            var t = this.__data__,
              n = t.delete(e);
            return ((this.size = t.size), n);
          }),
          (ve.prototype.get = function (e) {
            return this.__data__.get(e);
          }),
          (ve.prototype.has = function (e) {
            return this.__data__.has(e);
          }),
          (ve.prototype.set = function (e, t) {
            var n = this.__data__;
            if (n instanceof we) {
              var r = n.__data__;
              if (!ie || r.length < 199)
                return (r.push([e, t]), (this.size = ++n.size), this);
              n = this.__data__ = new be(r);
            }
            return (n.set(e, t), (this.size = n.size), this);
          }));
        var Re = ee
            ? function (e) {
                return null == e
                  ? []
                  : ((e = Object(e)),
                    (function (t, n) {
                      for (
                        var r = -1, i = null == t ? 0 : t.length, o = 0, s = [];
                        ++r < i;
                      ) {
                        var a = t[r];
                        ((l = a), J.call(e, l) && (s[o++] = a));
                      }
                      var l;
                      return s;
                    })(ee(e)));
              }
            : function () {
                return [];
              },
          Se = Ce;
        function Me(e, t) {
          return (
            !!(t = null == t ? i : t) &&
            ("number" == typeof e || C.test(e)) &&
            e > -1 &&
            e % 1 == 0 &&
            e < t
          );
        }
        function xe(e) {
          if (null != e) {
            try {
              return q.call(e);
            } catch (e) {}
            try {
              return e + "";
            } catch (e) {}
          }
          return "";
        }
        function Pe(e, t) {
          return e === t || (e != e && t != t);
        }
        ((re && Se(new re(new ArrayBuffer(1))) != v) ||
          (ie && Se(new ie()) != d) ||
          (oe && Se(oe.resolve()) != f) ||
          (se && Se(new se()) != g) ||
          (ae && Se(new ae()) != b)) &&
          (Se = function (e) {
            var t = Ce(e),
              n = t == p ? e.constructor : void 0,
              r = n ? xe(n) : "";
            if (r)
              switch (r) {
                case ce:
                  return v;
                case ue:
                  return d;
                case de:
                  return f;
                case he:
                  return g;
                case pe:
                  return b;
              }
            return t;
          });
        var De = _e(
            (function () {
              return arguments;
            })(),
          )
            ? _e
            : function (e) {
                return Be(e) && H.call(e, "callee") && !J.call(e, "callee");
              },
          Ne = Array.isArray,
          Fe =
            te ||
            function () {
              return !1;
            };
        function Ue(e) {
          if (!Le(e)) return !1;
          var t = Ce(e);
          return (
            t == u ||
            "[object GeneratorFunction]" == t ||
            "[object AsyncFunction]" == t ||
            "[object Proxy]" == t
          );
        }
        function $e(e) {
          return "number" == typeof e && e > -1 && e % 1 == 0 && e <= i;
        }
        function Le(e) {
          var t = typeof e;
          return null != e && ("object" == t || "function" == t);
        }
        function Be(e) {
          return null != e && "object" == typeof e;
        }
        var je = x
          ? (function (e) {
              return function (t) {
                return e(t);
              };
            })(x)
          : function (e) {
              return Be(e) && $e(e.length) && !!_[Ce(e)];
            };
        function We(e) {
          return null != (t = e) && $e(t.length) && !Ue(t)
            ? (function (e, t) {
                var n = Ne(e),
                  r = !n && De(e),
                  i = !n && !r && Fe(e),
                  o = !n && !r && !i && je(e),
                  s = n || r || i || o,
                  a = s
                    ? (function (e, t) {
                        for (var n = -1, r = Array(e); ++n < e; ) r[n] = t(n);
                        return r;
                      })(e.length, String)
                    : [],
                  l = a.length;
                for (var c in e)
                  (!t && !H.call(e, c)) ||
                    (s &&
                      ("length" == c ||
                        (i && ("offset" == c || "parent" == c)) ||
                        (o &&
                          ("buffer" == c ||
                            "byteLength" == c ||
                            "byteOffset" == c)) ||
                        Me(c, l))) ||
                    a.push(c);
                return a;
              })(e)
            : (function (e) {
                if (
                  ((n = (t = e) && t.constructor),
                  t !== (("function" == typeof n && n.prototype) || j))
                )
                  return ne(e);
                var t,
                  n,
                  r = [];
                for (var i in Object(e))
                  H.call(e, i) && "constructor" != i && r.push(i);
                return r;
              })(e);
        }
        e.exports = function (e, t) {
          return Ae(e, t);
        };
      },
      9593: (e, t, n) => {
        "use strict";
        const r = n(4411),
          i = Symbol("max"),
          o = Symbol("length"),
          s = Symbol("lengthCalculator"),
          a = Symbol("allowStale"),
          l = Symbol("maxAge"),
          c = Symbol("dispose"),
          u = Symbol("noDisposeOnSet"),
          d = Symbol("lruList"),
          h = Symbol("cache"),
          p = Symbol("updateAgeOnGet"),
          f = () => 1,
          m = (e, t, n) => {
            const r = e[h].get(t);
            if (r) {
              const t = r.value;
              if (g(e, t)) {
                if ((b(e, r), !e[a])) return;
              } else
                n && (e[p] && (r.value.now = Date.now()), e[d].unshiftNode(r));
              return t.value;
            }
          },
          g = (e, t) => {
            if (!t || (!t.maxAge && !e[l])) return !1;
            const n = Date.now() - t.now;
            return t.maxAge ? n > t.maxAge : e[l] && n > e[l];
          },
          w = (e) => {
            if (e[o] > e[i])
              for (let t = e[d].tail; e[o] > e[i] && null !== t; ) {
                const n = t.prev;
                (b(e, t), (t = n));
              }
          },
          b = (e, t) => {
            if (t) {
              const n = t.value;
              (e[c] && e[c](n.key, n.value),
                (e[o] -= n.length),
                e[h].delete(n.key),
                e[d].removeNode(t));
            }
          };
        class y {
          constructor(e, t, n, r, i) {
            ((this.key = e),
              (this.value = t),
              (this.length = n),
              (this.now = r),
              (this.maxAge = i || 0));
          }
        }
        const v = (e, t, n, r) => {
          let i = n.value;
          (g(e, i) && (b(e, n), e[a] || (i = void 0)),
            i && t.call(r, i.value, i.key, e));
        };
        e.exports = class {
          constructor(e) {
            if (
              ("number" == typeof e && (e = { max: e }),
              e || (e = {}),
              e.max && ("number" != typeof e.max || e.max < 0))
            )
              throw new TypeError("max must be a non-negative number");
            this[i] = e.max || 1 / 0;
            const t = e.length || f;
            if (
              ((this[s] = "function" != typeof t ? f : t),
              (this[a] = e.stale || !1),
              e.maxAge && "number" != typeof e.maxAge)
            )
              throw new TypeError("maxAge must be a number");
            ((this[l] = e.maxAge || 0),
              (this[c] = e.dispose),
              (this[u] = e.noDisposeOnSet || !1),
              (this[p] = e.updateAgeOnGet || !1),
              this.reset());
          }
          set max(e) {
            if ("number" != typeof e || e < 0)
              throw new TypeError("max must be a non-negative number");
            ((this[i] = e || 1 / 0), w(this));
          }
          get max() {
            return this[i];
          }
          set allowStale(e) {
            this[a] = !!e;
          }
          get allowStale() {
            return this[a];
          }
          set maxAge(e) {
            if ("number" != typeof e)
              throw new TypeError("maxAge must be a non-negative number");
            ((this[l] = e), w(this));
          }
          get maxAge() {
            return this[l];
          }
          set lengthCalculator(e) {
            ("function" != typeof e && (e = f),
              e !== this[s] &&
                ((this[s] = e),
                (this[o] = 0),
                this[d].forEach((e) => {
                  ((e.length = this[s](e.value, e.key)), (this[o] += e.length));
                })),
              w(this));
          }
          get lengthCalculator() {
            return this[s];
          }
          get length() {
            return this[o];
          }
          get itemCount() {
            return this[d].length;
          }
          rforEach(e, t) {
            t = t || this;
            for (let n = this[d].tail; null !== n; ) {
              const r = n.prev;
              (v(this, e, n, t), (n = r));
            }
          }
          forEach(e, t) {
            t = t || this;
            for (let n = this[d].head; null !== n; ) {
              const r = n.next;
              (v(this, e, n, t), (n = r));
            }
          }
          keys() {
            return this[d].toArray().map((e) => e.key);
          }
          values() {
            return this[d].toArray().map((e) => e.value);
          }
          reset() {
            (this[c] &&
              this[d] &&
              this[d].length &&
              this[d].forEach((e) => this[c](e.key, e.value)),
              (this[h] = new Map()),
              (this[d] = new r()),
              (this[o] = 0));
          }
          dump() {
            return this[d]
              .map(
                (e) =>
                  !g(this, e) && {
                    k: e.key,
                    v: e.value,
                    e: e.now + (e.maxAge || 0),
                  },
              )
              .toArray()
              .filter((e) => e);
          }
          dumpLru() {
            return this[d];
          }
          set(e, t, n) {
            if ((n = n || this[l]) && "number" != typeof n)
              throw new TypeError("maxAge must be a number");
            const r = n ? Date.now() : 0,
              a = this[s](t, e);
            if (this[h].has(e)) {
              if (a > this[i]) return (b(this, this[h].get(e)), !1);
              const s = this[h].get(e).value;
              return (
                this[c] && (this[u] || this[c](e, s.value)),
                (s.now = r),
                (s.maxAge = n),
                (s.value = t),
                (this[o] += a - s.length),
                (s.length = a),
                this.get(e),
                w(this),
                !0
              );
            }
            const p = new y(e, t, a, r, n);
            return p.length > this[i]
              ? (this[c] && this[c](e, t), !1)
              : ((this[o] += p.length),
                this[d].unshift(p),
                this[h].set(e, this[d].head),
                w(this),
                !0);
          }
          has(e) {
            if (!this[h].has(e)) return !1;
            const t = this[h].get(e).value;
            return !g(this, t);
          }
          get(e) {
            return m(this, e, !0);
          }
          peek(e) {
            return m(this, e, !1);
          }
          pop() {
            const e = this[d].tail;
            return e ? (b(this, e), e.value) : null;
          }
          del(e) {
            b(this, this[h].get(e));
          }
          load(e) {
            this.reset();
            const t = Date.now();
            for (let n = e.length - 1; n >= 0; n--) {
              const r = e[n],
                i = r.e || 0;
              if (0 === i) this.set(r.k, r.v);
              else {
                const e = i - t;
                e > 0 && this.set(r.k, r.v, e);
              }
            }
          }
          prune() {
            this[h].forEach((e, t) => m(this, t, !1));
          }
        };
      },
      6099: (e, t, n) => {
        !(function (e) {
          ((e.parser = function (e, t) {
            return new i(e, t);
          }),
            (e.SAXParser = i),
            (e.SAXStream = s),
            (e.createStream = function (e, t) {
              return new s(e, t);
            }),
            (e.MAX_BUFFER_LENGTH = 65536));
          var t,
            r = [
              "comment",
              "sgmlDecl",
              "textNode",
              "tagName",
              "doctype",
              "procInstName",
              "procInstBody",
              "entity",
              "attribName",
              "attribValue",
              "cdata",
              "script",
            ];
          function i(t, n) {
            if (!(this instanceof i)) return new i(t, n);
            var o = this;
            (!(function (e) {
              for (var t = 0, n = r.length; t < n; t++) e[r[t]] = "";
            })(o),
              (o.q = o.c = ""),
              (o.bufferCheckPosition = e.MAX_BUFFER_LENGTH),
              (o.opt = n || {}),
              (o.opt.lowercase = o.opt.lowercase || o.opt.lowercasetags),
              (o.looseCase = o.opt.lowercase ? "toLowerCase" : "toUpperCase"),
              (o.tags = []),
              (o.closed = o.closedRoot = o.sawRoot = !1),
              (o.tag = o.error = null),
              (o.strict = !!t),
              (o.noscript = !(!t && !o.opt.noscript)),
              (o.state = C.BEGIN),
              (o.strictEntities = o.opt.strictEntities),
              (o.ENTITIES = o.strictEntities
                ? Object.create(e.XML_ENTITIES)
                : Object.create(e.ENTITIES)),
              (o.attribList = []),
              o.opt.xmlns && (o.ns = Object.create(c)),
              (o.trackPosition = !1 !== o.opt.position),
              o.trackPosition && (o.position = o.line = o.column = 0),
              A(o, "onready"));
          }
          ((e.EVENTS = [
            "text",
            "processinginstruction",
            "sgmldeclaration",
            "doctype",
            "comment",
            "opentagstart",
            "attribute",
            "opentag",
            "closetag",
            "opencdata",
            "cdata",
            "closecdata",
            "error",
            "end",
            "ready",
            "script",
            "opennamespace",
            "closenamespace",
          ]),
            Object.create ||
              (Object.create = function (e) {
                function t() {}
                return ((t.prototype = e), new t());
              }),
            Object.keys ||
              (Object.keys = function (e) {
                var t = [];
                for (var n in e) e.hasOwnProperty(n) && t.push(n);
                return t;
              }),
            (i.prototype = {
              end: function () {
                R(this);
              },
              write: function (t) {
                var n = this;
                if (this.error) throw this.error;
                if (n.closed)
                  return O(
                    n,
                    "Cannot write after close. Assign an onready handler.",
                  );
                if (null === t) return R(n);
                "object" == typeof t && (t = t.toString());
                for (var i = 0, o = ""; (o = $(t, i++)), (n.c = o), o; )
                  switch (
                    (n.trackPosition &&
                      (n.position++,
                      "\n" === o ? (n.line++, (n.column = 0)) : n.column++),
                    n.state)
                  ) {
                    case C.BEGIN:
                      if (((n.state = C.BEGIN_WHITESPACE), "\ufeff" === o))
                        continue;
                      U(n, o);
                      continue;
                    case C.BEGIN_WHITESPACE:
                      U(n, o);
                      continue;
                    case C.TEXT:
                      if (n.sawRoot && !n.closedRoot) {
                        for (var s = i - 1; o && "<" !== o && "&" !== o; )
                          (o = $(t, i++)) &&
                            n.trackPosition &&
                            (n.position++,
                            "\n" === o
                              ? (n.line++, (n.column = 0))
                              : n.column++);
                        n.textNode += t.substring(s, i - 1);
                      }
                      "<" !== o || (n.sawRoot && n.closedRoot && !n.strict)
                        ? (f(o) ||
                            (n.sawRoot && !n.closedRoot) ||
                            S(n, "Text data outside of root node."),
                          "&" === o
                            ? (n.state = C.TEXT_ENTITY)
                            : (n.textNode += o))
                        : ((n.state = C.OPEN_WAKA),
                          (n.startTagPosition = n.position));
                      continue;
                    case C.SCRIPT:
                      "<" === o ? (n.state = C.SCRIPT_ENDING) : (n.script += o);
                      continue;
                    case C.SCRIPT_ENDING:
                      "/" === o
                        ? (n.state = C.CLOSE_TAG)
                        : ((n.script += "<" + o), (n.state = C.SCRIPT));
                      continue;
                    case C.OPEN_WAKA:
                      if ("!" === o)
                        ((n.state = C.SGML_DECL), (n.sgmlDecl = ""));
                      else if (f(o));
                      else if (w(u, o))
                        ((n.state = C.OPEN_TAG), (n.tagName = o));
                      else if ("/" === o)
                        ((n.state = C.CLOSE_TAG), (n.tagName = ""));
                      else if ("?" === o)
                        ((n.state = C.PROC_INST),
                          (n.procInstName = n.procInstBody = ""));
                      else {
                        if (
                          (S(n, "Unencoded <"),
                          n.startTagPosition + 1 < n.position)
                        ) {
                          var a = n.position - n.startTagPosition;
                          o = new Array(a).join(" ") + o;
                        }
                        ((n.textNode += "<" + o), (n.state = C.TEXT));
                      }
                      continue;
                    case C.SGML_DECL:
                      "[CDATA[" === (n.sgmlDecl + o).toUpperCase()
                        ? (T(n, "onopencdata"),
                          (n.state = C.CDATA),
                          (n.sgmlDecl = ""),
                          (n.cdata = ""))
                        : n.sgmlDecl + o === "--"
                          ? ((n.state = C.COMMENT),
                            (n.comment = ""),
                            (n.sgmlDecl = ""))
                          : "DOCTYPE" === (n.sgmlDecl + o).toUpperCase()
                            ? ((n.state = C.DOCTYPE),
                              (n.doctype || n.sawRoot) &&
                                S(
                                  n,
                                  "Inappropriately located doctype declaration",
                                ),
                              (n.doctype = ""),
                              (n.sgmlDecl = ""))
                            : ">" === o
                              ? (T(n, "onsgmldeclaration", n.sgmlDecl),
                                (n.sgmlDecl = ""),
                                (n.state = C.TEXT))
                              : m(o)
                                ? ((n.state = C.SGML_DECL_QUOTED),
                                  (n.sgmlDecl += o))
                                : (n.sgmlDecl += o);
                      continue;
                    case C.SGML_DECL_QUOTED:
                      (o === n.q && ((n.state = C.SGML_DECL), (n.q = "")),
                        (n.sgmlDecl += o));
                      continue;
                    case C.DOCTYPE:
                      ">" === o
                        ? ((n.state = C.TEXT),
                          T(n, "ondoctype", n.doctype),
                          (n.doctype = !0))
                        : ((n.doctype += o),
                          "[" === o
                            ? (n.state = C.DOCTYPE_DTD)
                            : m(o) &&
                              ((n.state = C.DOCTYPE_QUOTED), (n.q = o)));
                      continue;
                    case C.DOCTYPE_QUOTED:
                      ((n.doctype += o),
                        o === n.q && ((n.q = ""), (n.state = C.DOCTYPE)));
                      continue;
                    case C.DOCTYPE_DTD:
                      ((n.doctype += o),
                        "]" === o
                          ? (n.state = C.DOCTYPE)
                          : m(o) &&
                            ((n.state = C.DOCTYPE_DTD_QUOTED), (n.q = o)));
                      continue;
                    case C.DOCTYPE_DTD_QUOTED:
                      ((n.doctype += o),
                        o === n.q && ((n.state = C.DOCTYPE_DTD), (n.q = "")));
                      continue;
                    case C.COMMENT:
                      "-" === o
                        ? (n.state = C.COMMENT_ENDING)
                        : (n.comment += o);
                      continue;
                    case C.COMMENT_ENDING:
                      "-" === o
                        ? ((n.state = C.COMMENT_ENDED),
                          (n.comment = k(n.opt, n.comment)),
                          n.comment && T(n, "oncomment", n.comment),
                          (n.comment = ""))
                        : ((n.comment += "-" + o), (n.state = C.COMMENT));
                      continue;
                    case C.COMMENT_ENDED:
                      ">" !== o
                        ? (S(n, "Malformed comment"),
                          (n.comment += "--" + o),
                          (n.state = C.COMMENT))
                        : (n.state = C.TEXT);
                      continue;
                    case C.CDATA:
                      "]" === o ? (n.state = C.CDATA_ENDING) : (n.cdata += o);
                      continue;
                    case C.CDATA_ENDING:
                      "]" === o
                        ? (n.state = C.CDATA_ENDING_2)
                        : ((n.cdata += "]" + o), (n.state = C.CDATA));
                      continue;
                    case C.CDATA_ENDING_2:
                      ">" === o
                        ? (n.cdata && T(n, "oncdata", n.cdata),
                          T(n, "onclosecdata"),
                          (n.cdata = ""),
                          (n.state = C.TEXT))
                        : "]" === o
                          ? (n.cdata += "]")
                          : ((n.cdata += "]]" + o), (n.state = C.CDATA));
                      continue;
                    case C.PROC_INST:
                      "?" === o
                        ? (n.state = C.PROC_INST_ENDING)
                        : f(o)
                          ? (n.state = C.PROC_INST_BODY)
                          : (n.procInstName += o);
                      continue;
                    case C.PROC_INST_BODY:
                      if (!n.procInstBody && f(o)) continue;
                      "?" === o
                        ? (n.state = C.PROC_INST_ENDING)
                        : (n.procInstBody += o);
                      continue;
                    case C.PROC_INST_ENDING:
                      ">" === o
                        ? (T(n, "onprocessinginstruction", {
                            name: n.procInstName,
                            body: n.procInstBody,
                          }),
                          (n.procInstName = n.procInstBody = ""),
                          (n.state = C.TEXT))
                        : ((n.procInstBody += "?" + o),
                          (n.state = C.PROC_INST_BODY));
                      continue;
                    case C.OPEN_TAG:
                      w(d, o)
                        ? (n.tagName += o)
                        : (M(n),
                          ">" === o
                            ? D(n)
                            : "/" === o
                              ? (n.state = C.OPEN_TAG_SLASH)
                              : (f(o) || S(n, "Invalid character in tag name"),
                                (n.state = C.ATTRIB)));
                      continue;
                    case C.OPEN_TAG_SLASH:
                      ">" === o
                        ? (D(n, !0), N(n))
                        : (S(
                            n,
                            "Forward-slash in opening tag not followed by >",
                          ),
                          (n.state = C.ATTRIB));
                      continue;
                    case C.ATTRIB:
                      if (f(o)) continue;
                      ">" === o
                        ? D(n)
                        : "/" === o
                          ? (n.state = C.OPEN_TAG_SLASH)
                          : w(u, o)
                            ? ((n.attribName = o),
                              (n.attribValue = ""),
                              (n.state = C.ATTRIB_NAME))
                            : S(n, "Invalid attribute name");
                      continue;
                    case C.ATTRIB_NAME:
                      "=" === o
                        ? (n.state = C.ATTRIB_VALUE)
                        : ">" === o
                          ? (S(n, "Attribute without value"),
                            (n.attribValue = n.attribName),
                            P(n),
                            D(n))
                          : f(o)
                            ? (n.state = C.ATTRIB_NAME_SAW_WHITE)
                            : w(d, o)
                              ? (n.attribName += o)
                              : S(n, "Invalid attribute name");
                      continue;
                    case C.ATTRIB_NAME_SAW_WHITE:
                      if ("=" === o) n.state = C.ATTRIB_VALUE;
                      else {
                        if (f(o)) continue;
                        (S(n, "Attribute without value"),
                          (n.tag.attributes[n.attribName] = ""),
                          (n.attribValue = ""),
                          T(n, "onattribute", {
                            name: n.attribName,
                            value: "",
                          }),
                          (n.attribName = ""),
                          ">" === o
                            ? D(n)
                            : w(u, o)
                              ? ((n.attribName = o), (n.state = C.ATTRIB_NAME))
                              : (S(n, "Invalid attribute name"),
                                (n.state = C.ATTRIB)));
                      }
                      continue;
                    case C.ATTRIB_VALUE:
                      if (f(o)) continue;
                      m(o)
                        ? ((n.q = o), (n.state = C.ATTRIB_VALUE_QUOTED))
                        : (S(n, "Unquoted attribute value"),
                          (n.state = C.ATTRIB_VALUE_UNQUOTED),
                          (n.attribValue = o));
                      continue;
                    case C.ATTRIB_VALUE_QUOTED:
                      if (o !== n.q) {
                        "&" === o
                          ? (n.state = C.ATTRIB_VALUE_ENTITY_Q)
                          : (n.attribValue += o);
                        continue;
                      }
                      (P(n), (n.q = ""), (n.state = C.ATTRIB_VALUE_CLOSED));
                      continue;
                    case C.ATTRIB_VALUE_CLOSED:
                      f(o)
                        ? (n.state = C.ATTRIB)
                        : ">" === o
                          ? D(n)
                          : "/" === o
                            ? (n.state = C.OPEN_TAG_SLASH)
                            : w(u, o)
                              ? (S(n, "No whitespace between attributes"),
                                (n.attribName = o),
                                (n.attribValue = ""),
                                (n.state = C.ATTRIB_NAME))
                              : S(n, "Invalid attribute name");
                      continue;
                    case C.ATTRIB_VALUE_UNQUOTED:
                      if (!g(o)) {
                        "&" === o
                          ? (n.state = C.ATTRIB_VALUE_ENTITY_U)
                          : (n.attribValue += o);
                        continue;
                      }
                      (P(n), ">" === o ? D(n) : (n.state = C.ATTRIB));
                      continue;
                    case C.CLOSE_TAG:
                      if (n.tagName)
                        ">" === o
                          ? N(n)
                          : w(d, o)
                            ? (n.tagName += o)
                            : n.script
                              ? ((n.script += "</" + n.tagName),
                                (n.tagName = ""),
                                (n.state = C.SCRIPT))
                              : (f(o) || S(n, "Invalid tagname in closing tag"),
                                (n.state = C.CLOSE_TAG_SAW_WHITE));
                      else {
                        if (f(o)) continue;
                        b(u, o)
                          ? n.script
                            ? ((n.script += "</" + o), (n.state = C.SCRIPT))
                            : S(n, "Invalid tagname in closing tag.")
                          : (n.tagName = o);
                      }
                      continue;
                    case C.CLOSE_TAG_SAW_WHITE:
                      if (f(o)) continue;
                      ">" === o
                        ? N(n)
                        : S(n, "Invalid characters in closing tag");
                      continue;
                    case C.TEXT_ENTITY:
                    case C.ATTRIB_VALUE_ENTITY_Q:
                    case C.ATTRIB_VALUE_ENTITY_U:
                      var l, c;
                      switch (n.state) {
                        case C.TEXT_ENTITY:
                          ((l = C.TEXT), (c = "textNode"));
                          break;
                        case C.ATTRIB_VALUE_ENTITY_Q:
                          ((l = C.ATTRIB_VALUE_QUOTED), (c = "attribValue"));
                          break;
                        case C.ATTRIB_VALUE_ENTITY_U:
                          ((l = C.ATTRIB_VALUE_UNQUOTED), (c = "attribValue"));
                      }
                      ";" === o
                        ? ((n[c] += F(n)), (n.entity = ""), (n.state = l))
                        : w(n.entity.length ? p : h, o)
                          ? (n.entity += o)
                          : (S(n, "Invalid character in entity name"),
                            (n[c] += "&" + n.entity + o),
                            (n.entity = ""),
                            (n.state = l));
                      continue;
                    default:
                      throw new Error(n, "Unknown state: " + n.state);
                  }
                return (
                  n.position >= n.bufferCheckPosition &&
                    (function (t) {
                      for (
                        var n = Math.max(e.MAX_BUFFER_LENGTH, 10),
                          i = 0,
                          o = 0,
                          s = r.length;
                        o < s;
                        o++
                      ) {
                        var a = t[r[o]].length;
                        if (a > n)
                          switch (r[o]) {
                            case "textNode":
                              I(t);
                              break;
                            case "cdata":
                              (T(t, "oncdata", t.cdata), (t.cdata = ""));
                              break;
                            case "script":
                              (T(t, "onscript", t.script), (t.script = ""));
                              break;
                            default:
                              O(t, "Max buffer length exceeded: " + r[o]);
                          }
                        i = Math.max(i, a);
                      }
                      var l = e.MAX_BUFFER_LENGTH - i;
                      t.bufferCheckPosition = l + t.position;
                    })(n),
                  n
                );
              },
              resume: function () {
                return ((this.error = null), this);
              },
              close: function () {
                return this.write(null);
              },
              flush: function () {
                var e;
                (I((e = this)),
                  "" !== e.cdata && (T(e, "oncdata", e.cdata), (e.cdata = "")),
                  "" !== e.script &&
                    (T(e, "onscript", e.script), (e.script = "")));
              },
            }));
          try {
            t = n(2781).Stream;
          } catch (e) {
            t = function () {};
          }
          var o = e.EVENTS.filter(function (e) {
            return "error" !== e && "end" !== e;
          });
          function s(e, n) {
            if (!(this instanceof s)) return new s(e, n);
            (t.apply(this),
              (this._parser = new i(e, n)),
              (this.writable = !0),
              (this.readable = !0));
            var r = this;
            ((this._parser.onend = function () {
              r.emit("end");
            }),
              (this._parser.onerror = function (e) {
                (r.emit("error", e), (r._parser.error = null));
              }),
              (this._decoder = null),
              o.forEach(function (e) {
                Object.defineProperty(r, "on" + e, {
                  get: function () {
                    return r._parser["on" + e];
                  },
                  set: function (t) {
                    if (!t)
                      return (
                        r.removeAllListeners(e),
                        (r._parser["on" + e] = t),
                        t
                      );
                    r.on(e, t);
                  },
                  enumerable: !0,
                  configurable: !1,
                });
              }));
          }
          ((s.prototype = Object.create(t.prototype, {
            constructor: { value: s },
          })),
            (s.prototype.write = function (e) {
              if (
                "function" == typeof Buffer &&
                "function" == typeof Buffer.isBuffer &&
                Buffer.isBuffer(e)
              ) {
                if (!this._decoder) {
                  var t = n(1576).StringDecoder;
                  this._decoder = new t("utf8");
                }
                e = this._decoder.write(e);
              }
              return (
                this._parser.write(e.toString()),
                this.emit("data", e),
                !0
              );
            }),
            (s.prototype.end = function (e) {
              return (e && e.length && this.write(e), this._parser.end(), !0);
            }),
            (s.prototype.on = function (e, n) {
              var r = this;
              return (
                r._parser["on" + e] ||
                  -1 === o.indexOf(e) ||
                  (r._parser["on" + e] = function () {
                    var t =
                      1 === arguments.length
                        ? [arguments[0]]
                        : Array.apply(null, arguments);
                    (t.splice(0, 0, e), r.emit.apply(r, t));
                  }),
                t.prototype.on.call(r, e, n)
              );
            }));
          var a = "http://www.w3.org/XML/1998/namespace",
            l = "http://www.w3.org/2000/xmlns/",
            c = { xml: a, xmlns: l },
            u =
              /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
            d =
              /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/,
            h =
              /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
            p =
              /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
          function f(e) {
            return " " === e || "\n" === e || "\r" === e || "\t" === e;
          }
          function m(e) {
            return '"' === e || "'" === e;
          }
          function g(e) {
            return ">" === e || f(e);
          }
          function w(e, t) {
            return e.test(t);
          }
          function b(e, t) {
            return !w(e, t);
          }
          var y,
            v,
            E,
            C = 0;
          for (var _ in ((e.STATE = {
            BEGIN: C++,
            BEGIN_WHITESPACE: C++,
            TEXT: C++,
            TEXT_ENTITY: C++,
            OPEN_WAKA: C++,
            SGML_DECL: C++,
            SGML_DECL_QUOTED: C++,
            DOCTYPE: C++,
            DOCTYPE_QUOTED: C++,
            DOCTYPE_DTD: C++,
            DOCTYPE_DTD_QUOTED: C++,
            COMMENT_STARTING: C++,
            COMMENT: C++,
            COMMENT_ENDING: C++,
            COMMENT_ENDED: C++,
            CDATA: C++,
            CDATA_ENDING: C++,
            CDATA_ENDING_2: C++,
            PROC_INST: C++,
            PROC_INST_BODY: C++,
            PROC_INST_ENDING: C++,
            OPEN_TAG: C++,
            OPEN_TAG_SLASH: C++,
            ATTRIB: C++,
            ATTRIB_NAME: C++,
            ATTRIB_NAME_SAW_WHITE: C++,
            ATTRIB_VALUE: C++,
            ATTRIB_VALUE_QUOTED: C++,
            ATTRIB_VALUE_CLOSED: C++,
            ATTRIB_VALUE_UNQUOTED: C++,
            ATTRIB_VALUE_ENTITY_Q: C++,
            ATTRIB_VALUE_ENTITY_U: C++,
            CLOSE_TAG: C++,
            CLOSE_TAG_SAW_WHITE: C++,
            SCRIPT: C++,
            SCRIPT_ENDING: C++,
          }),
          (e.XML_ENTITIES = {
            amp: "&",
            gt: ">",
            lt: "<",
            quot: '"',
            apos: "'",
          }),
          (e.ENTITIES = {
            amp: "&",
            gt: ">",
            lt: "<",
            quot: '"',
            apos: "'",
            AElig: 198,
            Aacute: 193,
            Acirc: 194,
            Agrave: 192,
            Aring: 197,
            Atilde: 195,
            Auml: 196,
            Ccedil: 199,
            ETH: 208,
            Eacute: 201,
            Ecirc: 202,
            Egrave: 200,
            Euml: 203,
            Iacute: 205,
            Icirc: 206,
            Igrave: 204,
            Iuml: 207,
            Ntilde: 209,
            Oacute: 211,
            Ocirc: 212,
            Ograve: 210,
            Oslash: 216,
            Otilde: 213,
            Ouml: 214,
            THORN: 222,
            Uacute: 218,
            Ucirc: 219,
            Ugrave: 217,
            Uuml: 220,
            Yacute: 221,
            aacute: 225,
            acirc: 226,
            aelig: 230,
            agrave: 224,
            aring: 229,
            atilde: 227,
            auml: 228,
            ccedil: 231,
            eacute: 233,
            ecirc: 234,
            egrave: 232,
            eth: 240,
            euml: 235,
            iacute: 237,
            icirc: 238,
            igrave: 236,
            iuml: 239,
            ntilde: 241,
            oacute: 243,
            ocirc: 244,
            ograve: 242,
            oslash: 248,
            otilde: 245,
            ouml: 246,
            szlig: 223,
            thorn: 254,
            uacute: 250,
            ucirc: 251,
            ugrave: 249,
            uuml: 252,
            yacute: 253,
            yuml: 255,
            copy: 169,
            reg: 174,
            nbsp: 160,
            iexcl: 161,
            cent: 162,
            pound: 163,
            curren: 164,
            yen: 165,
            brvbar: 166,
            sect: 167,
            uml: 168,
            ordf: 170,
            laquo: 171,
            not: 172,
            shy: 173,
            macr: 175,
            deg: 176,
            plusmn: 177,
            sup1: 185,
            sup2: 178,
            sup3: 179,
            acute: 180,
            micro: 181,
            para: 182,
            middot: 183,
            cedil: 184,
            ordm: 186,
            raquo: 187,
            frac14: 188,
            frac12: 189,
            frac34: 190,
            iquest: 191,
            times: 215,
            divide: 247,
            OElig: 338,
            oelig: 339,
            Scaron: 352,
            scaron: 353,
            Yuml: 376,
            fnof: 402,
            circ: 710,
            tilde: 732,
            Alpha: 913,
            Beta: 914,
            Gamma: 915,
            Delta: 916,
            Epsilon: 917,
            Zeta: 918,
            Eta: 919,
            Theta: 920,
            Iota: 921,
            Kappa: 922,
            Lambda: 923,
            Mu: 924,
            Nu: 925,
            Xi: 926,
            Omicron: 927,
            Pi: 928,
            Rho: 929,
            Sigma: 931,
            Tau: 932,
            Upsilon: 933,
            Phi: 934,
            Chi: 935,
            Psi: 936,
            Omega: 937,
            alpha: 945,
            beta: 946,
            gamma: 947,
            delta: 948,
            epsilon: 949,
            zeta: 950,
            eta: 951,
            theta: 952,
            iota: 953,
            kappa: 954,
            lambda: 955,
            mu: 956,
            nu: 957,
            xi: 958,
            omicron: 959,
            pi: 960,
            rho: 961,
            sigmaf: 962,
            sigma: 963,
            tau: 964,
            upsilon: 965,
            phi: 966,
            chi: 967,
            psi: 968,
            omega: 969,
            thetasym: 977,
            upsih: 978,
            piv: 982,
            ensp: 8194,
            emsp: 8195,
            thinsp: 8201,
            zwnj: 8204,
            zwj: 8205,
            lrm: 8206,
            rlm: 8207,
            ndash: 8211,
            mdash: 8212,
            lsquo: 8216,
            rsquo: 8217,
            sbquo: 8218,
            ldquo: 8220,
            rdquo: 8221,
            bdquo: 8222,
            dagger: 8224,
            Dagger: 8225,
            bull: 8226,
            hellip: 8230,
            permil: 8240,
            prime: 8242,
            Prime: 8243,
            lsaquo: 8249,
            rsaquo: 8250,
            oline: 8254,
            frasl: 8260,
            euro: 8364,
            image: 8465,
            weierp: 8472,
            real: 8476,
            trade: 8482,
            alefsym: 8501,
            larr: 8592,
            uarr: 8593,
            rarr: 8594,
            darr: 8595,
            harr: 8596,
            crarr: 8629,
            lArr: 8656,
            uArr: 8657,
            rArr: 8658,
            dArr: 8659,
            hArr: 8660,
            forall: 8704,
            part: 8706,
            exist: 8707,
            empty: 8709,
            nabla: 8711,
            isin: 8712,
            notin: 8713,
            ni: 8715,
            prod: 8719,
            sum: 8721,
            minus: 8722,
            lowast: 8727,
            radic: 8730,
            prop: 8733,
            infin: 8734,
            ang: 8736,
            and: 8743,
            or: 8744,
            cap: 8745,
            cup: 8746,
            int: 8747,
            there4: 8756,
            sim: 8764,
            cong: 8773,
            asymp: 8776,
            ne: 8800,
            equiv: 8801,
            le: 8804,
            ge: 8805,
            sub: 8834,
            sup: 8835,
            nsub: 8836,
            sube: 8838,
            supe: 8839,
            oplus: 8853,
            otimes: 8855,
            perp: 8869,
            sdot: 8901,
            lceil: 8968,
            rceil: 8969,
            lfloor: 8970,
            rfloor: 8971,
            lang: 9001,
            rang: 9002,
            loz: 9674,
            spades: 9824,
            clubs: 9827,
            hearts: 9829,
            diams: 9830,
          }),
          Object.keys(e.ENTITIES).forEach(function (t) {
            var n = e.ENTITIES[t],
              r = "number" == typeof n ? String.fromCharCode(n) : n;
            e.ENTITIES[t] = r;
          }),
          e.STATE))
            e.STATE[e.STATE[_]] = _;
          function A(e, t, n) {
            e[t] && e[t](n);
          }
          function T(e, t, n) {
            (e.textNode && I(e), A(e, t, n));
          }
          function I(e) {
            ((e.textNode = k(e.opt, e.textNode)),
              e.textNode && A(e, "ontext", e.textNode),
              (e.textNode = ""));
          }
          function k(e, t) {
            return (
              e.trim && (t = t.trim()),
              e.normalize && (t = t.replace(/\s+/g, " ")),
              t
            );
          }
          function O(e, t) {
            return (
              I(e),
              e.trackPosition &&
                (t +=
                  "\nLine: " +
                  e.line +
                  "\nColumn: " +
                  e.column +
                  "\nChar: " +
                  e.c),
              (t = new Error(t)),
              (e.error = t),
              A(e, "onerror", t),
              e
            );
          }
          function R(e) {
            return (
              e.sawRoot && !e.closedRoot && S(e, "Unclosed root tag"),
              e.state !== C.BEGIN &&
                e.state !== C.BEGIN_WHITESPACE &&
                e.state !== C.TEXT &&
                O(e, "Unexpected end"),
              I(e),
              (e.c = ""),
              (e.closed = !0),
              A(e, "onend"),
              i.call(e, e.strict, e.opt),
              e
            );
          }
          function S(e, t) {
            if ("object" != typeof e || !(e instanceof i))
              throw new Error("bad call to strictFail");
            e.strict && O(e, t);
          }
          function M(e) {
            e.strict || (e.tagName = e.tagName[e.looseCase]());
            var t = e.tags[e.tags.length - 1] || e,
              n = (e.tag = { name: e.tagName, attributes: {} });
            (e.opt.xmlns && (n.ns = t.ns),
              (e.attribList.length = 0),
              T(e, "onopentagstart", n));
          }
          function x(e, t) {
            var n = e.indexOf(":") < 0 ? ["", e] : e.split(":"),
              r = n[0],
              i = n[1];
            return (
              t && "xmlns" === e && ((r = "xmlns"), (i = "")),
              { prefix: r, local: i }
            );
          }
          function P(e) {
            if (
              (e.strict || (e.attribName = e.attribName[e.looseCase]()),
              -1 !== e.attribList.indexOf(e.attribName) ||
                e.tag.attributes.hasOwnProperty(e.attribName))
            )
              e.attribName = e.attribValue = "";
            else {
              if (e.opt.xmlns) {
                var t = x(e.attribName, !0),
                  n = t.prefix,
                  r = t.local;
                if ("xmlns" === n)
                  if ("xml" === r && e.attribValue !== a)
                    S(
                      e,
                      "xml: prefix must be bound to " +
                        a +
                        "\nActual: " +
                        e.attribValue,
                    );
                  else if ("xmlns" === r && e.attribValue !== l)
                    S(
                      e,
                      "xmlns: prefix must be bound to " +
                        l +
                        "\nActual: " +
                        e.attribValue,
                    );
                  else {
                    var i = e.tag,
                      o = e.tags[e.tags.length - 1] || e;
                    (i.ns === o.ns && (i.ns = Object.create(o.ns)),
                      (i.ns[r] = e.attribValue));
                  }
                e.attribList.push([e.attribName, e.attribValue]);
              } else
                ((e.tag.attributes[e.attribName] = e.attribValue),
                  T(e, "onattribute", {
                    name: e.attribName,
                    value: e.attribValue,
                  }));
              e.attribName = e.attribValue = "";
            }
          }
          function D(e, t) {
            if (e.opt.xmlns) {
              var n = e.tag,
                r = x(e.tagName);
              ((n.prefix = r.prefix),
                (n.local = r.local),
                (n.uri = n.ns[r.prefix] || ""),
                n.prefix &&
                  !n.uri &&
                  (S(
                    e,
                    "Unbound namespace prefix: " + JSON.stringify(e.tagName),
                  ),
                  (n.uri = r.prefix)));
              var i = e.tags[e.tags.length - 1] || e;
              n.ns &&
                i.ns !== n.ns &&
                Object.keys(n.ns).forEach(function (t) {
                  T(e, "onopennamespace", { prefix: t, uri: n.ns[t] });
                });
              for (var o = 0, s = e.attribList.length; o < s; o++) {
                var a = e.attribList[o],
                  l = a[0],
                  c = a[1],
                  u = x(l, !0),
                  d = u.prefix,
                  h = u.local,
                  p = "" === d ? "" : n.ns[d] || "",
                  f = { name: l, value: c, prefix: d, local: h, uri: p };
                (d &&
                  "xmlns" !== d &&
                  !p &&
                  (S(e, "Unbound namespace prefix: " + JSON.stringify(d)),
                  (f.uri = d)),
                  (e.tag.attributes[l] = f),
                  T(e, "onattribute", f));
              }
              e.attribList.length = 0;
            }
            ((e.tag.isSelfClosing = !!t),
              (e.sawRoot = !0),
              e.tags.push(e.tag),
              T(e, "onopentag", e.tag),
              t ||
                (e.noscript || "script" !== e.tagName.toLowerCase()
                  ? (e.state = C.TEXT)
                  : (e.state = C.SCRIPT),
                (e.tag = null),
                (e.tagName = "")),
              (e.attribName = e.attribValue = ""),
              (e.attribList.length = 0));
          }
          function N(e) {
            if (!e.tagName)
              return (
                S(e, "Weird empty close tag."),
                (e.textNode += "</>"),
                void (e.state = C.TEXT)
              );
            if (e.script) {
              if ("script" !== e.tagName)
                return (
                  (e.script += "</" + e.tagName + ">"),
                  (e.tagName = ""),
                  void (e.state = C.SCRIPT)
                );
              (T(e, "onscript", e.script), (e.script = ""));
            }
            var t = e.tags.length,
              n = e.tagName;
            e.strict || (n = n[e.looseCase]());
            for (var r = n; t-- && e.tags[t].name !== r; )
              S(e, "Unexpected close tag");
            if (t < 0)
              return (
                S(e, "Unmatched closing tag: " + e.tagName),
                (e.textNode += "</" + e.tagName + ">"),
                void (e.state = C.TEXT)
              );
            e.tagName = n;
            for (var i = e.tags.length; i-- > t; ) {
              var o = (e.tag = e.tags.pop());
              ((e.tagName = e.tag.name), T(e, "onclosetag", e.tagName));
              var s = {};
              for (var a in o.ns) s[a] = o.ns[a];
              var l = e.tags[e.tags.length - 1] || e;
              e.opt.xmlns &&
                o.ns !== l.ns &&
                Object.keys(o.ns).forEach(function (t) {
                  var n = o.ns[t];
                  T(e, "onclosenamespace", { prefix: t, uri: n });
                });
            }
            (0 === t && (e.closedRoot = !0),
              (e.tagName = e.attribValue = e.attribName = ""),
              (e.attribList.length = 0),
              (e.state = C.TEXT));
          }
          function F(e) {
            var t,
              n = e.entity,
              r = n.toLowerCase(),
              i = "";
            return e.ENTITIES[n]
              ? e.ENTITIES[n]
              : e.ENTITIES[r]
                ? e.ENTITIES[r]
                : ("#" === (n = r).charAt(0) &&
                    ("x" === n.charAt(1)
                      ? ((n = n.slice(2)),
                        (i = (t = parseInt(n, 16)).toString(16)))
                      : ((n = n.slice(1)),
                        (i = (t = parseInt(n, 10)).toString(10)))),
                  (n = n.replace(/^0+/, "")),
                  isNaN(t) || i.toLowerCase() !== n
                    ? (S(e, "Invalid character entity"), "&" + e.entity + ";")
                    : String.fromCodePoint(t));
          }
          function U(e, t) {
            "<" === t
              ? ((e.state = C.OPEN_WAKA), (e.startTagPosition = e.position))
              : f(t) ||
                (S(e, "Non-whitespace before first tag."),
                (e.textNode = t),
                (e.state = C.TEXT));
          }
          function $(e, t) {
            var n = "";
            return (t < e.length && (n = e.charAt(t)), n);
          }
          ((C = e.STATE),
            String.fromCodePoint ||
              ((y = String.fromCharCode),
              (v = Math.floor),
              (E = function () {
                var e,
                  t,
                  n = 16384,
                  r = [],
                  i = -1,
                  o = arguments.length;
                if (!o) return "";
                for (var s = ""; ++i < o; ) {
                  var a = Number(arguments[i]);
                  if (!isFinite(a) || a < 0 || a > 1114111 || v(a) !== a)
                    throw RangeError("Invalid code point: " + a);
                  (a <= 65535
                    ? r.push(a)
                    : ((e = 55296 + ((a -= 65536) >> 10)),
                      (t = (a % 1024) + 56320),
                      r.push(e, t)),
                    (i + 1 === o || r.length > n) &&
                      ((s += y.apply(null, r)), (r.length = 0)));
                }
                return s;
              }),
              Object.defineProperty
                ? Object.defineProperty(String, "fromCodePoint", {
                    value: E,
                    configurable: !0,
                    writable: !0,
                  })
                : (String.fromCodePoint = E)));
        })(t);
      },
      2130: (e, t, n) => {
        "use strict";
        const r = n(2037),
          i = n(6224),
          o = n(2146),
          { env: s } = process;
        let a;
        function l(e) {
          return (
            0 !== e && {
              level: e,
              hasBasic: !0,
              has256: e >= 2,
              has16m: e >= 3,
            }
          );
        }
        function c(e, t) {
          if (0 === a) return 0;
          if (o("color=16m") || o("color=full") || o("color=truecolor"))
            return 3;
          if (o("color=256")) return 2;
          if (e && !t && void 0 === a) return 0;
          const n = a || 0;
          if ("dumb" === s.TERM) return n;
          if ("win32" === process.platform) {
            const e = r.release().split(".");
            return Number(e[0]) >= 10 && Number(e[2]) >= 10586
              ? Number(e[2]) >= 14931
                ? 3
                : 2
              : 1;
          }
          if ("CI" in s)
            return [
              "TRAVIS",
              "CIRCLECI",
              "APPVEYOR",
              "GITLAB_CI",
              "GITHUB_ACTIONS",
              "BUILDKITE",
            ].some((e) => e in s) || "codeship" === s.CI_NAME
              ? 1
              : n;
          if ("TEAMCITY_VERSION" in s)
            return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(s.TEAMCITY_VERSION)
              ? 1
              : 0;
          if ("truecolor" === s.COLORTERM) return 3;
          if ("TERM_PROGRAM" in s) {
            const e = parseInt(
              (s.TERM_PROGRAM_VERSION || "").split(".")[0],
              10,
            );
            switch (s.TERM_PROGRAM) {
              case "iTerm.app":
                return e >= 3 ? 3 : 2;
              case "Apple_Terminal":
                return 2;
            }
          }
          return /-256(color)?$/i.test(s.TERM)
            ? 2
            : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(
                  s.TERM,
                ) || "COLORTERM" in s
              ? 1
              : n;
        }
        (o("no-color") || o("no-colors") || o("color=false") || o("color=never")
          ? (a = 0)
          : (o("color") ||
              o("colors") ||
              o("color=true") ||
              o("color=always")) &&
            (a = 1),
          "FORCE_COLOR" in s &&
            (a =
              "true" === s.FORCE_COLOR
                ? 1
                : "false" === s.FORCE_COLOR
                  ? 0
                  : 0 === s.FORCE_COLOR.length
                    ? 1
                    : Math.min(parseInt(s.FORCE_COLOR, 10), 3)),
          (e.exports = {
            supportsColor: function (e) {
              return l(c(e, e && e.isTTY));
            },
            stdout: l(c(!0, i.isatty(1))),
            stderr: l(c(!0, i.isatty(2))),
          }));
      },
      2146: (e) => {
        "use strict";
        e.exports = (e, t = process.argv) => {
          const n = e.startsWith("-") ? "" : 1 === e.length ? "-" : "--",
            r = t.indexOf(n + e),
            i = t.indexOf("--");
          return -1 !== r && (-1 === i || r < i);
        };
      },
      9602: (e) => {
        "use strict";
        e.exports = function (e) {
          e.prototype[Symbol.iterator] = function* () {
            for (let e = this.head; e; e = e.next) yield e.value;
          };
        };
      },
      4411: (e, t, n) => {
        "use strict";
        function r(e) {
          var t = this;
          if (
            (t instanceof r || (t = new r()),
            (t.tail = null),
            (t.head = null),
            (t.length = 0),
            e && "function" == typeof e.forEach)
          )
            e.forEach(function (e) {
              t.push(e);
            });
          else if (arguments.length > 0)
            for (var n = 0, i = arguments.length; n < i; n++)
              t.push(arguments[n]);
          return t;
        }
        function i(e, t, n) {
          var r = t === e.head ? new a(n, null, t, e) : new a(n, t, t.next, e);
          return (
            null === r.next && (e.tail = r),
            null === r.prev && (e.head = r),
            e.length++,
            r
          );
        }
        function o(e, t) {
          ((e.tail = new a(t, e.tail, null, e)),
            e.head || (e.head = e.tail),
            e.length++);
        }
        function s(e, t) {
          ((e.head = new a(t, null, e.head, e)),
            e.tail || (e.tail = e.head),
            e.length++);
        }
        function a(e, t, n, r) {
          if (!(this instanceof a)) return new a(e, t, n, r);
          ((this.list = r),
            (this.value = e),
            t ? ((t.next = this), (this.prev = t)) : (this.prev = null),
            n ? ((n.prev = this), (this.next = n)) : (this.next = null));
        }
        ((e.exports = r),
          (r.Node = a),
          (r.create = r),
          (r.prototype.removeNode = function (e) {
            if (e.list !== this)
              throw new Error(
                "removing node which does not belong to this list",
              );
            var t = e.next,
              n = e.prev;
            return (
              t && (t.prev = n),
              n && (n.next = t),
              e === this.head && (this.head = t),
              e === this.tail && (this.tail = n),
              e.list.length--,
              (e.next = null),
              (e.prev = null),
              (e.list = null),
              t
            );
          }),
          (r.prototype.unshiftNode = function (e) {
            if (e !== this.head) {
              e.list && e.list.removeNode(e);
              var t = this.head;
              ((e.list = this),
                (e.next = t),
                t && (t.prev = e),
                (this.head = e),
                this.tail || (this.tail = e),
                this.length++);
            }
          }),
          (r.prototype.pushNode = function (e) {
            if (e !== this.tail) {
              e.list && e.list.removeNode(e);
              var t = this.tail;
              ((e.list = this),
                (e.prev = t),
                t && (t.next = e),
                (this.tail = e),
                this.head || (this.head = e),
                this.length++);
            }
          }),
          (r.prototype.push = function () {
            for (var e = 0, t = arguments.length; e < t; e++)
              o(this, arguments[e]);
            return this.length;
          }),
          (r.prototype.unshift = function () {
            for (var e = 0, t = arguments.length; e < t; e++)
              s(this, arguments[e]);
            return this.length;
          }),
          (r.prototype.pop = function () {
            if (this.tail) {
              var e = this.tail.value;
              return (
                (this.tail = this.tail.prev),
                this.tail ? (this.tail.next = null) : (this.head = null),
                this.length--,
                e
              );
            }
          }),
          (r.prototype.shift = function () {
            if (this.head) {
              var e = this.head.value;
              return (
                (this.head = this.head.next),
                this.head ? (this.head.prev = null) : (this.tail = null),
                this.length--,
                e
              );
            }
          }),
          (r.prototype.forEach = function (e, t) {
            t = t || this;
            for (var n = this.head, r = 0; null !== n; r++)
              (e.call(t, n.value, r, this), (n = n.next));
          }),
          (r.prototype.forEachReverse = function (e, t) {
            t = t || this;
            for (var n = this.tail, r = this.length - 1; null !== n; r--)
              (e.call(t, n.value, r, this), (n = n.prev));
          }),
          (r.prototype.get = function (e) {
            for (var t = 0, n = this.head; null !== n && t < e; t++) n = n.next;
            if (t === e && null !== n) return n.value;
          }),
          (r.prototype.getReverse = function (e) {
            for (var t = 0, n = this.tail; null !== n && t < e; t++) n = n.prev;
            if (t === e && null !== n) return n.value;
          }),
          (r.prototype.map = function (e, t) {
            t = t || this;
            for (var n = new r(), i = this.head; null !== i; )
              (n.push(e.call(t, i.value, this)), (i = i.next));
            return n;
          }),
          (r.prototype.mapReverse = function (e, t) {
            t = t || this;
            for (var n = new r(), i = this.tail; null !== i; )
              (n.push(e.call(t, i.value, this)), (i = i.prev));
            return n;
          }),
          (r.prototype.reduce = function (e, t) {
            var n,
              r = this.head;
            if (arguments.length > 1) n = t;
            else {
              if (!this.head)
                throw new TypeError(
                  "Reduce of empty list with no initial value",
                );
              ((r = this.head.next), (n = this.head.value));
            }
            for (var i = 0; null !== r; i++)
              ((n = e(n, r.value, i)), (r = r.next));
            return n;
          }),
          (r.prototype.reduceReverse = function (e, t) {
            var n,
              r = this.tail;
            if (arguments.length > 1) n = t;
            else {
              if (!this.tail)
                throw new TypeError(
                  "Reduce of empty list with no initial value",
                );
              ((r = this.tail.prev), (n = this.tail.value));
            }
            for (var i = this.length - 1; null !== r; i--)
              ((n = e(n, r.value, i)), (r = r.prev));
            return n;
          }),
          (r.prototype.toArray = function () {
            for (
              var e = new Array(this.length), t = 0, n = this.head;
              null !== n;
              t++
            )
              ((e[t] = n.value), (n = n.next));
            return e;
          }),
          (r.prototype.toArrayReverse = function () {
            for (
              var e = new Array(this.length), t = 0, n = this.tail;
              null !== n;
              t++
            )
              ((e[t] = n.value), (n = n.prev));
            return e;
          }),
          (r.prototype.slice = function (e, t) {
            ((t = t || this.length) < 0 && (t += this.length),
              (e = e || 0) < 0 && (e += this.length));
            var n = new r();
            if (t < e || t < 0) return n;
            (e < 0 && (e = 0), t > this.length && (t = this.length));
            for (var i = 0, o = this.head; null !== o && i < e; i++) o = o.next;
            for (; null !== o && i < t; i++, o = o.next) n.push(o.value);
            return n;
          }),
          (r.prototype.sliceReverse = function (e, t) {
            ((t = t || this.length) < 0 && (t += this.length),
              (e = e || 0) < 0 && (e += this.length));
            var n = new r();
            if (t < e || t < 0) return n;
            (e < 0 && (e = 0), t > this.length && (t = this.length));
            for (var i = this.length, o = this.tail; null !== o && i > t; i--)
              o = o.prev;
            for (; null !== o && i > e; i--, o = o.prev) n.push(o.value);
            return n;
          }),
          (r.prototype.splice = function (e, t, ...n) {
            (e > this.length && (e = this.length - 1),
              e < 0 && (e = this.length + e));
            for (var r = 0, o = this.head; null !== o && r < e; r++) o = o.next;
            var s = [];
            for (r = 0; o && r < t; r++)
              (s.push(o.value), (o = this.removeNode(o)));
            for (
              null === o && (o = this.tail),
                o !== this.head && o !== this.tail && (o = o.prev),
                r = 0;
              r < n.length;
              r++
            )
              o = i(this, o, n[r]);
            return s;
          }),
          (r.prototype.reverse = function () {
            for (
              var e = this.head, t = this.tail, n = e;
              null !== n;
              n = n.prev
            ) {
              var r = n.prev;
              ((n.prev = n.next), (n.next = r));
            }
            return ((this.head = t), (this.tail = e), this);
          }));
        try {
          n(9602)(r);
        } catch (e) {}
      },
      4857: (e) => {
        "use strict";
        e.exports = require("fs-extra");
      },
      2081: (e) => {
        "use strict";
        e.exports = require("child_process");
      },
      6113: (e) => {
        "use strict";
        e.exports = require("crypto");
      },
      2298: (e) => {
        "use strict";
        e.exports = require("electron");
      },
      2361: (e) => {
        "use strict";
        e.exports = require("events");
      },
      7147: (e) => {
        "use strict";
        e.exports = require("fs");
      },
      3292: (e) => {
        "use strict";
        e.exports = require("fs/promises");
      },
      3685: (e) => {
        "use strict";
        e.exports = require("http");
      },
      2037: (e) => {
        "use strict";
        e.exports = require("os");
      },
      1017: (e) => {
        "use strict";
        e.exports = require("path");
      },
      2781: (e) => {
        "use strict";
        e.exports = require("stream");
      },
      1576: (e) => {
        "use strict";
        e.exports = require("string_decoder");
      },
      6224: (e) => {
        "use strict";
        e.exports = require("tty");
      },
      7310: (e) => {
        "use strict";
        e.exports = require("url");
      },
      3837: (e) => {
        "use strict";
        e.exports = require("util");
      },
      9796: (e) => {
        "use strict";
        e.exports = require("zlib");
      },
    },
    t = {};
  function n(r) {
    var i = t[r];
    if (void 0 !== i) return i.exports;
    var o = (t[r] = { id: r, loaded: !1, exports: {} });
    return (e[r].call(o.exports, o, o.exports, n), (o.loaded = !0), o.exports);
  }
  ((n.n = (e) => {
    var t = e && e.__esModule ? () => e.default : () => e;
    return (n.d(t, { a: t }), t);
  }),
    (n.d = (e, t) => {
      for (var r in t)
        n.o(t, r) &&
          !n.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (n.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (n.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e)));
  var r = {};
  ((() => {
    "use strict";
    n.r(r);
    var e = n(1017),
      t = n.n(e);
    global.__static = t().join(__dirname, "/static").replace(/\\/g, "\\\\");
    var i = n(2298),
      o = n(8539),
      s = n(2037),
      a = n.n(s),
      l = n(4857),
      c = n.n(l),
      u = n(3292),
      d = n.n(u);
    const h = async (e) => {
        try {
          return (await d().access(e), !0);
        } catch (e) {
          return !1;
        }
      },
      p = (e) => {
        try {
          c().ensureDirSync(e);
        } catch (e) {
          if ("EEXIST" !== e.code) throw e;
        }
      },
      f = (e) => {
        try {
          return c().existsSync(e) && c().lstatSync(e).isDirectory();
        } catch (e) {
          return !1;
        }
      },
      m = (e) => {
        try {
          if (!c().existsSync(e)) return !1;
          const n = c().lstatSync(e);
          if (n.isDirectory()) return !0;
          if (n.isSymbolicLink()) {
            const n = t().resolve(t().dirname(e), c().readlinkSync(e));
            return f(n);
          }
          return !1;
        } catch (e) {
          return !1;
        }
      },
      g = (e) => {
        try {
          return c().existsSync(e) && c().lstatSync(e).isFile();
        } catch (e) {
          return !1;
        }
      },
      w = (e) => {
        try {
          if (!c().existsSync(e)) return !1;
          const n = c().lstatSync(e);
          if (n.isFile()) return !0;
          if (n.isSymbolicLink()) {
            const n = t().resolve(t().dirname(e), c().readlinkSync(e));
            return g(n);
          }
          return !1;
        } catch (e) {
          return !1;
        }
      },
      b = (e) => {
        try {
          return c().existsSync(e) && c().lstatSync(e).isSymbolicLink();
        } catch (e) {
          return !1;
        }
      },
      y = require("arg");
    var v = n.n(y);
    const E = (e = null, t = !0) => {
      null === e && (e = process.argv.slice(1));
      const n = {
        "--debug": Boolean,
        "--safe": Boolean,
        "--new-window": Boolean,
        "-n": "--new-window",
        "--disable-gpu": Boolean,
        "--user-data-dir": String,
        "--help": Boolean,
        "-h": "--help",
        "--verbose": v().COUNT,
        "-v": "--verbose",
        "--version": Boolean,
      };
      return v()(n, { argv: e, permissive: t });
    };
    let C = 0;
    const _ = () => "mt-" + C++,
      A = (e) => {
        const t = e.match(/#{1,6} {1,}(.*\S.*)(?:\n|$)/g);
        return t
          ? t
              .map((e) => {
                const t = e.trim().match(/(#{1,6}) {1,}(.+)/);
                return { level: t[1].length, content: t[2].trim() };
              })
              .sort((e, t) => e.level - t.level)[0].content
          : "";
      },
      T = (e) => {
        if ("userData" === e)
          throw new Error('Do not use "getPath" for user data path!');
        return i.app.getPath(e);
      },
      I = (e) => process.stdout.write(e),
      k = (e) => I(e + "\n"),
      O = require("electron-log");
    var R = n.n(O);
    const S = "darwin" === process.platform,
      M = "win32" === process.platform,
      x = "linux" === process.platform,
      P = Object.freeze({
        minWidth: 550,
        minHeight: 350,
        webPreferences: {
          contextIsolation: !1,
          spellcheck: !1,
          nodeIntegration: !0,
          webSecurity: !1,
        },
        useContentSize: !0,
        show: !0,
        frame: !1,
        titleBarStyle: "hiddenInset",
        zoomFactor: 1,
      }),
      D = Object.freeze({
        minWidth: 450,
        minHeight: 350,
        width: 950,
        height: 650,
        webPreferences: {
          contextIsolation: !1,
          spellcheck: !1,
          nodeIntegration: !0,
          webSecurity: !1,
        },
        fullscreenable: !1,
        fullscreen: !1,
        minimizable: !1,
        useContentSize: !0,
        show: !0,
        frame: !1,
        thickFrame: !S,
        titleBarStyle: "hiddenInset",
        zoomFactor: 1,
      }),
      N = Object.freeze([
        "html",
        "docx",
        "odt",
        "latex",
        "tex",
        "ltx",
        "rst",
        "rest",
        "org",
        "wiki",
        "dokuwiki",
        "textile",
        "opml",
        "epub",
      ]),
      F = Object.freeze(["$RECYCLE.BIN"]),
      U = Object.freeze({ styledHtml: ".html", pdf: ".pdf" }),
      $ = S ? 21 : 32,
      L = /(?:\r\n|\n)/g,
      B = /(?:[^\r]\n)|(?:^\n$)/,
      j = /\r\n/,
      W =
        /^http(s)?:\/\/([a-z0-9\-._~]+\.[a-z]{2,}|[0-9.]+|localhost|\[[a-f0-9.:]+\])(:[0-9]{1,5})?(\/[\S]+)?/i,
      q = !!process.env.MARKTEXT_EXIT_ON_ERROR,
      H = !process.env.MARKTEXT_ERROR_INTERACTION;
    let G = (e) => console.error(e);
    const z = () =>
        `${a().type()} ${a().arch()} ${a().release()} (${a().platform()})`,
      V = async (e, t, n) => {
        const { message: r, stack: o } = t;
        if (
          ("main" === n &&
            G(
              ((e, t) => {
                const { message: n, stack: r } = e;
                return `Version: v0.17.1\nOS: ${z()}\nType: ${t}\nDate: ${new Date().toUTCString()}\nMessage: ${n}\nStack: ${r}\n`;
              })(t, n),
            ),
          q)
        )
          return (
            console.log(
              "MarkText was terminated due to an unexpected error (MARKTEXT_EXIT_ON_ERROR variable was set)!",
            ),
            void process.exit(1)
          );
        if (H && "renderer" !== n)
          if (i.app.isReady()) {
            const { response: t } = await i.dialog.showMessageBox({
              type: "error",
              buttons: ["OK", "Copy Error", "Report..."],
              defaultId: 0,
              noLink: !0,
              message: e,
              detail: o,
            });
            switch (t) {
              case 1:
                i.clipboard.writeText(`${e}\n${o}`);
                break;
              case 2:
                ((e, t) => {
                  i.shell.openExternal(
                    ((e, t) => {
                      const n = new URL(
                        "https://github.com/marktext/marktext/issues/new",
                      );
                      return (
                        e && n.searchParams.set("title", e),
                        t && n.searchParams.set("body", t),
                        n.toString()
                      );
                    })(e, t),
                  );
                })(
                  r ? `Unexpected error: ${r}` : e,
                  `### Description\n\n${e}.\n\n\x3c!-- Please describe, how the bug occurred --\x3e\n\n### Stack Trace\n\n\`\`\`\n${o}\n\`\`\`\n\n### Version\n\nMarkText: v0.17.1\nOperating system: ${z()}`,
                );
            }
          } else (i.dialog.showErrorBox(e, o), process.exit(1));
      };
    var X = n(9713),
      K = n.n(X),
      Y = n(2081);
    const J = require("dayjs");
    var Q = n.n(J),
      Z = n(7147),
      ee = n.n(Z);
    process.platform;
    const te = Object.freeze([
        "markdown",
        "mdown",
        "mkdn",
        "md",
        "mkd",
        "mdwn",
        "mdtxt",
        "mdtext",
        "text",
        "txt",
      ]),
      ne =
        (Object.freeze(te.map((e) => "*." + e)),
        Object.freeze(["jpeg", "jpg", "png", "gif", "svg", "webp"])),
      re = (e) =>
        !(!e || "string" != typeof e) &&
        te.some((t) => e.toLowerCase().endsWith(`.${t}`)),
      ie = (e) => {
        if (!w(e)) return !1;
        if (b(e)) {
          const n = t().resolve(t().dirname(e), ee().readlinkSync(e));
          return g(n) && re(n);
        }
        return re(e);
      },
      oe = (e, n) => {
        if (!e || !n) return !1;
        const r = t().relative(e, n);
        return r && !r.startsWith("..") && !t().isAbsolute(r);
      },
      se = (e) => {
        if (b(e)) {
          const n = t().dirname(e),
            r = t().resolve(n, c().readlinkSync(e));
          return g(r) || f(r)
            ? t().resolve(r)
            : (console.error(`Cannot resolve link target "${e}" (${r}).`), "");
        }
        return t().resolve(e);
      },
      ae = (e, t, n, r = "utf-8") =>
        e
          ? ((e = !n || e.endsWith(n) ? e : `${e}${n}`),
            c().outputFile(e, t, r))
          : Promise.reject(new Error("[ERROR] Cannot save file without path.")),
      le = require("iconv-lite");
    var ce = n.n(le);
    const ue = require("ced");
    var de = n.n(ue);
    const he = {
        "BIG5-CP950": "big5",
        KSC: "euckr",
        "ISO-2022-KR": "euckr",
        GB: "gb2312",
        ISO_2022_CN: "gb2312",
        JIS: "shiftjis",
        SJS: "shiftjis",
        Unicode: "utf8",
        "ASCII-7-bit": "utf8",
        ASCII: "utf8",
        MACINTOSH: "utf8",
      },
      pe = { utf8: [239, 187, 191], utf16be: [254, 255], utf16le: [255, 254] },
      fe = (e, t) => !(e.length < t.length) && t.every((t, n) => t === e[n]),
      me = (e, t) =>
        e.replace(
          L,
          ((e) =>
            "lf" === e
              ? "\n"
              : "crlf" === e
                ? "\r\n"
                : (R().error(
                    `Invalid end of line character: expected "lf" or "crlf" but got "${e}".`,
                  ),
                  "\n"))(t),
        ),
      ge = (e) => {
        const t = m(e);
        if (t || ie(e)) {
          const n = se(e);
          if (n) return { isDir: t, path: n };
          console.error(`[ERROR] Cannot resolve "${e}".`);
        }
        return null;
      },
      we = (e, n, r) => {
        const { adjustLineEndingOnSave: i, lineEnding: o } = r,
          { encoding: s, isBom: a } = r.encoding,
          l = t().extname(e) || ".md";
        i && (n = me(n, o));
        const c = ce().encode(n, s, { addBOM: a });
        return ae(e, c, l, void 0);
      },
      be = async (e, n, r = !0, i = 2) => {
        let o = await d().readFile(t().resolve(e));
        const s = ((e, t) => {
          let n = "utf8";
          for (const [t, n] of Object.entries(pe))
            if (fe(e, n)) return { encoding: t, isBom: !0 };
          return (
            t &&
              ((n = de()(e)),
              (n = he[n] ? he[n] : n.toLowerCase().replace(/-_/g, ""))),
            { encoding: n, isBom: !1 }
          );
        })(o, r);
        if (!ce().encodingExists(s.encoding))
          throw new Error(`"${s.encoding}" encoding is not supported.`);
        let a = ce().decode(o, s.encoding);
        const l = B.test(a),
          c = j.test(a),
          u = l && c;
        let h = n;
        l && !c ? (h = "lf") : c && !l && (h = "crlf");
        let p = !1;
        if (
          ((u || (!l && !c) || "lf" !== h) &&
            ((p = "lf" !== h), (a = me(a, "lf"))),
          2 === i)
        )
          if (a) {
            const e = a.length - 1;
            i =
              e >= 1 && "\n" === a[e] && "\n" === a[e - 1]
                ? 2
                : "\n" === a[e]
                  ? 1
                  : 0;
          } else i = 3;
        return {
          markdown: a,
          filename: t().basename(e),
          pathname: e,
          encoding: s,
          lineEnding: h,
          adjustLineEndingOnSave: p,
          trimTrailingNewline: i,
          isMixedLineEndings: u,
        };
      };
    var ye = n(2361),
      ve = n.n(ye);
    const Ee = require("native-keymap");
    let Ce = null;
    const _e = () => (
        (Ce = {
          layout: (0, Ee.getCurrentKeyboardLayout)(),
          keymap: (0, Ee.getKeyMap)(),
        }),
        Ce
      ),
      Ae = () => Ce || _e(),
      Te = "onDidChangeKeyboardLayout";
    class Ie extends ve() {
      constructor() {
        (super(), (this._isSubscribed = !1), (this._emitTimer = null));
      }
      addListener(e) {
        (this._ensureNativeListener(), this.on(Te, e));
      }
      removeListener(e) {
        this.removeListener(Te, e);
      }
      _ensureNativeListener() {
        this._isSubscribed ||
          ((this._isSubscribed = !0),
          (0, Ee.onDidChangeKeyboardLayout)(() => {
            (clearTimeout(this._emitTimer),
              (this._emitTimer = setTimeout(() => {
                (this.emit(Te, _e()), (this._emitTimer = null));
              }, 150)));
          }));
      }
    }
    const ke = new Ie(),
      Oe = (e) => {
        i.ipcMain.emit("set-user-preference", { theme: e });
      },
      Re = require("fuzzaldrin"),
      Se = new Map(),
      Me = new Map(),
      xe = (e, n, r) => {
        const i = new RegExp("(" + ne.join("|") + ")$", "i"),
          o = e
            .map((e) => {
              const r = t().join(n, e);
              let o = "";
              return (
                f(r) ? (o = "directory") : g(r) && i.test(e) && (o = "image"),
                { file: e, type: o }
              );
            })
            .filter(
              ({ file: e, type: t }) =>
                !F.includes(e) && ("directory" === t || "image" === t),
            );
        if ((Se.set(n, o), void 0 !== r))
          return (0, Re.filter)(o, r, { key: "file" });
      };
    i.ipcMain.on(
      "mt::ask-for-image-auto-path",
      (e, { pathname: n, src: r, id: o }) => {
        const s = i.BrowserWindow.fromWebContents(e.sender);
        if (!r || "string" != typeof r)
          return void s.webContents.send(`mt::response-of-image-path-${o}`, []);
        if (r.endsWith("/") || r.endsWith("\\") || r.endsWith("."))
          return s.webContents.send(`mt::response-of-image-path-${o}`, []);
        const a = t().isAbsolute(r) ? r : t().join(t().dirname(n), r);
        ((e, t) => {
          let n = [];
          return Se.has(e)
            ? ((n = (0, Re.filter)(Se.get(e), t, { key: "file" })),
              Promise.resolve(n))
            : new Promise((r, i) => {
                ee().readdir(e, (o, s) => {
                  o
                    ? i(o)
                    : ((n = xe(s, e, t)),
                      ((e) => {
                        if (Me.has(e)) return;
                        const t = ee().watch(e, (t, n) => {
                          "rename" === t &&
                            ((e) => {
                              ee().readdir(e, (t, n) => {
                                t
                                  ? R().error(
                                      "imagePathAutoComplement::rebuild:",
                                      t,
                                    )
                                  : xe(n, e);
                              });
                            })(e);
                        });
                        Me.set(e, t);
                      })(e),
                      r(n));
                });
              });
        })(t().dirname(a), t().basename(a))
          .then((e) => s.webContents.send(`mt::response-of-image-path-${o}`, e))
          .catch(
            (e) => (
              R().error(e),
              s.webContents.send(`mt::response-of-image-path-${o}`, [])
            ),
          );
      },
    );
    const Pe = (e, t) => {
        e && e.webContents && e.webContents.send("mt::editor-edit-action", t);
      },
      De = (e, t) => {
        e && e.webContents && e.webContents.send("mt::set-line-ending", t);
      };
    function Ne(e) {
      return {
        label: "&Правка",
        submenu: [
          {
            label: "Отменить",
            accelerator: e.getAccelerator("edit.undo"),
            click: (e, t) => {
              Pe(t, "undo");
            },
          },
          {
            label: "Повторить",
            accelerator: e.getAccelerator("edit.redo"),
            click: (e, t) => {
              Pe(t, "redo");
            },
          },
          { type: "separator" },
          {
            label: "Вырезать",
            accelerator: e.getAccelerator("edit.cut"),
            click(e, t) {
              ((e) => {
                e && e.webContents.cut();
              })(t);
            },
          },
          {
            label: "Скопировать",
            accelerator: e.getAccelerator("edit.copy"),
            click(e, t) {
              ((e) => {
                e && e.webContents.copy();
              })(t);
            },
          },
          {
            label: "Вставить",
            accelerator: e.getAccelerator("edit.paste"),
            click(e, t) {
              ((e) => {
                e && e.webContents.paste();
              })(t);
            },
          },
          { type: "separator" },
          {
            label: "Копировать как Markdown",
            accelerator: e.getAccelerator("edit.copy-as-markdown"),
            click(e, t) {
              Pe(t, "copyAsMarkdown");
            },
          },
          {
            label: "Копировать как HTML",
            accelerator: e.getAccelerator("edit.copy-as-html"),
            click(e, t) {
              Pe(t, "copyAsHtml");
            },
          },
          {
            label: "Вставить как текст",
            accelerator: e.getAccelerator("edit.paste-as-plaintext"),
            click(e, t) {
              Pe(t, "pasteAsPlainText");
            },
          },
          { type: "separator" },
          {
            label: "Выделить все",
            accelerator: e.getAccelerator("edit.select-all"),
            click(e, t) {
              Pe(t, "selectAll");
            },
          },
          { type: "separator" },
          {
            label: "Дублировать",
            accelerator: e.getAccelerator("edit.duplicate"),
            click(e, t) {
              Pe(t, "duplicate");
            },
          },
          {
            label: "Создать параграф",
            accelerator: e.getAccelerator("edit.create-paragraph"),
            click(e, t) {
              Pe(t, "createParagraph");
            },
          },
          {
            label: "Удалить параграф",
            accelerator: e.getAccelerator("edit.delete-paragraph"),
            click(e, t) {
              Pe(t, "deleteParagraph");
            },
          },
          { type: "separator" },
          {
            label: "Найти",
            accelerator: e.getAccelerator("edit.find"),
            click(e, t) {
              Pe(t, "find");
            },
          },
          {
            label: "Следующий результат",
            accelerator: e.getAccelerator("edit.find-next"),
            click(e, t) {
              Pe(t, "findNext");
            },
          },
          {
            label: "Предыдущий результат",
            accelerator: e.getAccelerator("edit.find-previous"),
            click(e, t) {
              Pe(t, "findPrev");
            },
          },
          {
            label: "Заменить",
            accelerator: e.getAccelerator("edit.replace"),
            click(e, t) {
              Pe(t, "replace");
            },
          },
          { type: "separator" },
          {
            label: "Найти в папке",
            accelerator: e.getAccelerator("edit.find-in-folder"),
            click(e, t) {
              Pe(t, "findInFolder");
            },
          },
          { type: "separator" },
          {
            label: "Скриншот",
            id: "screenshot",
            visible: S,
            accelerator: e.getAccelerator("edit.screenshot"),
            click(e, t) {
              ((e) => {
                i.ipcMain.emit("screen-capture", e);
              })(t);
            },
          },
          { type: "separator" },
          {
            label: "Конец строки",
            submenu: [
              {
                id: "crlfLineEndingMenuEntry",
                label: "Возврат каретки и перевод строки (CRLF)",
                type: "radio",
                click(e, t) {
                  De(t, "crlf");
                },
              },
              {
                id: "lfLineEndingMenuEntry",
                label: "Перевод строки (LF)",
                type: "radio",
                click(e, t) {
                  De(t, "lf");
                },
              },
            ],
          },
        ],
      };
    }
    function Fe(e) {
      return {
        label: "Правка",
        submenu: [
          {
            label: "Вырезать",
            accelerator: e.getAccelerator("edit.cut"),
            role: "cut",
          },
          {
            label: "Скопировать",
            accelerator: e.getAccelerator("edit.copy"),
            role: "copy",
          },
          {
            label: "Вставить",
            accelerator: e.getAccelerator("edit.paste"),
            role: "paste",
          },
          { type: "separator" },
          {
            label: "Выделить все",
            accelerator: e.getAccelerator("edit.select-all"),
            role: "selectAll",
          },
        ],
      };
    }
    const Ue = require("command-exists");
    var $e = n.n(Ue);
    const Le = "pandoc",
      Be = (e, t, ...n) => {
        const r = je() ? process.env.MARKTEXT_PANDOC : Le,
          i = ["-s", e, "-t", t].concat(n),
          o = () =>
            new Promise((e, t) => {
              const n = (0, Y.spawn)(r, i);
              n.on("error", t);
              let o = "";
              (n.stdout.on("data", (e) => {
                o += e.toString();
              }),
                n.stdout.on("end", () => e(o)),
                n.stdout.on("error", t),
                n.stdin.end());
            });
        return (
          (o.stream = (e) => {
            const t = (0, Y.spawn)(r, i);
            return (e.pipe(t.stdin), t.stdout);
          }),
          o
        );
      };
    Be.exists = () => !!je() || $e().sync(Le);
    const je = () =>
        !!process.env.MARKTEXT_PANDOC && w(process.env.MARKTEXT_PANDOC),
      We = Be,
      qe = (e) =>
        "pdf" === e
          ? [{ name: "Portable Document Format", extensions: ["pdf"] }]
          : "styledHtml" === e
            ? [{ name: "Hypertext Markup Language", extensions: ["html"] }]
            : void 0,
      He = async (
        e,
        {
          id: n,
          filename: r,
          markdown: o,
          pathname: s,
          options: a,
          defaultPath: l,
        },
      ) => {
        const c = i.BrowserWindow.fromWebContents(e.sender);
        let u = A(o);
        u || (u = r || "Untitled");
        const d = !!s;
        let h = s;
        if (!h) {
          const { filePath: e, canceled: n } = await i.dialog.showSaveDialog(
            c,
            { defaultPath: t().join(l || T("documents"), `${u}.md`) },
          );
          e && !n && (h = e);
        }
        if (!h) return Promise.resolve();
        h = t().resolve(h);
        const p = t().extname(h) || ".md";
        return (
          (h = h.endsWith(p) ? h : (h += p)),
          we(h, o, a)
            .then(() => {
              if (d)
                (i.ipcMain.emit("window-file-saved", c.id, h),
                  c.webContents.send("mt::tab-saved", n));
              else {
                (i.ipcMain.emit("window-add-file-path", c.id, h),
                  i.ipcMain.emit("menu-add-recently-used", h));
                const e = t().basename(h);
                c.webContents.send("mt::set-pathname", {
                  id: n,
                  pathname: h,
                  filename: e,
                });
              }
              return n;
            })
            .catch((e) => {
              (R().error("Error while saving:", e),
                c.webContents.send("mt::tab-save-failure", n, e.message));
            })
        );
      },
      Ge = async (e, t) => {
        const { response: n } = await i.dialog.showMessageBox(e, {
          type: "warning",
          buttons: ["Save", "Cancel", "Don't save"],
          defaultId: 0,
          message: `Do you want to save the changes you made to ${t.length} ${1 === t.length ? "file" : "files"}?\n\n${t.map((e) => e.filename).join("\n")}`,
          detail: "Your changes will be lost if you don't save them.",
          cancelId: 1,
          noLink: !0,
        });
        switch (n) {
          case 2:
            return { needSave: !1 };
          case 0:
            return new Promise((e, t) => {
              setTimeout(() => {
                e({ needSave: !0 });
              });
            });
          default:
            return null;
        }
      },
      ze = (e) =>
        e.webContents.send("mt::pandoc-not-exists", {
          title: "Import Warning",
          type: "warning",
          message: "Install pandoc before you want to import files.",
          time: 1e4,
        }),
      Ve = async (e, t) => {
        try {
          const n = We(t, "markdown"),
            r = await n();
          i.ipcMain.emit("app-open-markdown-by-id", e, r);
        } catch (e) {
          R().error("Error while converting file:", e);
        }
      },
      Xe = (e) => {
        e.webContents.send("mt::print-service-clearup");
      };
    (i.ipcMain.on("mt::save-tabs", (e, t) => {
      Promise.all(t.map((t) => He(e, t))).catch(R().error);
    }),
      i.ipcMain.on("mt::save-and-close-tabs", async (e, t) => {
        const n = i.BrowserWindow.fromWebContents(e.sender),
          r = await Ge(n, t);
        if (!r) return;
        const { needSave: o } = r;
        if (o)
          Promise.all(t.map((t) => He(e, t)))
            .then((e) => {
              const t = e.filter((e) => null != e);
              n.webContents.send("mt::force-close-tabs-by-id", t);
            })
            .catch((e) => {
              R().error("Error while save all:", e);
            });
        else {
          const e = t.map((e) => e.id);
          n.webContents.send("mt::force-close-tabs-by-id", e);
        }
      }),
      i.ipcMain.on(
        "mt::response-file-save-as",
        async (
          e,
          {
            id: n,
            filename: r,
            markdown: o,
            pathname: s,
            options: a,
            defaultPath: l,
          },
        ) => {
          const c = i.BrowserWindow.fromWebContents(e.sender);
          let u = A(o);
          u || (u = r || "Untitled");
          const d = !!s;
          let { filePath: h, canceled: p } = await i.dialog.showSaveDialog(c, {
            defaultPath: s || t().join(l || T("documents"), `${u}.md`),
          });
          h &&
            !p &&
            ((h = t().resolve(h)),
            we(h, o, a)
              .then(() => {
                if (d)
                  if (s !== h) {
                    i.ipcMain.emit("window-change-file-path", c.id, h, s);
                    const e = t().basename(h);
                    c.webContents.send("mt::set-pathname", {
                      id: n,
                      pathname: h,
                      filename: e,
                    });
                  } else
                    (i.ipcMain.emit("window-file-saved", c.id, h),
                      c.webContents.send("mt::tab-saved", n));
                else {
                  (i.ipcMain.emit("window-add-file-path", c.id, h),
                    i.ipcMain.emit("menu-add-recently-used", h));
                  const e = t().basename(h);
                  c.webContents.send("mt::set-pathname", {
                    id: n,
                    pathname: h,
                    filename: e,
                  });
                }
              })
              .catch((e) => {
                (R().error("Error while save as:", e),
                  c.webContents.send("mt::tab-save-failure", n, e.message));
              }));
        },
      ),
      i.ipcMain.on("mt::close-window-confirm", async (e, t) => {
        const n = i.BrowserWindow.fromWebContents(e.sender),
          r = await Ge(n, t);
        if (!r) return;
        const { needSave: o } = r;
        o
          ? Promise.all(t.map((t) => He(e, t)))
              .then(() => {
                i.ipcMain.emit("window-close-by-id", n.id);
              })
              .catch((e) => {
                (R().error("Error while saving before quit:", e),
                  i.dialog
                    .showMessageBox(n, {
                      type: "error",
                      buttons: ["Close", "Keep It Open"],
                      message: "Failure while saving files",
                      detail: e.message,
                    })
                    .then(({ response: e }) => {
                      n.id &&
                        0 === e &&
                        i.ipcMain.emit("window-close-by-id", n.id);
                    }));
              })
          : i.ipcMain.emit("window-close-by-id", n.id);
      }),
      i.ipcMain.on("mt::response-file-save", He),
      i.ipcMain.on(
        "mt::response-export",
        async (
          e,
          { type: n, content: r, pathname: o, title: s, pageOptions: a },
        ) => {
          const l = i.BrowserWindow.fromWebContents(e.sender),
            c = U[n],
            u = o ? t().dirname(o) : T("documents");
          let d = o ? t().basename(o, ".md") : s;
          d || (d = "Untitled");
          const h = t().join(u, `${d}${c}`),
            { filePath: p, canceled: f } = await i.dialog.showSaveDialog(l, {
              defaultPath: h,
              filters: qe(n),
            });
          if (p && !f)
            try {
              if ("pdf" === n) {
                const e = { printBackground: !0 };
                Object.assign(
                  e,
                  ((e) => {
                    if (!e) return {};
                    const {
                      pageSize: t,
                      pageSizeWidth: n,
                      pageSizeHeight: r,
                      isLandscape: i,
                    } = e;
                    return "custom" === t && n && r
                      ? {
                          pageSize: { height: 1e3 * r, width: 1e3 * n },
                          landscape: !!i,
                        }
                      : { pageSize: t, landscape: !!i };
                  })(a),
                );
                const t = await l.webContents.printToPDF(e);
                (Xe(l), await ae(p, t, c, "binary"));
              } else {
                if (!r) throw new Error("No HTML content found.");
                await ae(p, r, c, "utf8");
              }
              l.webContents.send("mt::export-success", {
                type: n,
                filePath: p,
              });
            } catch (e) {
              R().error("Error while exporting:", e);
              const t = e.message || `Error happened when export ${p}`;
              l.webContents.send("mt::show-notification", {
                title: "Export failure",
                type: "error",
                message: t,
              });
            }
          else "pdf" === n && Xe(l);
        },
      ),
      i.ipcMain.on("mt::response-print", (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender);
        t.webContents.print({ printBackground: !0 }, () => {
          Xe(t);
        });
      }),
      i.ipcMain.on("mt::window::drop", async (e, t) => {
        const n = i.BrowserWindow.fromWebContents(e.sender);
        for (const e of t)
          if (ie(e)) Ze(n, e);
          else if (N.some((t) => e.endsWith(t))) {
            We.exists() ? Ve(n.id, e) : ze(n);
            break;
          }
      }),
      i.ipcMain.on(
        "mt::rename",
        async (e, { id: n, pathname: r, newPathname: o }) => {
          if (r === o) return;
          const s = i.BrowserWindow.fromWebContents(e.sender),
            a = () => {
              c().rename(r, o, (a) => {
                a
                  ? R().error(
                      `mt::rename: Cannot rename "${r}" to "${o}".\n${a.stack}`,
                    )
                  : (i.ipcMain.emit("window-change-file-path", s.id, o, r),
                    e.sender.send("mt::set-pathname", {
                      id: n,
                      pathname: o,
                      filename: t().basename(o),
                    }));
              });
            };
          if (await h(o)) {
            const { response: e } = await i.dialog.showMessageBox(s, {
              type: "warning",
              buttons: ["Replace", "Cancel"],
              defaultId: 1,
              message: `The file "${t().basename(o)}" already exists. Do you want to replace it?`,
              cancelId: 1,
              noLink: !0,
            });
            0 === e && a();
          } else a();
        },
      ),
      i.ipcMain.on(
        "mt::response-file-move-to",
        async (e, { id: n, pathname: r }) => {
          const o = i.BrowserWindow.fromWebContents(e.sender),
            { filePath: s, canceled: a } = await i.dialog.showSaveDialog(o, {
              buttonLabel: "Переместить",
              nameFieldLabel: "Имя файла:",
              defaultPath: r,
            });
          s &&
            !a &&
            c().rename(r, s, (a) => {
              a
                ? R().error(
                    `mt::rename: Cannot rename "${r}" to "${s}".\n${a.stack}`,
                  )
                : (i.ipcMain.emit("window-change-file-path", o.id, s, r),
                  e.sender.send("mt::set-pathname", {
                    id: n,
                    pathname: s,
                    filename: t().basename(s),
                  }));
            });
        },
      ),
      i.ipcMain.on("mt::ask-for-open-project-in-sidebar", async (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender),
          { filePaths: n } = await i.dialog.showOpenDialog(t, {
            properties: ["openDirectory", "createDirectory"],
          });
        if (n && n[0]) {
          const e = se(n[0]);
          i.ipcMain.emit("app-open-directory-by-id", t.id, e, !0);
        }
      }),
      i.ipcMain.on("mt::format-link-click", (e, { data: n, dirname: r }) => {
        if (!n || (!n.href && !n.text)) return;
        const o = n.href || n.text;
        if (W.test(o)) return void i.shell.openExternal(o);
        if (/^[a-z0-9]+:\/\//i.test(o)) return;
        const s = n.href;
        if (!s) return;
        let a = null;
        if (
          (t().isAbsolute(s)
            ? (a = s)
            : r && !t().isAbsolute(s) && (a = t().join(r, s)),
          a)
        )
          if (((a = t().normalize(a)), ie(a))) {
            const t = i.BrowserWindow.fromWebContents(e.sender);
            Ze(t, a);
          } else i.shell.openPath(a);
      }),
      i.ipcMain.on("mt::cmd-open-file", (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender);
        Je(t);
      }),
      i.ipcMain.on("mt::cmd-new-editor-window", () => {
        et();
      }),
      i.ipcMain.on("mt::cmd-open-folder", (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender);
        Qe(t);
      }),
      i.ipcMain.on("mt::cmd-close-window", (e) => {
        i.BrowserWindow.fromWebContents(e.sender).close();
      }),
      i.ipcMain.on("mt::cmd-import-file", (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender);
        Ye(t);
      }));
    const Ke = (e, t) => {
        e && e.webContents && e.webContents.send("mt::show-export-dialog", t);
      },
      Ye = async (e) => {
        if (!We.exists()) return ze(e);
        const { filePaths: t } = await i.dialog.showOpenDialog(e, {
          properties: ["openFile"],
          filters: [{ name: "All Files", extensions: N }],
        });
        t && t[0] && Ve(e.id, t[0]);
      },
      Je = async (e) => {
        const { filePaths: t } = await i.dialog.showOpenDialog(e, {
          properties: ["openFile", "multiSelections"],
          filters: [{ name: "Markdown document", extensions: te }],
        });
        Array.isArray(t) &&
          t.length > 0 &&
          i.ipcMain.emit("app-open-files-by-id", e.id, t);
      },
      Qe = async (e) => {
        const { filePaths: t } = await i.dialog.showOpenDialog(e, {
          properties: ["openDirectory", "createDirectory"],
        });
        t && t[0] && Ze(e, t[0]);
      },
      Ze = (e, t) => {
        const n = se(t);
        g(n)
          ? i.ipcMain.emit("app-open-file-by-id", e.id, n)
          : f(n)
            ? i.ipcMain.emit("app-open-directory-by-id", e.id, n)
            : console.error(`[ERROR] Cannot open unknown file: "${n}"`);
      },
      et = () => {
        i.ipcMain.emit("app-create-editor-window");
      };
    var tt = n(7430);
    let nt = !1,
      rt = null;
    ((tt.autoUpdater.autoDownload = !1),
      tt.autoUpdater.on("error", (e) => {
        rt &&
          rt.webContents.send(
            "mt::UPDATE_ERROR",
            null === e ? "Error: unknown" : (e.message || e).toString(),
          );
      }),
      tt.autoUpdater.on("update-available", () => {
        (rt &&
          rt.webContents.send(
            "mt::UPDATE_AVAILABLE",
            "Found an update, do you want download and install now?",
          ),
          (nt = !1));
      }),
      tt.autoUpdater.on("update-not-available", () => {
        (rt &&
          rt.webContents.send(
            "mt::UPDATE_NOT_AVAILABLE",
            "Current version is up-to-date.",
          ),
          (nt = !1));
      }),
      tt.autoUpdater.on("update-downloaded", () => {
        (rt &&
          rt.webContents.send(
            "mt::UPDATE_DOWNLOADED",
            "Update downloaded, application will be quit for update...",
          ),
          setImmediate(() => tt.autoUpdater.quitAndInstall()));
      }));
    const it = () => {
        i.ipcMain.emit("app-create-settings-window");
      },
      ot = (e) => {
        nt || ((nt = !0), (rt = e), tt.autoUpdater.checkForUpdates());
      };
    (i.ipcMain.on("mt::NEED_UPDATE", (e, { needUpdate: t }) => {
      t ? tt.autoUpdater.downloadUpdate() : (nt = !1);
    }),
      i.ipcMain.on("mt::check-for-update", (e) => {
        const t = i.BrowserWindow.fromWebContents(e.sender);
        ot(t);
      }));
    const st = require("@hfelix/electron-localshortcut"),
      at = "darwin" === process.platform,
      lt = (e) =>
        e
          .toLowerCase()
          .replace("commandorcontrol", at ? "cmd" : "ctrl")
          .replace("cmdorctrl", at ? "cmd" : "ctrl")
          .replace("control", "ctrl")
          .replace("meta", "cmd")
          .replace("command", "cmd")
          .replace("option", "alt"),
      ct = (e, t) => {
        ((e = lt(e)), (t = lt(t)));
        const n = e.indexOf("+"),
          r = t.indexOf("+");
        if (-1 === n && -1 === r) return e === t;
        if (-1 === n || -1 === r) return !1;
        const i = e.split("+"),
          o = t.split("+");
        return i.length === o.length && new Set([...i, ...o]).size === o.length;
      },
      ut = new Map([
        ["mt.hide", "Command+H"],
        ["mt.hide-others", "Command+Option+H"],
        ["file.preferences", "Command+,"],
        ["file.new-file", "Command+N"],
        ["file.new-tab", "Command+T"],
        ["file.open-file", "Command+O"],
        ["file.open-folder", "Command+Shift+O"],
        ["file.save", "Command+S"],
        ["file.save-as", "Command+Shift+S"],
        ["file.move-file", ""],
        ["file.rename-file", ""],
        ["file.print", ""],
        ["file.close-tab", "Command+W"],
        ["file.close-window", "Command+Shift+W"],
        ["file.quit", "Command+Q"],
        ["edit.undo", "Command+Z"],
        ["edit.redo", "Command+Shift+Z"],
        ["edit.cut", "Command+X"],
        ["edit.copy", "Command+C"],
        ["edit.paste", "Command+V"],
        ["edit.copy-as-markdown", "Command+Shift+C"],
        ["edit.copy-as-html", ""],
        ["edit.paste-as-plaintext", "Command+Shift+V"],
        ["edit.select-all", "Command+A"],
        ["edit.duplicate", "Command+Option+D"],
        ["edit.create-paragraph", "Shift+Command+N"],
        ["edit.delete-paragraph", "Shift+Command+D"],
        ["edit.find", "Command+F"],
        ["edit.find-next", "Cmd+G"],
        ["edit.find-previous", "Cmd+Shift+G"],
        ["edit.replace", "Command+Option+F"],
        ["edit.find-in-folder", "Shift+Command+F"],
        ["edit.screenshot", "Command+Option+A"],
        ["paragraph.heading-1", "Command+1"],
        ["paragraph.heading-2", "Command+2"],
        ["paragraph.heading-3", "Command+3"],
        ["paragraph.heading-4", "Command+4"],
        ["paragraph.heading-5", "Command+5"],
        ["paragraph.heading-6", "Command+6"],
        ["paragraph.upgrade-heading", "Command+Plus"],
        ["paragraph.degrade-heading", "Command+-"],
        ["paragraph.table", "Command+Shift+T"],
        ["paragraph.code-fence", "Command+Option+C"],
        ["paragraph.quote-block", "Command+Option+Q"],
        ["paragraph.math-formula", "Command+Option+M"],
        ["paragraph.html-block", "Command+Option+J"],
        ["paragraph.order-list", "Command+Option+O"],
        ["paragraph.bullet-list", "Command+Option+U"],
        ["paragraph.task-list", "Command+Option+X"],
        ["paragraph.loose-list-item", "Command+Option+L"],
        ["paragraph.paragraph", "Command+0"],
        ["paragraph.horizontal-line", "Command+Option+-"],
        ["paragraph.front-matter", "Command+Option+Y"],
        ["format.strong", "Command+B"],
        ["format.emphasis", "Command+I"],
        ["format.underline", "Command+U"],
        ["format.superscript", ""],
        ["format.subscript", ""],
        ["format.highlight", "Shift+Command+H"],
        ["format.inline-code", "Command+`"],
        ["format.inline-math", "Shift+Command+M"],
        ["format.strike", "Command+D"],
        ["format.hyperlink", "Command+L"],
        ["format.image", "Command+Shift+I"],
        ["format.clear-format", "Shift+Command+R"],
        ["window.minimize", "Command+M"],
        ["window.toggle-always-on-top", ""],
        ["window.zoom-in", ""],
        ["window.zoom-out", ""],
        ["window.toggle-full-screen", "Ctrl+Command+F"],
        ["view.command-palette", "Command+Shift+P"],
        ["view.source-code-mode", "Command+Option+S"],
        ["view.typewriter-mode", "Command+Option+T"],
        ["view.focus-mode", "Command+Shift+J"],
        ["view.toggle-sidebar", "Command+J"],
        ["view.toggle-toc", "Command+K"],
        ["view.toggle-tabbar", "Command+Option+B"],
        ["view.toggle-dev-tools", "Command+Option+I"],
        ["view.dev-reload", "Command+Option+R"],
        ["view.reload-images", "Command+R"],
        ["tabs.cycle-forward", "Ctrl+Tab"],
        ["tabs.cycle-backward", "Ctrl+Shift+Tab"],
        ["tabs.switch-to-left", "Command+PageUp"],
        ["tabs.switch-to-right", "Command+PageDown"],
        ["tabs.switch-to-first", "Ctrl+1"],
        ["tabs.switch-to-second", "Ctrl+2"],
        ["tabs.switch-to-third", "Ctrl+3"],
        ["tabs.switch-to-fourth", "Ctrl+4"],
        ["tabs.switch-to-fifth", "Ctrl+5"],
        ["tabs.switch-to-sixth", "Ctrl+6"],
        ["tabs.switch-to-seventh", "Ctrl+7"],
        ["tabs.switch-to-eighth", "Ctrl+8"],
        ["tabs.switch-to-ninth", "Ctrl+9"],
        ["tabs.switch-to-tenth", "Ctrl+0"],
        ["file.quick-open", "Command+P"],
      ]),
      dt = new Map([
        ["mt.hide", ""],
        ["mt.hide-others", ""],
        ["file.new-file", "Ctrl+N"],
        ["file.new-tab", "Ctrl+T"],
        ["file.open-file", "Ctrl+O"],
        ["file.open-folder", "Ctrl+Shift+O"],
        ["file.save", "Ctrl+S"],
        ["file.save-as", "Ctrl+Shift+S"],
        ["file.move-file", ""],
        ["file.rename-file", ""],
        ["file.print", ""],
        ["file.preferences", "Ctrl+,"],
        ["file.close-tab", "Ctrl+W"],
        ["file.close-window", "Ctrl+Shift+W"],
        ["file.quit", "Ctrl+Q"],
        ["edit.undo", "Ctrl+Z"],
        ["edit.redo", "Ctrl+Shift+Z"],
        ["edit.cut", "Ctrl+X"],
        ["edit.copy", "Ctrl+C"],
        ["edit.paste", "Ctrl+V"],
        ["edit.copy-as-markdown", "Ctrl+Shift+C"],
        ["edit.copy-as-html", ""],
        ["edit.paste-as-plaintext", "Ctrl+Shift+V"],
        ["edit.select-all", "Ctrl+A"],
        ["edit.duplicate", "Ctrl+Shift+E"],
        ["edit.create-paragraph", "Ctrl+Shift+N"],
        ["edit.delete-paragraph", "Ctrl+Shift+D"],
        ["edit.find", "Ctrl+F"],
        ["edit.find-next", "F3"],
        ["edit.find-previous", "Shift+F3"],
        ["edit.replace", "Ctrl+R"],
        ["edit.find-in-folder", "Ctrl+Shift+F"],
        ["edit.screenshot", ""],
        ["paragraph.heading-1", "Ctrl+Alt+1"],
        ["paragraph.heading-2", "Ctrl+Alt+2"],
        ["paragraph.heading-3", "Ctrl+Alt+3"],
        ["paragraph.heading-4", "Ctrl+Alt+4"],
        ["paragraph.heading-5", "Ctrl+Alt+5"],
        ["paragraph.heading-6", "Ctrl+Alt+6"],
        ["paragraph.upgrade-heading", "Ctrl+Plus"],
        ["paragraph.degrade-heading", "Ctrl+-"],
        ["paragraph.table", "Ctrl+Shift+T"],
        ["paragraph.code-fence", "Ctrl+Shift+K"],
        ["paragraph.quote-block", "Ctrl+Shift+Q"],
        ["paragraph.math-formula", "Ctrl+Alt+M"],
        ["paragraph.html-block", "Ctrl+Alt+H"],
        ["paragraph.order-list", "Ctrl+G"],
        ["paragraph.bullet-list", "Ctrl+H"],
        ["paragraph.task-list", "Ctrl+Shift+X"],
        ["paragraph.loose-list-item", "Ctrl+Shift+L"],
        ["paragraph.paragraph", "Ctrl+Shift+0"],
        ["paragraph.horizontal-line", "Ctrl+_"],
        ["paragraph.front-matter", "Ctrl+Shift+Y"],
        ["format.strong", "Ctrl+B"],
        ["format.emphasis", "Ctrl+I"],
        ["format.underline", "Ctrl+U"],
        ["format.superscript", ""],
        ["format.subscript", ""],
        ["format.highlight", "Ctrl+Shift+H"],
        ["format.inline-code", "Ctrl+Y"],
        ["format.inline-math", "Ctrl+Shift+M"],
        ["format.strike", "Ctrl+D"],
        ["format.hyperlink", "Ctrl+L"],
        ["format.image", "Ctrl+Shift+I"],
        ["format.clear-format", "Ctrl+Shift+R"],
        ["window.minimize", "Ctrl+M"],
        ["window.toggle-always-on-top", ""],
        ["window.zoom-in", ""],
        ["window.zoom-out", ""],
        ["window.toggle-full-screen", "F11"],
        ["view.command-palette", "Ctrl+Shift+P"],
        ["view.source-code-mode", "Ctrl+E"],
        ["view.typewriter-mode", "Ctrl+Shift+G"],
        ["view.focus-mode", "Ctrl+Shift+J"],
        ["view.toggle-sidebar", "Ctrl+J"],
        ["view.toggle-toc", "Ctrl+K"],
        ["view.toggle-tabbar", "Ctrl+Shift+B"],
        ["view.toggle-dev-tools", "Ctrl+Alt+I"],
        ["view.dev-reload", "Ctrl+F5"],
        ["view.reload-images", "F5"],
        ["tabs.cycle-forward", "Ctrl+Tab"],
        ["tabs.cycle-backward", "Ctrl+Shift+Tab"],
        ["tabs.switch-to-left", "Ctrl+PageUp"],
        ["tabs.switch-to-right", "Ctrl+PageDown"],
        ["tabs.switch-to-first", "Ctrl+1"],
        ["tabs.switch-to-second", "Ctrl+2"],
        ["tabs.switch-to-third", "Ctrl+3"],
        ["tabs.switch-to-fourth", "Ctrl+4"],
        ["tabs.switch-to-fifth", "Ctrl+5"],
        ["tabs.switch-to-sixth", "Ctrl+6"],
        ["tabs.switch-to-seventh", "Ctrl+7"],
        ["tabs.switch-to-eighth", "Ctrl+8"],
        ["tabs.switch-to-ninth", "Ctrl+9"],
        ["tabs.switch-to-tenth", "Ctrl+0"],
        ["file.quick-open", "Ctrl+P"],
      ]),
      ht = new Map([
        ["mt.hide", ""],
        ["mt.hide-others", ""],
        ["file.new-file", "Ctrl+N"],
        ["file.new-tab", "Ctrl+T"],
        ["file.open-file", "Ctrl+O"],
        ["file.open-folder", "Ctrl+Shift+O"],
        ["file.save", "Ctrl+S"],
        ["file.save-as", "Ctrl+Shift+S"],
        ["file.move-file", ""],
        ["file.rename-file", ""],
        ["file.print", ""],
        ["file.preferences", "Ctrl+,"],
        ["file.close-tab", "Ctrl+W"],
        ["file.close-window", "Ctrl+Shift+W"],
        ["file.quit", "Ctrl+Q"],
        ["edit.undo", "Ctrl+Z"],
        ["edit.redo", "Ctrl+Shift+Z"],
        ["edit.cut", "Ctrl+X"],
        ["edit.copy", "Ctrl+C"],
        ["edit.paste", "Ctrl+V"],
        ["edit.copy-as-markdown", "Ctrl+Shift+C"],
        ["edit.copy-as-html", ""],
        ["edit.paste-as-plaintext", "Ctrl+Shift+V"],
        ["edit.select-all", "Ctrl+A"],
        ["edit.duplicate", "Ctrl+Alt+D"],
        ["edit.create-paragraph", "Ctrl+Shift+N"],
        ["edit.delete-paragraph", "Ctrl+Shift+D"],
        ["edit.find", "Ctrl+F"],
        ["edit.find-next", "F3"],
        ["edit.find-previous", "Shift+F3"],
        ["edit.replace", "Ctrl+R"],
        ["edit.find-in-folder", "Ctrl+Shift+F"],
        ["edit.screenshot", ""],
        ["paragraph.heading-1", ""],
        ["paragraph.heading-2", ""],
        ["paragraph.heading-3", ""],
        ["paragraph.heading-4", ""],
        ["paragraph.heading-5", ""],
        ["paragraph.heading-6", ""],
        ["paragraph.upgrade-heading", "Ctrl+Plus"],
        ["paragraph.degrade-heading", "Ctrl+-"],
        ["paragraph.table", "Ctrl+Shift+T"],
        ["paragraph.code-fence", "Ctrl+Shift+K"],
        ["paragraph.quote-block", "Ctrl+Shift+Q"],
        ["paragraph.math-formula", "Ctrl+Alt+N"],
        ["paragraph.html-block", "Ctrl+Alt+H"],
        ["paragraph.order-list", "Ctrl+G"],
        ["paragraph.bullet-list", "Ctrl+H"],
        ["paragraph.task-list", "Ctrl+Alt+X"],
        ["paragraph.loose-list-item", "Ctrl+Alt+L"],
        ["paragraph.paragraph", "Ctrl+Shift+0"],
        ["paragraph.horizontal-line", "Ctrl+Shift+U"],
        ["paragraph.front-matter", "Ctrl+Alt+Y"],
        ["format.strong", "Ctrl+B"],
        ["format.emphasis", "Ctrl+I"],
        ["format.underline", "Ctrl+U"],
        ["format.superscript", ""],
        ["format.subscript", ""],
        ["format.highlight", "Ctrl+Shift+H"],
        ["format.inline-code", "Ctrl+`"],
        ["format.inline-math", "Ctrl+Shift+M"],
        ["format.strike", "Ctrl+D"],
        ["format.hyperlink", "Ctrl+L"],
        ["format.image", "Ctrl+Shift+I"],
        ["format.clear-format", "Ctrl+Shift+R"],
        ["window.minimize", "Ctrl+M"],
        ["window.toggle-always-on-top", ""],
        ["window.zoom-in", ""],
        ["window.zoom-out", ""],
        ["window.toggle-full-screen", "F11"],
        ["view.command-palette", "Ctrl+Shift+P"],
        ["view.source-code-mode", "Ctrl+E"],
        ["view.typewriter-mode", "Ctrl+Shift+G"],
        ["view.focus-mode", "Ctrl+Shift+J"],
        ["view.toggle-sidebar", "Ctrl+J"],
        ["view.toggle-toc", "Ctrl+K"],
        ["view.toggle-tabbar", "Ctrl+Shift+B"],
        ["view.toggle-dev-tools", "Ctrl+Alt+I"],
        ["view.dev-reload", "Ctrl+F5"],
        ["view.reload-images", "F5"],
        ["tabs.cycle-forward", "Ctrl+Tab"],
        ["tabs.cycle-backward", "Ctrl+Shift+Tab"],
        ["tabs.switch-to-left", "Ctrl+PageUp"],
        ["tabs.switch-to-right", "Ctrl+PageDown"],
        ["tabs.switch-to-first", "Ctrl+1"],
        ["tabs.switch-to-second", "Ctrl+2"],
        ["tabs.switch-to-third", "Ctrl+3"],
        ["tabs.switch-to-fourth", "Ctrl+4"],
        ["tabs.switch-to-fifth", "Ctrl+5"],
        ["tabs.switch-to-sixth", "Ctrl+6"],
        ["tabs.switch-to-seventh", "Ctrl+7"],
        ["tabs.switch-to-eighth", "Ctrl+8"],
        ["tabs.switch-to-ninth", "Ctrl+9"],
        ["tabs.switch-to-tenth", "Ctrl+0"],
        ["file.quick-open", "Ctrl+P"],
      ]),
      pt = (e) => {
        const { submenu: t, accelerator: n, click: r, id: i, visible: o } = e,
          s = [];
        if (Array.isArray(e))
          for (const t of e) {
            const e = pt(t);
            e && s.push(...e);
          }
        else if (t) {
          const e = pt(t);
          e && s.push(...e);
        } else
          (void 0 === o || o) &&
            n &&
            r &&
            s.push({ accelerator: n, click: r, id: i });
        return 0 === s.length ? null : s;
      },
      ft = (e, t) => {
        const { click: n, id: r } = e;
        if (n) {
          let e = null;
          (r && (e = i.Menu.getApplicationMenu().getMenuItemById(r)),
            (e && !1 === e.enabled) || n(e, t));
        } else console.error("ERROR: callback function is not defined.");
      },
      mt = {
        strongMenuItem: "strong",
        emphasisMenuItem: "em",
        inlineCodeMenuItem: "inline_code",
        strikeMenuItem: "del",
        hyperlinkMenuItem: "link",
        imageMenuItem: "image",
        inlineMathMenuItem: "inline_math",
      },
      gt = (e, t) => {
        e &&
          e.webContents &&
          e.webContents.send("mt::editor-format-action", { type: t });
      },
      wt = [
        "heading1MenuItem",
        "heading2MenuItem",
        "heading3MenuItem",
        "heading4MenuItem",
        "heading5MenuItem",
        "heading6MenuItem",
        "upgradeHeadingMenuItem",
        "degradeHeadingMenuItem",
        "tableMenuItem",
        "hyperlinkMenuItem",
        "imageMenuItem",
      ],
      bt = {
        heading1MenuItem: "h1",
        heading2MenuItem: "h2",
        heading3MenuItem: "h3",
        heading4MenuItem: "h4",
        heading5MenuItem: "h5",
        heading6MenuItem: "h6",
        tableMenuItem: "figure",
        codeFencesMenuItem: "pre",
        htmlBlockMenuItem: "html",
        mathBlockMenuItem: "multiplemath",
        quoteBlockMenuItem: "blockquote",
        orderListMenuItem: "ol",
        bulletListMenuItem: "ul",
        paragraphMenuItem: "p",
        horizontalLineMenuItem: "hr",
        frontMatterMenuItem: "frontmatter",
      },
      yt = (e, t) => {
        e &&
          e.webContents &&
          e.webContents.send("mt::editor-paragraph-action", { type: t });
      },
      vt = (e, t) => {
        e.getMenuItemById("paragraphMenuEntry").submenu.items.forEach(
          (e) => (e.enabled = t),
        );
      },
      Et = (e, t, n) => {
        e.getMenuItemById("paragraphMenuEntry")
          .submenu.items.filter((e) => e.id && t.includes(e.id))
          .forEach((e) => (e.enabled = n));
      },
      Ct = 12,
      _t = (e, t, n) => {
        const r = e.getMenuItemById(n);
        t.getMenuItemById(n).checked = r.checked;
      },
      At = (e) => i.Menu.getApplicationMenu().getMenuItemById(e),
      Tt = "typewriterModeMenuItem",
      It = "focusModeMenuItem",
      kt = (e, t, n) => {
        if (!e) return;
        const { checked: r } = n;
        if (
          (e.webContents.send("mt::editor-change-view", {
            type: t,
            checked: r,
          }),
          "sourceCode" === t)
        ) {
          const e = At(Tt),
            t = At(It);
          ((e.enabled = !r), (t.enabled = !r));
        }
      },
      Ot = (e, t, n, r) => {
        t &&
          t.webContents &&
          t.webContents.send("mt::set-view-layout", { [n]: r || e.checked });
      },
      Rt = (e, t) => {
        const n = (t, n) => {
          e.getMenuItemById(t).checked = n;
        };
        for (const e in t) {
          const r = t[e];
          switch (e) {
            case "showSideBar":
              n("sideBarMenuItem", r);
              break;
            case "showTabBar":
              n("tabBarMenuItem", r);
              break;
            case "sourceCode":
              n("sourceCodeModeMenuItem", r);
              break;
            case "typewriter":
              n(Tt, r);
              break;
            case "focus":
              n(It, r);
          }
        }
      };
    function St(e, t, n) {
      const { autoSave: r } = t.getAll(),
        o = {
          label: "&Файл",
          submenu: [
            {
              label: "Новая вкладка",
              accelerator: e.getAccelerator("file.new-tab"),
              click(e, t) {
                (((e) => {
                  e &&
                    e.webContents &&
                    e.webContents.send("mt::new-untitled-tab");
                })(t),
                  ((e) => {
                    const t = At("tabBarMenuItem");
                    t && !t.checked && t.click && t.click(t, e);
                  })(t));
              },
            },
            {
              label: "Новое окно",
              accelerator: e.getAccelerator("file.new-file"),
              click(e, t) {
                et();
              },
            },
            { type: "separator" },
            {
              label: "Открыть файл...",
              accelerator: e.getAccelerator("file.open-file"),
              click(e, t) {
                Je(t);
              },
            },
            {
              label: "Открыть папку...",
              accelerator: e.getAccelerator("file.open-folder"),
              click(e, t) {
                Qe(t);
              },
            },
          ],
        };
      if (S)
        o.submenu.push({
          role: "recentdocuments",
          submenu: [{ role: "clearrecentdocuments" }],
        });
      else {
        const e = { label: "Открыть недавние", submenu: [] };
        for (const t of n)
          e.submenu.push({
            label: t,
            click(e, t) {
              Ze(t, e.label);
            },
          });
        (e.submenu.push(
          { type: "separator", visible: n.length > 0 },
          {
            label: "Очистить недавние",
            enabled: n.length > 0,
            click(e, t) {
              i.ipcMain.emit("menu-clear-recently-used");
            },
          },
        ),
          o.submenu.push(e));
      }
      return (
        o.submenu.push(
          { type: "separator" },
          { type: "separator" },
          {
            label: "Сохранить",
            accelerator: e.getAccelerator("file.save"),
            click(e, t) {
              ((e) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::editor-ask-file-save");
              })(t);
            },
          },
          {
            label: "Сохранить как...",
            accelerator: e.getAccelerator("file.save-as"),
            click(e, t) {
              ((e) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::editor-ask-file-save-as");
              })(t);
            },
          },
          {
            label: "Автосохранение",
            type: "checkbox",
            checked: r,
            id: "autoSaveMenuItem",
            click(e, t) {
              ((e, t) => {
                const { checked: n } = e;
                i.ipcMain.emit("set-user-preference", { autoSave: n });
              })(e);
            },
          },
          { type: "separator" },
          {
            label: "Переместить...",
            accelerator: e.getAccelerator("file.move-file"),
            click(e, t) {
              ((e) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::editor-move-file");
              })(t);
            },
          },
          {
            label: "Переименовать...",
            accelerator: e.getAccelerator("file.rename-file"),
            click(e, t) {
              ((e) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::editor-rename-file");
              })(t);
            },
          },
          { type: "separator" },
          {
            label: "Импорт...",
            click(e, t) {
              Ye(t);
            },
          },
          {
            label: "Экспорт",
            submenu: [
              {
                label: "HTML",
                click(e, t) {
                  Ke(t, "styledHtml");
                },
              },
              {
                label: "PDF",
                click(e, t) {
                  Ke(t, "pdf");
                },
              },
            ],
          },
          {
            label: "Печать",
            accelerator: e.getAccelerator("file.print"),
            click(e, t) {
              ((e) => {
                e && e.webContents.send("mt::show-export-dialog", "print");
              })(t);
            },
          },
          { type: "separator", visible: !S },
          {
            label: "Параметры...",
            accelerator: e.getAccelerator("file.preferences"),
            visible: !S,
            click() {
              it();
            },
          },
          { type: "separator" },
          {
            label: "Закрыть вкладку",
            accelerator: e.getAccelerator("file.close-tab"),
            click(e, t) {
              ((e) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::editor-close-tab");
              })(t);
            },
          },
          {
            label: "Закрыть окно",
            accelerator: e.getAccelerator("file.close-window"),
            click(e, t) {
              ((e) => {
                e && e.close();
              })(t);
            },
          },
          { type: "separator", visible: !S },
          {
            label: "Выход",
            accelerator: e.getAccelerator("file.quit"),
            visible: !S,
            click: i.app.quit,
          },
        ),
        o
      );
    }
    const Mt = (e) => {
      e && e.webContents && e.webContents.send("mt::about-dialog");
    };
    function xt() {
      const e = {
        label: "&Помощь",
        role: "help",
        submenu: [
          {
            label: "Быстрый старт...",
            click() {
              i.shell.openExternal(
                "https://github.com/marktext/marktext/blob/master/docs/README.md",
              );
            },
          },
          {
            label: "Справочник Markdown...",
            click() {
              i.shell.openExternal(
                "https://github.com/marktext/marktext/blob/master/docs/MARKDOWN_SYNTAX.md",
              );
            },
          },
          {
            label: "История изменений...",
            click() {
              i.shell.openExternal(
                "https://github.com/marktext/marktext/blob/master/.github/CHANGELOG.md",
              );
            },
          },
          { type: "separator" },
          {
            label: "Донатики...",
            click(e, t) {
              i.shell.openExternal("https://opencollective.com/marktext");
            },
          },
          {
            label: "Обратная связь в Twitter...",
            click(e, t) {
              ((e, t) => {
                e &&
                  e.webContents &&
                  e.webContents.send("mt::tweet", "twitter");
              })(t);
            },
          },
          {
            label: "Сообщить о проблеме или предложить функцию...",
            click() {
              i.shell.openExternal(
                "https://github.com/marktext/marktext/issues",
              );
            },
          },
          { type: "separator" },
          {
            label: "Сайт...",
            click() {
              i.shell.openExternal("https://marktext.app");
            },
          },
          {
            label: "Смотреть на GitHub...",
            click() {
              i.shell.openExternal("https://github.com/marktext/marktext");
            },
          },
          {
            label: "Подписаться на Github...",
            click() {
              i.shell.openExternal("https://github.com/Jocs");
            },
          },
          {
            label: "Подписаться в Twitter...",
            click() {
              i.shell.openExternal("https://twitter.com/marktextapp");
            },
          },
          { type: "separator" },
          {
            label: "Лицензия...",
            click() {
              i.shell.openExternal(
                "https://github.com/marktext/marktext/blob/master/LICENSE",
              );
            },
          },
        ],
      };
      return (
        g(t().join(process.resourcesPath, "app-update.yml")) &&
          (process.env.APPIMAGE ||
            ("win32" === process.platform &&
              g(t().join(process.resourcesPath, "md.ico")))) &&
          e.submenu.push(
            { type: "separator" },
            {
              label: "Проверить обновления...",
              click(e, t) {
                ot(t);
              },
            },
          ),
        "darwin" !== process.platform &&
          e.submenu.push(
            { type: "separator" },
            {
              label: "О приложении MarkText...",
              click(e, t) {
                Mt(t);
              },
            },
          ),
        e
      );
    }
    function Pt(e) {
      return {
        label: "MarkText",
        submenu: [
          {
            label: "О приложении MarkText",
            click(e, t) {
              Mt(t);
            },
          },
          {
            label: "Проверить обновления...",
            click(e, t) {
              ot(t);
            },
          },
          {
            label: "Параметры",
            accelerator: e.getAccelerator("file.preferences"),
            click() {
              it();
            },
          },
          { type: "separator" },
          { label: "Services", role: "services", submenu: [] },
          { type: "separator" },
          {
            label: "Скрыть MarkText",
            accelerator: e.getAccelerator("mt.hide"),
            click() {
              i.Menu.sendActionToFirstResponder("hide:");
            },
          },
          {
            label: "Скрыть остальное",
            accelerator: e.getAccelerator("mt.hide-others"),
            click() {
              i.Menu.sendActionToFirstResponder("hideOtherApplications:");
            },
          },
          {
            label: "Показать всё",
            click() {
              i.Menu.sendActionToFirstResponder("unhideAllApplications:");
            },
          },
          { type: "separator" },
          {
            label: "Выход MarkText",
            accelerator: e.getAccelerator("file.quit"),
            click: i.app.quit,
          },
        ],
      };
    }
    function Dt(e) {
      const t = {
        label: "&Вид",
        submenu: [
          {
            label: "Палетра команд...",
            accelerator: e.getAccelerator("view.command-palette"),
            click(e, t) {
              ((e) => {
                e.webContents.send("mt::show-command-palette");
              })(t);
            },
          },
          { type: "separator" },
          {
            id: "sourceCodeModeMenuItem",
            label: "Режим исходного кода",
            accelerator: e.getAccelerator("view.source-code-mode"),
            type: "checkbox",
            checked: !1,
            click(e, t, n) {
              (n || (e.checked = !e.checked), kt(t, "sourceCode", e));
            },
          },
          {
            id: "typewriterModeMenuItem",
            label: "Машинисткий режим",
            accelerator: e.getAccelerator("view.typewriter-mode"),
            type: "checkbox",
            checked: !1,
            click(e, t, n) {
              (n || (e.checked = !e.checked), kt(t, "typewriter", e));
            },
          },
          {
            id: "focusModeMenuItem",
            label: "Режим фокуса",
            accelerator: e.getAccelerator("view.focus-mode"),
            type: "checkbox",
            checked: !1,
            click(e, t, n) {
              (n || (e.checked = !e.checked), kt(t, "focus", e));
            },
          },
          { type: "separator" },
          {
            label: "Показать боковую панель",
            id: "sideBarMenuItem",
            accelerator: e.getAccelerator("view.toggle-sidebar"),
            type: "checkbox",
            checked: !1,
            click(e, t, n) {
              (n || (e.checked = !e.checked), Ot(e, t, "showSideBar"));
            },
          },
          {
            label: "Показать строку вкладок",
            id: "tabBarMenuItem",
            accelerator: e.getAccelerator("view.toggle-tabbar"),
            type: "checkbox",
            checked: !1,
            click(e, t, n) {
              (n || (e.checked = !e.checked), Ot(e, t, "showTabBar"));
            },
          },
          {
            label: "Показать до контентом",
            id: "tocMenuItem",
            accelerator: e.getAccelerator("view.toggle-toc"),
            click(e, t) {
              Ot(null, t, "rightColumn", "toc");
            },
          },
          {
            label: "Перезагрузить ображения",
            accelerator: e.getAccelerator("view.reload-images"),
            click(e, t) {
              t && t.webContents.send("mt::invalidate-image-cache", {});
            },
          },
          { type: "separator" },
        ],
      };
      return (
        global.MARKTEXT_DEBUG &&
          (t.submenu.push({
            label: "Показать автомат разработчика",
            accelerator: e.getAccelerator("view.toggle-dev-tools"),
            click(e, t) {
              t && t.webContents.toggleDevTools();
            },
          }),
          t.submenu.push({
            label: "Перезагрузить окно",
            accelerator: e.getAccelerator("view.dev-reload"),
            click(e, t) {
              t && i.ipcMain.emit("window-reload-by-id", t.id);
            },
          })),
        t
      );
    }
    const Nt = (e) => {
        const { webContents: t } = e,
          n = t.getZoomFactor();
        t.send("mt::window-zoom", Math.min(2, n + 0.125));
      },
      Ft = (e) => {
        const { webContents: t } = e,
          n = t.getZoomFactor();
        t.send("mt::window-zoom", Math.max(0.5, n - 0.125));
      };
    function Ut(e) {
      const t = {
        label: "&Окно",
        role: "window",
        submenu: [
          {
            label: "Минимизировать",
            accelerator: e.getAccelerator("window.minimize"),
            click(e, t) {
              ((e) => {
                e &&
                  (S
                    ? i.Menu.sendActionToFirstResponder("performMiniaturize:")
                    : e.minimize());
              })(t);
            },
          },
          {
            id: "alwaysOnTopMenuItem",
            label: "Всегда в переднем ряду",
            type: "checkbox",
            accelerator: e.getAccelerator("window.toggle-always-on-top"),
            click(e, t) {
              ((e) => {
                e && i.ipcMain.emit("window-toggle-always-on-top", e);
              })(t);
            },
          },
          { type: "separator" },
          {
            label: "Приблизить",
            accelerator: e.getAccelerator("window.zoom-in"),
            click(e, t) {
              Nt(t);
            },
          },
          {
            label: "Отдалить",
            accelerator: e.getAccelerator("window.zoom-out"),
            click(e, t) {
              Ft(t);
            },
          },
          { type: "separator" },
          {
            label: "Полный экран",
            accelerator: e.getAccelerator("window.toggle-full-screen"),
            click(e, t) {
              t && t.setFullScreen(!t.isFullScreen());
            },
          },
        ],
      };
      return (
        S &&
          t.submenu.push({
            label: "Положить в передний план",
            click() {
              i.Menu.sendActionToFirstResponder("arrangeInFront:");
            },
          }),
        t
      );
    }
    function $t(e) {
      return {
        id: "paragraphMenuEntry",
        label: "&Параграф",
        submenu: [
          {
            id: "heading1MenuItem",
            label: "Заголовок 1",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-1"),
            click(e, t) {
              yt(t, "heading 1");
            },
          },
          {
            id: "heading2MenuItem",
            label: "Заголовок 2",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-2"),
            click(e, t) {
              yt(t, "heading 2");
            },
          },
          {
            id: "heading3MenuItem",
            label: "Заголовок 3",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-3"),
            click(e, t) {
              yt(t, "heading 3");
            },
          },
          {
            id: "heading4MenuItem",
            label: "Заголовок 4",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-4"),
            click(e, t) {
              yt(t, "heading 4");
            },
          },
          {
            id: "heading5MenuItem",
            label: "Заголовок 5",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-5"),
            click(e, t) {
              yt(t, "heading 5");
            },
          },
          {
            id: "heading6MenuItem",
            label: "Заголовок 6",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.heading-6"),
            click(e, t) {
              yt(t, "heading 6");
            },
          },
          { type: "separator" },
          {
            id: "upgradeHeadingMenuItem",
            label: "Повысить уровень",
            accelerator: e.getAccelerator("paragraph.upgrade-heading"),
            click(e, t) {
              yt(t, "upgrade heading");
            },
          },
          {
            id: "degradeHeadingMenuItem",
            label: "Нижениже уровня",
            accelerator: e.getAccelerator("paragraph.degrade-heading"),
            click(e, t) {
              yt(t, "degrade heading");
            },
          },
          { type: "separator" },
          {
            id: "tableMenuItem",
            label: "Таблица",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.table"),
            click(e, t) {
              yt(t, "table");
            },
          },
          {
            id: "codeFencesMenuItem",
            label: "Кодовые блоки",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.code-fence"),
            click(e, t) {
              yt(t, "pre");
            },
          },
          {
            id: "quoteBlockMenuItem",
            label: "Блок цитаты",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.quote-block"),
            click(e, t) {
              yt(t, "blockquote");
            },
          },
          {
            id: "mathBlockMenuItem",
            label: "Математический блок",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.math-formula"),
            click(e, t) {
              yt(t, "mathblock");
            },
          },
          {
            id: "htmlBlockMenuItem",
            label: "Блок HTML",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.html-block"),
            click(e, t) {
              yt(t, "html");
            },
          },
          { type: "separator" },
          {
            id: "orderListMenuItem",
            label: "Нумерованный список",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.order-list"),
            click(e, t) {
              yt(t, "ol-order");
            },
          },
          {
            id: "bulletListMenuItem",
            label: "Маркированный список",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.bullet-list"),
            click(e, t) {
              yt(t, "ul-bullet");
            },
          },
          {
            id: "taskListMenuItem",
            label: "Список задач",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.task-list"),
            click(e, t) {
              yt(t, "ul-task");
            },
          },
          { type: "separator" },
          {
            id: "looseListItemMenuItem",
            label: "Свободный элемент списка",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.loose-list-item"),
            click(e, t) {
              yt(t, "loose-list-item");
            },
          },
          { type: "separator" },
          {
            id: "paragraphMenuItem",
            label: "Абзац",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.paragraph"),
            click(e, t) {
              yt(t, "paragraph");
            },
          },
          {
            id: "horizontalLineMenuItem",
            label: "Горизонтальная линия",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.horizontal-line"),
            click(e, t) {
              yt(t, "hr");
            },
          },
          {
            id: "frontMatterMenuItem",
            label: "Метаданные",
            type: "checkbox",
            accelerator: e.getAccelerator("paragraph.front-matter"),
            click(e, t) {
              yt(t, "front-matter");
            },
          },
        ],
      };
    }
    function Lt(e) {
      return {
        id: "formatMenuItem",
        label: "Фор&мат",
        submenu: [
          {
            id: "strongMenuItem",
            label: "Жирный",
            type: "checkbox",
            accelerator: e.getAccelerator("format.strong"),
            click(e, t) {
              gt(t, "strong");
            },
          },
          {
            id: "emphasisMenuItem",
            label: "Курсив",
            type: "checkbox",
            accelerator: e.getAccelerator("format.emphasis"),
            click(e, t) {
              gt(t, "em");
            },
          },
          {
            id: "underlineMenuItem",
            label: "Подчёркнутый",
            type: "checkbox",
            accelerator: e.getAccelerator("format.underline"),
            click(e, t) {
              gt(t, "u");
            },
          },
          { type: "separator" },
          {
            id: "superscriptMenuItem",
            label: "Надстрочный",
            type: "checkbox",
            accelerator: e.getAccelerator("format.superscript"),
            click(e, t) {
              gt(t, "sup");
            },
          },
          {
            id: "subscriptMenuItem",
            label: "Подстрочный",
            type: "checkbox",
            accelerator: e.getAccelerator("format.subscript"),
            click(e, t) {
              gt(t, "sub");
            },
          },
          {
            id: "highlightMenuItem",
            label: "Выделение",
            type: "checkbox",
            accelerator: e.getAccelerator("format.highlight"),
            click(e, t) {
              gt(t, "mark");
            },
          },
          { type: "separator" },
          {
            id: "inlineCodeMenuItem",
            label: "Встроенный код",
            type: "checkbox",
            accelerator: e.getAccelerator("format.inline-code"),
            click(e, t) {
              gt(t, "inline_code");
            },
          },
          {
            id: "inlineMathMenuItem",
            label: "Встроенная формула",
            type: "checkbox",
            accelerator: e.getAccelerator("format.inline-math"),
            click(e, t) {
              gt(t, "inline_math");
            },
          },
          { type: "separator" },
          {
            id: "strikeMenuItem",
            label: "Зачёркнутый",
            type: "checkbox",
            accelerator: e.getAccelerator("format.strike"),
            click(e, t) {
              gt(t, "del");
            },
          },
          {
            id: "hyperlinkMenuItem",
            label: "Гиперссылка",
            type: "checkbox",
            accelerator: e.getAccelerator("format.hyperlink"),
            click(e, t) {
              gt(t, "link");
            },
          },
          {
            id: "imageMenuItem",
            label: "Изображение",
            type: "checkbox",
            accelerator: e.getAccelerator("format.image"),
            click(e, t) {
              gt(t, "image");
            },
          },
          { type: "separator" },
          {
            label: "Очистить форматирование",
            accelerator: e.getAccelerator("format.clear-format"),
            click(e, t) {
              gt(t, "clear");
            },
          },
        ],
      };
    }
    function Bt(e) {
      const { theme: t } = e.getAll();
      return {
        label: "&Theme",
        id: "themeMenu",
        submenu: [
          {
            label: "Cadmium Light",
            type: "radio",
            id: "light",
            checked: "light" === t,
            click(e, t) {
              Oe("light");
            },
          },
          {
            label: "Dark",
            type: "radio",
            id: "dark",
            checked: "dark" === t,
            click(e, t) {
              Oe("dark");
            },
          },
          {
            label: "Graphite Light",
            type: "radio",
            id: "graphite",
            checked: "graphite" === t,
            click(e, t) {
              Oe("graphite");
            },
          },
          {
            label: "Material Dark",
            type: "radio",
            id: "material-dark",
            checked: "material-dark" === t,
            click(e, t) {
              Oe("material-dark");
            },
          },
          {
            label: "One Dark",
            type: "radio",
            id: "one-dark",
            checked: "one-dark" === t,
            click(e, t) {
              Oe("one-dark");
            },
          },
          {
            label: "Ulysses Light",
            type: "radio",
            id: "ulysses",
            checked: "ulysses" === t,
            click(e, t) {
              Oe("ulysses");
            },
          },
        ],
      };
    }
    const jt = i.Menu.buildFromTemplate([
        {
          label: "Открыть...",
          click(e, t) {
            Je(t);
          },
        },
        {
          label: "Очистить недавние",
          click() {
            i.app.clearRecentDocuments();
          },
        },
      ]),
      Wt = (e) => [
        ...("darwin" === process.platform ? [Pt(e)] : []),
        Fe(e),
        xt(),
      ],
      qt = { BASE: "base", EDITOR: "editor", SETTINGS: "settings" };
    class Ht extends ve() {
      constructor(e) {
        (super(),
          (this._accessor = e),
          (this.id = null),
          (this.browserWindow = null),
          (this.lifecycle = 0),
          (this.type = qt.BASE));
      }
      bringToFront() {
        const { browserWindow: e } = this;
        (e.isMinimized() && e.restore(),
          e.isVisible() || e.show(),
          x ? e.focus() : e.moveTop());
      }
      reload() {
        this.browserWindow.reload();
      }
      destroy() {
        ((this.lifecycle = 3),
          this.emit("window-closed"),
          this.removeAllListeners(),
          this.browserWindow &&
            (this.browserWindow.destroy(), (this.browserWindow = null)),
          (this.id = null));
      }
      _buildUrlWithSettings(e, t, n) {
        const { type: r } = this,
          { debug: i, paths: o } = t,
          {
            codeFontFamily: s,
            codeFontSize: a,
            hideScrollbar: l,
            theme: c,
            titleBarStyle: u,
          } = n.getAll(),
          d = `file://${__dirname}/index.html`,
          h = new URL(d);
        return (
          h.searchParams.set("udp", o.userDataPath),
          h.searchParams.set("debug", i ? "1" : "0"),
          h.searchParams.set("wid", e),
          h.searchParams.set("type", r),
          h.searchParams.set("cff", s),
          h.searchParams.set("cfs", a),
          h.searchParams.set("hsb", l ? "1" : "0"),
          h.searchParams.set("theme", c),
          h.searchParams.set("tbs", u),
          h
        );
      }
      _buildUrlString(e, t, n) {
        return this._buildUrlWithSettings(e, t, n).toString();
      }
      _getPreferredBackgroundColor(e) {
        switch (e) {
          case "dark":
            return "#282828";
          case "material-dark":
            return "#34393f";
          case "ulysses":
            return "#f3f3f3";
          case "graphite":
            return "#f7f7f7";
          case "one-dark":
            return "#282c34";
          default:
            return "#ffffff";
        }
      }
    }
    const Gt = Ht,
      zt = require("electron-window-state");
    var Vt = n.n(zt);
    const Xt = class extends Gt {
        constructor(e) {
          (super(e),
            (this.type = qt.EDITOR),
            (this._directoryToOpen = null),
            (this._filesToOpen = []),
            (this._markdownToOpen = []),
            (this._openedRootDirectory = ""),
            (this._openedFiles = []));
        }
        createWindow(e = null, n = [], r = [], s = {}) {
          const { menu: a, env: l, preferences: c } = this._accessor,
            u = !e && 0 === n.length && 0 === r.length,
            d = Vt()({ defaultWidth: 1200, defaultHeight: 800 }),
            {
              x: h,
              y: p,
              width: f,
              height: m,
            } = ((e) => {
              const { bounds: t, workArea: n } = i.screen.getPrimaryDisplay(),
                r = x ? t : n;
              let { x: o, y: s, width: a, height: l } = e,
                c = !1;
              return (
                void 0 === o || void 0 === s
                  ? ((c = !0),
                    r.width < a && (a = r.width),
                    r.height < l && (l = r.height))
                  : (c = !i.screen
                      .getAllDisplays()
                      .map(
                        (e) =>
                          o >= e.bounds.x &&
                          o <= e.bounds.x + e.bounds.width &&
                          s >= e.bounds.y &&
                          s <= e.bounds.y + e.bounds.height,
                      )
                      .some((e) => e)),
                c &&
                  ((o = Math.ceil(r.x + (r.width - a) / 2)),
                  (s = Math.ceil(r.y + (r.height - l) / 2))),
                { x: o, y: s, width: a, height: l }
              );
            })(d),
            g = Object.assign({ x: h, y: p, width: f, height: m }, P, s);
          x && (g.icon = t().join(__static, "logo-96px.png"));
          const {
            titleBarStyle: w,
            theme: b,
            sideBarVisibility: y,
            tabBarVisibility: v,
            sourceCodeModeEnabled: E,
          } = c.getAll();
          (S ||
            ((g.titleBarStyle = "default"), "native" === w && (g.frame = !0)),
            (g.backgroundColor = this._getPreferredBackgroundColor(b)));
          let C = (this.browserWindow = new i.BrowserWindow(g));
          return (
            (0, o.enable)(C.webContents),
            (this.id = C.id),
            a.addEditorMenu(C, { sourceCodeModeEnabled: E }),
            C.webContents.once("did-finish-load", () => {
              ((this.lifecycle = 2),
                this.emit("window-ready"),
                this.bringToFront());
              const e = c.getPreferredEol();
              (a.updateLineEndingMenu(this.id, e),
                C.webContents.send("mt::bootstrap-editor", {
                  addBlankTab: u,
                  markdownList: this._markdownToOpen,
                  lineEnding: e,
                  sideBarVisibility: y,
                  tabBarVisibility: v,
                  sourceCodeModeEnabled: E,
                }),
                this._doOpenFilesToOpen(),
                (this._markdownToOpen.length = 0),
                C.webContents.on("zoom-changed", (e, t) => {
                  "in" === t ? Nt(C) : "out" === t && Ft(C);
                }));
            }),
            C.webContents.once("did-fail-load", (e, t, n) => {
              R().error(
                `The window failed to load or was cancelled: ${t}; ${n}`,
              );
            }),
            C.webContents.once(
              "render-process-gone",
              async (e, { reason: t }) => {
                if ("clean-exit" === t) return;
                const n = `The renderer process has crashed unexpected or is killed (${t}).`;
                if ((R().error(n), "abnormal-exit" === t)) return;
                const { response: r } = await i.dialog.showMessageBox(C, {
                  type: "warning",
                  buttons: ["Close", "Reload", "Keep It Open"],
                  message: "MarkText has crashed",
                  detail: n,
                });
                if (C.id)
                  switch (r) {
                    case 0:
                      return this.destroy();
                    case 1:
                      return this.reload();
                  }
              },
            ),
            C.on("focus", () => {
              (this.emit("window-focus"),
                C.webContents.send("mt::window-active-status", { status: !0 }));
            }),
            C.on("blur", () => {
              (this.emit("window-blur"),
                C.webContents.send("mt::window-active-status", { status: !1 }));
            }),
            [
              "maximize",
              "unmaximize",
              "enter-full-screen",
              "leave-full-screen",
            ].forEach((e) => {
              C.on(e, () => {
                C.webContents.send(`mt::window-${e}`);
              });
            }),
            C.on("close", (e) => {
              (this.emit("window-close"),
                e.preventDefault(),
                C.webContents.send("mt::ask-for-close"));
            }),
            C.on("closed", () => {
              ((this.lifecycle = 3), this.emit("window-closed"), (C = null));
            }),
            (this.lifecycle = 1),
            C.loadURL(this._buildUrlString(this.id, l, c)),
            C.setSheetOffset($),
            d.manage(C),
            C.webContents.setIgnoreMenuShortcuts(!0),
            setTimeout(() => {
              (e && this.openFolder(e), n.length && this.openTabsFromPaths(n));
            }, 0),
            C
          );
        }
        openTab(e, t = {}, n = !0) {
          3 !== this.lifecycle &&
            this.openTabs([{ filePath: e, options: t, selected: n }]);
        }
        openTabsFromPaths(e) {
          if (!e || 0 === e.length) return;
          const t = e.map((e) => ({ filePath: e, options: {}, selected: !1 }));
          ((t[0].selected = !0), this.openTabs(t));
        }
        openTabs(e) {
          if (3 === this.lifecycle) return;
          const { browserWindow: t } = this,
            { preferences: n } = this._accessor,
            r = n.getPreferredEol(),
            { autoGuessEncoding: i, trimTrailingNewline: o } = n.getAll();
          for (const { filePath: n, options: s, selected: a } of e)
            be(n, r, i, o)
              .then((e) => {
                2 === this.lifecycle
                  ? this._doOpenTab(e, s, a)
                  : this._filesToOpen.push({ doc: e, options: s, selected: a });
              })
              .catch((e) => {
                const { message: n, stack: r } = e;
                (R().error(
                  `[ERROR] Cannot open file or directory: ${n}\n\n${r}`,
                ),
                  t.webContents.send("mt::show-notification", {
                    title: "Cannot open tab",
                    type: "error",
                    message: e.message,
                  }));
              });
        }
        openUntitledTab(e = !0, t = "") {
          if (3 !== this.lifecycle)
            if (2 === this.lifecycle) {
              const { browserWindow: n } = this;
              n.webContents.send("mt::new-untitled-tab", e, t);
            } else this._markdownToOpen.push(t);
        }
        openFolder(e) {
          if (
            e &&
            3 !== this.lifecycle &&
            !((e, n, r = !1) => {
              if (!e || !n) return !1;
              const i = r ? e : t().normalize(e),
                o = r ? n : t().normalize(n);
              if (i.length !== o.length) return !1;
              if (i === o) return !0;
              if (i.toLowerCase() === o.toLowerCase())
                try {
                  const e = ee().statSync(i),
                    t = ee().statSync(o);
                  return e.ino === t.ino;
                } catch (e) {}
              return !1;
            })(e, this._openedRootDirectory)
          )
            if (2 === this.lifecycle) {
              const { _accessor: t, browserWindow: n } = this,
                { menu: r } = t;
              (this._openedRootDirectory &&
                i.ipcMain.emit(
                  "watcher-unwatch-directory",
                  n,
                  this._openedRootDirectory,
                ),
                r.addRecentlyUsedDocument(e),
                (this._openedRootDirectory = e),
                i.ipcMain.emit("watcher-watch-directory", n, e),
                n.webContents.send("mt::open-directory", e));
            } else this._directoryToOpen = e;
        }
        addToOpenedFiles(e) {
          const { _openedFiles: t, browserWindow: n } = this;
          (t.push(e), i.ipcMain.emit("watcher-watch-file", n, e));
        }
        changeOpenedFilePath(e, t) {
          const { _openedFiles: n, browserWindow: r } = this,
            o = n.findIndex((e) => e === t);
          (-1 === o ? n.push(e) : (n[o] = e),
            i.ipcMain.emit("watcher-unwatch-file", r, t),
            i.ipcMain.emit("watcher-watch-file", r, e));
        }
        removeFromOpenedFiles(e) {
          const { _openedFiles: t, browserWindow: n } = this,
            r = t.findIndex((t) => t === e);
          (-1 !== r && t.splice(r, 1),
            i.ipcMain.emit("watcher-unwatch-file", n, e));
        }
        getCandidateScores(e) {
          const { _openedFiles: n, _openedRootDirectory: r, id: i } = this,
            o = [];
          for (const s of e) {
            let e = 0;
            if (n.some((e) => e === s)) e = -1;
            else {
              oe(r, s) && (e += 5);
              for (const r of n) oe(t().dirname(r), s) && (e += 1);
            }
            o.push({ id: i, score: e });
          }
          return o;
        }
        reload() {
          const { id: e, browserWindow: t } = this;
          (i.ipcMain.emit("watcher-unwatch-all-by-id", e),
            (this._directoryToOpen = ""),
            (this._filesToOpen = []),
            (this._markdownToOpen = []),
            (this._openedRootDirectory = ""),
            (this._openedFiles = []),
            t.webContents.once("did-finish-load", () => {
              this.lifecycle = 2;
              const { preferences: e } = this._accessor,
                {
                  sideBarVisibility: n,
                  tabBarVisibility: r,
                  sourceCodeModeEnabled: i,
                } = e.getAll(),
                o = e.getPreferredEol();
              t.webContents.send("mt::bootstrap-editor", {
                addBlankTab: !0,
                markdownList: [],
                lineEnding: o,
                sideBarVisibility: n,
                tabBarVisibility: r,
                sourceCodeModeEnabled: i,
              });
            }),
            (this.lifecycle = 1),
            super.reload());
        }
        destroy() {
          (super.destroy(),
            (this._directoryToOpen = null),
            (this._filesToOpen = null),
            (this._markdownToOpen = null),
            (this._openedRootDirectory = null),
            (this._openedFiles = null));
        }
        get openedRootDirectory() {
          return this._openedRootDirectory;
        }
        _buildUrlString(e, t, n) {
          const r = this._buildUrlWithSettings(e, t, n),
            i = n.getItem("spellcheckerIsHunspell");
          return (r.searchParams.set("slp", i ? "1" : "0"), r.toString());
        }
        _doOpenTab(e, t, n) {
          const { _accessor: r, _openedFiles: o, browserWindow: s } = this,
            { menu: a } = r,
            { pathname: l } = e;
          (i.ipcMain.emit("watcher-watch-file", s, l),
            a.addRecentlyUsedDocument(l),
            o.push(l),
            s.webContents.send("mt::open-new-tab", e, t, n));
        }
        _doOpenFilesToOpen() {
          if (2 !== this.lifecycle) throw new Error("Invalid state.");
          (this._directoryToOpen && this.openFolder(this._directoryToOpen),
            (this._directoryToOpen = null));
          for (const { doc: e, options: t, selected: n } of this._filesToOpen)
            this._doOpenTab(e, t, n);
          this._filesToOpen.length = 0;
        }
      },
      Kt = class extends Gt {
        constructor(e) {
          (super(e), (this.type = qt.SETTINGS));
        }
        createWindow(e = {}) {
          const {
              menu: n,
              env: r,
              keybindings: s,
              preferences: a,
            } = this._accessor,
            l = Object.assign({}, D, e);
          (((e) => {
            const { bounds: t, workArea: n } = i.screen.getDisplayNearestPoint(
                i.screen.getCursorScreenPoint(),
              ),
              r = x ? t : n,
              { width: o, height: s } = e;
            ((e.x = Math.ceil(r.x + (r.width - o) / 2)),
              (e.y = Math.ceil(r.y + (r.height - s) / 2)));
          })(l),
            x && (l.icon = t().join(__static, "logo-96px.png")),
            (l.resizable = !0));
          const { titleBarStyle: c, theme: u } = a.getAll();
          (S ||
            ((l.titleBarStyle = "default"), "native" === c && (l.frame = !0)),
            (l.backgroundColor = this._getPreferredBackgroundColor(u)));
          let d = (this.browserWindow = new i.BrowserWindow(l));
          ((0, o.enable)(d.webContents),
            (this.id = d.id),
            n.addSettingMenu(d),
            d.once("ready-to-show", () => {
              ((this.lifecycle = 2), this.emit("window-ready"));
            }),
            d.on("focus", () => {
              (this.emit("window-focus"),
                d.webContents.send("mt::window-active-status", { status: !0 }));
            }),
            d.on("blur", () => {
              (this.emit("window-blur"),
                d.webContents.send("mt::window-active-status", { status: !1 }));
            }),
            d.on("close", (e) => {
              (this.emit("window-close"),
                e.preventDefault(),
                i.ipcMain.emit("window-close-by-id", d.id));
            }),
            d.on("closed", () => {
              (this.emit("window-closed"), (d = null));
            }),
            (this.lifecycle = 1),
            d.loadURL(this._buildUrlString(this.id, r, a)),
            d.setSheetOffset($));
          const h = s.getAccelerator("view.toggle-dev-tools");
          return (
            r.debug &&
              h &&
              st.electronLocalshortcut.register(d, h, () => {
                d.webContents.toggleDevTools();
              }),
            d
          );
        }
      },
      Yt = require("chokidar");
    var Jt = n.n(Yt);
    const Qt = { dir: "mt::update-object-tree", file: "mt::update-file" };
    class Zt {
      constructor() {
        this._buf = [];
      }
      getNewest() {
        const { _buf: e } = this;
        return e.length ? e[e.length - 1] : null;
      }
      getSecondNewest() {
        const { _buf: e } = this;
        return e.length >= 2 ? e[e.length - 2] : null;
      }
      setNewest(e) {
        const { _buf: t } = this,
          n = t.indexOf(e);
        if (-1 !== n) {
          if (n === t.length - 1) return;
          t.splice(n, 1);
        }
        t.push(e);
      }
      delete(e) {
        const { _buf: t } = this,
          n = t.indexOf(e);
        -1 !== n && t.splice(n, 1);
      }
    }
    class en extends ve() {
      constructor(e, n) {
        (super(),
          (this._appMenu = e),
          (this._activeWindowId = null),
          (this._windows = new Map()),
          (this._windowActivity = new Zt()),
          (this._watcher = new (class {
            constructor(e) {
              ((this._preferences = e),
                (this._ignoreChangeEvents = []),
                (this.watchers = {}));
            }
            watch(e, n, r = "dir") {
              const i = !!S || this._preferences.getItem("watcherUsePolling"),
                o = _(),
                s = Jt().watch(n, {
                  ignored: (e, t) =>
                    t
                      ? !!/(?:^|[/\\])(?:\..|node_modules|(?:.+\.asar))/.test(
                          e,
                        ) ||
                        (!t.isDirectory() && !re(e))
                      : /(?:^|[/\\])(?:\..|node_modules|(?:.+\.asar))/.test(e),
                  ignoreInitial: "file" === r,
                  persistent: !0,
                  ignorePermissionErrors: !0,
                  depth: "file" === r ? (S ? 1 : 0) : void 0,
                  awaitWriteFinish: {
                    stabilityThreshold: 1e3,
                    pollInterval: 150,
                  },
                  usePolling: i,
                });
              let a = !1,
                l = !1,
                c = null;
              s.on("add", async (n) => {
                if (!(await this._shouldIgnoreEvent(e.id, n, r, i))) {
                  const { _preferences: i } = this,
                    o = i.getPreferredEol(),
                    { autoGuessEncoding: s, trimTrailingNewline: a } =
                      i.getAll();
                  (async (e, n, r, i, o, s) => {
                    const a = (await d().stat(n)).birthtime,
                      l = re(n),
                      c = {
                        pathname: n,
                        name: t().basename(n),
                        isFile: !0,
                        isDirectory: !1,
                        birthTime: a,
                        isMarkdown: l,
                      };
                    if (l) {
                      try {
                        const e = await be(n, i, o, s);
                        c.data = e;
                      } catch (t) {
                        if ("file" === r)
                          return void e.webContents.send(
                            "mt::show-notification",
                            {
                              title: "Watcher I/O error",
                              type: "error",
                              message: t.message,
                            },
                          );
                      }
                      e.webContents.send(Qt[r], { type: "add", change: c });
                    }
                  })(e, n, r, o, s, a);
                }
              })
                .on("change", async (t) => {
                  if (!(await this._shouldIgnoreEvent(e.id, t, r, i))) {
                    const { _preferences: n } = this,
                      i = n.getPreferredEol(),
                      { autoGuessEncoding: o, trimTrailingNewline: s } =
                        n.getAll();
                    (async (e, t, n, r, i, o) => {
                      if ("dir" !== n && re(t))
                        try {
                          const n = { pathname: t, data: await be(t, r, i, o) };
                          e.webContents.send("mt::update-file", {
                            type: "change",
                            change: n,
                          });
                        } catch (t) {
                          "file" === n &&
                            e.webContents.send("mt::show-notification", {
                              title: "Watcher I/O error",
                              type: "error",
                              message: t.message,
                            });
                        }
                    })(e, t, r, i, o, s);
                  }
                })
                .on("unlink", (t) =>
                  ((e, t, n) => {
                    const r = { pathname: t };
                    e.webContents.send(Qt[n], { type: "unlink", change: r });
                  })(e, t, r),
                )
                .on("addDir", (n) =>
                  ((e, n, r) => {
                    if ("file" === r) return;
                    const i = {
                      pathname: n,
                      name: t().basename(n),
                      isCollapsed: !0,
                      isDirectory: !0,
                      isFile: !1,
                      isMarkdown: !1,
                      folders: [],
                      files: [],
                    };
                    e.webContents.send("mt::update-object-tree", {
                      type: "addDir",
                      change: i,
                    });
                  })(e, n, r),
                )
                .on("unlinkDir", (t) =>
                  ((e, t, n) => {
                    if ("file" === n) return;
                    const r = { pathname: t };
                    e.webContents.send("mt::update-object-tree", {
                      type: "unlinkDir",
                      change: r,
                    });
                  })(e, t, r),
                )
                .on("raw", (e, t, i) => {
                  (global.MARKTEXT_DEBUG_VERBOSE >= 3 &&
                    console.log("watcher: ", e, t, i),
                    x &&
                      "file" === r &&
                      "rename" === e &&
                      (c && clearTimeout(c),
                      (c = setTimeout(async () => {
                        ((c = null),
                          a || ((await h(n)) && (s.unwatch(n), s.add(n))));
                      }, 150))));
                })
                .on("error", (t) => {
                  "ENOSPC" === t.code
                    ? l ||
                      ((l = !0),
                      R().warn(
                        "inotify limit reached: Too many file descriptors are opened.",
                      ),
                      e.webContents.send("mt::show-notification", {
                        title: "inotify limit reached",
                        type: "warning",
                        message:
                          "Cannot watch all files and file changes because too many file descriptors are opened.",
                      }))
                    : R().error("Error while watching files:", t);
                });
              const u = () => {
                ((a = !0),
                  this.watchers[o] && delete this.watchers[o],
                  c && (clearTimeout(c), (c = null)),
                  s.close());
              };
              return (
                (this.watchers[o] = {
                  win: e,
                  watcher: s,
                  pathname: n,
                  type: r,
                  close: u,
                }),
                u
              );
            }
            unwatch(e, t, n = "dir") {
              for (const r of Object.keys(this.watchers)) {
                const i = this.watchers[r];
                if (i.win === e && i.pathname === t && i.type === n) {
                  (i.watcher.close(), delete this.watchers[r]);
                  break;
                }
              }
            }
            unwatchByWindowId(e) {
              const t = [],
                n = [];
              for (const r of Object.keys(this.watchers)) {
                const i = this.watchers[r];
                i.win.id === e && (t.push(i.watcher), n.push(r));
              }
              t.length &&
                (n.forEach((e) => delete this.watchers[e]),
                t.forEach((e) => e.close()));
            }
            close() {
              (Object.keys(this.watchers).forEach((e) =>
                this.watchers[e].close(),
              ),
                (this.watchers = {}),
                (this._ignoreChangeEvents = []));
            }
            ignoreChangedEvent(e, t, n = 1300) {
              this._ignoreChangeEvents.push({
                windowId: e,
                pathname: t,
                duration: n,
                start: new Date(),
              });
            }
            async _shouldIgnoreEvent(e, t, n, r) {
              if ("file" === n) {
                const { _ignoreChangeEvents: n } = this,
                  i = new Date();
                for (let o = 0; o < n.length; ++o) {
                  const {
                    windowId: s,
                    pathname: a,
                    start: l,
                    duration: c,
                  } = n[o];
                  if (s === e && a === t) {
                    if ((n.splice(o, 1), --o, i - l < c)) return !0;
                    if (!r)
                      try {
                        const e = await d().stat(t);
                        if (e.mtime - l < c)
                          return (
                            global.MARKTEXT_DEBUG_VERBOSE >= 3 &&
                              console.log(
                                `Ignoring file event after "stat": current="${i}", start="${l}", file="${e.mtime}".`,
                              ),
                            !0
                          );
                      } catch (e) {
                        console.error(
                          'Failed to "stat" file to determine modification time:',
                          e,
                        );
                      }
                  }
                }
              }
              return !1;
            }
          })(n)),
          this._listenForIpcMain());
      }
      add(e) {
        const { id: t } = e;
        (this._windows.set(t, e),
          this._appMenu.has(t) || this._appMenu.addDefaultMenu(t),
          1 === this.windowCount && this.setActiveWindow(t),
          e.on("window-focus", () => {
            this.setActiveWindow(t);
          }),
          e.on("window-closed", () => {
            (this.remove(t), this._watcher.unwatchByWindowId(t));
          }));
      }
      get(e) {
        return this._windows.get(e);
      }
      getBrowserWindow(e) {
        const t = this.get(e);
        if (t) return t.browserWindow;
      }
      remove(e) {
        const { _windows: t } = this,
          n = this.get(e);
        if (n) {
          (n.removeAllListeners("window-focus"),
            this._windowActivity.delete(e));
          const r = this._windowActivity.getNewest();
          (this.setActiveWindow(r), t.delete(e));
        }
        return n;
      }
      setActiveWindow(e) {
        this._activeWindowId !== e &&
          ((this._activeWindowId = e),
          this._windowActivity.setNewest(e),
          null != e && this._appMenu.setActiveWindow(e),
          this.emit("activeWindowChanged", e));
      }
      getActiveWindow() {
        return this._windows.get(this._activeWindowId);
      }
      getActiveWindowId() {
        return this._activeWindowId;
      }
      getActiveEditor() {
        let e = this.getActiveWindow();
        return e && e.type !== qt.EDITOR
          ? ((e = this._windows.get(this._windowActivity.getSecondNewest())),
            e && e.type === qt.EDITOR ? e : void 0)
          : e;
      }
      getActiveEditorId() {
        const e = this.getActiveEditor();
        return e ? e.id : null;
      }
      getWindowsByType(e) {
        qt[e.toUpperCase()] ||
          console.error(`"${e}" is not a valid window type.`);
        const { windows: t } = this,
          n = [];
        for (const [r, i] of t) i.type === e && n.push({ id: r, win: i });
        return n;
      }
      findBestWindowToOpenIn(e) {
        if (!e || !Array.isArray(e) || !e.length) return [];
        const { windows: t } = this,
          n = this.getActiveEditorId();
        if (this.windowCount <= 1) return [{ windowId: n, fileList: e }];
        let r = null;
        for (const n of t.values())
          if (n.type === qt.EDITOR) {
            const t = n.getCandidateScores(e);
            if (r) {
              const e = r.length;
              for (let n = 0; n < e; ++n)
                -1 !== r[n].score && r[n].score < t[n].score && (r[n] = t[n]);
            } else r = t;
          }
        const i = [],
          o = r.length;
        for (let t = 0; t < o; ++t) {
          let { id: o, score: s } = r[t];
          if (-1 === s) continue;
          0 === s && (o = n);
          let a = i.find((e) => e.windowId === o);
          (a || ((a = { windowId: o, fileList: [] }), i.push(a)),
            a.fileList.push(e[t]));
        }
        return i;
      }
      get windows() {
        return this._windows;
      }
      get windowCount() {
        return this._windows.size;
      }
      closeWatcher() {
        this._watcher.close();
      }
      forceClose(e) {
        if (!e) return !1;
        const { id: t } = e,
          { _appMenu: n, _windows: r } = this;
        (this._watcher.unwatchByWindowId(t), n.removeWindowMenu(t));
        const o = this.remove(t);
        return (
          o
            ? o.destroy()
            : (R().error(
                "Something went wrong: Cannot find associated application window!",
              ),
              e.destroy()),
          0 === r.size && i.app.quit(),
          !0
        );
      }
      forceCloseById(e) {
        const t = this.getBrowserWindow(e);
        return !!t && this.forceClose(t);
      }
      _listenForIpcMain() {
        (i.ipcMain.on("mt::window-add-file-path", (e, t) => {
          const n = i.BrowserWindow.fromWebContents(e.sender),
            r = this.get(n.id);
          r
            ? r.addToOpenedFiles(t)
            : R().error(`Cannot find window id "${n.id}" to add opened file.`);
        }),
          i.ipcMain.on("mt::close-window", (e) => {
            const t = i.BrowserWindow.fromWebContents(e.sender);
            this.forceClose(t);
          }),
          i.ipcMain.on("mt::open-file", (e, t, n) => {
            const r = i.BrowserWindow.fromWebContents(e.sender),
              o = this.get(r.id);
            o
              ? o.openTab(t, n, !0)
              : R().error(`Cannot find window id "${r.id}" to open file.`);
          }),
          i.ipcMain.on("mt::window-tab-closed", (e, t) => {
            const n = i.BrowserWindow.fromWebContents(e.sender),
              r = this.get(n.id);
            r && r.removeFromOpenedFiles(t);
          }),
          i.ipcMain.on("mt::window-toggle-always-on-top", (e) => {
            const t = i.BrowserWindow.fromWebContents(e.sender),
              n = !t.isAlwaysOnTop();
            (t.setAlwaysOnTop(n), this._appMenu.updateAlwaysOnTopMenu(t.id, n));
          }),
          i.ipcMain.on("watcher-unwatch-all-by-id", (e) => {
            this._watcher.unwatchByWindowId(e);
          }),
          i.ipcMain.on("watcher-watch-file", (e, t) => {
            this._watcher.watch(e, t, "file");
          }),
          i.ipcMain.on("watcher-watch-directory", (e, t) => {
            this._watcher.watch(e, t, "dir");
          }),
          i.ipcMain.on("watcher-unwatch-file", (e, t) => {
            this._watcher.unwatch(e, t, "file");
          }),
          i.ipcMain.on("watcher-unwatch-directory", (e, t) => {
            this._watcher.unwatch(e, t, "dir");
          }),
          i.ipcMain.on("window-add-file-path", (e, t) => {
            const n = this.get(e);
            n
              ? n.addToOpenedFiles(t)
              : R().error(`Cannot find window id "${e}" to add opened file.`);
          }),
          i.ipcMain.on("window-change-file-path", (e, t, n) => {
            const r = this.get(e);
            r
              ? r.changeOpenedFilePath(t, n)
              : R().error(`Cannot find window id "${e}" to change file path.`);
          }),
          i.ipcMain.on("window-file-saved", (e, t) => {
            this._watcher.ignoreChangedEvent(e, t, 1300);
          }),
          i.ipcMain.on("window-close-by-id", (e) => {
            this.forceCloseById(e);
          }),
          i.ipcMain.on("window-reload-by-id", (e) => {
            const t = this.get(e);
            t && t.reload();
          }),
          i.ipcMain.on("window-toggle-always-on-top", (e) => {
            const t = !e.isAlwaysOnTop();
            (e.setAlwaysOnTop(t), this._appMenu.updateAlwaysOnTopMenu(e.id, t));
          }),
          i.ipcMain.on("broadcast-preferences-changed", (e) => {
            if (
              (void 0 !== e.titleBarStyle && delete e.titleBarStyle,
              Object.keys(e).length > 0)
            )
              for (const { browserWindow: t } of this._windows.values())
                t.webContents.send("mt::user-preference", e);
          }),
          i.ipcMain.on("broadcast-user-data-changed", (e) => {
            for (const { browserWindow: t } of this._windows.values())
              t.webContents.send("mt::user-preference", e);
          }));
      }
    }
    const tn = en,
      nn = require("electron-store");
    var rn = n.n(nn);
    const on = JSON.parse(
      '{"autoSave":{"description":"General--Automatically save the content being edited.","type":"boolean","default":false},"autoSaveDelay":{"description":"General--The time in ms after a change that the file is saved.","type":"number","minimum":1000,"default":5000},"titleBarStyle":{"description":"General--The title bar style (Windows and Linux system only).","enum":["custom","native"],"default":"custom"},"openFilesInNewWindow":{"description":"General--Open files in a new window.","type":"boolean","default":false},"openFolderInNewWindow":{"description":"General--Open folder via menu in a new window.","type":"boolean","default":false},"zoom":{"description":"General--The zoom level. Between 0.5 and 2.0 inclusive.","type":"number","minimum":0.5,"maximum":2,"default":1},"hideScrollbar":{"description":"General--Whether to hide scrollbars.","type":"boolean","default":false},"wordWrapInToc":{"description":"General--Whether to enable word wrap in TOC.","type":"boolean","default":false},"fileSortBy":{"description":"General--Sort files in opened folder by created time, modified time and title.","enum":["modified","created","title"],"default":"modified"},"startUpAction":{"description":"General--The action after MarkText startup, open the last edited content, open the specified folder or blank page","enum":["folder","lastState","blank"],"default":"blank"},"defaultDirectoryToOpen":{"description":"General--The default directory that should be opened on startup when startUp=folder.","type":"string"},"language":{"description":"General--The language MarkText use.","type":"string","default":"en"},"editorFontFamily":{"description":"Editor--editor font family","type":"string","pattern":"^[^\\\\s]+((-|\\\\s)*[^\\\\s])*$","default":"Open Sans"},"fontSize":{"description":"Editor--Font size in pixels","type":"number","maximum":32,"minimum":12,"default":16},"lineHeight":{"description":"Editor--Line Height","type":"number","maximum":2,"minimum":1.2,"default":1.6},"editorLineWidth":{"description":"Editor--Defines the maximum editor area width. An empty string or suffixes of ch (characters), px (pixels) or % (percentage) are allowed.","type":"string","pattern":"^(?:$|[0-9]+(?:ch|px|%)$)","default":""},"codeFontSize":{"description":"Editor--Font size in code Block, the range is 12 ~ 18","type":"number","maximum":28,"minimum":12,"default":14},"codeFontFamily":{"description":"Editor--Font family used in code block","type":"string","pattern":"^[^\\\\s]+((-|\\\\s)*[^\\\\s])*$","default":"DejaVu Sans Mono"},"codeBlockLineNumbers":{"description":"Editor--Whether to show the line numbers","type":"boolean","default":true},"trimUnnecessaryCodeBlockEmptyLines":{"description":"Editor--Trim the beginning and ending empty lines in code block","type":"boolean","default":true},"autoPairBracket":{"description":"Editor--Automatically brackets when editing","type":"boolean","default":true},"autoPairMarkdownSyntax":{"description":"Editor--Autocomplete markdown syntax","type":"boolean","default":true},"autoPairQuote":{"description":"Editor--Automatic completion of quotes","type":"boolean","default":true},"endOfLine":{"description":"Editor--The newline character used at the end of each line. The default value is default, which selects your operating system\'s default newline character.","enum":["default","lf","crlf"],"default":"default"},"defaultEncoding":{"description":"Editor--The default file encoding.","default":"utf8","enum":["ascii","utf8","utf16be","utf16le","utf32be","utf32le","latin3","iso885915","cp1252","arabic","cp1256","latin4","cp1257","iso88592","windows1250","cp866","iso88595","koi8r","koi8u","cp1251","iso885913","greek","cp1253","hebrew","cp1255","latin5","cp1254","gb2312","gb18030","gbk","big5","big5hkscs","shiftjis","eucjp","euckr","latin6"]},"autoGuessEncoding":{"description":"Editor--Try to automatically guess the file encoding when opening files.","type":"boolean","default":true},"trimTrailingNewline":{"description":"Editor--The trim trailing newline option.","default":2,"enum":[0,1,2,3]},"textDirection":{"description":"Editor--The writing text direction","enum":["ltr","rtl"],"default":"ltr"},"hideQuickInsertHint":{"description":"Editor--Hide hint for quickly creating paragraphs","type":"boolean","default":false},"hideLinkPopup":{"description":"Editor--Hide link popup when the cursor is hover on the link","type":"boolean","default":false},"autoCheck":{"description":"Editor--Whether to automatically check related task.","type":"boolean","default":false},"preferLooseListItem":{"description":"Markdown--The preferred list type","type":"boolean","default":true},"bulletListMarker":{"description":"Markdown--The marker used in bullet list","enum":["-","*","+"],"default":"-"},"orderListDelimiter":{"description":"Markdown--The dilimiter used in order list","enum":[".",")"],"default":"."},"preferHeadingStyle":{"description":"Markdown--The preferred heading style in MarkText","enum":["atx","setext"],"default":"atx"},"tabSize":{"description":"Markdown--Replace the tab with x spaces","type":"number","default":4},"listIndentation":{"description":"Markdown--Select the indent of list","enum":["dfm","tab",1,2,3,4],"default":1},"frontmatterType":{"description":"Markdown--The frontmatter type","enum":["-","+",";","{"],"default":"-"},"superSubScript":{"description":"Markdown-Enable pandoc\'s markdown extension superscript and subscript.","type":"boolean","default":false},"footnote":{"description":"Markdown-Enable pandoc\'s markdown extension footnote.","type":"boolean","default":false},"isHtmlEnabled":{"description":"Markdown-Enable HTML rendering","type":"boolean","default":true},"isGitlabCompatibilityEnabled":{"description":"Markdown-Enable GitLab compatibility mode.","type":"boolean","default":false},"sequenceTheme":{"description":"Markdown--Sequence diagram theme","enum":["hand","simple"],"default":"hand"},"theme":{"description":"Theme--Select the theme used in MarkText","type":"string","default":"light"},"autoSwitchTheme":{"description":"Theme--Automatically adjust application theme according system.","default":2,"enum":[0,1,2]},"spellcheckerEnabled":{"description":"Spelling--Whether spell checking is enabled.","type":"boolean","default":false},"spellcheckerIsHunspell":{"description":"Spelling--Whether Hunspell or the OS spell checker is used (macOS only).","type":"boolean","default":false},"spellcheckerNoUnderline":{"description":"Spelling--Don\'t underline spelling mistakes.","type":"boolean","default":false},"spellcheckerAutoDetectLanguage":{"description":"Spelling--Try to automatically identify the used language when typing.","type":"boolean","default":false},"spellcheckerLanguage":{"description":"Spelling--The spell checker language","pattern":"^[a-z]{2,3}(?:[-](?:[0-9]|[a-zA-Z]){2,}){0,2}$","default":"en-US"},"imageInsertAction":{"description":"Image--The default behavior after insert image from local folder","enum":["upload","folder","path"],"default":"path"},"imagePreferRelativeDirectory":{"description":"Image--Whether to prefer the relative image directory.","type":"boolean","default":false},"imageRelativeDirectoryName":{"description":"Image--The relative image folder name.","type":"string","default":"assets"},"sideBarVisibility":{"description":"View--Whether the side bar is visible.","type":"boolean","default":false},"tabBarVisibility":{"description":"View--Whether the tabs are shown.","type":"boolean","default":false},"sourceCodeModeEnabled":{"description":"View--Whether the source-code mode is enabled by default.","type":"boolean","default":false},"searchExclusions":{"description":"Searcher--List of glob patterns to exclude from search.","type":"array","items":{"type":"string"},"default":[]},"searchMaxFileSize":{"description":"Searcher--The maximal file size (<maxFileSize><suffix>). Suffixes of K, M or G are allowed if not suffix is given the number is treated as bytes.","type":"string","pattern":"^(?:$|[0-9]+(?:K|M|G)?$)","default":""},"searchIncludeHidden":{"description":"Searcher--Whether to search in hidden files and directories.","type":"boolean","default":false},"searchNoIgnore":{"description":"Searcher--Whether to ignore ignore files like .gitignore.","type":"boolean","default":false},"searchFollowSymlinks":{"description":"Searcher--Whether symlinks should be followed.","type":"boolean","default":true},"watcherUsePolling":{"description":"Watcher--Whether to use polling. Polling may leads to high CPU utilization but is necessary to watch files over a network.","type":"boolean","default":false}}',
    );
    class sn extends ve() {
      constructor(e) {
        (super(),
          K()(this, "init", () => {
            let e = null;
            try {
              ((e = JSON.parse(
                ee().readFileSync(this.staticPath, { encoding: "utf8" }) ||
                  "{}",
              )),
                i.nativeTheme.shouldUseDarkColors && (e.theme = "dark"));
            } catch (e) {
              R().error(e);
            }
            if (!e) throw new Error("Can not load static preference.json file");
            if (this.hasPreferencesFile) {
              const t = this.getAll(),
                n = !((e, t) => {
                  const n = Object.keys(e).sort(),
                    r = Object.keys(t).sort();
                  return JSON.stringify(n) === JSON.stringify(r);
                })(e, t),
                r = Object.keys(t),
                i = Object.keys(e);
              if (n) {
                for (const e of r)
                  i.includes(e) || (delete t[e], this.store.delete(e));
                let n = !1;
                for (const i in e) r.includes(i) || ((n = !0), (t[i] = e[i]));
                n && this.store.set(t);
              }
            } else this.store.set(e);
            this._listenForIpcMain();
          }));
        const { preferencesPath: n } = e;
        ((this.preferencesPath = n),
          (this.hasPreferencesFile = ee().existsSync(
            t().join(this.preferencesPath, "./preferences.json"),
          )),
          (this.store = new (rn())({ schema: on, name: "preferences" })),
          (this.staticPath = t().join(__static, "preference.json")),
          this.init());
      }
      getAll() {
        return this.store.store;
      }
      setItem(e, t) {
        return (
          i.ipcMain.emit("broadcast-preferences-changed", { [e]: t }),
          this.store.set(e, t)
        );
      }
      getItem(e) {
        return this.store.get(e);
      }
      setItems(e) {
        e
          ? Object.keys(e).forEach((t) => {
              this.setItem(t, e[t]);
            })
          : R().error(
              "Cannot change settings without entires: object is undefined or null.",
            );
      }
      getPreferredEol() {
        const e = this.getItem("endOfLine");
        return "lf" === e ? "lf" : "crlf" === e || M ? "crlf" : "lf";
      }
      exportJSON() {}
      importJSON() {}
      _listenForIpcMain() {
        (i.ipcMain.on("mt::ask-for-user-preference", (e) => {
          i.BrowserWindow.fromWebContents(e.sender).webContents.send(
            "mt::user-preference",
            this.getAll(),
          );
        }),
          i.ipcMain.on("mt::set-user-preference", (e, t) => {
            this.setItems(t);
          }),
          i.ipcMain.on("mt::cmd-toggle-autosave", (e) => {
            this.setItem("autoSave", !!this.getItem("autoSave"));
          }),
          i.ipcMain.on("set-user-preference", (e) => {
            this.setItems(e);
          }));
      }
    }
    const an = sn,
      ln = require("keytar");
    var cn = n.n(ln);
    const un = JSON.parse(
      '{"imageFolderPath":{"description":"The image folder to store local images.","type":"string"},"screenshotFolderPath":{"description":"The place to store screen capture images.","type":"string"},"webImages":{"description":"Images from web which you used in MarkText","type":"array"},"cloudImages":{"description":"Images which you upload to cloud","type":"array"},"currentUploader":{"description":"The current image uploader","type":"string"},"imageBed":{"description":"The image bed configration","type":"object"}}',
    );
    class dn extends ve() {
      constructor(e) {
        super();
        const { dataCenterPath: n, userDataPath: r } = e;
        ((this.dataCenterPath = n),
          (this.userDataPath = r),
          (this.serviceName = "marktext"),
          (this.encryptKeys = ["githubToken"]),
          (this.hasDataCenterFile = ee().existsSync(
            t().join(this.dataCenterPath, "./dataCenter.json"),
          )),
          (this.store = new (rn())({ schema: un, name: "dataCenter" })),
          this.init());
      }
      init() {
        const e = {
          imageFolderPath: t().join(this.userDataPath, "images"),
          screenshotFolderPath: t().join(this.userDataPath, "screenshot"),
          webImages: [],
          cloudImages: [],
          currentUploader: "none",
          imageBed: { github: { owner: "", repo: "", branch: "" } },
        };
        (this.hasDataCenterFile ||
          (this.store.set(e), p(this.store.get("screenshotFolderPath"))),
          this._listenForIpcMain());
      }
      async getAll() {
        const { serviceName: e, encryptKeys: t } = this,
          n = this.store.store;
        try {
          const r = await Promise.all(t.map((t) => cn().getPassword(e, t))),
            i = t.reduce((e, t, n) => ({ ...e, [t]: r[n] }), {});
          return Object.assign(n, i);
        } catch (e) {
          return (R().error("Failed to decrypt secure keys:", e), n);
        }
      }
      addImage(e, t) {
        const n = this.store.get(e),
          r = n.some((e) => e.url === t);
        let o;
        return (
          r
            ? ((o = n.find((e) => e.url === t)), (o.timeStamp = +new Date()))
            : ((o = { url: t, timeStamp: +new Date() }), n.push(o)),
          i.ipcMain.emit("broadcast-web-image-added", { type: e, item: o }),
          this.store.set(e, n)
        );
      }
      removeImage(e, t) {
        const n = this.store.get(e),
          r = n.indexOf(t),
          o = n[r];
        if (-1 !== r)
          return (
            n.splice(r, 1),
            i.ipcMain.emit("broadcast-web-image-removed", { type: e, item: o }),
            this.store.set(e, n)
          );
      }
      getItem(e) {
        const { encryptKeys: t, serviceName: n } = this;
        if (t.includes(e)) return cn().getPassword(n, e);
        {
          const t = this.store.get(e);
          return Promise.resolve(t);
        }
      }
      async setItem(e, t) {
        const { encryptKeys: n, serviceName: r } = this;
        if (
          ("screenshotFolderPath" === e && p(t),
          i.ipcMain.emit("broadcast-user-data-changed", { [e]: t }),
          !n.includes(e))
        )
          return this.store.set(e, t);
        try {
          return await cn().setPassword(r, e, t);
        } catch (e) {
          R().error("Keytar error:", e);
        }
      }
      setItems(e) {
        e
          ? Object.keys(e).forEach((t) => {
              this.setItem(t, e[t]);
            })
          : R().error(
              "Cannot change settings without entires: object is undefined or null.",
            );
      }
      _listenForIpcMain() {
        (i.ipcMain.on("set-image-folder-path", (e) => {
          this.setItem("imageFolderPath", e);
        }),
          i.ipcMain.on("mt::ask-for-user-data", async (e) => {
            const t = i.BrowserWindow.fromWebContents(e.sender),
              n = await this.getAll();
            t.webContents.send("mt::user-preference", n);
          }),
          i.ipcMain.on("mt::ask-for-modify-image-folder-path", async (e, t) => {
            if (!t) {
              const n = i.BrowserWindow.fromWebContents(e.sender),
                { filePaths: r } = await i.dialog.showOpenDialog(n, {
                  properties: ["openDirectory", "createDirectory"],
                });
              r && r[0] && (t = r[0]);
            }
            t && this.setItem("imageFolderPath", t);
          }),
          i.ipcMain.on("mt::set-user-data", (e, t) => {
            this.setItems(t);
          }),
          i.ipcMain.on("mt::ask-for-image-path", async (e) => {
            const t = i.BrowserWindow.fromWebContents(e.sender),
              { filePaths: n } = await i.dialog.showOpenDialog(t, {
                properties: ["openFile"],
                filters: [{ name: "Images", extensions: ne }],
              });
            n && n[0] ? (e.returnValue = n[0]) : (e.returnValue = "");
          }));
      }
    }
    const hn = dn;
    let pn = 0;
    class fn {
      constructor(e) {
        ((this._id = pn++),
          (this._appPaths = new (class extends class {
            constructor(e) {
              const n = new Date();
              if (!e) throw new Error('"userDataPath" is not set.');
              ((this._electronUserDataPath = e),
                (this._userDataPath = e),
                (this._logPath = t().join(
                  this._userDataPath,
                  "logs",
                  `${n.getFullYear()}${n.getMonth() + 1}`,
                )),
                (this._preferencesPath = e),
                (this._dataCenterPath = e),
                (this._preferencesFilePath = t().join(
                  this._preferencesPath,
                  "preference.json",
                )));
            }
            get electronUserDataPath() {
              return this._electronUserDataPath;
            }
            get userDataPath() {
              return this._userDataPath;
            }
            get logPath() {
              return this._logPath;
            }
            get preferencesPath() {
              return this._preferencesPath;
            }
            get dataCenterPath() {
              return this._dataCenterPath;
            }
            get preferencesFilePath() {
              return this._preferencesFilePath;
            }
          } {
            constructor(e = "") {
              (e || (e = i.app.getPath("userData")),
                super(e),
                i.app.setPath("userData", this._electronUserDataPath));
            }
          })(e.userDataPath)),
          (this._debug = !!e.debug),
          (this._verbose = !!e.verbose),
          (this._safeMode = !!e.safeMode));
      }
      get id() {
        return this._id;
      }
      get paths() {
        return this._appPaths;
      }
      get debug() {
        return this._debug;
      }
      get verbose() {
        return this._verbose;
      }
      get safeMode() {
        return this._safeMode;
      }
    }
    (/^(darwin|win32|linux)$/i.test(process.platform) ||
      (process.stdout.write(
        `Operating system "${process.platform}" is not supported! Please open an issue at "https://github.com/marktext/marktext".\n`,
      ),
      process.exit(1)),
      process.on("uncaughtException", (e) => {
        V("An unexpected error occurred in the main process", e, "main");
      }),
      i.ipcMain.on("mt::handle-renderer-error", (e, t) => {
        V(
          "An unexpected error occurred in the renderer process",
          t,
          "renderer",
        );
      }),
      i.crashReporter.start({
        companyName: "marktext",
        productName: "marktext",
        submitURL: "http://0.0.0.0/",
        uploadToServer: !1,
        compress: !0,
      }));
    const mn = (() => {
        let e = process.argv.slice(1);
        const n = E(e, !0);
        if (
          (n["--help"] &&
            (I(
              "Usage: marktext [commands] [path ...]\n\n  Available commands:\n\n        --debug                   Enable debug mode\n        --safe                    Disable plugins and other user configuration\n    -n, --new-window              Open a new window on second-instance\n        --user-data-dir           Change the user data directory\n        --disable-gpu             Disable GPU hardware acceleration\n    -v, --verbose                 Be verbose\n        --version                 Print version information\n    -h, --help                    Print this help message\n",
            ),
            process.exit(0)),
          n["--version"] &&
            (k("MarkText: v0.17.1"),
            k(`Node.js: ${process.versions.node}`),
            k(`Electron: ${process.versions.electron}`),
            k(`Chromium: ${process.versions.chrome}`),
            k(`OS: ${a().type()} ${a().arch()} ${a().release()}`),
            process.exit(0)),
          n["--user-data-dir"])
        )
          n["--user-data-dir"] = t().resolve(n["--user-data-dir"]);
        else {
          const e = t().join(
            i.app.getAppPath(),
            "..",
            "..",
            "marktext-user-data",
          );
          f(e) && (n["--user-data-dir"] = e);
        }
        return n;
      })(),
      gn = ((e) => {
        "darwin" === process.platform &&
          (process.env.PATH +=
            (process.env.PATH.endsWith(t().delimiter) ? "" : t().delimiter) +
            "/Library/TeX/texbin");
        const n = e["--debug"] || !!process.env.MARKTEXT_DEBUG || !1,
          r = e["--verbose"] || 0,
          i = e["--safe"],
          o = e["--user-data-dir"],
          s = new fn({ debug: n, verbose: r, safeMode: i, userDataPath: o });
        return (
          ((e) => {
            (p(e.userDataPath), p(e.logPath));
          })(s.paths),
          (global.MARKTEXT_DEBUG = n),
          (global.MARKTEXT_DEBUG_VERBOSE = r),
          (global.MARKTEXT_SAFE_MODE = i),
          s
        );
      })(mn);
    (((e) => {
      ((R().transports.console.level = "error"),
        (R().transports.rendererConsole = null),
        (R().transports.file.resolvePath = () =>
          t().join(e.paths.logPath, "main.log")),
        (R().transports.file.level =
          !global.MARKTEXT_DEBUG_VERBOSE ||
          "number" != typeof global.MARKTEXT_DEBUG_VERBOSE ||
          global.MARKTEXT_DEBUG_VERBOSE <= 0
            ? "info"
            : 1 === global.MARKTEXT_DEBUG_VERBOSE
              ? "verbose"
              : 2 === global.MARKTEXT_DEBUG_VERBOSE
                ? "debug"
                : "silly"),
        (R().transports.file.sync = !0),
        (G = R().error));
    })(gn),
      "linux" === process.platform &&
        "wayland" === process.env.XDG_SESSION_TYPE &&
        i.app.disableHardwareAcceleration(),
      mn["--disable-gpu"] && i.app.disableHardwareAcceleration(),
      process.mas ||
        i.app.requestSingleInstanceLock() ||
        (process.stdout.write("Other MarkText instance detected: exiting...\n"),
        i.app.exit()));
    let wn = null;
    try {
      wn = new (class {
        constructor(e) {
          const n = e.paths.userDataPath;
          ((this.env = e),
            (this.paths = e.paths),
            (this.preferences = new an(this.paths)),
            (this.dataCenter = new hn(this.paths)),
            (this.keybindings = new (class {
              constructor(e) {
                ((this.configPath = t().join(e, "keybindings.json")),
                  (this.userKeybindings = new Map()),
                  (this.keys = this.getDefaultKeybindings()),
                  this._prepareKeyMapper(),
                  this._loadLocalKeybindings());
              }
              getAccelerator(e) {
                return this.keys.get(e) || null;
              }
              registerKeyHandlers(e, t) {
                for (const n of t) {
                  let { accelerator: t } = n;
                  null != t &&
                    "" !== t &&
                    st.electronLocalshortcut.register(
                      e,
                      t,
                      () => (ft(n, e), !0),
                    );
                }
              }
              openConfigInFileManager() {
                const { configPath: e } = this;
                (w(e) || ee().writeFileSync(e, "{\n\n\n}\n", "utf-8"),
                  i.shell.openPath(e).catch((e) => console.error(e)));
              }
              getDefaultKeybindings() {
                return S ? ut : x ? dt : ht;
              }
              getUserKeybindings() {
                return this.userKeybindings;
              }
              async setUserKeybindings(e) {
                return (
                  (this.userKeybindings = new Map(e)),
                  this._saveUserKeybindings()
                );
              }
              _prepareKeyMapper() {
                const { layout: e, keymap: t } = Ae();
                (st.electronLocalshortcut.setKeyboardLayout(e, t),
                  ke.addListener(({ layout: e, keymap: t }) => {
                    (global.MARKTEXT_DEBUG &&
                      process.env.MARKTEXT_DEBUG_KEYBOARD &&
                      console.log("[DEBUG] Keyboard layout changed:\n", e),
                      st.electronLocalshortcut.setKeyboardLayout(e, t));
                  }));
              }
              async _saveUserKeybindings() {
                const { configPath: e, userKeybindings: t } = this;
                try {
                  const n = JSON.stringify(Object.fromEntries(t), null, 2);
                  return (await d().writeFile(e, n, "utf8"), !0);
                } catch (e) {
                  return !1;
                }
              }
              _loadLocalKeybindings() {
                if (global.MARKTEXT_SAFE_MODE || !w(this.configPath)) return;
                const e = this._loadUserKeybindingsFromDisk();
                if (!e)
                  return void R().warn(
                    "Invalid keybinding configuration: failed to load or parse file.",
                  );
                const t = new Map();
                for (const n in e)
                  if (this.keys.has(n)) {
                    const r = e[n];
                    "string" == typeof r &&
                      (0 === r.length
                        ? t.set(n, "")
                        : (0, st.isValidElectronAccelerator)(r)
                          ? t.set(n, r)
                          : console.error(
                              `[WARNING] "${r}" is not a valid accelerator.`,
                            ));
                  }
                for (const [e, n] of t)
                  for (const [r, i] of t)
                    if ("" !== n && e !== r && ct(n, i)) {
                      const t = `Invalid keybindings.json configuration: Duplicate value for "${e}" and "${r}"!`;
                      return (console.log(t), void R().error(t));
                    }
                if (0 === t.size) return;
                const n = new Map(this.keys);
                for (const [e, r] of t) {
                  for (const [e, i] of n)
                    if (ct(i, r)) {
                      (n.set(e, ""), null == t.get(e) && t.set(e, ""));
                      break;
                    }
                  n.set(e, r);
                }
                ((this.keys = n), (this.userKeybindings = t));
              }
              _loadUserKeybindingsFromDisk() {
                try {
                  const e = JSON.parse(
                    ee().readFileSync(this.configPath, "utf8"),
                  );
                  return "object" != typeof e ? null : e;
                } catch (e) {
                  return null;
                }
              }
            })(n)),
            (this.menu = new (class {
              constructor(e, n, r) {
                (K()(this, "updateThemeMenu", (e) => {
                  this.windowMenus.forEach((t) => {
                    const { menu: n, type: r } = t;
                    if (1 !== r) return;
                    const i = n.getMenuItemById("themeMenu");
                    i &&
                      (i.submenu.items.forEach((e) => (e.checked = !1)),
                      i.submenu.items.forEach((t) => {
                        t.id && t.id === e && (t.checked = !0);
                      }));
                  });
                }),
                  K()(this, "updateAutoSaveMenu", (e) => {
                    this.windowMenus.forEach((t) => {
                      const { menu: n, type: r } = t;
                      if (1 !== r) return;
                      const i = n.getMenuItemById("autoSaveMenuItem");
                      i && (i.checked = e);
                    });
                  }),
                  K()(this, "_appendMiscShortcuts", (e) => {
                    (e.push({
                      accelerator:
                        this._keybindings.getAccelerator("tabs.cycle-forward"),
                      click: (e, t) => {
                        t.webContents.send("mt::tabs-cycle-right");
                      },
                      id: null,
                    }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.cycle-backward",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::tabs-cycle-left");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-left",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::tabs-cycle-left");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-right",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::tabs-cycle-right");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-first",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-first-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-second",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-second-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-third",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-third-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-fourth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-fourth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-fifth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-fifth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-sixth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-sixth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-seventh",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-seventh-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-eighth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-eighth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-ninth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-ninth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator: this._keybindings.getAccelerator(
                          "tabs.switch-to-tenth",
                        ),
                        click: (e, t) => {
                          t.webContents.send("mt::switch-tenth-tab");
                        },
                        id: null,
                      }),
                      e.push({
                        accelerator:
                          this._keybindings.getAccelerator("file.quick-open"),
                        click: (e, t) => {
                          t.webContents.send(
                            "mt::execute-command-by-id",
                            "file.quick-open",
                          );
                        },
                        id: null,
                      }),
                      M &&
                        e.push({
                          accelerator: "Alt+F4",
                          click: (e, t) => {
                            t && !t.isDestroyed() && t.close();
                          },
                          id: null,
                        }));
                  }),
                  (this._preferences = e),
                  (this._keybindings = n),
                  (this._userDataPath = r),
                  (this.RECENTS_PATH = t().join(
                    r,
                    "recently-used-documents.json",
                  )),
                  (this.isOsxOrWindows = S || M),
                  (this.activeWindowId = -1),
                  (this.windowMenus = new Map()),
                  this._listenForIpcMain());
              }
              addRecentlyUsedDocument(e) {
                const { isOsxOrWindows: t, RECENTS_PATH: n } = this;
                if ((t && i.app.addRecentDocument(e), S)) return;
                const r = this.getRecentlyUsedDocuments(),
                  o = r.indexOf(e);
                let s = 0 !== o;
                if (
                  (o > 0 && r.splice(o, 1),
                  0 !== o && r.unshift(e),
                  r.length > Ct && ((s = !0), r.splice(Ct, r.length - Ct)),
                  this.updateAppMenu(r),
                  s)
                ) {
                  p(this._userDataPath);
                  const e = JSON.stringify(r, null, 2);
                  ee().writeFileSync(n, e, "utf-8");
                }
              }
              getRecentlyUsedDocuments() {
                const { RECENTS_PATH: e } = this;
                if (!w(e)) return [];
                try {
                  const t = JSON.parse(ee().readFileSync(e, "utf-8")).filter(
                    (e) => e && (w(e) || m(e)),
                  );
                  return (t.length > Ct && t.splice(Ct, t.length - Ct), t);
                } catch (e) {
                  return (
                    R().error("Error while read recently used documents:", e),
                    []
                  );
                }
              }
              clearRecentlyUsedDocuments() {
                const { isOsxOrWindows: e, RECENTS_PATH: t } = this;
                if ((e && i.app.clearRecentDocuments(), S)) return;
                const n = [];
                this.updateAppMenu(n);
                const r = JSON.stringify(n, null, 2);
                (p(this._userDataPath), ee().writeFileSync(t, r, "utf-8"));
              }
              addDefaultMenu(e) {
                const { windowMenus: t } = this,
                  n = this._buildSettingMenu();
                t.set(e, n);
              }
              addSettingMenu(e) {
                const { windowMenus: t } = this,
                  n = this._buildSettingMenu();
                t.set(e.id, n);
              }
              addEditorMenu(e, t = {}) {
                const n = !!t.sourceCodeModeEnabled,
                  { windowMenus: r } = this;
                r.set(e.id, this._buildEditorMenu(!0));
                const { menu: i, shortcutMap: o } = r.get(e.id);
                if (
                  ((i.getMenuItemById("sourceCodeModeMenuItem").checked = n), n)
                ) {
                  const e = i.getMenuItemById("typewriterModeMenuItem"),
                    t = i.getMenuItemById("focusModeMenuItem");
                  ((e.enabled = !1), (t.enabled = !1));
                }
                this._keybindings.registerKeyHandlers(e, o);
              }
              removeWindowMenu(e) {
                const { activeWindowId: t } = this;
                (this.windowMenus.delete(e),
                  t === e && (this.activeWindowId = -1));
              }
              getWindowMenuById(e) {
                const t = this.windowMenus.get(e);
                if (!t)
                  throw (
                    R().error(
                      `getWindowMenuById: Cannot find window menu for window id ${e}.`,
                    ),
                    new Error(`Cannot find window menu for id ${e}.`)
                  );
                return t.menu;
              }
              has(e) {
                return this.windowMenus.has(e);
              }
              setActiveWindow(e) {
                this.activeWindowId !== e &&
                  (this._setApplicationMenu(this.getWindowMenuById(e)),
                  (this.activeWindowId = e));
              }
              updateAppMenu(e) {
                (e || (e = this.getRecentlyUsedDocuments()),
                  this.windowMenus.forEach((t, n) => {
                    const { menu: r, type: i } = t;
                    if (1 !== i) return;
                    const { menu: o } = this._buildEditorMenu(!1, e);
                    (_t(r, o, "sourceCodeModeMenuItem"),
                      _t(r, o, "typewriterModeMenuItem"),
                      _t(r, o, "focusModeMenuItem"),
                      _t(r, o, "sideBarMenuItem"),
                      _t(r, o, "tabBarMenuItem"),
                      (t.menu = o));
                    const { activeWindowId: s } = this;
                    s === n && this._setApplicationMenu(o);
                  }));
              }
              updateLineEndingMenu(e, t) {
                const n = this.getWindowMenuById(e),
                  r = n.getMenuItemById("crlfLineEndingMenuEntry"),
                  i = n.getMenuItemById("lfLineEndingMenuEntry");
                "crlf" === t ? (r.checked = !0) : (i.checked = !0);
              }
              updateAlwaysOnTopMenu(e, t) {
                this.getWindowMenuById(e).getMenuItemById(
                  "alwaysOnTopMenuItem",
                ).checked = t;
              }
              _buildEditorMenu(e, t = null) {
                t || (t = this.getRecentlyUsedDocuments());
                const n = (function (e, t, n) {
                    return [
                      ...("darwin" === process.platform ? [Pt(e)] : []),
                      St(e, t, n),
                      Ne(e),
                      $t(e),
                      Lt(e),
                      Ut(e),
                      Bt(t),
                      Dt(e),
                      xt(),
                    ];
                  })(this._keybindings, this._preferences, t),
                  r = i.Menu.buildFromTemplate(n);
                let o = null;
                return (
                  e && ((o = pt(n)), this._appendMiscShortcuts(o)),
                  { shortcutMap: o, menu: r, type: 1 }
                );
              }
              _buildSettingMenu() {
                if (S) {
                  const e = Wt(this._keybindings);
                  return { menu: i.Menu.buildFromTemplate(e), type: 2 };
                }
                return { menu: null, type: 2 };
              }
              _setApplicationMenu(e) {
                if (x && !e) {
                  const e = i.Menu.buildFromTemplate([]);
                  i.Menu.setApplicationMenu(e);
                } else i.Menu.setApplicationMenu(e);
              }
              _listenForIpcMain() {
                (i.ipcMain.on("mt::add-recently-used-document", (e, t) => {
                  this.addRecentlyUsedDocument(t);
                }),
                  i.ipcMain.on("mt::update-line-ending-menu", (e, t, n) => {
                    this.updateLineEndingMenu(t, n);
                  }),
                  i.ipcMain.on("mt::update-format-menu", (e, t, n) => {
                    this.has(t)
                      ? ((e, t) => {
                          const n = e.getMenuItemById("formatMenuItem");
                          (n.submenu.items.forEach((e) => (e.checked = !1)),
                            n.submenu.items.forEach((e) => {
                              e.id && t[mt[e.id]] && (e.checked = !0);
                            }));
                        })(this.getWindowMenuById(t), n)
                      : R().error(
                          `UpdateApplicationMenu: Cannot find window menu for window id ${t}.`,
                        );
                  }),
                  i.ipcMain.on("mt::update-sidebar-menu", (e, t, n) => {
                    this.has(t)
                      ? ((e, t) => {
                          e.getMenuItemById("sideBarMenuItem").checked = !!t;
                        })(this.getWindowMenuById(t), n)
                      : R().error(
                          `UpdateApplicationMenu: Cannot find window menu for window id ${t}.`,
                        );
                  }),
                  i.ipcMain.on("mt::view-layout-changed", (e, t, n) => {
                    this.has(t)
                      ? Rt(this.getWindowMenuById(t), n)
                      : R().error(
                          `UpdateApplicationMenu: Cannot find window menu for window id ${t}.`,
                        );
                  }),
                  i.ipcMain.on("mt::editor-selection-changed", (e, t, n) => {
                    this.has(t)
                      ? ((e, t) => {
                          const {
                              affiliation: n,
                              isDisabled: r,
                              isMultiline: i,
                              isCodeFences: o,
                              isCodeContent: s,
                            } = t,
                            a = e.getMenuItemById("formatMenuItem");
                          (a.submenu.items.forEach((e) => (e.enabled = !0)),
                            ((
                              e,
                              {
                                affiliation: t,
                                isTable: n,
                                isLooseListItem: r,
                                isTaskList: i,
                              },
                            ) => {
                              const o = e.getMenuItemById("paragraphMenuEntry");
                              (o.submenu.items.forEach((e) => (e.checked = !1)),
                                o.submenu.items.forEach((e) => {
                                  if (!e.id) return !1;
                                  "looseListItemMenuItem" === e.id
                                    ? (e.checked = !!r)
                                    : Object.keys(t).some((t) =>
                                        "ul" === t && i
                                          ? "taskListMenuItem" === e.id
                                          : !(!n || "tableMenuItem" !== e.id) ||
                                            !(
                                              "codeFencesMenuItem" !== e.id ||
                                              !/code$/.test(t)
                                            ) ||
                                            t === bt[e.id],
                                      ) && (e.checked = !0);
                                }));
                            })(e, t),
                            vt(e, !r),
                            r ||
                              (o
                                ? (vt(e, !1),
                                  s &&
                                    (a.submenu.items.forEach(
                                      (e) => (e.enabled = !1),
                                    ),
                                    Object.keys(n).some((e) =>
                                      /code$/.test(e),
                                    ) && Et(e, ["codeFencesMenuItem"], !0)))
                                : i &&
                                  (a.submenu.items
                                    .filter((e) => e.id && wt.includes(e.id))
                                    .forEach((e) => (e.enabled = !1)),
                                  Et(e, wt, !1)),
                              n.ul ||
                                n.ol ||
                                Et(e, ["looseListItemMenuItem"], !1)));
                        })(this.getWindowMenuById(t), n)
                      : R().error(
                          `UpdateApplicationMenu: Cannot find window menu for window id ${t}.`,
                        );
                  }),
                  i.ipcMain.on("menu-add-recently-used", (e) => {
                    this.addRecentlyUsedDocument(e);
                  }),
                  i.ipcMain.on("menu-clear-recently-used", () => {
                    this.clearRecentlyUsedDocuments();
                  }),
                  i.ipcMain.on("broadcast-preferences-changed", (e) => {
                    (void 0 !== e.theme && this.updateThemeMenu(e.theme),
                      void 0 !== e.autoSave &&
                        this.updateAutoSaveMenu(e.autoSave));
                  }));
              }
            })(this.preferences, this.keybindings, n)),
            (this.windowManager = new tn(this.menu, this.preferences)));
        }
      })(gn);
    } catch (e) {
      const t = e.message.includes("Config schema violation")
        ? "This seems to be an issue with your configuration file(s). "
        : "";
      R().error(`Loading MarkText failed during initialization! ${t}`, e);
      const n = !!process.env.MARKTEXT_EXIT_ON_ERROR,
        r = !process.env.MARKTEXT_ERROR_INTERACTION;
      (!n &&
        r &&
        i.dialog.showErrorBox(
          "There was an error during loading",
          `${t}${e.message}\n\n${e.stack}`,
        ),
        process.exit(1));
    }
    ((R().transports.file.sync = !1),
      (0, o.initialize)(),
      new (class {
        constructor(e, t) {
          (K()(this, "ready", () => {
            const { _args: e, _openFilesCache: t } = this,
              { preferences: n } = this._accessor;
            if (e._.length)
              for (const n of e._) {
                if (n.startsWith("--")) continue;
                const e = ge(n);
                e && t.push(e);
              }
            const {
              startUpAction: r,
              defaultDirectoryToOpen: o,
              autoSwitchTheme: s,
              theme: a,
            } = n.getAll();
            if ("folder" === r && o) {
              const e = ge(o);
              e && t.unshift(e);
            }
            const l = /dark/i.test(a);
            0 === s && l !== i.nativeTheme.shouldUseDarkColors
              ? (Oe(i.nativeTheme.shouldUseDarkColors ? "dark" : "light"),
                (i.nativeTheme.themeSource = i.nativeTheme.shouldUseDarkColors
                  ? "dark"
                  : "light"))
              : (i.nativeTheme.themeSource = l ? "dark" : "light");
            let c = i.nativeTheme.shouldUseDarkColors;
            (i.ipcMain.on("broadcast-preferences-changed", (e) => {
              if (e.theme) {
                const t = /dark/i.test(e.theme);
                c !== t
                  ? ((c = t),
                    (i.nativeTheme.themeSource = t ? "dark" : "light"))
                  : "system" === i.nativeTheme.themeSource &&
                    (i.nativeTheme.themeSource = c ? "dark" : "light");
              }
            }),
              S
                ? i.app.dock.setMenu(jt)
                : M &&
                  i.app.setJumpList([
                    { type: "recent" },
                    {
                      type: "tasks",
                      items: [
                        {
                          type: "task",
                          title: "New Window",
                          description: "Opens a new window",
                          program: process.execPath,
                          args: "--new-window",
                          iconPath: process.execPath,
                          iconIndex: 0,
                        },
                      ],
                    },
                  ]),
              t.length ? this._openFilesToOpen() : this._createEditorWindow());
          }),
            K()(this, "openFile", (e, t) => {
              e.preventDefault();
              const n = ge(t);
              n &&
                (this._openFilesCache.push(n),
                i.app.isReady() &&
                  (this._openFilesTimer && clearTimeout(this._openFilesTimer),
                  (this._openFilesTimer = setTimeout(() => {
                    ((this._openFilesTimer = null), this._openFilesToOpen());
                  }, 100))));
            }),
            (this._accessor = e),
            (this._args = t || { _: [] }),
            (this._openFilesCache = []),
            (this._openFilesTimer = null),
            (this._windowManager = this._accessor.windowManager),
            this._listenForIpcMain());
        }
        init() {
          (S &&
            i.app.commandLine.appendSwitch(
              "enable-experimental-web-platform-features",
              "true",
            ),
            i.app.on("second-instance", (e, n, r) => {
              const { _openFilesCache: i, _windowManager: o } = this,
                s = E(n.slice(1)),
                a = [];
              for (const e of s._) {
                if (e.startsWith("--")) continue;
                const n = ge(t().resolve(r, e));
                n && a.push(n);
              }
              if (s["--new-window"]) this._openPathList(a, !0);
              else if ((i.push(...a), i.length)) this._openFilesToOpen();
              else {
                const e = o.getActiveWindow();
                e && e.bringToFront();
              }
            }),
            i.app.on("open-file", this.openFile),
            i.app.on("ready", this.ready),
            i.app.on("window-all-closed", () => {
              for (const e of Me.values()) e.close();
              (this._windowManager.closeWatcher(), S || i.app.quit());
            }),
            i.app.on("activate", () => {
              0 === this._windowManager.windowCount && this.ready();
            }),
            i.app.on("web-contents-created", (e, t) => {
              (t.on("will-attach-webview", (e) => {
                e.preventDefault();
              }),
                t.on("will-navigate", (e) => {
                  e.preventDefault();
                }),
                t.setWindowOpenHandler((e) => ({ action: "deny" })));
            }));
          const { paths: e } = this._accessor;
          (async (e) => {
            const n = t().join(
                process.resourcesPath,
                "hunspell_dictionaries/en-US.bdic",
              ),
              r = t().join(e, "dictionaries"),
              i = t().join(r, "en-US.bdic");
            (await h(n))
              ? (await h(i)) || (await c().ensureDir(r), await c().copy(n, i))
              : R().error(
                  "Error while installing Hunspell default dictionary. MarkText resources are corrupted!",
                );
          })(e.userDataPath).catch((e) => {
            R().error("Error copying Hunspell dictionary: ", e);
          });
        }
        async getScreenshotFileName() {
          const e = await this._accessor.dataCenter.getItem(
              "screenshotFolderPath",
            ),
            n = `${Q()().format("YYYY-MM-DD-HH-mm-ss")}-screenshot.png`;
          return t().join(e, n);
        }
        _createEditorWindow(e = null, t = [], n = [], r = {}) {
          const i = new Xt(this._accessor);
          return (
            i.createWindow(e, t, n, r),
            this._windowManager.add(i),
            1 === this._windowManager.windowCount &&
              this._accessor.menu.setActiveWindow(i.id),
            i
          );
        }
        _createSettingWindow() {
          const e = new Kt(this._accessor);
          (e.createWindow(),
            this._windowManager.add(e),
            1 === this._windowManager.windowCount &&
              this._accessor.menu.setActiveWindow(e.id));
        }
        _openFilesToOpen() {
          this._openPathList(this._openFilesCache, !1);
        }
        _openPathList(e, t = !1) {
          const { _windowManager: n } = this,
            r = this._accessor.preferences.getItem("openFilesInNewWindow"),
            i = new Set(),
            o = new Set();
          for (const { isDir: t, path: n } of e) t ? o.add(n) : i.add(n);
          for (const e of n.windows.values())
            if (e.type === qt.EDITOR) {
              const { openedRootDirectory: t } = e;
              o.has(t) && (e.bringToFront(), o.delete(t));
            }
          const s = Array.from(o).map((e) => ({
              rootDirectory: e,
              fileList: [],
            })),
            a = Array.from(i);
          if (
            (t &&
              (s.length
                ? (s[0].fileList.push(...a), (s.length = 1))
                : s.push({ rootDirectory: null, fileList: [...a] }),
              (a.length = 0)),
            t || r)
          ) {
            for (const e of a) this._createEditorWindow(null, [e]);
            for (const e of s) {
              const { rootDirectory: t, fileList: n } = e;
              this._createEditorWindow(t, n);
            }
          } else {
            const e = null === n.getActiveEditorId();
            for (let t = 0; t < s.length; ++t) {
              const { fileList: n, rootDirectory: r } = s[t];
              let i = !1;
              for (let t = 0; t < a.length; ++t) {
                const o = a[t];
                if (oe(r, o)) {
                  if (e) {
                    (n.push(...a), (a.length = 0), (i = !0));
                    break;
                  }
                  (n.push(o), a.splice(t, 1), --t);
                }
              }
              if (i) break;
            }
            if (e && s.length && a.length) {
              const { fileList: e } = s[0];
              (e.push(...a), (a.length = 0));
            } else {
              const e = n.findBestWindowToOpenIn(a);
              for (const t of e) {
                const { windowId: e, fileList: r } = t;
                if (0 !== r.length) {
                  if (null !== e) {
                    const t = n.get(e);
                    if (t) {
                      (t.openTabsFromPaths(r), t.bringToFront());
                      continue;
                    }
                  }
                  this._createEditorWindow(null, r);
                }
              }
            }
            for (const e of s) {
              const { rootDirectory: t, fileList: n } = e;
              this._createEditorWindow(t, n);
            }
          }
          e.length = 0;
        }
        _openSettingsWindow() {
          const e = this._windowManager.getWindowsByType(qt.SETTINGS);
          if (e.length >= 1) {
            const t = e[0].win.browserWindow;
            x ? t.focus() : t.moveTop();
          } else this._createSettingWindow();
        }
        _listenForIpcMain() {
          (i.ipcMain.handle("mt::keybinding-get-keyboard-info", async () =>
            Ae(),
          ),
            i.ipcMain.on(
              "mt::keybinding-debug-dump-keyboard-info",
              async () => {
                const e = t().join(a().tmpdir(), "marktext_keyboard_info.json"),
                  n = JSON.stringify(Ae(), null, 2);
                d()
                  .writeFile(e, n, "utf8")
                  .then(() => {
                    (console.log(`Keyboard information written to "${e}".`),
                      i.shell.openPath(e));
                  })
                  .catch((e) => {
                    R().error("Error dumping keyboard information:", e);
                  });
              },
            ),
            i.ipcMain.on("app-create-editor-window", () => {
              this._createEditorWindow();
            }),
            i.ipcMain.on("screen-capture", async (e) => {
              if (S) {
                const t = await this.getScreenshotFileName();
                (0, Y.exec)("screencapture -i -c", async (n) => {
                  if (n) R().error(n);
                  else {
                    try {
                      const e = i.clipboard.readImage().toPNG();
                      await d().writeFile(t, e);
                    } catch (n) {
                      R().error(n);
                    }
                    e.webContents.send("mt::screenshot-captured");
                  }
                });
              }
            }),
            i.ipcMain.on("app-create-settings-window", () => {
              this._openSettingsWindow();
            }),
            i.ipcMain.on("app-open-file-by-id", (e, t) => {
              if (this._accessor.preferences.getItem("openFilesInNewWindow"))
                this._createEditorWindow(null, [t]);
              else {
                const n = this._windowManager.get(e);
                n && n.openTab(t, {}, !0);
              }
            }),
            i.ipcMain.on("app-open-files-by-id", (e, t) => {
              if (this._accessor.preferences.getItem("openFilesInNewWindow"))
                this._createEditorWindow(null, t);
              else {
                const n = this._windowManager.get(e);
                n &&
                  n.openTabsFromPaths(
                    t
                      .map((e) => ge(e))
                      .filter((e) => e && !e.isDir)
                      .map((e) => e.path),
                  );
              }
            }),
            i.ipcMain.on("app-open-markdown-by-id", (e, t) => {
              if (this._accessor.preferences.getItem("openFilesInNewWindow"))
                this._createEditorWindow(null, [], [t]);
              else {
                const n = this._windowManager.get(e);
                n && n.openUntitledTab(!0, t);
              }
            }),
            i.ipcMain.on("app-open-directory-by-id", (e, t, n) => {
              const { openFolderInNewWindow: r } =
                this._accessor.preferences.getAll();
              if (n || !r) {
                const n = this._windowManager.get(e);
                if (n) return void n.openFolder(t);
              }
              this._createEditorWindow(t);
            }),
            i.ipcMain.on("mt::app-try-quit", () => {
              i.app.quit();
            }),
            i.ipcMain.on("mt::open-file-by-window-id", (e, t, n) => {
              const r = se(n);
              if (this._accessor.preferences.getItem("openFilesInNewWindow"))
                this._createEditorWindow(null, [r]);
              else {
                const e = this._windowManager.get(t);
                e && e.openTab(r, {}, !0);
              }
            }),
            i.ipcMain.on("mt::select-default-directory-to-open", async (e) => {
              const { preferences: t } = this._accessor,
                { defaultDirectoryToOpen: n } = t.getAll(),
                r = i.BrowserWindow.fromWebContents(e.sender),
                { filePaths: o } = await i.dialog.showOpenDialog(r, {
                  defaultPath: n,
                  properties: ["openDirectory", "createDirectory"],
                });
              o && o[0] && t.setItems({ defaultDirectoryToOpen: o[0] });
            }),
            i.ipcMain.on("mt::open-setting-window", () => {
              this._openSettingsWindow();
            }),
            i.ipcMain.on("mt::make-screenshot", (e) => {
              const t = i.BrowserWindow.fromWebContents(e.sender);
              i.ipcMain.emit("screen-capture", t);
            }),
            i.ipcMain.on("mt::request-keybindings", (e) => {
              const t = i.BrowserWindow.fromWebContents(e.sender),
                { keybindings: n } = this._accessor;
              t.webContents.send(
                "mt::keybindings-response",
                Object.fromEntries(n.keys),
              );
            }),
            i.ipcMain.on("mt::open-keybindings-config", () => {
              const { keybindings: e } = this._accessor;
              e.openConfigInFileManager();
            }),
            i.ipcMain.handle("mt::keybinding-get-pref-keybindings", () => {
              const { keybindings: e } = this._accessor;
              return {
                defaultKeybindings: e.getDefaultKeybindings(),
                userKeybindings: e.getUserKeybindings(),
              };
            }),
            i.ipcMain.handle(
              "mt::keybinding-save-user-keybindings",
              async (e, t) => {
                const { keybindings: n } = this._accessor;
                return await n.setUserKeybindings(t);
              },
            ));
        }
      })(wn, mn).init());
  })(),
    (module.exports = r));
})();
//# sourceMappingURL=main.js.map
