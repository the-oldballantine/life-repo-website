(window.webpackJsonp = window.webpackJsonp || []).push([
  [17, 5, 7, 8, 9, 11, 14, 15, 16],
  {
    249: function (t, e, o) {
      "use strict";
      function r(t) {
        var e = 0;
        do {
          ((e += t.offsetTop), (t = t.offsetParent));
        } while (t);
        return e;
      }
      o.d(e, "a", function () {
        return r;
      });
    },
    250: function (t, e, o) {
      var content = o(256);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("2bbe5424", content, !0, { sourceMap: !1 });
    },
    251: function (t, e, o) {
      "use strict";
      function r(t) {
        var e = 0,
          o = 0;
        do {
          ((e += t.offsetTop), (o += t.offsetLeft), (t = t.offsetParent));
        } while (t);
        return { top: e, left: o };
      }
      o.d(e, "a", function () {
        return r;
      });
    },
    252: function (t, e, o) {
      var content = o(265);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("e9095478", content, !0, { sourceMap: !1 });
    },
    253: function (t, e, o) {
      var content = o(268);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("1c9251b8", content, !0, { sourceMap: !1 });
    },
    254: function (t, e, o) {
      var content = o(270);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("0ef6cec4", content, !0, { sourceMap: !1 });
    },
    255: function (t, e, o) {
      "use strict";
      o(250);
    },
    256: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-LazyImage{background-size:cover}.c-LazyImage-img{display:block;opacity:0;transform:translateZ(0);will-change:opacity}.c-LazyImage-img.is-fill{width:100%;height:100%}.c-LazyImage.is-loaded .c-LazyImage-img{opacity:1;transition:opacity .8s cubic-bezier(.165,.84,.44,1)}.c-LazyImage.is-loaded.is-disabled .c-LazyImage-img{transition:none}",
        "",
      ]),
        (t.exports = r));
    },
    257: function (t, e, o) {
      var content = o(272);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("f12a7d78", content, !0, { sourceMap: !1 });
    },
    258: function (t, e, o) {
      var content = o(274);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("e26f2688", content, !0, { sourceMap: !1 });
    },
    259: function (t, e, o) {
      var content = o(276);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("4a2a33f2", content, !0, { sourceMap: !1 });
    },
    260: function (t, e, o) {
      var content = o(279);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("12a84784", content, !0, { sourceMap: !1 });
    },
    261: function (t, e, o) {
      var content = o(281);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("5d02464c", content, !0, { sourceMap: !1 });
    },
    262: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(12), o(27), o(49), o(58));
      var r = {
          name: "LazyImage",
          props: {
            field: { type: Object, default: null, required: !0 },
            full: { type: Boolean, default: !0 },
            disabled: { type: Boolean, default: !1 },
            thumb: { type: Boolean, default: !0 },
            debug: { type: Boolean, default: !1 },
          },
          data: function () {
            return { isLoaded: !1 };
          },
          created: function () {
            this.disabled && (this.isLoaded = !0);
          },
          mounted: function () {
            var t = this;
            ((this.observer = new IntersectionObserver(function (e) {
              e.forEach(function (e) {
                if ((t.debug && console.log(e), e.isIntersecting)) {
                  var o = e.target;
                  (navigator.userAgent.includes("Firefox")
                    ? ((o.onload = function () {
                        t.isLoaded = !0;
                      }),
                      (o.src = o.dataset.src),
                      (o.srcset = o.dataset.srcset))
                    : ((o.src = o.dataset.src),
                      (o.srcset = o.dataset.srcset),
                      o.decode().then(function () {
                        t.isLoaded = !0;
                      })),
                    t.observer.unobserve(t.$refs.img));
                }
              });
            })),
              this.$refs.img && this.observer.observe(this.$refs.img));
          },
          beforeDestroy: function () {
            this.$refs.img && this.observer.unobserve(this.$refs.img);
          },
        },
        n = (o(255), o(54)),
        component = Object(n.a)(
          r,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "div",
              {
                staticClass: "c-LazyImage",
                class: {
                  "is-loaded": t.isLoaded,
                  "is-disabled": t.disabled,
                  "is-thumb": t.thumb,
                },
                style: {
                  backgroundImage:
                    t.thumb && t.field.thumb && t.field.thumb.url
                      ? "url(" + t.field.thumb.url + ")"
                      : "none",
                  width: t.field.url ? t.field.width : null,
                  height: t.field.url ? t.field.height : null,
                },
              },
              [
                t.field.url
                  ? o("img", {
                      ref: "img",
                      staticClass: "c-LazyImage-img",
                      class: { "is-fill": t.full },
                      attrs: {
                        "data-src": t.field.url,
                        "data-srcset": t.field.retina
                          ? t.field.retina.url + " 2x"
                          : "",
                        alt: t.field.alt ? t.field.alt : " ",
                        width: t.field.width,
                        height: t.field.height,
                        draggable: "false",
                        ondragstart: "return false;",
                      },
                    })
                  : t._e(),
              ],
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    263: function (t, e, o) {
      "use strict";
      function r(t, e, o) {
        return t < e ? e : t > o ? o : t;
      }
      o.d(e, "a", function () {
        return r;
      });
    },
    264: function (t, e, o) {
      "use strict";
      o(252);
    },
    265: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-Header{position:fixed;top:0;left:0;width:100%;z-index:1000;color:#001f9a;opacity:0;transform:translateZ(0);transition:opacity 1.6s cubic-bezier(.165,.84,.44,1)}.is-page-ready .c-Header{opacity:1}.c-Header-inner{width:100%;position:relative}.c-Header-bar{display:flex;justify-content:center;padding-top:2.2222222222vh;padding-bottom:1.6666666667vh;border-bottom:1px solid}@media only screen and (max-width:767px){.c-Header-bar{justify-content:flex-start}}.c-Header-bar--copy{position:absolute;top:0;left:0;color:#fff;width:100%}.c-Header-contact{position:absolute;right:0}",
        "",
      ]),
        (t.exports = r));
    },
    267: function (t, e, o) {
      "use strict";
      o(253);
    },
    268: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        '@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-AppCanvas{height:150vh;background:linear-gradient(180deg,#001f9a,#f1f4ff)}.c-AppCanvas,.c-AppCanvas:after{position:absolute;top:0;left:0;width:100%}.c-AppCanvas:after{content:"";display:block;height:100%;right:0;bottom:0;background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAOh0lEQVR4nO1dbVczNw69JCEvBJInEEIgEIb//6/6fbu73e77tt0P1o2vZQ3QPgRCmHsOJ8mMx5ZlWZJljQEynlBia58ncq3nykzs8wzApVy/ATAAMANwJdevACxdnbCyp/bHNhqpn/DP3aMdS/ucAri17xurQ/s6AnBhfbiQZzZSbgvgzuiE1Te0MgDwIO2RdsUaJR/0OvtwzYuPdsPjSgjcyOfICBjZNWXSBuXALIJ6WfejPctONkE5DkgPiWEed0YLvxNDa2OM1NELxBja81P7fenun9vnSK7N5ftUngXSAPo6psg84qDMXRkveNggd6yxB+5cmbl1wGOENCPY4K0RtXXlKQl9+xzb5zVEOgw9o8d3DqiFRwXi2ujnLCMDhsidvkItKMoQlfq+K0fhmSHNiBt3PxIaIA+ob3fsC0ZYSAXs2D1K5pKwaIBWSExaIxG9QGICpWIZPAMkBpAxQ6snkuyVfXJgrqy8DtTG2ovUhEo71fIKtfq7RBKuKcoB2yLPijPUwnRjbbPMDIlf/E3ePSDPwL6VC/FoD9+5xuGIbuS7lgGSLfDg4M5Rqyf/G9b+Vcs9IEsXO3KGPNgDV/bO2h9aOaWPA0k7wxnnbeoCZT/HyIyeSnmdJQ+oQYGiMFQDQcltXOOXyJLBxm6s8SFKVeF14AMSE0aI4dUhkKSlQckIDuI31AzigPSRmPrcDFQ6orYVT1LXwmhoXJlv7vfAlaFArJD6tZV7aj/OkQekB9MIE/tT9UNvR3XkUhoaW2XKJA7QBKnTvKfMaJBm2SVidQK752fYOerBpbTOrS2VtBVKpg2NdtIY2SbarElwf+3KeW8P9lyb2hkh95d2hHWQ74UH23OfS+SpBaQBoLGLDNc98pQHsrSsUXoZC6tHO7hGNp5nqD0QoB68to73hE5fhgIS2b1DUtNFZZwVHFE1WNqRKbLK2CCrmwnylD9FGqRuBia8dgaGeETq0NoaO0di/AWyZ6ANRd7Q1OpRREzyM2JrBHvDzLZ8nQTdbV8XdfgSaQZurc0TpIF5QCks6opeIktyNHMVHNA5kiZYol6zRJgajbt2STQlgJ7DAFnfTZAk+hzZgDdSXsHrlJZzpI6rsZ0jM4+E3iLNmGhwGySB0MGgmpsgCQ7VDjFs+a44sXojFeg9JGqLjbXD/tyiXvkDdT+qxR+yKpugNPw7xpNJG7k3kt+8T9UUgeuQtntkmhqxi5b6blAO5I3R2ragOrV6dOCeiwQAecaz/ceAFg7oFcp1ySlqY+3tMdE2QFR9u34+WKWcBRO5zk5EBmuIeBo27vfIffJZxSXSoLOdOdpVEzFA6erSqWiQ+kOmqvRPkIRli3jVPEEO6XhsUTs0V8gaZYV2N19xgWTnIjuGPtIIjQH8COBXAP+zzvwA4L/296s8uEZi4C9GzBDAv+X+qdTzaN//hcSAfxjx1/bMCDkI+U8j9me79pN18gyJQf+xjvxkdfxiz8Dq/dm+/8Wuz6x/Y7kHo+dXAH+1+v9u1/tW54/2e2Y0sszfjAYgCe5v1s6NPXMqdS2Mr1O5Rlzb839GEp7fkAb2TyygKoF6rO9+k0B6RXyGQTxfVw9Zymh7+qiDbA3ygPj2IrB9hmN8edXTY5R2gG00KD0kfUbpUxea6CNWfTTMsGeoATgLB0hC3Ecd/3oRh2joxshqKVqJqzdD71CxRvbxvbfU2Oc3o/MWNd41vhcZUxZ8ycXVihgQhBCvnWuT/pHdU2lUg3iP53XzBVJnv6EeCJ0JM6OHwkaBU1s4D+icIPWL6zNYPeQRI790fnywUfF7lhM79JGYwAXRLbIB1cGgJMxQGsgV0vRk8A3IqoBSskDSuZ7RrJPttO2neOjCTQc2WiEz7qVrFhWmJ6H7GnmAFmj3HlmeTGWb90h94SC17YNUa5xHZK/mEvW0O0XqaIMaAyTGjqQBejIeOk3ZlnYAyPsoayQmsR52Vj27jbXZRzL+qmZpBxkGipjpbQRD50BiIuvzM49qZ2P0qaCukWa4Z7LydIS81tvAeW8RoQOUU+gaZbhEQ8hUS7QvfuqpC8r21OXTWaA2ZYjSaRij3GcgNOw+Q9mfl5wEIAlDE7TfQ21HKQBLpD40SMxl/y6Q+MD+qWZQurikeJLrT3C8O4ZF1RTlYA+l/BZlVIFtMFJBUFqXqEM96tQsrGwj96iuF8gz5Ll9f1gbbGcX0G0LJysir4uzQxMJgNhAqcpbW/n7lrZJ4IO1u21pP9oAasMS9cDeIhtWMq5BXugByTtboYx+c32j9D5nYyKoSqPg7GzqH5pSUhYoDTi9GSCpuwFiT0I7xaAfwRCJN/ysX58dIrusZ0jSz4gvmTtDGQbi8xoU9Fih3mjzq3XvTPA+B5/C9Yhsd85Q268q8LrPUad6mFiZyEGg+vELJ6oghvm958UsGIXfauXzpHGGWi2yHBkarUdW7ne0LADqBfXC/eZ97evO6B9CLpKqI89wZfZJcB/IEqw2Qr0aXbACmbEbuU7m+oG6RC2UjbQ1QTx4OjM8dCC4Z1RAiRhIZQw6MiuCDzdITFCDrfDGPSK4DSSOzIoWhZwBDeqp7xlAhnH29lBK8Eu06X59z+jh4HmnxLdL0L2PbB7p3w163xqiyog2jLRRHz0ldIXqjacPd3DRScZ6pirOkCVaJWvqaL1DYi4H5NyeJY0DpD56lajrDt31W7gyXNDOUQ+izjQg86htU4p94SxrS+QD0O2PAx+cxtSg2ws/pGyUF9G2M9i2a+cZ1LjfHGh+955Klyf2TGGGmLfIiyONeXmP5Mme2SV9Cei1KbPaGMR41pe0b5fIy34FPQJuuDB2ox04Qew5cBreIas85skqesjq7hT1xs5K7rH8sacpdfErHEj8yoPeEZOS+cBaCO6yU/YviMVU3Rhht6gThL2h1FWvVqqSR9dY77W9Q3GKchB6yNIT2QDS1zg6FTrg3Ia9QJ3EF4XpeT8yuuyvDgj549coDRJPVWDUftA7C/fadVOeFesU9luyXYJdje/NO9jhqBIFBJ/uRaCj7hz295bTDWLXmsJIzUCw77oQ1ecKjbHXytFtgP3eDbAuGmufr4rGovaMhkaDus+vgXfXd7bsBHHc/gSpU55QGsYFEkN0N9GnCymYegpXpxK2RburDJS7mL7uY0jMwAjliI6lYnoCDbqkbGLvSdkD5OAbjGA/JSOdPQzKedwib2YRczwf5TxFzhM7QR1h1QzCa+SMRXUYFtbuOTLTvLA08l2lXMNIqm5PUeYe6Hv7HCS/2OQCEXi94HfrCIePzl/eodPvCR+deLcDkxaiRtUL8qCq21qFqsY4QJENWSOn/iwCYq+RB4wpNEAZVOSZKwxF8KyVtZThQpXvjAPZBaVGeA5851FVot96VZd1hFJAZq6M8ke/77zJr75Dxzqi98VVU0zd9UhANVq8ROo77VAUTIwSSgDkaUbp4+cjyhmj6oHSxvQgRffe+3fs63evPcd0erzZa8/Iwqk8aGAzpAvoJRxKzKvQ8Vw4+dh8FL6INndm8p3eEJ/V9w+BbOwb++0F4kGIf3DXgcR0VadcizyiVJXEZ3l/coeDeC0Y5ZtXERop2zbzgHKWXBptfpGoMbcGh2NDAXQR34OK+HahkfcLjbwYE/SLsgESU7xkTKTxaFuX72aQmAfk6a770uqX08PTVCGCNPUdLVGe1DG9qFpgry8zWn3eXXxEzp3yYOc2KDtKZi3db481ktTNUB5qyfb5+oU/3o+g4PkMGAqTzggyNzqsQPHSVkf44N4WPYbuTMaE0D59ST0d9AU4jL2bSn+x8QXKVNAoCNjZm4Q3tTeqN48pa/xJ6vqI00UjdfTaRPYCnSv78SoSQHf4/sG88PqZU/ePcc9mJ01KFNN7ogTg7uD+jH0c3P9dJw6o16C6GshSrxLcSB1r1IE6IAuIl/Jr1AxtSwQnEyPD7yVWkwyAfKqQvp6hr0d4+DWNd1oo6FvUKlmT+gDjdRM0cqyLrhcPwheQJs487gkRPtOFkQxtR6E7mUAaiB6C/9/yGVNljvqov3fbmjR4JvmNmwekzt6jTBiI8CD3t2i3eY2VpXD05ZM2rI8sKDcoPbVof8bP4rfyUnfgJk5bw7oj1kMaEO603SDPJk+oBxslszXYNkGp0r7kbibf8eYmzTdk3eYfUAxRbrgQXioa5BkXLd7YCf/cQmjQPe0T5HcNN+7+udHkVSB/05tr23TSvF/Cb4wRumE3QG0Px8jODssQKmjkTZGE2IU7vj/c8Wbv7XfHLCXs45ila2Rvqgme9/nSEyAxlY1x2vnVq6ZBMicWyAPgZ0hkizwzoiM0gHxi9Z279lq02bBPcxTIUWb/GT7jRlgXJpFrB/H/Dd/KOxigVBfKINbFtE4eVAl5hgdV3qI8jpvQl+91hjAACXdPB0RTfnx2OpAPzdSzV7Yo7RDTpCigdKPVaXgL9d9FcQUHkXk/lwcogWOUg9MduZGx7yM3ureX8A7HhktZ4Pkzjju31/329HzECXgAPnF0NMCnfx2izUApukTojL2f/a4GlqHg7t31jPfMatnh4BPIAqirexT/WYf4KidGk46+1bmwvydkZrKftFdPyHs/QH7T1m8pQJ5jW3/kELgQh3wm4bEfjrnzKr7k/3vC4b0iUeHDsi0MV8hM38gn/08I7Y92mCc4EG026ArZMXhuxnPW9RBHEO6QZ4iul7j4HSMJWdv7j9y1JC8LJ0Ull0xqgntKfJcZn+t+a8cGQBc2aXAYYZPCqDPpjHhC7e/rsRZkcJtL54npDrapER1sAwjBrz2xpssDTtjHBlcF75o1QeWKaM+jy/H6jhwvVRfdv0I9ANe4W4W/3yr8NUcoFujWIB+8BgHaPYHW/+9tlSmjdYZQujilaRA5AN62qMt9KgTyiFamrJKZK5TRYjJHhSU63pX4NDaywfGfsvMZTqrrjnLFYb2f0h3x10Knx7u8R/N/zoJhKaqY2qsAAAAASUVORK5CYII=);mix-blend-mode:overlay}@media only screen and (-o-min-device-pixel-ratio:2/1),only screen and (-webkit-min-device-pixel-ratio:2),only screen and (min--moz-device-pixel-ratio:2),only screen and (min-device-pixel-ratio:2){.c-AppCanvas:after{background-size:50px}}',
        "",
      ]),
        (t.exports = r));
    },
    269: function (t, e, o) {
      "use strict";
      o(254);
    },
    270: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-VideoAutoplay{width:100%;cursor:pointer}.c-VideoAutoplay.is-full{position:absolute;top:0;left:0;height:100%}.c-VideoAutoplay.is-full:before{display:none}.c-VideoAutoplay-poster{position:absolute;top:0;left:0;width:100%;height:100%;opacity:1;visibility:visible;transform:translateZ(0);transition:opacity .3s cubic-bezier(.165,.84,.44,1),visibility .3s cubic-bezier(.165,.84,.44,1)}.c-VideoAutoplay.is-ready .c-VideoAutoplay-poster{opacity:0;visibility:hidden}.c-VideoAutoplay-video{position:absolute;top:0;left:0;width:100%;height:100%}.c-VideoAutoplay-loading{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}.c-VideoAutoplay-loading-spinner{opacity:0;visibility:hidden;transition:opacity .6s cubic-bezier(.165,.84,.44,1),visibility .6s cubic-bezier(.165,.84,.44,1);transform-origin:center;-webkit-animation:none;animation:none}.c-VideoAutoplay.is-waiting .c-VideoAutoplay-loading-spinner{opacity:1;visibility:visible;-webkit-animation:rotate 2s linear infinite;animation:rotate 2s linear infinite}.c-VideoAutoplay-loading-spinner circle{fill:none;stroke:#fff;stroke-width:2;stroke-dasharray:1,200;stroke-dashoffset:0;stroke-linecap:round;-webkit-animation:none;animation:none}.c-VideoAutoplay.is-waiting .c-VideoAutoplay-loading-spinner circle{-webkit-animation:dash 1.5s ease-in-out infinite;animation:dash 1.5s ease-in-out infinite}.c-VideoAutoplay-state{position:absolute;bottom:20px;left:20px;opacity:0;visibility:hidden;transform:translateZ(0);transition:opacity .4s cubic-bezier(.165,.84,.44,1),visibility .4s cubic-bezier(.165,.84,.44,1);mix-blend-mode:difference}.c-VideoAutoplay.is-hover .c-VideoAutoplay-state{opacity:1;visibility:visible}.c-VideoAutoplay-state-pause,.c-VideoAutoplay-state-play{display:flex;align-items:center;justify-content:center}.c-VideoAutoplay-state-play{position:absolute;top:0;left:0;text-align:center;opacity:1}.c-VideoAutoplay-state-pause,.c-VideoAutoplay.is-playing .c-VideoAutoplay-state-play{opacity:0}.c-VideoAutoplay.is-playing .c-VideoAutoplay-state-pause{opacity:1}@-webkit-keyframes rotate{to{transform:rotate(1turn)}}@keyframes rotate{to{transform:rotate(1turn)}}@-webkit-keyframes dash{0%{stroke-dasharray:1,200;stroke-dashoffset:0}50%{stroke-dasharray:90,200;stroke-dashoffset:-35px}to{stroke-dashoffset:-125px}}@keyframes dash{0%{stroke-dasharray:1,200;stroke-dashoffset:0}50%{stroke-dasharray:90,200;stroke-dashoffset:-35px}to{stroke-dashoffset:-125px}}",
        "",
      ]),
        (t.exports = r));
    },
    271: function (t, e, o) {
      "use strict";
      o(257);
    },
    272: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-DefaultSlider.is-active{cursor:-webkit-grab;cursor:grab}.c-DefaultSlider.is-active.is-drag{cursor:-webkit-grabbing;cursor:grabbing}.c-DefaultSlider.is-active img{-webkit-user-drag:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}",
        "",
      ]),
        (t.exports = r));
    },
    273: function (t, e, o) {
      "use strict";
      o(258);
    },
    274: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-Collapse .js-collapse{width:100%;height:0;overflow:hidden}.c-Collapse .js-collapse.is-active{height:auto}",
        "",
      ]),
        (t.exports = r));
    },
    275: function (t, e, o) {
      "use strict";
      o(259);
    },
    276: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-CursorFollow{position:absolute;top:0;left:0;pointer-events:none}.c-CursorFollow-container{pointer-events:auto}",
        "",
      ]),
        (t.exports = r));
    },
    278: function (t, e, o) {
      "use strict";
      o(260);
    },
    279: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        '@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-Footer{position:relative;height:100vh;display:flex;align-items:center;justify-content:center}.c-Footer-bg{background:linear-gradient(180deg,#001f9a,#f1f4ff);z-index:-1}.c-Footer-bg,.c-Footer-bg:after{position:absolute;top:0;right:0;bottom:0;left:0}.c-Footer-bg:after{content:"";background-image:url(data:image/png;base64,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);mix-blend-mode:overlay}@media only screen and (-o-min-device-pixel-ratio:2/1),only screen and (-webkit-min-device-pixel-ratio:2),only screen and (min--moz-device-pixel-ratio:2),only screen and (min-device-pixel-ratio:2){.c-Footer-bg:after{background-size:50px}}.c-Footer-contact{text-align:center;color:#f1f4ff}.c-Footer-contact-email{position:relative;display:inline-block}.c-Footer-contact-email:before{transform-origin:right;transform:scaleX(1) translateZ(0);transition:transform .6s cubic-bezier(.165,.84,.44,1) .2s}.c-Footer-contact-email:after,.c-Footer-contact-email:before{content:"";position:absolute;bottom:0;left:0;width:100%;height:7px;background:currentColor}.c-Footer-contact-email:after{transform-origin:left;transform:scaleX(0) translateZ(0);transition:transform .6s cubic-bezier(.165,.84,.44,1)}@media(hover:hover)and (pointer:fine){.c-Footer-contact-email:hover:before{transform:scaleX(0) translateZ(0);transition:transform .6s cubic-bezier(.165,.84,.44,1)}.c-Footer-contact-email:hover:after{transform:scaleX(1) translateZ(0);transition:transform .6s cubic-bezier(.165,.84,.44,1) .2s}}.c-Footer-contact-email div{width:50px;height:50px;margin:-4px 0 0 -4px;border-radius:1px;position:absolute;left:0;top:0;transform-style:preserve-3d;z-index:-1;pointer-events:none}.c-Footer-links{position:absolute;bottom:2.2222222222vh;left:0;width:100%;display:flex;justify-content:space-between;align-items:center;flex-flow:wrap;color:#001f9a}@media only screen and (max-width:767px){.c-Footer-links{justify-content:center}}.c-Footer-links-socials{display:flex;grid-gap:2.0833333333vw;gap:2.0833333333vw}',
        "",
      ]),
        (t.exports = r));
    },
    280: function (t, e, o) {
      "use strict";
      o(261);
    },
    281: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        "@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-SmoothScroll-progression{height:4px;background:#001f9a;transform-origin:left;transform:scaleX(0) translateZ(0);z-index:100}.c-SmoothScroll-content,.c-SmoothScroll-progression{position:fixed;top:0;left:0;width:100%}.c-SmoothScroll-content.is-smooth-disabled{position:relative;width:100%;overflow:hidden}.js-section{position:relative;transform:translateZ(0)}",
        "",
      ]),
        (t.exports = r));
    },
    282: function (t, e, o) {
      var content = o(298);
      (content.__esModule && (content = content.default),
        "string" == typeof content && (content = [[t.i, content, ""]]),
        content.locals && (t.exports = content.locals));
      (0, o(112).default)("2065e928", content, !0, { sourceMap: !1 });
    },
    285: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(12), o(55), o(27), o(56));
      var r = o(22),
        n = (o(48), o(28)),
        l = o(80),
        c = o(277);
      function h(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      l.a.registerPlugin(c.a);
      var d = {
          name: "AppFooter",
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? h(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : h(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(n.d)("window", ["minHeight"])),
          methods: {
            onMouseMove: function (t) {
              var e = this;
              this.particlesReady ||
                ((this.particlesReady = !0),
                (function (t, e, o, r, n, c) {
                  for (
                    var h = function (i) {
                        var e = l.a.utils.random(n, c),
                          h = l.a.utils.random(70, 500),
                          d = document.createElement("div");
                        ((d.innerText = "✉️"),
                          t.appendChild(d),
                          l.a.set(d, {
                            opacity: 0,
                            x: o,
                            y: r,
                            scale: l.a.utils.random(0.4, 0.7),
                          }),
                          l.a
                            .timeline({
                              onComplete: function () {
                                t.removeChild(d);
                              },
                            })
                            .to(d, { duration: 0.05, opacity: 1 }, 0)
                            .to(
                              d,
                              {
                                duration: 1.8,
                                rotationZ: "+=".concat(
                                  l.a.utils.random(-90, 90),
                                ),
                                physics2D: {
                                  angle: e,
                                  velocity: h,
                                  gravity: 120,
                                },
                              },
                              0,
                            )
                            .to(d, { duration: 1, opacity: 0 }, 0.8));
                      },
                      i = e - 1;
                    i >= 0;
                    i--
                  )
                    h();
                })(this.$refs.email, 1, t.offsetX, t.offsetY, 0, -45),
                setTimeout(function () {
                  e.particlesReady = !1;
                }, 100));
            },
          },
        },
        f = d,
        m = (o(278), o(54)),
        component = Object(m.a)(
          f,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "footer",
              {
                staticClass: "c-Footer container",
                style: { height: t.minHeight + "px" },
                attrs: { id: "footer", "data-scroll-section": "" },
              },
              [
                o("div", { staticClass: "c-Footer-bg" }),
                t._v(" "),
                o("div", { staticClass: "grid-12" }, [
                  o(
                    "div",
                    { staticClass: "col-6 start-4 col-sm-8 start-sm-3" },
                    [
                      o("span", { staticClass: "c-Footer-contact t-h2" }, [
                        t._v("Enter The "),
                        o(
                          "a",
                          {
                            ref: "email",
                            staticClass: "c-Footer-contact-email t-link",
                            attrs: { href: "www.unifywizards.com" },
                            on: { mousemove: t.onMouseMove },
                          },
                          [t._v("Simulation")],
                        ),
                      ]),
                    ],
                  ),
                ]),
                t._v(" "),
                t._m(0),
              ],
            );
          },
          [
            function () {
              var t = this,
                e = t.$createElement,
                o = t._self._c || e;
              return o("div", { staticClass: "c-Footer-links container" }, [
                o(
                  "ul",
                  { staticClass: "c-Footer-links-socials t-list t-text" },
                  [
                    o("li", [
                      o(
                        "a",
                        {
                          staticClass: "t-link--tertiary",
                          attrs: {
                            href: "https://twitter.com/FlorentBiffi",
                            target: "_blank",
                            rel: "noopener",
                          },
                        },
                        [t._v("Twitter")],
                      ),
                    ]),
                    t._v(" "),
                    o("li", [
                      o(
                        "a",
                        {
                          staticClass: "t-link--tertiary",
                          attrs: {
                            href: "https://www.instagram.com/florentbiffi/",
                            target: "_blank",
                            rel: "noopener",
                          },
                        },
                        [t._v("Instagram")],
                      ),
                    ]),
                    t._v(" "),
                    o("li", [
                      o(
                        "a",
                        {
                          staticClass: "t-link--tertiary",
                          attrs: {
                            href: "https://www.linkedin.com/in/florent-biffi/",
                            target: "_blank",
                            rel: "noopener",
                          },
                        },
                        [t._v("Linkedin")],
                      ),
                    ]),
                  ],
                ),
                t._v(" "),
                o("span", { staticClass: "t-text" }, [
                  t._v("All rights reserved — © Florent Biffi"),
                ]),
              ]);
            },
          ],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    286: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(12), o(55), o(27), o(56));
      var r = o(22),
        n = o(28),
        l = o(80),
        c = o(0),
        h = o(263);
      function d(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      var f = {
          name: "AppHeader",
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? d(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : d(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(n.d)("window", ["height", "isTouch"])),
          mounted: function () {
            (this.$eventHub.$on("update", this.update),
              this.$eventHub.$on("resize", this.resize),
              this.resize());
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("update", this.update),
              this.$eventHub.$off("resize", this.resize));
          },
          methods: {
            resize: function () {
              this.headerHeight = this.$el.offsetHeight;
            },
            update: function () {
              this.scrollVal = this.isTouch
                ? this.$root.scrollTop
                : this.$root.smoothScroll;
              var t =
                Math.round(
                  100 * Object(h.a)(this.scrollVal / this.height, 0, 1),
                ) / 100;
              ((this.$refs.copy.style.opacity = 1 - t),
                (this.$refs.copy.style.visibility =
                  1 === t ? "hidden" : "visible"),
                this.scrollVal >
                this.$root.scrollHeight - this.height - this.headerHeight
                  ? (this.$el.style.transform = "translateY(".concat(
                      -(
                        this.scrollVal -
                        this.$root.scrollHeight +
                        this.height +
                        this.headerHeight
                      ),
                      "px)",
                    ))
                  : (this.$el.style.transform = "none"));
            },
            goToAnchor: function (t) {
              var e = t.currentTarget.getAttribute("href"),
                o = document.querySelector(e);
              if (o) {
                var r = o.offsetTop;
                l.a.to(window, {
                  duration: 0.8,
                  scrollTo: r,
                  ease: c.c.easeInOut,
                });
              }
            },
          },
        },
        m = f,
        v = (o(264), o(54)),
        component = Object(v.a)(
          m,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o("header", { staticClass: "c-Header container" }, [
              o("div", { staticClass: "c-Header-inner" }, [
                o("div", { staticClass: "c-Header-bar" }, [
                  o("h1", { staticClass: "t-h6" }, [
                    t._v(
                      "\n                ©2021, Florent Biffi\n            ",
                    ),
                  ]),
                  t._v(" "),
                  o(
                    "a",
                    {
                      staticClass: "c-Header-contact t-link--tertiary t-h6",
                      attrs: { href: "#footer" },
                      on: {
                        click: function (e) {
                          return (
                            e.preventDefault(),
                            t.goToAnchor.apply(null, arguments)
                          );
                        },
                      },
                    },
                    [t._v("Contact")],
                  ),
                ]),
                t._v(" "),
                o(
                  "div",
                  {
                    ref: "copy",
                    staticClass: "c-Header-bar c-Header-bar--copy",
                  },
                  [
                    o("h1", { staticClass: "t-h6" }, [
                      t._v(
                        "\n                ©2021, Florent Biffi\n            ",
                      ),
                    ]),
                    t._v(" "),
                    o(
                      "a",
                      {
                        staticClass: "c-Header-contact t-link--tertiary t-h6",
                        attrs: { href: "#footer" },
                        on: {
                          click: function (e) {
                            return (
                              e.preventDefault(),
                              t.goToAnchor.apply(null, arguments)
                            );
                          },
                        },
                      },
                      [t._v("Contact")],
                    ),
                  ],
                ),
              ]),
            ]);
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    287: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(55), o(56));
      var r = o(22),
        n = (o(12), o(27), o(266), o(28)),
        l = o(80),
        c = o(0);
      function h(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      var d = {
          name: "AppCanvas",
          props: { isReady: { type: Boolean, default: !1 } },
          data: function () {
            return { isActive: !0 };
          },
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? h(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : h(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(n.d)("window", ["isTouch", "width", "minHeight"])),
          watch: {
            isReady: function () {
              var t = this;
              this.isReady &&
                this.$nextTick(function () {
                  l.a.to(t, {
                    duration: 1.6,
                    offsetOne: 0,
                    offsetTwo: 0,
                    offsetThree: 0,
                    alpha: 1,
                    ease: c.c.easeOut,
                  });
                });
            },
          },
          created: function () {
            ((this.alpha = 0),
              (this.x = 0),
              (this.y = 0),
              (this.smoothX = this.x),
              (this.smoothY = this.y),
              (this._onMouseMove = this.onMouseMove.bind(this)));
          },
          mounted: function () {
            var t = this;
            ((this.observer = new IntersectionObserver(function (e) {
              e.forEach(function (e) {
                e.isIntersecting ? (t.isActive = !0) : (t.isActive = !1);
              });
            })),
              this.observer.observe(this.$refs.canvas),
              (this.ctx = this.$refs.canvas.getContext("2d")),
              this.resize(),
              this.$eventHub.$on("resize", this.resize),
              this.$eventHub.$on("update", this.update),
              window.addEventListener("mousemove", this._onMouseMove));
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("resize", this.resize),
              this.$eventHub.$off("update", this.update),
              window.removeEventListener("mousemove", this._onMouseMove),
              this.observer.unobserve(this.$refs.canvas));
          },
          methods: {
            resize: function () {
              var t = this.width,
                e = 1.5 * this.minHeight;
              ((this.$refs.canvas.width = t),
                (this.$refs.canvas.height = e),
                this.isReady ||
                  ((this.offsetOne = 0.44 * this.minHeight),
                  (this.offsetTwo = 0.22 * this.minHeight),
                  (this.offsetThree = 0.33 * this.minHeight)),
                this.ctx &&
                  ((this.gradientBg = this.ctx.createLinearGradient(
                    0,
                    0,
                    0,
                    1.33 * this.minHeight,
                  )),
                  this.gradientBg.addColorStop(0, "#001f9a"),
                  this.gradientBg.addColorStop(1, "#f1f4ff"),
                  (this.gradientMask = this.ctx.createLinearGradient(
                    0,
                    (1.5 * this.minHeight) / 2,
                    0,
                    1.5 * this.minHeight,
                  )),
                  this.gradientMask.addColorStop(0, "rgba(241, 244, 255, 0)"),
                  this.gradientMask.addColorStop(1, "#f1f4ff")));
            },
            update: function () {
              this.isActive &&
                ((this.scrollVal = this.isTouch
                  ? this.$root.scrollTop
                  : this.$root.smoothScroll),
                this.ctx.clearRect(0, 0, this.width, 1.5 * this.minHeight),
                (this.smoothX += 0.1 * (this.x - this.smoothX)),
                (this.smoothY += 0.1 * (this.y - this.smoothY)),
                (this.ctx.globalAlpha = this.alpha),
                this.createBackground(),
                this.createEllipseOne(),
                this.createEllipseTwo(),
                this.createEllipseThree(),
                this.createMask(),
                (this.ctx.globalAlpha = 1));
            },
            createBackground: function () {
              (this.ctx.beginPath(),
                (this.ctx.fillStyle = this.gradientBg),
                this.ctx.fillRect(0, 0, this.width, 1.5 * this.minHeight));
            },
            createEllipseOne: function () {
              var t = (1.0791 * this.width) / 2,
                e = 0.2708 * -this.width + t,
                o = 0.3333 * -this.minHeight + t + this.offsetOne;
              ((o -= 0.3 * (this.scrollVal - o) + 0.3 * o),
                (o += (this.minHeight - t) * this.smoothY * 0.3));
              var r =
                  (e += (this.width - t) * this.smoothX * 0.3) +
                  this.width * this.smoothX,
                n = o + this.minHeight * this.smoothY,
                l = this.ctx.createRadialGradient(r, n, 0, r, n, 1.3 * t);
              (l.addColorStop(0, "#001f9a"),
                l.addColorStop(1, "#f1f4ff"),
                this.ctx.beginPath(),
                this.ctx.arc(e, o, t, 0, 2 * Math.PI),
                (this.ctx.fillStyle = l),
                this.ctx.fill());
            },
            createEllipseTwo: function () {
              var t = (0.5458 * this.width) / 2,
                e = 0.6736 * this.width + t,
                o = 0.342 * this.minHeight + t + this.offsetTwo;
              ((o -= 0.2 * (this.scrollVal - o) + 0.2 * o),
                (o += (this.minHeight - t) * this.smoothY * 0.3));
              var r =
                  (e += (this.width - t) * this.smoothX * 0.3) +
                  this.width * this.smoothX,
                n = o + this.minHeight * this.smoothY,
                l = this.ctx.createRadialGradient(r, n, 0, r, n, 1.3 * t);
              (l.addColorStop(0, "#001f9a"),
                l.addColorStop(1, "#f1f4ff"),
                this.ctx.beginPath(),
                this.ctx.arc(e, o, t, 0, 2 * Math.PI),
                (this.ctx.fillStyle = l),
                this.ctx.fill());
            },
            createEllipseThree: function () {
              var t = (0.8708 * this.width) / 2,
                e = 0.1972 * -this.width + t,
                o = 0.7222 * this.minHeight + t + this.offsetThree;
              ((o -= 0.5 * (this.scrollVal - o) + 0.5 * o),
                (o += (this.minHeight - t) * this.smoothY * 0.3));
              var r =
                  (e += (this.width - t) * this.smoothX * 0.3) +
                  this.width * this.smoothX,
                n = o + this.minHeight * this.smoothY,
                l = this.ctx.createRadialGradient(r, n, 0, r, n, 1.3 * t);
              (l.addColorStop(0, "#001f9a"),
                l.addColorStop(1, "#f1f4ff"),
                this.ctx.beginPath(),
                this.ctx.arc(e, o, t, 0, 2 * Math.PI),
                (this.ctx.fillStyle = l),
                this.ctx.fill());
            },
            createNoise: function () {
              var t = this,
                img = new Image();
              ((img.src =
                "data:image/png;base64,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"),
                img.addEventListener("load", function () {
                  ((t.noisePattern = t.ctx.createPattern(img, "repeat")),
                    (t.noisePattern = t.ctx.createPattern(img, "repeat")),
                    (t.ctx.globalCompositeOperation = "overlay"),
                    t.ctx.beginPath(),
                    (t.ctx.fillStyle = t.noisePattern),
                    t.ctx.fillRect(0, 0, t.width, 1.5 * t.minHeight),
                    (t.ctx.globalCompositeOperation = "normal"));
                }));
            },
            createMask: function () {
              (this.ctx.beginPath(),
                (this.ctx.fillStyle = this.gradientMask),
                this.ctx.fillRect(0, 0, this.width, 1.5 * this.minHeight));
            },
            onMouseMove: function (t) {
              this.isTouch ||
                ((this.x = ((t.clientX - this.width / 2) / this.width) * 0.2),
                (this.y =
                  ((t.clientY - this.minHeight / 2) / this.minHeight) * 0.2));
            },
          },
        },
        f = d,
        m = (o(267), o(54)),
        component = Object(m.a)(
          f,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "div",
              {
                staticClass: "c-AppCanvas",
                style: { height: 1.5 * t.minHeight + "px" },
              },
              [o("canvas", { ref: "canvas" })],
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    288: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(12), o(55), o(27), o(56));
      var r = o(22),
        n = (o(187), o(28)),
        l = o(249);
      function c(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      var h = {
          name: "StickyElement",
          props: {
            active: { type: Boolean, default: !0 },
            inside: { type: Boolean, default: !0 },
            gapTop: { type: Number, default: 0 },
            gapBottom: { type: Number, default: 0 },
          },
          data: function () {
            return { activeClass: "" };
          },
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? c(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : c(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(n.d)("window", ["isTouch", "width"])),
          watch: {
            active: "onActiveChange",
            gapTop: "updateSize",
            gapBottom: "updateSize",
          },
          mounted: function () {
            var t = this;
            this.$nextTick(function () {
              if (
                (t.$eventHub.$on("resize", t.resize),
                t.$eventHub.$on("update", t.update),
                (t.$container = t.getStickyContainer()),
                !t.$container)
              )
                return console.warn(
                  "No parent founded for this Sticky Element. This component must be a child/subchild of a js-sticky-container",
                  t,
                );
            });
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("resize", this.resize),
              this.$eventHub.$off("update", this.update));
          },
          methods: {
            onActiveChange: function () {
              this.active && this.update();
            },
            getStickyContainer: function () {
              for (
                var element = this.$el.parentNode;
                !element.hasAttribute("data-sticky-parent");
              )
                element = element.parentNode;
              return element;
            },
            resize: function () {
              this.$container &&
                ((this.elHeight = this.$el.offsetHeight),
                (this.top = this.$el.offsetTop),
                (this.$containerTop = Object(l.a)(this.$container)),
                (this.$containerHeight = this.$container.offsetHeight),
                (this.triggerTop = this.$containerTop + this.top - this.gapTop),
                (this.triggerBottom =
                  this.$containerTop +
                  this.$containerHeight -
                  this.elHeight -
                  this.gapTop -
                  this.gapBottom));
            },
            update: function () {
              this.$container &&
                this.active &&
                ((this.scrollVal = this.isTouch
                  ? this.$root.scrollTop
                  : this.$root.smoothScroll),
                this.scrollVal >= this.triggerTop &&
                this.scrollVal <= this.triggerBottom
                  ? ((this.activeClass = "is-sticky"),
                    this.isTouch ||
                      (this.inside
                        ? (this.transform = "translateY(".concat(
                            this.scrollVal - this.triggerTop,
                            "px) translateZ(0)",
                          ))
                        : (this.transform = "translateY(".concat(
                            -this.triggerTop,
                            "px) translateZ(0)",
                          ))))
                  : this.scrollVal > this.triggerBottom
                    ? ((this.activeClass = "is-sticky-end"),
                      this.isTouch ||
                        (this.inside
                          ? (this.transform = "translateY(".concat(
                              this.triggerBottom - this.triggerTop,
                              "px) translateZ(0)",
                            ))
                          : (this.transform = "translateY(".concat(
                              -this.scrollVal +
                                this.triggerBottom -
                                this.triggerTop,
                              "px) translateZ(0)",
                            ))))
                    : ((this.activeClass = ""),
                      this.isTouch ||
                        (this.inside
                          ? (this.transform = "translateY(0px) translateZ(0)")
                          : (this.transform = "translateY(".concat(
                              -this.scrollVal,
                              "px) translateZ(0)",
                            )))),
                this.isTouch && (this.transform = "none"),
                (this.$el.style.transform = this.transform));
            },
          },
        },
        d = h,
        f = o(54),
        component = Object(f.a)(
          d,
          function () {
            var t = this,
              e = t.$createElement;
            return (t._self._c || e)(
              "div",
              { staticClass: "c-StickyElement", class: t.activeClass },
              [t._t("default")],
              2,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    289: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(12), o(27));
      var r = {
          name: "VideoAutoplay",
          props: {
            src: { type: String, default: "" },
            poster: { type: Object, default: null },
            full: { type: Boolean, default: !1 },
          },
          data: function () {
            return {
              state: "pause",
              isReady: !1,
              isWaiting: !0,
              videoHover: !1,
            };
          },
          created: function () {
            ((this._onVideoPlay = this.onVideoPlay.bind(this)),
              (this._onVideoPause = this.onVideoPause.bind(this)),
              (this._onVideoWaiting = this.onVideoWaiting.bind(this)),
              (this._onVideoCanplay = this.onVideoCanplay.bind(this)),
              (this._onTimeUpdate = this.onTimeUpdate.bind(this)));
          },
          mounted: function () {
            var t = this;
            (this.$refs.video.addEventListener(
              "playing",
              this._onVideoPlay,
              !1,
            ),
              this.$refs.video.addEventListener(
                "pause",
                this._onVideoPause,
                !1,
              ),
              this.$refs.video.addEventListener(
                "waiting",
                this._onVideoWaiting,
                !1,
              ),
              this.$refs.video.addEventListener(
                "canplay",
                this._onVideoCanplay,
                !1,
              ),
              this.$refs.video.addEventListener(
                "timeupdate",
                this._onTimeUpdate,
                !1,
              ),
              (this.observer = new IntersectionObserver(function (e) {
                e.forEach(function (e) {
                  e.isIntersecting
                    ? t.$refs.video.play()
                    : t.$refs.video.pause();
                });
              })),
              this.$nextTick(function () {
                t.$refs.video
                  ? t.observer.observe(t.$refs.video)
                  : console.warn("VideoObserver: No video element defined.");
              }));
          },
          beforeDestroy: function () {
            this.$refs.video &&
              (this.$refs.video.removeEventListener(
                "playing",
                this._onVideoPlay,
              ),
              this.$refs.video.removeEventListener("pause", this._onVideoPause),
              this.$refs.video.removeEventListener(
                "waiting",
                this._onVideoWaiting,
              ),
              this.$refs.video.removeEventListener(
                "canplay",
                this._onVideoCanplay,
              ),
              this.$refs.video.removeEventListener(
                "timeupdate",
                this._onTimeUpdate,
              ),
              this.observer.unobserve(this.$refs.video),
              this.observer.disconnect());
          },
          methods: {
            onVideoPlay: function () {
              this.state = "play";
            },
            onVideoPause: function () {
              this.state = "pause";
            },
            onVideoWaiting: function () {
              this.isWaiting = !0;
            },
            onVideoCanplay: function () {
              this.isWaiting = !1;
            },
            onTimeUpdate: function () {
              this.$refs.video.currentTime > 0 && (this.isReady = !0);
            },
            onToggleVideo: function () {
              var t = "play" === this.state ? "pause" : "play";
              this.$refs.video[t]();
            },
          },
        },
        n = (o(269), o(54)),
        component = Object(n.a)(
          r,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "div",
              {
                staticClass: "c-VideoAutoplay",
                class: {
                  "is-ready": t.isReady,
                  "is-playing": "play" === t.state,
                  "is-waiting": t.isWaiting,
                  "is-hover": t.videoHover,
                  "is-full": t.full,
                },
                on: {
                  click: t.onToggleVideo,
                  mouseenter: function (e) {
                    t.videoHover = !0;
                  },
                  mouseleave: function (e) {
                    t.videoHover = !1;
                  },
                },
              },
              [
                o("video", {
                  ref: "video",
                  staticClass: "c-VideoAutoplay-video",
                  attrs: {
                    src: t.src,
                    loop: "",
                    muted: "",
                    playsinline: "",
                    "webkit-playsinline": "",
                  },
                  domProps: { muted: !0 },
                }),
                t._v(" "),
                o("div", { staticClass: "c-VideoAutoplay-loading" }, [
                  o(
                    "svg",
                    {
                      staticClass: "c-VideoAutoplay-loading-spinner",
                      attrs: {
                        role: "status",
                        viewBox: "25 25 50 50",
                        width: "80",
                        height: "80",
                      },
                    },
                    [o("circle", { attrs: { cx: "50", cy: "50", r: "20" } })],
                  ),
                ]),
                t._v(" "),
                t.poster && t.poster.url
                  ? o("LazyImg", {
                      staticClass: "c-VideoAutoplay-poster",
                      attrs: { field: t.poster, full: !0 },
                    })
                  : t._e(),
                t._v(" "),
                o(
                  "button",
                  {
                    staticClass: "c-VideoAutoplay-state t-btn t-text",
                    attrs: { type: "button" },
                    on: { click: t.onToggleVideo },
                  },
                  [
                    o("span", { staticClass: "c-VideoAutoplay-state-play" }, [
                      o(
                        "svg",
                        {
                          attrs: {
                            width: "13",
                            height: "15",
                            viewBox: "0 0 13 15",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                          },
                        },
                        [
                          o("path", {
                            attrs: {
                              d: "M13 7.5L0.249999 14.8612L0.25 0.138783L13 7.5Z",
                              fill: "white",
                            },
                          }),
                        ],
                      ),
                    ]),
                    t._v(" "),
                    o("span", { staticClass: "c-VideoAutoplay-state-pause" }, [
                      o(
                        "svg",
                        {
                          attrs: {
                            width: "8",
                            height: "14",
                            viewBox: "0 0 8 14",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                          },
                        },
                        [
                          o("rect", {
                            attrs: { width: "3", height: "14", fill: "white" },
                          }),
                          t._v(" "),
                          o("rect", {
                            attrs: {
                              x: "5",
                              width: "3",
                              height: "14",
                              fill: "white",
                            },
                          }),
                        ],
                      ),
                    ]),
                  ],
                ),
              ],
              1,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
      installComponents(component, { LazyImg: o(262).default });
    },
    290: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(55), o(56));
      var r = o(22),
        n = (o(187), o(57), o(43), o(12), o(27), o(48), o(28)),
        l = o(251);
      function c(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      var h = {
          name: "DefaultSlider",
          props: {
            active: { type: Boolean, default: !0 },
            isMagnetic: { type: Boolean, default: !1 },
            initOffset: { type: Number, default: 0 },
            securityCulling: { type: Number, default: 40 },
            gap: { type: Number, default: 40 },
          },
          data: function () {
            return { isDrag: !1, dragStart: !1 };
          },
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? c(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : c(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(n.d)("window", ["width", "isTouch"])),
          created: function () {
            ((this.currentItem = 0),
              (this.x = 0),
              (this.targetX = 0),
              (this.offsetX = []),
              (this.enabled = []));
          },
          mounted: function () {
            var t = this;
            this.$nextTick(function () {
              ((t.$items = Array.from(t.$el.querySelectorAll(".js-item"))),
                (t.nbItems = t.$items.length),
                t.$items.forEach(function (e, i) {
                  t.enabled[i] = !1;
                }),
                t.$eventHub.$on("resize", t.resize),
                t.$eventHub.$on("update", t.update),
                t.resize());
            });
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("resize", this.resize),
              this.$eventHub.$off("update", this.update));
          },
          methods: {
            resize: function () {
              var t = this;
              if (this.nbItems && this.active) {
                for (
                  this.containerWidth = this.$el.offsetWidth,
                    this.containerOffsetLeft = Object(l.a)(this.$el).left,
                    this.contentWidth = 0,
                    this.$items.forEach(function (e, i) {
                      ((t.itemWidth = e.offsetWidth),
                        (t.contentWidth += t.itemWidth),
                        (t.offsetX[i] =
                          Object(l.a)(e).left - t.containerOffsetLeft),
                        0 !== i &&
                          ((t.contentWidth += t.gap), (t.offsetX[i] += t.gap)));
                    }),
                    this.initOffset &&
                      0 === this.targetX &&
                      (this.targetX =
                        -this.initOffset * this.itemWidth +
                        this.containerWidth / 2),
                    this.i = 0;
                  this.i < this.nbItems;
                  this.i++
                )
                  ((this.x = this.targetX),
                    (this.$items[this.i].style.transform =
                      "translate3d(".concat(this.x, "px, 0px, 0px)")));
                this.multiplier = this.isTouch ? 1.6 : 1.2;
              }
            },
            onDragStart: function (t) {
              this.active &&
                ((this.dragStart = !0),
                (this.dragStartItem = this.currentItem),
                (this.oldX = this.targetX),
                (this.startX = t.x));
            },
            onDrag: function (t) {
              this.dragStart &&
                (Math.abs(this.startX - t.x) > 10 && (this.isDrag = !0),
                this.isDrag && t.cancelable && t.preventDefault(),
                (this.targetX =
                  this.oldX + (t.x - this.startX) * this.multiplier));
            },
            onDragEnd: function () {
              var t = this;
              ((this.dragStart = !1),
                this.isDrag &&
                  setTimeout(function () {
                    (t.isMagnetic &&
                      (t.dragStartItem === t.currentItem &&
                      -t.targetX > t.offsetX[t.currentItem] + 80
                        ? t.nextItem()
                        : t.dragStartItem === t.currentItem &&
                            -t.targetX < t.offsetX[t.currentItem] - 80
                          ? t.prevItem()
                          : (t.targetX = -t.offsetX[t.currentItem])),
                      (t.isDrag = !1));
                  }, 100));
            },
            update: function () {
              if (this.active)
                for (
                  this.lockAxisX(),
                    this.x +=
                      Math.round(0.1 * (this.targetX - this.x) * 1e3) / 1e3,
                    this.i = 0;
                  this.i < this.nbItems;
                  this.i++
                )
                  (this.x +
                    this.offsetX[this.i] +
                    this.itemWidth +
                    this.securityCulling <
                    0 ||
                  this.x +
                    this.offsetX[this.i] -
                    this.containerWidth -
                    this.securityCulling >
                    0
                    ? this.enabled[this.i] &&
                      (this.$items[this.i].classList.add("is-disabled"),
                      (this.enabled[this.i] = !1),
                      (this.$items[this.i].style.transform =
                        "translate3d(".concat(this.x, "px, 0px, 0px)")))
                    : (this.enabled[this.i] ||
                        ((this.enabled[this.i] = !0),
                        this.$items[this.i].classList.remove("is-disabled")),
                      (this.$items[this.i].style.transform =
                        "translate3d(".concat(this.x, "px, 0px, 0px)"))),
                    this.currentItem !== this.i &&
                      -this.x > this.offsetX[this.i] - this.itemWidth / 2 &&
                      -this.x <
                        this.offsetX[this.i] -
                          this.itemWidth / 2 +
                          this.itemWidth &&
                      (this.currentItem = this.i));
            },
            lockAxisX: function () {
              (this.targetX <
                -this.contentWidth + this.containerWidth - this.offsetX[0] &&
                (this.targetX =
                  -this.contentWidth + this.containerWidth - this.offsetX[0]),
                this.targetX > 0 && (this.targetX = 0));
            },
            prevItem: function () {
              this.targetX = -(this.offsetX[this.currentItem - 1]
                ? this.offsetX[this.currentItem - 1]
                : this.offsetX[0]);
            },
            nextItem: function () {
              this.targetX = -(this.offsetX[this.currentItem + 1]
                ? this.offsetX[this.currentItem + 1]
                : this.offsetX[this.nbItems - 1]);
            },
            goToItem: function (t) {
              var e =
                arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
              if (
                void 0 !== this.offsetX[t] &&
                ((this.targetX = this.offsetX[0] - this.offsetX[t]), e)
              )
                for (this.i = 0; this.i < this.nbItems; this.i++)
                  ((this.x = this.targetX),
                    (this.$items[this.i].style.transform =
                      "translate3d(".concat(this.x, "px, 0px, 0px)")));
            },
          },
        },
        d = h,
        f = (o(271), o(54)),
        component = Object(f.a)(
          d,
          function () {
            var t = this,
              e = t.$createElement;
            return (t._self._c || e)(
              "div",
              {
                staticClass: "c-DefaultSlider",
                class: { "is-drag": t.dragStart, "is-active": t.active },
                on: {
                  pointerdown: t.onDragStart,
                  pointermove: t.onDrag,
                  pointerup: t.onDragEnd,
                  pointerleave: t.onDragEnd,
                },
              },
              [t._t("default")],
              2,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    291: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(55), o(56));
      var r = o(22),
        n = (o(187), o(57), o(43), o(12), o(27), o(80)),
        l = o(0),
        c = o(28),
        h = o(249);
      function d(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      var f = {
          name: "CollapseObject",
          props: {
            duration: { type: Number, default: 800 },
            offsetScroll: { type: Number, default: 0 },
          },
          computed: (function (t) {
            for (var i = 1; i < arguments.length; i++) {
              var source = null != arguments[i] ? arguments[i] : {};
              i % 2
                ? d(Object(source), !0).forEach(function (e) {
                    Object(r.a)(t, e, source[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(
                      t,
                      Object.getOwnPropertyDescriptors(source),
                    )
                  : d(Object(source)).forEach(function (e) {
                      Object.defineProperty(
                        t,
                        e,
                        Object.getOwnPropertyDescriptor(source, e),
                      );
                    });
            }
            return t;
          })({}, Object(c.d)("window", ["isTouch"])),
          created: function () {
            this._toggleCollapse = this.toggleCollapse.bind(this);
          },
          mounted: function () {
            var t = this;
            this.$nextTick(function () {
              ((t.$collapses = Array.from(
                t.$el.querySelectorAll(".js-collapse"),
              )),
                (t.$collapseBtns = Array.from(
                  t.$el.querySelectorAll(".js-collapse-btn"),
                )),
                t.$collapses.forEach(function (t) {
                  t.classList.contains("is-active") || (t.inert = !0);
                }),
                t.$collapseBtns.forEach(function (e) {
                  e.addEventListener("click", t._toggleCollapse);
                }));
            });
          },
          beforeDestroy: function () {
            var t = this;
            this.$collapseBtns &&
              this.$collapseBtns.forEach(function (e) {
                e.removeEventListener("click", t._toggleCollapse);
              });
          },
          methods: {
            toggleCollapse: function (t) {
              var e = t.currentTarget.getAttribute("aria-controls");
              this.$el.querySelector("#" + e).classList.contains("is-active")
                ? (this.closeCollapse(e), this.$emit("on-collapse", null))
                : (this.openCollapse(e),
                  this.$emit("on-collapse", e),
                  this.collapseOpen &&
                    (this.closeCollapse(this.collapseOpen),
                    (this.collapseOpen = null)));
            },
            openCollapse: function (t) {
              var e = this;
              clearTimeout(this.timerTransition);
              var o = this.$el.querySelector("#" + t);
              o.inert = !1;
              var r = o.firstElementChild.offsetHeight;
              ((r += parseInt(
                getComputedStyle(o.firstElementChild).marginBottom,
              )),
                (r += parseInt(
                  getComputedStyle(o.firstElementChild).marginTop,
                )));
              var c = null,
                d = !1,
                f = null;
              (this.$collapseBtns.forEach(function (o, i) {
                (o.classList.remove("is-active"),
                  o.setAttribute("aria-expanded", !1),
                  o.getAttribute("aria-controls") === t &&
                    (o.classList.add("is-active"),
                    o.setAttribute("aria-expanded", !0),
                    (c = i),
                    (f = o)),
                  o.getAttribute("aria-controls") === e.collapseOpen &&
                    null === c &&
                    (d = !0));
              }),
                this.$nextTick(function () {
                  (n.a.fromTo(
                    o,
                    { height: 0 },
                    {
                      duration: e.duration / 1e3,
                      height: r,
                      ease: l.c.easeInOut,
                      onComplete: function () {
                        ((o.style.height = null),
                          (e.previousHeight = r),
                          (e.collapseOpen = t),
                          o.classList.add("is-active"));
                      },
                    },
                  ),
                    e.animScroll && e.animScroll.pause());
                  var c = d
                    ? Object(h.a)(f) - e.previousHeight
                    : Object(h.a)(f);
                  c -= e.offsetScroll;
                  var m = {
                    y: e.isTouch ? e.$root.scrollTop : e.$root.smoothScroll,
                  };
                  e.animScroll = n.a.to(m, {
                    duration: e.duration / 1e3,
                    y: c,
                    ease: l.c.easeInOut,
                    onUpdate: function () {
                      (window.scrollTo(0, m.y),
                        (e.$root.smoothScroll = m.y),
                        (e.$root.scrollTop = m.y));
                    },
                  });
                }));
            },
            closeCollapse: function (t) {
              (clearTimeout(this.timerTransition),
                this.$collapseBtns.forEach(function (e) {
                  e.getAttribute("aria-controls") === t &&
                    (e.classList.remove("is-active"),
                    e.setAttribute("aria-expanded", !1));
                }));
              var e = this.$el.querySelector("#" + t);
              e.inert = !0;
              var o = e.firstElementChild.offsetHeight;
              ((o += parseInt(
                getComputedStyle(e.firstElementChild).marginBottom,
              )),
                (o += parseInt(
                  getComputedStyle(e.firstElementChild).marginTop,
                )),
                (e.style.height = o + "px"),
                e.classList.remove("is-active"),
                (this.collapseOpen = null),
                n.a.fromTo(
                  e,
                  { height: o },
                  {
                    duration: this.duration / 1e3,
                    height: parseInt(getComputedStyle(e).minHeight) || 0,
                    ease: l.c.easeInOut,
                    onComplete: function () {
                      e.style.height = null;
                    },
                  },
                ));
            },
          },
        },
        m = f,
        v = (o(273), o(54)),
        component = Object(v.a)(
          m,
          function () {
            var t = this,
              e = t.$createElement;
            return (t._self._c || e)(
              "div",
              { staticClass: "c-Collapse" },
              [t._t("default")],
              2,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    292: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(187), o(113));
      var r = o(251),
        n = {
          name: "CursorFollow",
          props: {
            onClick: { type: Function, default: function () {} },
            initX: { type: Number, default: 0.5 },
            initY: { type: Number, default: 0.5 },
            reposition: { type: Boolean, default: !1 },
            fixed: { type: Boolean, default: !1 },
          },
          data: function () {
            return { isActive: !1 };
          },
          created: function () {
            ((this.x = 0),
              (this.targetX = 0),
              (this.y = 0),
              (this.targetY = 0),
              (this.savedScroll = 0),
              (this._onMouseEnter = this.onMouseEnter.bind(this)),
              (this._onMouseMove = this.onMouseMove.bind(this)),
              (this._onMouseLeave = this.onMouseLeave.bind(this)));
          },
          mounted: function () {
            var t = this;
            (this.resize(),
              (this.x = this.targetX = this.posInit.x),
              (this.y = this.targetY = this.posInit.y),
              this.$eventHub.$on("resize", this.resize),
              this.$eventHub.$on("update", this.update),
              this.$el.addEventListener("mouseenter", this._onMouseEnter),
              window.addEventListener("mousemove", this._onMouseMove),
              this.$el.addEventListener("mouseleave", this._onMouseLeave),
              (this.intersectionObserver = new IntersectionObserver(function (
                e,
              ) {
                !e[0].isIntersecting &&
                  t.isActive &&
                  ((t.savedScroll = t.$root.smoothScroll), (t.isActive = !1));
              })),
              this.intersectionObserver.observe(this.$el));
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("resize", this.resize),
              this.$eventHub.$off("update", this.update),
              this.$el.removeEventListener("mouseenter", this._onMouseEnter),
              window.removeEventListener("mousemove", this._onMouseMove),
              this.$el.removeEventListener("mouseleave", this._onMouseLeave),
              this.intersectionObserver.unobserve(this.$el),
              this.intersectionObserver.disconnect());
          },
          methods: {
            resize: function () {
              ((this.offsets = Object(r.a)(this.$el)),
                (this.width = this.$el.offsetWidth),
                (this.height = this.$el.offsetHeight),
                (this.cursorHeight = this.$refs.cursor.offsetHeight),
                (this.savedScroll = this.offsets.top),
                (this.bounds = this.$el.getBoundingClientRect()),
                (this.posInit = {
                  x: this.width * this.initX,
                  y: this.height * this.initY,
                }));
            },
            onMouseEnter: function () {
              this.isActive = !0;
            },
            onMouseMove: function (t) {
              ((this.targetX = t.clientX - this.offsets.left),
                (this.targetY = t.clientY - this.offsets.top));
            },
            onMouseLeave: function () {
              ((this.isActive = !1),
                (this.savedScroll = this.$root.smoothScroll),
                this.reposition &&
                  ((this.targetX = this.posInit.x),
                  (this.targetY = this.posInit.y)));
            },
            lockAxisY: function () {
              (this.y > this.bounds.height - this.cursorHeight &&
                (this.y = this.bounds.height - this.cursorHeight),
                this.y < 0 && (this.y = 0));
            },
            update: function () {
              ((this.x += 0.1 * (this.targetX - this.x)),
                this.isActive
                  ? (this.y +=
                      0.1 * (this.targetY + this.$root.smoothScroll - this.y))
                  : (this.y +=
                      0.1 * (this.targetY + this.savedScroll - this.y)),
                (this.x = Math.round(100 * this.x) / 100),
                (this.y = Math.round(100 * this.y) / 100),
                (this.$refs.cursor.style.transform = "translateX("
                  .concat(this.x, "px) translateY(")
                  .concat(this.y, "px) translateZ(0)")));
            },
          },
        },
        l = (o(275), o(54)),
        component = Object(l.a)(
          n,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "div",
              {
                staticClass: "c-CursorFollow-container",
                on: {
                  click: function (e) {
                    return t.onClick(e);
                  },
                },
              },
              [
                t._t("default"),
                t._v(" "),
                o(
                  "div",
                  {
                    ref: "cursor",
                    staticClass: "c-CursorFollow",
                    class: { "is-cursor-active": t.isActive },
                  },
                  [t._t("cursor")],
                  2,
                ),
              ],
              2,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    293: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(55), o(56));
      var r = o(22),
        n = (o(187), o(12), o(27), o(48), o(57), o(43), o(28)),
        l = o(249);
      function c(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      function h(t) {
        for (var i = 1; i < arguments.length; i++) {
          var source = null != arguments[i] ? arguments[i] : {};
          i % 2
            ? c(Object(source), !0).forEach(function (e) {
                Object(r.a)(t, e, source[e]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(
                  t,
                  Object.getOwnPropertyDescriptors(source),
                )
              : c(Object(source)).forEach(function (e) {
                  Object.defineProperty(
                    t,
                    e,
                    Object.getOwnPropertyDescriptor(source, e),
                  );
                });
        }
        return t;
      }
      var d = {
          name: "SmoothScroll",
          props: {
            securityCulling: { type: Number, default: 0 },
            toggleVisibility: { type: Boolean, default: !1 },
            progression: { type: Boolean, default: !1 },
          },
          data: function () {
            return { smoothScroll: 0 };
          },
          computed: h(
            h(
              h(
                h(
                  {},
                  Object(n.d)("window", ["height", "width", "isTouch", "isIE"]),
                ),
                Object(n.c)("window", ["halfHeight"]),
              ),
              Object(n.d)("main", ["isPageTransition"]),
            ),
            {},
            {
              active: function () {
                return !this.isTouch || this.isIE;
              },
            },
          ),
          watch: { active: "onActiveChange" },
          created: function () {
            ((this.$root.scrollTop = 0),
              (this.$root.smoothScroll = 0),
              (this.cuePoints = []),
              (this.ratio = 0),
              (this._onScroll = this.onScroll.bind(this)),
              (this._onKeyUp = this.onKeyUp.bind(this)));
          },
          mounted: function () {
            var t = this;
            (document.addEventListener("scroll", this._onScroll, !1),
              window.addEventListener("keyup", this._onKeyUp),
              this.$eventHub.$on("update", this.update),
              this.$eventHub.$on("scrollSection:reset", this.reset),
              (this.resizeObserver = new ResizeObserver(function (e) {
                e.forEach(function (e) {
                  e.contentRect &&
                    (t.resize(),
                    clearTimeout(t.timerResize),
                    (t.timerResize = setTimeout(function () {
                      t.$eventHub.$emit("resize");
                    }, 100)));
                });
              })),
              this.resizeObserver.observe(this.$refs.content));
          },
          beforeDestroy: function () {
            (document.removeEventListener("scroll", this._onScroll),
              this.$eventHub.$off("update", this.update),
              this.$eventHub.$off("scrollSection:reset", this.reset),
              window.removeEventListener("keyup", this._onKeyUp),
              this.resizeObserver.unobserve(this.$refs.content));
          },
          methods: {
            reset: function () {
              (window.scrollTo(0, 0),
                (this.$root.scrollTop = 0),
                (this.$root.smoothScroll = 0),
                (this.ratio = 0),
                this.progression &&
                  (this.$refs.line.style.transform = "scaleX(".concat(
                    this.ratio,
                    ") translateZ(0)",
                  )));
            },
            onScroll: function () {
              this.$root.scrollTop =
                window.scrollY ||
                window.pageYOffset ||
                document.documentElement.scrollTop;
            },
            resize: function () {
              (this.setCuePoints(),
                (this.$root.scrollHeight = this.$refs.content.clientHeight),
                this.$root.scrollHeight !== this.oldscrollHeight &&
                  (this.setPageHeight(),
                  (this.oldscrollHeight = this.$root.scrollHeight)),
                this.cuePoints.forEach(function (section) {
                  ((section.size = section.$el.offsetHeight),
                    (section.offset = Object(l.a)(section.$el)),
                    (section.enabled = !0));
                }));
            },
            setPageHeight: function () {
              if (this.active)
                this.$refs.fakeScroll.style.height =
                  this.$root.scrollHeight + "px";
              else {
                this.$refs.fakeScroll.style.height = "0px";
                for (var i = 0; i < this.NB_CUEPOINTS; i++)
                  this.cuePoints[i].$el.style.transform = "none";
              }
            },
            setCuePoints: function () {
              var t = this;
              this.$refs.content &&
                ((this.cuePoints = []),
                Array.from(
                  this.$refs.content.querySelectorAll("[data-scroll-section]"),
                ).forEach(function (e) {
                  var section = { $el: e, size: 0, offset: 0, enabled: !0 };
                  (t.toggleVisibility &&
                    t.active &&
                    (e.style.visibility = "visible"),
                    t.cuePoints.push(section));
                }),
                (this.NB_CUEPOINTS = this.cuePoints.length));
            },
            update: function () {
              if (this.active && this.$root.scrollHeight) {
                for (
                  this.$root.smoothScroll +=
                    0.1 * (this.$root.scrollTop - this.$root.smoothScroll),
                    this.$root.smoothScroll =
                      Math.round(100 * this.$root.smoothScroll) / 100,
                    this.i = 0;
                  this.i < this.NB_CUEPOINTS;
                  this.i++
                )
                  -this.$root.smoothScroll +
                    this.cuePoints[this.i].offset +
                    this.cuePoints[this.i].size +
                    this.securityCulling <
                    0 ||
                  -this.$root.smoothScroll +
                    this.cuePoints[this.i].offset -
                    this.height -
                    this.securityCulling >
                    0
                    ? this.cuePoints[this.i].enabled &&
                      (this.toggleVisibility &&
                        (this.cuePoints[this.i].$el.style.visibility =
                          "hidden"),
                      (this.cuePoints[this.i].enabled = !1),
                      (this.cuePoints[this.i].$el.style.transform =
                        " matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ".concat(
                          this.cuePoints[this.i].offset +
                            this.cuePoints[this.i].size,
                          ", 0, 1)",
                        )))
                    : (this.cuePoints[this.i].enabled ||
                        (this.toggleVisibility &&
                          (this.cuePoints[this.i].$el.style.visibility =
                            "visible"),
                        (this.cuePoints[this.i].enabled = !0)),
                      (this.cuePoints[this.i].$el.style.transform =
                        " matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ".concat(
                          -this.$root.smoothScroll,
                          ", 0, 1)",
                        )));
                this.progression &&
                  this.$root.scrollHeight !== this.height &&
                  ((this.ratio =
                    this.$root.smoothScroll /
                    (this.$root.scrollHeight - this.height)),
                  (this.$refs.line.style.transform = "scaleX(".concat(
                    this.ratio,
                    ") translateZ(0)",
                  )));
              }
            },
            onKeyUp: function (t) {
              if (9 === (t.keyCode || t.which) && t.target) {
                if (t.target.classList.contains("js-fixed")) return;
                var e = Object(l.a)(t.target);
                if (
                  e > this.$root.smoothScroll + this.halfHeight ||
                  e < this.$root.smoothScroll
                ) {
                  var o = e - this.halfHeight + t.target.offsetHeight / 2;
                  ((o =
                    (o = o < 0 ? 0 : o) > this.$root.scrollHeight - this.height
                      ? this.$root.scrollHeight - this.height
                      : o),
                    window.scrollTo(0, o),
                    (this.$root.scrollTop = o),
                    (this.$root.smoothScroll = o));
                }
              }
            },
            onActiveChange: function () {
              if ((this.resize(), this.active))
                for (
                  this.$root.scrollTop =
                    window.scrollY ||
                    window.pageYOffset ||
                    document.documentElement.scrollTop,
                    this.$root.smoothScroll = this.$root.scrollTop,
                    this.i = 0;
                  this.i < this.NB_CUEPOINTS;
                  this.i++
                )
                  this.cuePoints[this.i].$el.style.transform =
                    "translate3d(0px, ".concat(
                      -this.$root.smoothScroll,
                      "px, 0px)",
                    );
            },
          },
        },
        f = (o(280), o(54)),
        component = Object(f.a)(
          d,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o("div", { staticClass: "c-SmoothScroll" }, [
              o("div", {
                ref: "fakeScroll",
                staticClass: "c-SmoothScroll-fake",
              }),
              t._v(" "),
              o(
                "div",
                {
                  ref: "content",
                  staticClass: "c-SmoothScroll-content",
                  class: { "is-smooth-disabled": !t.active },
                },
                [
                  t._t("default"),
                  t._v(" "),
                  t.progression
                    ? o("div", {
                        ref: "line",
                        staticClass: "c-SmoothScroll-progression",
                      })
                    : t._e(),
                ],
                2,
              ),
            ]);
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
    },
    297: function (t, e, o) {
      "use strict";
      o(282);
    },
    298: function (t, e, o) {
      var r = o(111)(!1);
      (r.push([
        t.i,
        '@-webkit-keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}@keyframes pulse{0%{transform:scale(.9)}5%{transform:scale(.95)}10%{transform:scale(.9)}15%{transform:scale(1)}50%{transform:scale(.9)}to{transform:scale(.9)}}.c-Home,.c-Home-intro{position:relative}.c-Home-intro{padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-intro{padding-bottom:80px}}.c-Home-intro-title{text-align:center;color:#f1f4ff;padding-top:16.1111111111vh;padding-bottom:9.7777777778vh;opacity:0;transition:opacity 3s cubic-bezier(.165,.84,.44,1)}.is-page-ready .c-Home-intro-title{opacity:1}.is-page-ready .c-Home-intro-title-char{transition:transform 3s cubic-bezier(.165,.84,.44,1);transform:translateZ(0)!important}.c-Home-intro-content{opacity:0;transform:translateZ(0);transition:opacity 1.6s cubic-bezier(.165,.84,.44,1)}.is-page-ready .c-Home-intro-content{opacity:1}.c-Home-intro-content h3{margin-bottom:6.1111111111vh}.c-Home-intro-content p{margin-bottom:5.5555555556vh}.c-Home-intro-content p:last-child{margin-bottom:0}.c-Home-intro-arrow{position:absolute;top:calc(100vh - 1.42vw);left:1.42vw;transform:translateY(-100%) translateZ(0);opacity:0;transition:opacity 1.6s cubic-bezier(.165,.84,.44,1)}.is-page-ready .c-Home-intro-arrow{opacity:1}@media only screen and (max-width:979px){.c-Home-intro-arrow{display:none}}.c-Home-head{border-bottom:1px solid rgba(0,31,154,.3);padding-bottom:1.5555555556vh}.c-Home-head,.c-Home-head-label{padding-top:2.2222222222vh;color:#001f9a}.c-Home-head-label{position:absolute;top:0;left:1.42vw;padding-bottom:1.6666666667vh;z-index:1000}@media only screen and (max-width:979px){.c-Home-head-label{left:20px}.c-Home-head-label.is-sticky{position:fixed}.c-Home-head-label.is-sticky-end{bottom:0;top:auto}}@media only screen and (max-width:767px){.c-Home-head-label{display:none}}.c-Home-head-label--first{opacity:0;transform:translateZ(0);transition:opacity 1.6s cubic-bezier(.165,.84,.44,1)}.is-page-ready .c-Home-head-label--first{opacity:1}.c-Home-head-label--copy{position:absolute;top:0;left:0;color:#fff;padding-top:2.2222222222vh;opacity:1}.c-Home-head-title{visibility:hidden}@media only screen and (max-width:767px){.c-Home-head-title{visibility:visible}}.c-Home-works{position:relative;padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-works{padding-bottom:80px}}.c-Home-works-item{border-top:1px solid rgba(0,31,154,.3);padding-top:3.1111111111vh;margin-top:13.3333333333vh}.c-Home-works-item:first-child{border-top:0;margin-top:0}.c-Home-works-item-link{margin-top:4.4444444444vh}.c-Home-works-item-slider{margin-top:8.8888888889vh;white-space:nowrap;font-size:0}@media only screen and (max-width:767px){.c-Home-works-item-slider{white-space:normal}}.c-Home-works-item-slider-item{position:relative;width:100%;width:74.269%;display:inline-block;margin-right:2.84vw}.c-Home-works-item-slider-item:before{content:"";display:block;padding-top:62.5%}.c-Home-works-item-slider-item>:first-child{position:absolute;top:0;left:0;width:100%;height:100%}@media only screen and (max-width:767px){.c-Home-works-item-slider-item{width:100%;margin-top:20px}.c-Home-works-item-slider-item:first-child{margin-top:0}}.c-Home-projects{position:relative;padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-projects{padding-bottom:80px}}.c-Home-projects-list{position:relative}.c-Home-projects-item{border-bottom:1px solid rgba(0,31,154,.3)}.c-Home-projects-item-btn{color:#001f9a;cursor:pointer;padding-top:3.1111111111vh;padding-bottom:3.1111111111vh;transform:translateZ(0);transition:opacity .6s cubic-bezier(.165,.84,.44,1);width:100%;text-align:left}@media(hover:hover)and (pointer:fine){.c-Home-projects-item-btn:hover{opacity:.5}}.c-Home-projects-item-content{padding-bottom:8.8888888889vh}.c-Home-projects-item-content-inner{position:relative;width:100%;background:#fff;margin-bottom:4.4444444444vh}.c-Home-projects-item-content-inner:before{content:"";display:block;padding-top:62.5%}.c-Home-projects-item-content-inner>:first-child{position:absolute;top:0;left:0;width:100%;height:100%}.c-Home-projects-item-content-img{position:relative;width:100%}.c-Home-projects-item-content-img:before{content:"";display:block;padding-top:62.5%}.c-Home-projects-item-content-img>:first-child{position:absolute;top:0;left:0;width:100%;height:100%}.c-Home-projects-item-link{display:flex;justify-content:flex-end}.c-Home-projects-cursor{position:relative;top:0;left:0;width:40vw;opacity:0;visibility:hidden;transition:opacity .4s cubic-bezier(.165,.84,.44,1),visibility .4s cubic-bezier(.165,.84,.44,1)}.is-touch .c-Home-projects-cursor{display:none}.is-cursor-active .c-Home-projects-cursor{opacity:1;visibility:visible;transition:opacity .6s cubic-bezier(.165,.84,.44,1),visibility .6s cubic-bezier(.165,.84,.44,1)}.c-Home-projects-cursor-img{position:relative;width:100%;position:absolute;top:0;left:0;opacity:0;visibility:hidden;transition:opacity .4s cubic-bezier(.165,.84,.44,1),visibility .4s cubic-bezier(.165,.84,.44,1)}.c-Home-projects-cursor-img:before{content:"";display:block;padding-top:62.5%}.c-Home-projects-cursor-img>:first-child{position:absolute;top:0;left:0;width:100%;height:100%}.c-Home-projects-cursor-img.is-active{opacity:1;visibility:visible;transition:none;z-index:1}.c-Home-archives{position:relative;padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-archives{padding-bottom:80px}}.c-Home-archives-left{position:relative}@media only screen and (max-width:767px){.c-Home-archives-left{display:none}}.c-Home-archives-left-img{width:100%;height:0;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);visibility:hidden}.c-Home-archives-left-img.is-active{visibility:visible}.c-Home-archives-left-img>:first-child{position:absolute;top:0;right:0;bottom:0;left:0}.c-Home-archives-item{text-transform:uppercase;padding-bottom:3.3333333333vh;margin-top:3.3333333333vh;border-bottom:1px solid rgba(0,31,154,.3);cursor:pointer}.c-Home-archives-item,.c-Home-archives-item sup{transition:opacity .4s cubic-bezier(.165,.84,.44,1),visibility .4s cubic-bezier(.165,.84,.44,1)}.c-Home-archives-item sup{font-size:12px;font-weight:400;top:-1.7em;opacity:0;visibility:hidden;transform:translateZ(0)}@media(hover:hover)and (pointer:fine){.c-Home-archives-item:hover sup{opacity:1;visibility:visible}}.c-Home-clients{position:relative;padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-clients{padding-bottom:80px}}.c-Home-clients-grid{grid-gap:0;gap:0}.c-Home-clients-item{position:relative;width:100%;border-right:1px solid rgba(0,31,154,.3);border-bottom:1px solid rgba(0,31,154,.3)}.c-Home-clients-item:before{content:"";display:block;padding-top:100%}.c-Home-clients-item>:first-child{position:absolute;top:0;left:0;width:100%;height:100%}.c-Home-clients-item:nth-child(4n){border-right:none}@media only screen and (max-width:979px){.c-Home-clients-item:nth-child(4n){border-right:1px solid rgba(0,31,154,.3)}}@media only screen and (max-width:979px){.c-Home-clients-item:nth-child(3n){border-right:none}}@media only screen and (max-width:767px){.c-Home-clients-item:nth-child(3n){border-right:1px solid rgba(0,31,154,.3)}}@media only screen and (max-width:767px){.c-Home-clients-item:nth-child(2n){border-right:none}}.c-Home-clients-item-inner{display:flex;align-items:center;justify-content:center}@media only screen and (max-width:979px){.c-Home-clients-item-inner{transform:scale(.8)}}@media only screen and (max-width:767px){.c-Home-clients-item-inner{transform:scale(.5)}}.c-Home-awards{position:relative;padding-bottom:20vh}@media only screen and (max-width:767px){.c-Home-awards{padding-bottom:80px}}.c-Home-awards-item{margin-top:8.8888888889vh}.c-Home-awards-item:first-child{margin-top:5.5555555556vh}.c-Home-awards-item-title{margin-bottom:2.2222222222vh}.c-Home-awards-item-list{color:#001f9a}',
        "",
      ]),
        (t.exports = r));
    },
    304: function (t, e, o) {
      "use strict";
      o.r(e);
      (o(42), o(30), o(41), o(55), o(56));
      var r = o(22),
        n = (o(31), o(12), o(27), o(113), o(28)),
        l = o(80),
        c = o(0),
        h = o(303),
        d = o(296),
        f = o(263);
      o(48);
      function m(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      function v(t) {
        for (var i = 1; i < arguments.length; i++) {
          var source = null != arguments[i] ? arguments[i] : {};
          i % 2
            ? m(Object(source), !0).forEach(function (e) {
                Object(r.a)(t, e, source[e]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(
                  t,
                  Object.getOwnPropertyDescriptors(source),
                )
              : m(Object(source)).forEach(function (e) {
                  Object.defineProperty(
                    t,
                    e,
                    Object.getOwnPropertyDescriptor(source, e),
                  );
                });
        }
        return t;
      }
      var y = null,
        w = {
          transition: {
            name: "slide",
            mode: "in-out",
            enter: function (t, e) {
              ((y = t),
                (t.style.position = "fixed"),
                (t.style.top = 0),
                (t.style.left = 0),
                (t.style.width = "100%"),
                (t.style.transform = "translateY(".concat(
                  window.innerHeight,
                  "px) translateZ(0)",
                )),
                (t.style.zIndex = "100"),
                this.$nextTick(function () {
                  e();
                }));
            },
            leave: function (t, e) {
              var o = this;
              setTimeout(function () {
                (y &&
                  l.a.to(y, {
                    duration: 1.2,
                    y: 0,
                    ease: c.c.easeInOut,
                    clearProps: "all",
                  }),
                  l.a.to(t, {
                    duration: 1.2,
                    y: -window.innerHeight / 3,
                    opacity: 0,
                    ease: c.c.easeInOut,
                    onComplete: function () {
                      (e(),
                        window.scrollTo(0, 0),
                        setTimeout(function () {
                          (y &&
                            ((y.style.position = null),
                            (y.style.top = null),
                            (y.style.left = null),
                            (y.style.width = null),
                            (y.style.zIndex = null),
                            (y.style.backgroundColor = null)),
                            o.$nextTick(function () {
                              o.$eventHub.$emit("transition:ended");
                            }));
                        }, 100));
                    },
                  }));
              }, 100);
            },
          },
          computed: v({}, Object(n.d)("main", ["isPageReady"])),
          mounted: function () {
            var t = this;
            this.$nextTick(function () {
              t.togglePageMounted(!0);
            });
          },
          beforeDestroy: function () {},
          methods: v({}, Object(n.b)("main", ["togglePageMounted"])),
        },
        x = {
          featured: [
            {
              name: "PARALLEL LIFE",
              url: "https://monopo.london/",
              year: 2026,
              credits: [
                { url: "https://littleredrobot.com/", name: "AI Simulation System" },
                { url: "http://damienmortini.com/", name: "Interactive Experience Design" },
              ],
              description:
                "An AI-powered simulation platform that lets users explore alternate life paths through dynamic storytelling and emotional interaction. Each decision shapes a unique reality in real time.",
              items: [
                {
                  video: "https://videos.florentbiffi.com/monopo.mp4",
                  poster: {
                    url: "/uploads/monopo.png",
                    width: 1440,
                    height: 900,
                    alt: "Monopo website screenshot",
                    thumb: { url: "/uploads/thumb/monopo.png" },
                  },
                },
                {
                  poster: {
                    url: "/uploads/monopo.png",
                    width: 1440,
                    height: 900,
                    alt: "Monopo website screenshot",
                    thumb: { url: "/uploads/thumb/monopo.png" },
                  },
                },
                {
                  poster: {
                    url: "/uploads/monopo-2.png",
                    width: 1440,
                    height: 900,
                    alt: "Monopo website screenshot",
                    thumb: { url: "/uploads/thumb/monopo-2.png" },
                  },
                },
                {
                  poster: {
                    url: "/uploads/monopo-3.png",
                    width: 1440,
                    height: 900,
                    alt: "Monopo website screenshot",
                    thumb: { url: "/uploads/thumb/monopo-3.png" },
                  },
                },
              ],
            },
          
          ],
        projects: [
  {
    name: "AFFECTIVE AI",
    url: "https://feldman.studio/",
    year: 2026,
    video: "https://videos.florentbiffi.com/feldman.mp4",
    poster: {
      url: "/uploads/feldman-studio.png",
      width: 1440,
      height: 900,
      alt: "Affective AI module",
      thumb: { url: "/uploads/thumb/feldman-studio.png" },
    },
    credits: [
      { url: "#", name: "Emotion Intelligence System" },
    ],
    description:
      "Enables the system to detect, interpret, and respond to human emotions, creating more realistic and meaningful interactions.",
  },
  {
    name: "EMOTION SENSING",
    url: "https://nahelmoussi.com/",
    year: 2026,
    video: "https://videos.florentbiffi.com/nahel.mp4",
    poster: {
      url: "/uploads/nahel.png",
      width: 1440,
      height: 900,
      alt: "Emotion sensing module",
      thumb: { url: "/uploads/thumb/nahel.png" },
    },
    credits: [
      { url: "#", name: "Sentiment Analysis Engine" },
    ],
    description:
      "Analyzes user input and behavior to identify emotional states and adapt the simulation experience in real time.",
  },
  {
    name: "AI COMPANIONS",
    url: "https://www.esteelauderanrcade.com/",
    year: 2026,
    video: "https://videos.florentbiffi.com/anrcade.mp4",
    poster: {
      url: "/uploads/estee-lauder.png",
      width: 1440,
      height: 900,
      alt: "AI companions module",
      thumb: { url: "/uploads/thumb/estee-lauder.png" },
    },
    credits: [
      { url: "#", name: "Adaptive AI Agents" },
    ],
    description:
      "Virtual companions that evolve with user interactions, forming dynamic relationships based on choices and emotions.",
  },
  {
    name: "NATURAL LANGUAGE",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/flavinsky.mp4",
    poster: {
      url: "/uploads/flavinsky.png",
      width: 1440,
      height: 900,
      alt: "Natural language system",
      thumb: { url: "/uploads/thumb/flavinsky.png" },
    },
    credits: [
      { url: "#", name: "NLP Communication Layer" },
    ],
    description:
      "Supports realistic conversations through advanced language understanding between users and AI entities.",
  },
  {
    name: "DYNAMIC STORYTELLING",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/ouiwill.mp4",
    poster: {
      url: "/uploads/oui-will.png",
      width: 1440,
      height: 900,
      alt: "Dynamic storytelling system",
      thumb: { url: "/uploads/thumb/oui-will.png" },
    },
    credits: [
      { url: "#", name: "Narrative Engine" },
    ],
    description:
      "Generates evolving narratives that respond to user actions, creating unique story experiences every time.",
  },
  {
    name: "BRANCHING NARRATIVES",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/unsilenced.mp4",
    poster: {
      url: "/uploads/unsilenced.png",
      width: 1440,
      height: 900,
      alt: "Branching narrative system",
      thumb: { url: "/uploads/thumb/unsilenced.png" },
    },
    credits: [
      { url: "#", name: "Decision Path System" },
    ],
    description:
      "Multiple story paths emerge based on user decisions, allowing exploration of alternate life outcomes.",
  },
  {
    name: "DECISION MODELING",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/airfrance.mp4",
    poster: {
      url: "/uploads/questionsinthesky.png",
      width: 1440,
      height: 900,
      alt: "Decision modeling system",
      thumb: { url: "/uploads/thumb/questionsinthesky.png" },
    },
    credits: [
      { url: "#", name: "Behavior Analysis System" },
    ],
    description:
      "Simulates how different decisions impact outcomes, helping users understand consequences across realities.",
  },
  {
    name: "USER BEHAVIOR",
    url: "https://yard.agency/",
    year: 2026,
    video: "https://videos.florentbiffi.com/yard.mp4",
    poster: {
      url: "/uploads/yard.png",
      width: 1440,
      height: 900,
      alt: "User behavior tracking",
      thumb: { url: "/uploads/thumb/yard.png" },
    },
    credits: [
      { url: "#", name: "Behavior Tracking Module" },
    ],
    description:
      "Tracks interaction patterns and behavioral responses to personalize the simulation experience.",
  },
  {
    name: "COGNITIVE SYSTEMS",
    url: "https://www.oeufkicetou.fr/",
    year: 2026,
    video: "https://videos.florentbiffi.com/kinder.mp4",
    poster: {
      url: "/uploads/loeuf-kicetou.png",
      width: 1440,
      height: 900,
      alt: "Cognitive system module",
      thumb: { url: "/uploads/thumb/loeuf-kicetou.png" },
    },
    credits: [
      { url: "#", name: "Cognitive Framework Engine" },
    ],
    description:
      "Implements psychological models to simulate realistic thinking, perception, and decision-making processes.",
  },
  {
    name: "VIRTUAL ENVIRONMENTS",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/airfrancemusic.mp4",
    poster: {
      url: "/uploads/airfrancemusic.png",
      width: 1440,
      height: 900,
      alt: "Virtual environment system",
      thumb: { url: "/uploads/thumb/airfrancemusic.png" },
    },
    credits: [
      { url: "#", name: "VR Simulation Layer" },
    ],
    description:
      "Creates immersive digital worlds that replicate real-life environments and alternate realities.",
  },
  {
    name: "IMMERSIVE INTERFACE",
    url: "http://adova-group.com/",
    year: 2026,
    video: "https://videos.florentbiffi.com/adova.mp4",
    poster: {
      url: "/uploads/adova.png",
      width: 1440,
      height: 900,
      alt: "Immersive interface system",
      thumb: { url: "/uploads/thumb/adova.png" },
    },
    credits: [
      { url: "#", name: "HCI Design System" },
    ],
    description:
      "Designs intuitive and emotionally engaging interfaces for seamless human-computer interaction.",
  },
  {
    name: "REALITY SIMULATION",
    url: "http://lederniergaulois.nouvelles-ecritures.francetv.fr",
    year: 2026,
    video: "https://videos.florentbiffi.com/lederniergaulois.mp4",
    poster: {
      url: "/uploads/le-dernier-gaulois.png",
      width: 1440,
      height: 900,
      alt: "Reality simulation engine",
      thumb: { url: "/uploads/thumb/le-dernier-gaulois.png" },
    },
    credits: [
      { url: "#", name: "Simulation Core Engine" },
    ],
    description:
      "Builds multiple parallel realities where each user decision leads to a unique life trajectory.",
  },
  {
    name: "REFLECTIVE EXPERIENCE",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/acme.mp4",
    poster: {
      url: "/uploads/acme.png",
      width: 1440,
      height: 900,
      alt: "Reflective experience system",
      thumb: { url: "/uploads/thumb/acme.png" },
    },
    credits: [
      { url: "#", name: "Self-Reflection Module" },
    ],
    description:
      "Encourages users to reflect on their choices and explore different versions of themselves through simulation.",
  },
],
      archives: [
  {
    name: "ETHICAL DIMENSIONS",
    url: null,
    video: "https://videos.florentbiffi.com/generalpop.mp4",
    year: 2026,
    poster: {
      url: "/uploads/general-pop.png",
      width: 1440,
      height: 900,
      alt: "Ethical dimensions in simulation",
      thumb: { url: "/uploads/thumb/general-pop.png" },
    },
    credits: [
      { url: "#", name: "Ethics Framework" },
    ],
  },
  {
    name: "DATA PRIVACY",
    url: "https://thefutureisyou.societegenerale.com/",
    year: 2026,
    video: "https://videos.florentbiffi.com/soge.mp4",
    poster: {
      url: "/uploads/societe-general.png",
      width: 1440,
      height: 900,
      alt: "Data privacy system",
      thumb: { url: "/uploads/thumb/societe-general.png" },
    },
    credits: [
      { url: "#", name: "Security Protocol Layer" },
    ],
  },
  {
    name: "EMOTIONAL DEPENDENCY",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/samsung.mp4",
    poster: {
      url: "/uploads/samsung.png",
      width: 1440,
      height: 900,
      alt: "Emotional dependency concept",
      thumb: { url: "/uploads/thumb/samsung.png" },
    },
    credits: [
      { url: "#", name: "Affective Risk Analysis" },
    ],
  },
  {
    name: "HUMAN PERCEPTION",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/bouguessa.mp4",
    poster: {
      url: "/uploads/bouguessa.png",
      width: 1440,
      height: 900,
      alt: "Human perception layer",
      thumb: { url: "/uploads/thumb/bouguessa.png" },
    },
    credits: [
      { url: "#", name: "Perception Modeling" },
    ],
  },
  {
    name: "COGNITIVE BIAS",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/milkmoments.mp4",
    poster: {
      url: "/uploads/milkmoments.png",
      width: 1440,
      height: 900,
      alt: "Cognitive bias system",
      thumb: { url: "/uploads/thumb/milkmoments.png" },
    },
    credits: [
      { url: "#", name: "Bias Analysis Engine" },
    ],
  },
  {
    name: "MORAL CHOICES",
    url: null,
    year: 2026,
    video: "https://videos.florentbiffi.com/sevenhills.mp4",
    poster: {
      url: "/uploads/sevenhills.png",
      width: 1440,
      height: 900,
      alt: "Moral choice simulation",
      thumb: { url: "/uploads/thumb/sevenhills.png" },
    },
    credits: [
      { url: "#", name: "Ethical Decision System" },
    ],
  },
  {
    name: "HIDDEN INFLUENCES",
    url: "http://veille.reputationsquad.com",
    year: 2026,
    video: "https://videos.florentbiffi.com/reputationsquad.mp4",
    poster: {
      url: "/uploads/reputation-squad.png",
      width: 1440,
      height: 900,
      alt: "Hidden influences layer",
      thumb: { url: "/uploads/thumb/reputation-squad.png" },
    },
    credits: [
      { url: "#", name: "Subconscious Mapping" },
    ],
  },
  {
    name: "BEHAVIORAL PATTERNS",
    year: 2026,
    poster: {
      url: "/uploads/kenzo.png",
      width: 473,
      height: 1027,
      alt: "Behavioral patterns system",
      thumb: { url: "/uploads/thumb/kenzo.png" },
    },
  },
  {
    name: "DIGITAL IDENTITY",
    year: 2026,
    poster: {
      url: "/uploads/ferrari.png",
      width: 822,
      height: 514,
      alt: "Digital identity concept",
      thumb: { url: "/uploads/thumb/ferrari.png" },
    },
  },
],
          logos: [
            {
              url: "/logos/logo-ferrari.png",
              retina: "/logos/logo-ferrari@2x.png",
              alt: "Logo ferrari",
              width: 100,
              height: 123,
            },
            {
              url: "/logos/logo-kenzo.png",
              retina: "/logos/logo-kenzo@2x.png",
              alt: "Logo kenzo",
              width: 167,
              height: 35,
            },
            {
              url: "/logos/logo-hennessy.png",
              retina: "/logos/logo-hennessy@2x.png",
              alt: "Logo Hennessy",
              width: 158,
              height: 158,
            },
            {
              url: "/logos/logo-audi.png",
              retina: "/logos/logo-audi@2x.png",
              alt: "Logo audi",
              width: 116,
              height: 72,
            },
            {
              url: "/logos/logo-general_electric.png",
              retina: "/logos/logo-general_electric@2x.png",
              alt: "Logo general electric",
              width: 104,
              height: 104,
            },
            {
              url: "/logos/logo-samsung.png",
              retina: "/logos/logo-samsung@2x.png",
              alt: "Logo Samsung",
              width: 200,
              height: 30,
            },
            {
              url: "/logos/logo-mitsubishi.png",
              retina: "/logos/logo-mitsubishi@2x.png",
              alt: "Logo Mitsubishi",
              width: 91,
              height: 117,
            },
            {
              url: "/logos/logo-viacomcbs.png",
              retina: "/logos/logo-viacomcbs@2x.png",
              alt: "Logo Viacom CBS",
              width: 194,
              height: 25,
            },
            {
              url: "/logos/logo-airfrance.png",
              retina: "/logos/logo-airfrance@2x.png",
              alt: "Logo Airfrance",
              width: 216,
              height: 19,
            },
            {
              url: "/logos/logo-orange.png",
              retina: "/logos/logo-orange@2x.png",
              alt: "Logo Orange",
              width: 103,
              height: 104,
            },
            {
              url: "/logos/logo-ysl.png",
              retina: "/logos/logo-ysl@2x.png",
              alt: "Logo YSL",
              width: 210,
              height: 44,
            },
            {
              url: "/logos/logo-psg.png",
              retina: "/logos/logo-psg@2x.png",
              alt: "Logo PSG",
              width: 116,
              height: 116,
            },
            {
              url: "/logos/logo-estee_lauder.png",
              retina: "/logos/logo-estee_lauder@2x.png",
              alt: "Logo Estée Lauder",
              width: 216,
              height: 27,
            },
            {
              url: "/logos/logo-societe_generale.png",
              retina: "/logos/logo-societe_generale@2x.png",
              alt: "Logo Société Générale",
              width: 200,
              height: 54,
            },
            {
              url: "/logos/logo-mugler.png",
              retina: "/logos/logo-mugler@2x.png",
              alt: "Logo Mugler",
              width: 252,
              height: 77,
            },
            {
              url: "/logos/logo-audemars.png",
              retina: "/logos/logo-audemars@2x.png",
              alt: "Logo Audemars Piguet",
              width: 241,
              height: 52,
            },
            {
              url: "/logos/logo-moet.png",
              retina: "/logos/logo-moet@2x.png",
              alt: "Logo Moët & Chandon",
              width: 220,
              height: 75,
            },
            {
              url: "/logos/logo-salomon.png",
              retina: "/logos/logo-salomon@2x.png",
              alt: "Logo Salomon",
              width: 131,
              height: 86,
            },
            {
              url: "/logos/logo-roger_dubuis.png",
              retina: "/logos/logo-roger_dubuis@2x.png",
              alt: "Logo Roger Dubuis",
              width: 214,
              height: 21,
            },
            {
              url: "/logos/logo-lipault.png",
              retina: "/logos/logo-lipault@2x.png",
              alt: "Logo Lipault",
              width: 147,
              height: 46,
            },
          ],
    awards: [
  {
    title: "Simulation Metrics",
    list: [
      { label: "Real-time decision processing", number: 16 },
      { label: "Adaptive narrative paths", number: 8 },
      { label: "Parallel life scenarios", number: 1 },
    ],
  },
  {
    title: "System Capabilities",
    list: [
      { label: "Emotion-aware interactions", number: null },
      { label: "Dynamic AI responses", number: null },
    ],
  },
  {
    title: "Core Performance",
    list: [
      { label: "High immersion environments", number: null },
    ],
  },
  {
    title: "AI Performance",
    list: [
      { label: "Behavioral analysis accuracy", number: 13 },
      { label: "Decision modeling efficiency", number: 2 },
      { label: "Real-time adaptation speed", number: 1 },
    ],
  },
  {
    title: "Experience Quality",
    list: [
      { label: "Interactive narrative design", number: null },
    ],
  },
],
        };
      function k(object, t) {
        var e = Object.keys(object);
        if (Object.getOwnPropertySymbols) {
          var o = Object.getOwnPropertySymbols(object);
          (t &&
            (o = o.filter(function (t) {
              return Object.getOwnPropertyDescriptor(object, t).enumerable;
            })),
            e.push.apply(e, o));
        }
        return e;
      }
      function j(t) {
        for (var i = 1; i < arguments.length; i++) {
          var source = null != arguments[i] ? arguments[i] : {};
          i % 2
            ? k(Object(source), !0).forEach(function (e) {
                Object(r.a)(t, e, source[e]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(
                  t,
                  Object.getOwnPropertyDescriptors(source),
                )
              : k(Object(source)).forEach(function (e) {
                  Object.defineProperty(
                    t,
                    e,
                    Object.getOwnPropertyDescriptor(source, e),
                  );
                });
        }
        return t;
      }
      (l.a.registerPlugin(h.a), l.a.registerPlugin(d.a));
      var A = {
          name: "Index",
          mixins: [w],
          data: function () {
            return {
              hoverProject: 0,
              hoverArchive: -1,
              collapseProject: null,
              headerHeight: 0,
              content: x,
            };
          },
          head: function () {
            return {
              bodyAttrs: { class: ["is-" + this.$route.name] },
              title: "Florent Biffi - Interactive Developer Freelance",
              meta: [
                {
                  hid: "description",
                  name: "description",
                  content:
                    "I’m a french freelance Interactive Developer, currently living between Paris and South of France.",
                },
                {
                  hid: "keywords",
                  name: "keywords",
                  content:
                    "Freelance, developer, interactive, French, Paris, independent, digital",
                },
                {
                  hid: "og:title",
                  property: "og:title",
                  content: "Florent Biffi - Interactive Developer Freelance",
                },
                {
                  hid: "og:description",
                  property: "og:description",
                  content:
                    "I’m a french freelance Interactive Developer, currently living between Paris and South of France.",
                },
                {
                  hid: "og:image",
                  property: "og:image",
                  content: "/share.png",
                },
                {
                  hid: "twitter:card",
                  name: "twitter:card",
                  content: "summary_large_image",
                },
                {
                  hid: "twitter:title",
                  name: "og:description",
                  content: "Florent Biffi - Interactive Developer Freelance",
                },
                {
                  hid: "twitter:description",
                  name: "og:description",
                  content:
                    "I’m a french freelance Interactive Developer, currently living between Paris and South of France.",
                },
                {
                  hid: "twitter:image:src",
                  name: "twitter:image:src",
                  content: "/share.png",
                },
              ],
            };
          },
          computed: j(
            j({}, Object(n.d)("main", ["isPageReady"])),
            Object(n.d)("window", ["isTouch", "width", "height"]),
          ),
          mounted: function () {
            var t = this,
              e = new h.a(this.$refs.title, { type: "lines" });
            ((this.titleSplited = []),
              e.lines.forEach(function (e) {
                var o = new h.a(e, {
                  type: "chars",
                  charsClass: "c-Home-intro-title-char",
                });
                (o.chars.forEach(function (t, i) {
                  var e = 15 * (i - o.chars.length / 2),
                    r = 1 + Math.abs(0.05 * (i - o.chars.length / 2));
                  t.style.transform = "translateX("
                    .concat(e, "px) scaleX(")
                    .concat(r, ") translateZ(0)");
                }),
                  t.titleSplited.push(o));
              }),
              this.$nextTick(function () {
                (t.togglePageMounted(!0),
                  (t.$ellipses = [
                    t.$refs.ellipseOne,
                    t.$refs.ellipseTwo,
                    t.$refs.ellipseThree,
                  ]),
                  (t.x = 0.5),
                  (t.y = 0.5),
                  (t.smoothX = t.x),
                  (t.smoothY = t.y),
                  t.$eventHub.$on("update", t.update),
                  t.$eventHub.$on("resize", t.resize));
              }));
          },
          beforeDestroy: function () {
            (this.$eventHub.$off("update", this.update),
              this.$eventHub.$off("resize", this.resize));
          },
          methods: j(
            j({}, Object(n.b)("main", ["togglePageMounted"])),
            {},
            {
              update: function () {
                if (this.$refs.aboutLabel) {
                  this.scrollVal = this.isTouch
                    ? this.$root.scrollTop
                    : this.$root.smoothScroll;
                  var t =
                    Math.round(
                      100 * Object(f.a)(this.scrollVal / this.height, 0, 1),
                    ) / 100;
                  ((this.$refs.aboutLabel.style.opacity = 1 - t),
                    (this.smoothX += 0.1 * (this.x - this.smoothX)),
                    (this.smoothY += 0.1 * (this.y - this.smoothY)));
                }
              },
              onScroll: function () {
                l.a.to(window, {
                  duration: 0.8,
                  scrollTo: this.$root.smoothScroll + this.height / 2,
                  ease: c.c.easeInOut,
                });
              },
              onCollapse: function (t) {
                this.collapseProject = t;
              },
              resize: function () {
                this.headerHeight = this.$refs.header.$el.offsetHeight;
              },
              onMouseMove: function (t) {
                ((this.x =
                  0.5 + ((t.clientX - this.width / 2) / this.width) * 0.2),
                  (this.y =
                    0.5 + ((t.clientY - this.height / 2) / this.height) * 0.2));
              },
            },
          ),
        },
        C = (o(297), o(54)),
        component = Object(C.a)(
          A,
          function () {
            var t = this,
              e = t.$createElement,
              o = t._self._c || e;
            return o(
              "SmoothScroll",
              {
                staticClass: "c-Home",
                class: { "is-page-ready": t.isPageReady },
              },
              [
                o("AppHeader", { ref: "header" }),
                t._v(" "),
                o("main", { attrs: { id: "main" } }, [
                  o(
                    "section",
                    {
                      staticClass: "c-Home-intro container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                        "data-poster-parent": "",
                      },
                      on: { mousemove: t.onMouseMove },
                    },
                    [
                      o("AppCanvas", { attrs: { "is-ready": t.isPageReady } }),
                      t._v(" "),
                      o(
                        "StickyElement",
                        {
                          staticClass:
                            "c-Home-head-label c-Home-head-label--first t-h6",
                        },
                        [
                          o("span", [t._v("About")]),
                          t._v(" "),
                          o(
                            "span",
                            {
                              ref: "aboutLabel",
                              staticClass: "c-Home-head-label--copy",
                            },
                            [t._v("About")],
                          ),
                        ],
                      ),
                      t._v(" "),
                      o(
                        "h2",
                        {
                          ref: "title",
                          staticClass: "c-Home-intro-title t-h1",
                        },
                        [
                          t._v(
                            "\n               PARALLEL LIVES\n            ",
                          ),
                        ],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "grid-12" }, [
                        o(
                          "div",
                          {
                            staticClass:
                              "c-Home-intro-content col-5 start-7 col-md-7 start-md-6 col-sm-12",
                          },
                          [
                            o("h3", { staticClass: "t-h4" }, [
                              t._v(
                                "\n                 An AI-powered Parallel Life Simulator,exploring realities shaped by your choices and emotions.\n                        ",
                              ),
                            ]),
                            t._v(" "),
                            o("p", { staticClass: "t-text--lg" }, [
                              t._v(
                                "\n                       Built at the intersection of artificial intelligence, virtual reality, and human psychology, this project creates dynamic life simulations that evolve in real time. Every decision you make influences the narrative, making each experience deeply personal and unique.\n                    ",
                              ),
                            ]),
                            t._v(" "),
                            o("p", { staticClass: "t-text--lg" }, [
                              t._v(
                                "\n                      More than a simulation, it acts as a digital mirror—helping you reflect on choices, explore possibilities, and understand different versions of yourself in a safe, immersive environment.\n                    ",
                              ),
                            ]),
                            t._v(" "),
                            o("p", { staticClass: "t-text--lg" }, [
                              t._v(
                                "\n                        When exploring these realities, the focus is on understanding choices, observing outcomes, and experiencing how different decisions shape entirely new versions of life.\n                    ",
                              ),
                            ]),
                          ],
                        ),
                      ]),
                      t._v(" "),
                      o(
                        "button",
                        {
                          staticClass: "c-Home-intro-arrow t-btn",
                          attrs: {
                            type: "button",
                            "aria-label": "scroll down",
                          },
                          on: {
                            click: function (e) {
                              return (
                                e.preventDefault(),
                                t.onScroll.apply(null, arguments)
                              );
                            },
                          },
                        },
                        [
                          o(
                            "svg",
                            {
                              attrs: {
                                width: "26",
                                height: "50",
                                viewBox: "0 0 26 50",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                              },
                            },
                            [
                              o("path", {
                                attrs: {
                                  d: "M13.0854 6.10352e-05L13.0854 47.4356",
                                  stroke: "#001F9A",
                                  "stroke-width": "2",
                                },
                              }),
                              t._v(" "),
                              o("path", {
                                attrs: {
                                  d: "M25 35.0597L12.9999 48.001L0.999878 35.0604",
                                  stroke: "#001F9A",
                                  "stroke-width": "2",
                                },
                              }),
                            ],
                          ),
                        ],
                      ),
                    ],
                    1,
                  ),
                  t._v(" "),
                  o(
                    "section",
                    {
                      staticClass: "c-Home-works container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                      },
                    },
                    [
                      o(
                        "StickyElement",
                        { staticClass: "c-Home-head-label t-h6" },
                        [
                          t._v(
                            "\n                Featured projects\n            ",
                          ),
                        ],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "c-Home-head" }, [
                        o("h2", { staticClass: "c-Home-head-title t-h6" }, [
                          t._v(
                            "\n                    Featured projects\n                ",
                          ),
                        ]),
                      ]),
                      t._v(" "),
                      o(
                        "div",
                        t._l(t.content.featured, function (e, i) {
                          return o(
                            "div",
                            { key: i, staticClass: "c-Home-works-item" },
                            [
                              o("div", { staticClass: "grid-12" }, [
                                o("div", { staticClass: "col-4 col-sm-12" }, [
                                  o("h3", { staticClass: "t-h3" }, [
                                    t._v(
                                      "\n                                " +
                                        t._s(e.name) +
                                        "\n                            ",
                                    ),
                                  ]),
                                  t._v(" "),
                                  o("span", { staticClass: "t-text" }, [
                                    t._v(t._s(e.year)),
                                  ]),
                                ]),
                                t._v(" "),
                                o(
                                  "div",
                                  {
                                    staticClass:
                                      "col-3 start-7 col-md-4 start-md-6 col-sm-12",
                                  },
                                  [
                                    o("p", { staticClass: "t-text" }, [
                                      t._v(
                                        "\n                                " +
                                          t._s(e.description) +
                                          "\n                            ",
                                      ),
                                    ]),
                                    t._v(" "),
                                    e.url
                                      ? o(
                                          "a",
                                          {
                                            staticClass:
                                              "c-Home-works-item-link t-link--primary",
                                            attrs: {
                                              href: e.url,
                                              target: "_blank",
                                              rel: "noopener",
                                            },
                                          },
                                          [
                                            o(
                                              "span",
                                              {
                                                staticClass:
                                                  "t-link--primary-label",
                                              },
                                              [t._v("ENTER THE EXPERIENCE")],
                                            ),
                                            t._v(" "),
                                            o(
                                              "svg",
                                              {
                                                staticClass:
                                                  "t-link--primary-icon",
                                                attrs: {
                                                  width: "22",
                                                  height: "22",
                                                  viewBox: "0 0 22 22",
                                                  fill: "none",
                                                  xmlns:
                                                    "http://www.w3.org/2000/svg",
                                                },
                                              },
                                              [
                                                o("path", {
                                                  attrs: {
                                                    d: "M5.94781 5.17648H16.3008V15.5294",
                                                    stroke: "#001F9A",
                                                  },
                                                }),
                                                t._v(" "),
                                                o("path", {
                                                  attrs: {
                                                    d: "M16.1577 5.32013L5.17645 16.3007",
                                                    stroke: "#001F9A",
                                                  },
                                                }),
                                              ],
                                            ),
                                          ],
                                        )
                                      : t._e(),
                                  ],
                                ),
                                t._v(" "),
                                e.credits
                                  ? o(
                                      "div",
                                      { staticClass: "col-3 col-sm-12 t-text" },
                                      [
                                        o("span", [t._v("Crédits")]),
                                        t._v(" "),
                                        o(
                                          "ul",
                                          { staticClass: "t-list" },
                                          t._l(e.credits, function (e, r) {
                                            return o("li", { key: r }, [
                                              o(
                                                "a",
                                                {
                                                  staticClass:
                                                    "t-link--secondary",
                                                  attrs: {
                                                    href: e.url,
                                                    target: "_blank",
                                                    rel: "noopener",
                                                  },
                                                },
                                                [t._v(t._s(e.name))],
                                              ),
                                            ]);
                                          }),
                                          0,
                                        ),
                                      ],
                                    )
                                  : t._e(),
                              ]),
                              t._v(" "),
                              o(
                                "DefaultSlider",
                                {
                                  staticClass: "c-Home-works-item-slider",
                                  attrs: {
                                    active: t.width >= 768,
                                    gap: 0.0284 * t.width,
                                  },
                                },
                                t._l(e.items, function (e, r) {
                                  return o(
                                    "div",
                                    {
                                      key: r,
                                      staticClass:
                                        "js-item c-Home-works-item-slider-item",
                                    },
                                    [
                                      e.video
                                        ? o("VideoAutoplay", {
                                            attrs: {
                                              src: e.video,
                                              poster: e.poster,
                                            },
                                          })
                                        : e.poster.url
                                          ? o("LazyImg", {
                                              attrs: {
                                                field: e.poster,
                                                full: !0,
                                              },
                                            })
                                          : t._e(),
                                    ],
                                    1,
                                  );
                                }),
                                0,
                              ),
                            ],
                            1,
                          );
                        }),
                        0,
                      ),
                    ],
                    1,
                  ),
                  t._v(" "),
                  o(
                    "section",
                    {
                      staticClass: "c-Home-projects container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                      },
                    },
                    [
                      o(
                        "StickyElement",
                        { staticClass: "c-Home-head-label t-h6" },
                        [t._v("\n                CORE MODULES\n            ")],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "c-Home-head" }, [
                        o("h2", { staticClass: "c-Home-head-title t-h6" }, [
                          t._v(
                            "\n                    projects\n                ",
                          ),
                        ]),
                      ]),
                      t._v(" "),
                      o(
                        "CursorFollow",
                        [
                          o(
                            "CollapseObject",
                            {
                              attrs: { "offset-scroll": t.headerHeight },
                              on: { "on-collapse": t.onCollapse },
                            },
                            [
                              o(
                                "ul",
                                { staticClass: "c-Home-projects-list t-list" },
                                t._l(t.content.projects, function (e, i) {
                                  return o(
                                    "li",
                                    {
                                      key: i,
                                      staticClass: "c-Home-projects-item",
                                      on: {
                                        pointerenter: function (e) {
                                          t.hoverProject = i;
                                        },
                                      },
                                    },
                                    [
                                      o(
                                        "button",
                                        {
                                          staticClass:
                                            "js-collapse-btn c-Home-projects-item-btn t-btn t-h2 t-h2--sm",
                                          attrs: {
                                            id: "btn-project-" + i,
                                            type: "button",
                                            "aria-controls": "project-" + i,
                                            "aria-expanded": "false",
                                          },
                                        },
                                        [
                                          t._v(
                                            "\n                                " +
                                              t._s(e.name) +
                                              "\n                            ",
                                          ),
                                        ],
                                      ),
                                      t._v(" "),
                                      o(
                                        "div",
                                        {
                                          staticClass: "js-collapse",
                                          attrs: {
                                            id: "project-" + i,
                                            role: "region",
                                            "aria-labelledby":
                                              "btn-project-" + i,
                                          },
                                        },
                                        [
                                          o(
                                            "div",
                                            {
                                              staticClass:
                                                "c-Home-projects-item-content",
                                            },
                                            [
                                              o(
                                                "div",
                                                {
                                                  staticClass:
                                                    "c-Home-projects-item-content-inner",
                                                },
                                                [
                                                  o(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "grid-12 middle",
                                                    },
                                                    [
                                                      o(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "col-8 start-3",
                                                        },
                                                        [
                                                          o(
                                                            "div",
                                                            {
                                                              staticClass:
                                                                "c-Home-projects-item-content-img",
                                                            },
                                                            [
                                                              o(
                                                                "VideoAutoplay",
                                                                {
                                                                  attrs: {
                                                                    src: e.video,
                                                                    poster:
                                                                      e.poster,
                                                                  },
                                                                },
                                                              ),
                                                            ],
                                                            1,
                                                          ),
                                                        ],
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                              t._v(" "),
                                              o(
                                                "div",
                                                { staticClass: "grid-12" },
                                                [
                                                  o(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "col-4 col-sm-12",
                                                    },
                                                    [
                                                      o(
                                                        "span",
                                                        {
                                                          staticClass: "t-text",
                                                        },
                                                        [t._v(t._s(e.year))],
                                                      ),
                                                    ],
                                                  ),
                                                  t._v(" "),
                                                  o(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "col-3 start-7 col-md-4 start-md-6 col-sm-12 ",
                                                    },
                                                    [
                                                      o(
                                                        "p",
                                                        {
                                                          staticClass: "t-text",
                                                        },
                                                        [
                                                          t._v(
                                                            "\n                                                " +
                                                              t._s(
                                                                e.description,
                                                              ) +
                                                              "\n                                            ",
                                                          ),
                                                        ],
                                                      ),
                                                      t._v(" "),
                                                      e.url
                                                        ? o(
                                                            "a",
                                                            {
                                                              staticClass:
                                                                "c-Home-works-item-link t-link--primary",
                                                              attrs: {
                                                                href: e.url,
                                                                target:
                                                                  "_blank",
                                                                rel: "noopener",
                                                              },
                                                            },
                                                            [
                                                              o(
                                                                "span",
                                                                {
                                                                  staticClass:
                                                                    "t-link--primary-label",
                                                                },
                                                                [
                                                                  t._v(
                                                                    "See the online version",
                                                                  ),
                                                                ],
                                                              ),
                                                              t._v(" "),
                                                              o(
                                                                "svg",
                                                                {
                                                                  staticClass:
                                                                    "t-link--primary-icon",
                                                                  attrs: {
                                                                    width: "22",
                                                                    height:
                                                                      "22",
                                                                    viewBox:
                                                                      "0 0 22 22",
                                                                    fill: "none",
                                                                    xmlns:
                                                                      "http://www.w3.org/2000/svg",
                                                                  },
                                                                },
                                                                [
                                                                  o("path", {
                                                                    attrs: {
                                                                      d: "M5.94781 5.17648H16.3008V15.5294",
                                                                      stroke:
                                                                        "#001F9A",
                                                                    },
                                                                  }),
                                                                  t._v(" "),
                                                                  o("path", {
                                                                    attrs: {
                                                                      d: "M16.1577 5.32013L5.17645 16.3007",
                                                                      stroke:
                                                                        "#001F9A",
                                                                    },
                                                                  }),
                                                                ],
                                                              ),
                                                            ],
                                                          )
                                                        : t._e(),
                                                    ],
                                                  ),
                                                  t._v(" "),
                                                  e.credits
                                                    ? o(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "col-3 col-sm-12 t-text",
                                                        },
                                                        [
                                                          o("span", [
                                                            t._v("Crédits"),
                                                          ]),
                                                          t._v(" "),
                                                          o(
                                                            "ul",
                                                            {
                                                              staticClass:
                                                                "t-list",
                                                            },
                                                            t._l(
                                                              e.credits,
                                                              function (e, r) {
                                                                return o(
                                                                  "li",
                                                                  { key: r },
                                                                  [
                                                                    o(
                                                                      "a",
                                                                      {
                                                                        staticClass:
                                                                          "t-link--secondary",
                                                                        attrs: {
                                                                          href: e.url,
                                                                          target:
                                                                            "_blank",
                                                                          rel: "noopener",
                                                                        },
                                                                      },
                                                                      [
                                                                        t._v(
                                                                          t._s(
                                                                            e.name,
                                                                          ),
                                                                        ),
                                                                      ],
                                                                    ),
                                                                  ],
                                                                );
                                                              },
                                                            ),
                                                            0,
                                                          ),
                                                        ],
                                                      )
                                                    : t._e(),
                                                ],
                                              ),
                                            ],
                                          ),
                                        ],
                                      ),
                                    ],
                                  );
                                }),
                                0,
                              ),
                            ],
                          ),
                          t._v(" "),
                          o(
                            "div",
                            {
                              staticClass: "c-Home-projects-cursor",
                              attrs: { slot: "cursor" },
                              slot: "cursor",
                            },
                            t._l(t.content.projects, function (e, i) {
                              return o(
                                "div",
                                {
                                  key: i,
                                  staticClass: "c-Home-projects-cursor-img",
                                  class: {
                                    "is-active":
                                      t.hoverProject === i &&
                                      t.collapseProject !== "project-" + i,
                                  },
                                },
                                [
                                  e.poster.url
                                    ? o("LazyImg", {
                                        attrs: { field: e.poster, full: !0 },
                                      })
                                    : t._e(),
                                ],
                                1,
                              );
                            }),
                            0,
                          ),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  t._v(" "),
                  o(
                    "section",
                    {
                      staticClass: "c-Home-archives container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                      },
                    },
                    [
                      o(
                        "StickyElement",
                        { staticClass: "c-Home-head-label t-h6" },
                        [t._v("\n                DEEP LAYERS\n            ")],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "c-Home-head" }, [
                        o("h2", { staticClass: "c-Home-head-title t-h6" }, [
                          t._v(
                            "\n                    DEEP LAYERS\n                ",
                          ),
                        ]),
                      ]),
                      t._v(" "),
                      o("div", { staticClass: "grid-12" }, [
                        o(
                          "div",
                          { staticClass: "c-Home-archives-left col-4 start-2" },
                          t._l(t.content.archives, function (e, i) {
                            return o(
                              "div",
                              {
                                key: i,
                                staticClass: "c-Home-archives-left-img",
                                class: { "is-active": t.hoverArchive === i },
                                style: {
                                  paddingTop:
                                    (e.poster.height / e.poster.width) * 100 +
                                    "%",
                                },
                              },
                              [
                                e.poster.url
                                  ? o("LazyImg", {
                                      attrs: { field: e.poster, full: !0 },
                                    })
                                  : t._e(),
                              ],
                              1,
                            );
                          }),
                          0,
                        ),
                        t._v(" "),
                        o(
                          "div",
                          {
                            staticClass:
                              "col-6 start-7 col-md-7 start-md-6 col-sm-12",
                          },
                          [
                            o(
                              "ul",
                              {
                                staticClass: "t-list",
                                on: {
                                  pointerleave: function (e) {
                                    t.hoverArchive = -1;
                                  },
                                },
                              },
                              t._l(t.content.archives, function (e, i) {
                                return o(
                                  "li",
                                  {
                                    key: i,
                                    staticClass:
                                      "c-Home-archives-item t-h4 t-h4--light",
                                    on: {
                                      pointerenter: function (e) {
                                        t.hoverArchive = i;
                                      },
                                    },
                                  },
                                  [
                                    t._v(
                                      "\n                            " +
                                        t._s(e.name) +
                                        " ",
                                    ),
                                    e.year
                                      ? o("sup", [t._v(t._s(e.year))])
                                      : t._e(),
                                  ],
                                );
                              }),
                              0,
                            ),
                          ],
                        ),
                      ]),
                    ],
                    1,
                  ),
                  t._v(" "),
                  o(
                    "section",
                    {
                      staticClass: "c-Home-clients container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                      },
                    },
                    [
                      o(
                        "StickyElement",
                        { staticClass: "c-Home-head-label t-h6" },
                        [
                          t._v(
                            "\n                Selected Clients\n            ",
                          ),
                        ],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "c-Home-head" }, [
                        o("h2", { staticClass: "c-Home-head-title t-h6" }, [
                          t._v(
                            "\n                    Selected Clients\n                ",
                          ),
                        ]),
                      ]),
                      t._v(" "),
                      o(
                        "div",
                        {
                          staticClass:
                            "c-Home-clients-grid grid-4 grid-md-3 grid-sm-2",
                        },
                        t._l(t.content.logos, function (t, i) {
                          return o(
                            "div",
                            { key: i, staticClass: "c-Home-clients-item" },
                            [
                              o(
                                "div",
                                { staticClass: "c-Home-clients-item-inner" },
                                [
                                  o("img", {
                                    attrs: {
                                      src: t.url,
                                      srcset: t.retina + " 2x",
                                      alt: t.alt,
                                      width: t.width,
                                      height: t.height,
                                    },
                                  }),
                                ],
                              ),
                            ],
                          );
                        }),
                        0,
                      ),
                    ],
                    1,
                  ),
                  t._v(" "),
                  o(
                    "section",
                    {
                      staticClass: "c-Home-awards container",
                      attrs: {
                        "data-scroll-section": "",
                        "data-sticky-parent": "",
                      },
                    },
                    [
                      o(
                        "StickyElement",
                        { staticClass: "c-Home-head-label t-h6" },
                        [
                          t._v(
                            "\n                PERFORMANCE INSIGHTS\n            ",
                          ),
                        ],
                      ),
                      t._v(" "),
                      o("div", { staticClass: "c-Home-head" }, [
                        o("h2", { staticClass: "c-Home-head-title t-h6" }, [
                          t._v(
                            "\n                    PERFORMANCE INSIGHTS\n                ",
                          ),
                        ]),
                      ]),
                      t._v(" "),
                      o("div", { staticClass: "grid-12" }, [
                        o(
                          "div",
                          {
                            staticClass:
                              "col-6 start-7 col-md-7 start-md-6 col-sm-12",
                          },
                          t._l(t.content.awards, function (e, i) {
                            return o(
                              "div",
                              { key: i, staticClass: "c-Home-awards-item" },
                              [
                                o(
                                  "h3",
                                  {
                                    staticClass:
                                      "c-Home-awards-item-title t-text",
                                  },
                                  [
                                    t._v(
                                      "\n                            " +
                                        t._s(e.title) +
                                        "\n                        ",
                                    ),
                                  ],
                                ),
                                t._v(" "),
                                o(
                                  "ul",
                                  {
                                    staticClass:
                                      "c-Home-awards-item-list t-list t-text--lg",
                                  },
                                  t._l(e.list, function (e, r) {
                                    return o("li", { key: r }, [
                                      t._v(
                                        "\n                                " +
                                          t._s(e.label),
                                      ),
                                      e.number
                                        ? o("sup", [t._v(t._s(e.number))])
                                        : t._e(),
                                    ]);
                                  }),
                                  0,
                                ),
                              ],
                            );
                          }),
                          0,
                        ),
                      ]),
                    ],
                    1,
                  ),
                ]),
                t._v(" "),
                o("AppFooter"),
              ],
              1,
            );
          },
          [],
          !1,
          null,
          null,
          null,
        );
      e.default = component.exports;
      installComponents(component, {
        AppHeader: o(286).default,
        AppCanvas: o(287).default,
        StickyElement: o(288).default,
        VideoAutoplay: o(289).default,
        LazyImg: o(262).default,
        DefaultSlider: o(290).default,
        CollapseObject: o(291).default,
        CursorFollow: o(292).default,
        AppFooter: o(285).default,
        SmoothScroll: o(293).default,
      });
    },
  },
]);
