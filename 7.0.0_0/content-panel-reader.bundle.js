! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new e.Error).stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "df37138c-2e18-441d-8c73-edcfeb9f3d8d", e._sentryDebugIdIdentifier = "sentry-dbid-df37138c-2e18-441d-8c73-edcfeb9f3d8d")
    } catch (e) {}
}();
var _global = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
_global.SENTRY_RELEASE = {
        id: "a58c76a1b75627fcc14b13463bf6a895212f102a"
    },
    function(e) {
        var t = {};

        function r(a) {
            if (t[a]) return t[a].exports;
            var n = t[a] = {
                i: a,
                l: !1,
                exports: {}
            };
            return e[a].call(n.exports, n, n.exports, r), n.l = !0, n.exports
        }
        r.m = e, r.c = t, r.d = function(e, t, a) {
            r.o(e, t) || Object.defineProperty(e, t, {
                enumerable: !0,
                get: a
            })
        }, r.r = function(e) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                value: "Module"
            }), Object.defineProperty(e, "__esModule", {
                value: !0
            })
        }, r.t = function(e, t) {
            if (1 & t && (e = r(e)), 8 & t) return e;
            if (4 & t && "object" == typeof e && e && e.__esModule) return e;
            var a = Object.create(null);
            if (r.r(a), Object.defineProperty(a, "default", {
                    enumerable: !0,
                    value: e
                }), 2 & t && "string" != typeof e)
                for (var n in e) r.d(a, n, function(t) {
                    return e[t]
                }.bind(null, n));
            return a
        }, r.n = function(e) {
            var t = e && e.__esModule ? function() {
                return e.default
            } : function() {
                return e
            };
            return r.d(t, "a", t), t
        }, r.o = function(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t)
        }, r.p = "", r(r.s = 1230)
    }({
        10: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return n
            }));
            var a = [{
                    id: "ATVPDKIKX0DER",
                    marketplace: "US",
                    borderColor: "#A00E2A",
                    backgroundColor: "#FDDEE4",
                    trendlineColor: "rgba(255, 99, 132, 0.5)",
                    domainExtension: "com",
                    domain: "amazon.com",
                    currencySymbol: "$",
                    flagImage: "images/us.png",
                    "borderColor-1": "rgb(149, 149, 149)",
                    "backgroundColor-1": "rgba(149, 149, 149, 0.2)",
                    currency: "USD",
                    countryCode: "us",
                    languageCode: "en_US",
                    languageCodeShort: "en",
                    readDirection: "ltr",
                    postalCode: "10001",
                    tmOffice: {
                        primary: "USPTO",
                        secondary: null
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "en",
                    brandDictKey: "global"
                }, {
                    id: "A1F83G8C2ARO7P",
                    marketplace: "GB",
                    borderColor: "#36A2EB",
                    backgroundColor: "#36A2EB33",
                    trendlineColor: "rgba(54, 162, 235, 0.5)",
                    domainExtension: "co.uk",
                    domain: "amazon.co.uk",
                    currencySymbol: "£",
                    flagImage: "images/uk.png",
                    "borderColor-1": "rgb(125, 125, 125)",
                    "backgroundColor-1": "rgba(125, 125, 125, 0.2)",
                    currency: "GBP",
                    countryCode: "uk",
                    languageCode: "en_GB",
                    languageCodeShort: "en",
                    readDirection: "ltr",
                    postalCode: "W2 2SZ",
                    tmOffice: {
                        primary: "UKIPO",
                        secondary: "EUIPO"
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "en",
                    brandDictKey: "global"
                }, {
                    id: "A1PA6795UKMFR9",
                    marketplace: "DE",
                    borderColor: "#FFCE56",
                    backgroundColor: "#FFCE5633",
                    trendlineColor: "rgba(255, 206, 86, 0.5)",
                    domainExtension: "de",
                    domain: "amazon.de",
                    currencySymbol: "€",
                    flagImage: "images/de.png",
                    "borderColor-1": "rgb(170, 170, 170)",
                    "backgroundColor-1": "rgba(170, 170, 170, 0.2)",
                    currency: "EUR",
                    countryCode: "de",
                    languageCode: "de_DE",
                    languageCodeShort: "de",
                    readDirection: "ltr",
                    postalCode: "22135",
                    tmOffice: {
                        primary: "DPMA",
                        secondary: "EUIPO"
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "de",
                    brandDictKey: "de"
                }, {
                    id: "A13V1IB3VIYZZH",
                    marketplace: "FR",
                    borderColor: "#58C35F",
                    backgroundColor: "#58C35F33",
                    trendlineColor: "rgba(88, 195, 95, 0.5)",
                    domainExtension: "fr",
                    domain: "amazon.fr",
                    currencySymbol: "€",
                    flagImage: "images/fr.png",
                    "borderColor-1": "rgb(130, 130, 130)",
                    "backgroundColor-1": "rgba(130, 130, 130, 0.2)",
                    currency: "EUR",
                    countryCode: "fr",
                    languageCode: "fr_FR",
                    languageCodeShort: "fr",
                    readDirection: "ltr",
                    postalCode: "75001",
                    tmOffice: {
                        primary: "INPI",
                        secondary: "EUIPO"
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "fr",
                    brandDictKey: "fr"
                }, {
                    id: "APJ6JRA9NG5V4",
                    marketplace: "IT",
                    borderColor: "#8B85C7",
                    backgroundColor: "#8B85C733",
                    trendlineColor: "rgba(139, 133, 199, 0.5)",
                    domainExtension: "it",
                    domain: "amazon.it",
                    currencySymbol: "€",
                    flagImage: "images/it.png",
                    "borderColor-1": "rgb(155, 155, 155)",
                    "backgroundColor-1": "rgba(155, 155, 155, 0.2)",
                    currency: "EUR",
                    countryCode: "it",
                    languageCode: "it_IT",
                    languageCodeShort: "it",
                    readDirection: "ltr",
                    postalCode: "00127",
                    tmOffice: {
                        primary: "UIBM",
                        secondary: "EUIPO"
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "it",
                    brandDictKey: "it"
                }, {
                    id: "A1RKKUPIHCS9HS",
                    marketplace: "ES",
                    borderColor: "rgb(40, 78, 99)",
                    backgroundColor: "rgba(40, 78, 99, 0.2)",
                    trendlineColor: "rgba(40, 78, 99, 0.5)",
                    domainExtension: "es",
                    domain: "amazon.es",
                    currencySymbol: "€",
                    flagImage: "images/es.png",
                    "borderColor-1": "rgb(166, 166, 166)",
                    "backgroundColor-1": "rgba(166, 166, 166, 0.2)",
                    currency: "EUR",
                    countryCode: "es",
                    languageCode: "es_ES",
                    languageCodeShort: "es",
                    readDirection: "ltr",
                    postalCode: "28001",
                    tmOffice: {
                        primary: "OEPM",
                        secondary: "EUIPO"
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "es",
                    brandDictKey: "es"
                }, {
                    id: "A1VC38T7YXB528",
                    marketplace: "JP",
                    borderColor: "rgba(109, 40, 81, 0.5)",
                    backgroundColor: "#AEAFAF",
                    trendlineColor: "rgba(109, 40, 81, 0.5)",
                    domainExtension: "co.jp",
                    domain: "amazon.co.jp",
                    currencySymbol: "¥",
                    flagImage: "images/jp.png",
                    "borderColor-1": "rgb(180, 180, 180)",
                    "backgroundColor-1": "rgba(180, 180, 180, 0.2)",
                    currency: "JPY",
                    countryCode: "jp",
                    languageCode: "ja_JP",
                    languageCodeShort: "ja",
                    readDirection: "ltr",
                    postalCode: "100-0000",
                    tmOffice: {
                        primary: null,
                        secondary: null
                    },
                    capabilities: {
                        aiGeneration: !1,
                        trademarkCheck: !1,
                        keywordApi: !1
                    },
                    stopwordLang: "ja",
                    brandDictKey: "jp"
                }],
                n = [].concat(a, [{
                    id: "A2EUQ1WTGCTBG2",
                    marketplace: "CA",
                    borderColor: "#D81E2C",
                    backgroundColor: "#FDDEE4",
                    trendlineColor: "rgba(216, 30, 44, 0.5)",
                    domainExtension: "ca",
                    domain: "amazon.ca",
                    currencySymbol: "C$",
                    flagImage: "images/ca.png",
                    "borderColor-1": "rgb(149, 149, 149)",
                    "backgroundColor-1": "rgba(149, 149, 149, 0.2)",
                    currency: "CAD",
                    countryCode: "ca",
                    languageCode: "en_CA",
                    currencyDisplayLocale: "en_US",
                    languageCodeShort: "en",
                    readDirection: "ltr",
                    postalCode: "M5H 2N2",
                    tmOffice: {
                        primary: "CIPO",
                        secondary: null
                    },
                    capabilities: {
                        aiGeneration: !0,
                        trademarkCheck: !0,
                        keywordApi: !0
                    },
                    stopwordLang: "en",
                    brandDictKey: "global"
                }]);
            t.a = a
        },
        1225: function(e, t, r) {},
        1226: function(e, t, r) {},
        1230: function(e, t, r) {
            "use strict";
            r.r(t);
            var a = r(64),
                n = r(33),
                o = r(407),
                i = r(75),
                l = /\/s(\/|\?|$)/,
                s = /\/(dp|gp\/product)\/[A-Z0-9]{10}/i,
                c = /\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?=\/|$)/i,
                d = function(e) {
                    var t;
                    try {
                        t = new URL(e)
                    } catch (e) {
                        return null
                    }
                    var r = t.pathname.match(c);
                    return r ? r[1].toUpperCase() : null
                },
                u = function(e) {
                    var t;
                    try {
                        t = new URL(e)
                    } catch (e) {
                        return "other"
                    }
                    return s.test(t.pathname) ? "product" : Object(i.a)(e, "k") || Object(i.a)(e, "field-keywords") || l.test(t.pathname) ? "search" : "other"
                };
            r(1225), r(1226);
            chrome.runtime.onMessage.addListener((function(e) {
                e && e.cmd === n.a.SCRAPE_PRODUCT_REQ && chrome.runtime.sendMessage({
                    cmd: n.a.SCRAPE_PRODUCT_RESULT,
                    asin: e.asin,
                    html: document.documentElement.outerHTML
                })
            }));
            var p = r(331),
                m = new Set(["DE", "FR", "IT", "ES"]),
                g = function(e, t) {
                    var r = String(e || "").replace(/[^\d,.]/g, "");
                    if (!r) return 0;
                    m.has(t) ? r.includes(".") && r.includes(",") ? r = r.replace(/\./g, "").replace(",", ".") : r.includes(",") && !r.includes(".") && (r = r.replace(",", ".")) : r = r.replace(/,/g, "");
                    var a = parseFloat(r);
                    return Number.isFinite(a) ? a : 0
                },
                b = function(e) {
                    var t = String(e || "").match(/([\d.]+)/),
                        r = t ? parseFloat(t[1]) : 0;
                    return Number.isFinite(r) ? r : 0
                },
                f = function(e) {
                    var t = parseInt(String(e || "").replace(/[^0-9]/g, ""), 10);
                    return Number.isFinite(t) ? t : 0
                },
                h = function(e) {
                    return !!e && ("function" != typeof e.matches || !!e.matches('.s-result-item[data-asin][data-component-type="s-search-result"], .s-result-item[data-asin].s-result-card-for-container') && ("function" != typeof e.closest || !e.closest('.a-carousel-container, [data-component-type="s-searchgrid-carousel"]')))
                },
                y = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document,
                        r = Object(i.a)(t.location.href, "k") || Object(i.a)(t.location.href, "field-keywords") || "",
                        a = Object(p.a)(t),
                        n = 48,
                        o = function() {
                            try {
                                return Array.from(t.querySelectorAll(e.search.resultItem)).filter((function(e) {
                                    return (e.dataset && e.dataset.asin || "").length > 0
                                })).filter(h).slice(0, n)
                            } catch (e) {
                                return []
                            }
                        }(),
                        l = o.map((function(t, r) {
                            var a, n, o, i, l, s, c, d;
                            return {
                                asin: t.dataset.asin,
                                title: ((null === (a = t.querySelector(e.search.title)) || void 0 === a ? void 0 : a.textContent) || "").trim(),
                                price: g(null === (n = t.querySelector(e.search.price)) || void 0 === n ? void 0 : n.textContent, e.marketplaceId),
                                imageUrl: (null === (o = t.querySelector(e.search.image)) || void 0 === o ? void 0 : o.src) || "",
                                brand: ((null === (i = t.querySelector(e.search.brand)) || void 0 === i ? void 0 : i.textContent) || "").trim(),
                                rating: b((null === (l = t.querySelector(e.search.rating)) || void 0 === l ? void 0 : l.getAttribute("aria-label")) || (null === (s = t.querySelector(e.search.rating)) || void 0 === s ? void 0 : s.textContent)),
                                reviews: f((null === (c = t.querySelector(e.search.reviews)) || void 0 === c ? void 0 : c.textContent) || (null === (d = t.querySelector(e.search.reviews)) || void 0 === d ? void 0 : d.getAttribute("aria-label"))),
                                boughtBadge: !!t.querySelector(e.search.boughtBadge),
                                sponsored: !!t.querySelector(e.search.sponsored),
                                position: r + 1
                            }
                        }));
                    return {
                        results: l,
                        searchTerm: r,
                        totalResults: a
                    }
                },
                v = {
                    US: {
                        marketplaceId: "US",
                        host: "amazon.com",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    GB: {
                        marketplaceId: "GB",
                        host: "amazon.co.uk",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    DE: {
                        marketplaceId: "DE",
                        host: "amazon.de",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    FR: {
                        marketplaceId: "FR",
                        host: "amazon.fr",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    IT: {
                        marketplaceId: "IT",
                        host: "amazon.it",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    ES: {
                        marketplaceId: "ES",
                        host: "amazon.es",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    },
                    CA: {
                        marketplaceId: "CA",
                        host: "amazon.ca",
                        search: {
                            resultItem: ".s-result-item[data-asin]",
                            asin: {
                                attr: "data-asin"
                            },
                            title: "h2 a span, h2 span",
                            price: ".a-price .a-offscreen",
                            image: "img.s-image",
                            brand: ".a-row .a-size-base.a-link-normal",
                            rating: ".a-icon-star-small .a-icon-alt",
                            reviews: ".a-size-small[aria-label]",
                            boughtBadge: ".a-size-base.a-color-secondary",
                            sponsored: '[data-component-type="sp-sponsored-result"]',
                            innerCardAnchor: ".s-card-container, .puis-card-container, .sg-col-inner"
                        },
                        product: {
                            title: "#productTitle",
                            bullets: "#feature-bullets li",
                            bsr: "#productDetails_detailBullets_sections1, .detail-bullet-list",
                            description: "#productDescription",
                            aplusContent: "#aplus, #aplus3p_feature_div",
                            badges: "#acBadge_feature_div, #best-seller-badge_feature_div",
                            dateFirstAvail: "#detailBullets_feature_div, #productDetails_detailBullets_sections1",
                            images: "img[data-old-hires]"
                        }
                    }
                },
                C = function(e) {
                    return v[e] || v.US
                },
                _ = r(10);

            function S(e, t) {
                var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!r) {
                    if (Array.isArray(e) || (r = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return E(e, t);
                                var r = {}.toString.call(e).slice(8, -1);
                                return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? E(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        r && (e = r);
                        var a = 0,
                            n = function() {};
                        return {
                            s: n,
                            n: function() {
                                return a >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[a++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: n
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var o, i = !0,
                    l = !1;
                return {
                    s: function() {
                        r = r.call(e)
                    },
                    n: function() {
                        var e = r.next();
                        return i = e.done, e
                    },
                    e: function(e) {
                        l = !0, o = e
                    },
                    f: function() {
                        try {
                            i || null == r.return || r.return()
                        } finally {
                            if (l) throw o
                        }
                    }
                }
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            if (/amazon\.(com|co\.uk|de|fr|it|es|ca)$/.test(location.host.replace(/^www\./, ""))) {
                var A = !1,
                    k = function() {
                        A = !0;
                        var e = document.getElementById("productor-open-panel");
                        e && e.classList.remove("productor-open-panel-btn--pending")
                    };
                Object(a.a)("body").then((function() {
                    if (!document.getElementById("productor-open-panel")) {
                        var e = document.createElement("button");
                        e.id = "productor-open-panel", e.className = A ? "productor-open-panel-btn" : "productor-open-panel-btn ".concat("productor-open-panel-btn--pending"), e.type = "button", e.textContent = "Forger", e.addEventListener("mousedown", (function() {
                            A && chrome.runtime.sendMessage({
                                cmd: n.a.PANEL_OPEN
                            })
                        })), document.body.appendChild(e)
                    }
                }));
                var w = null,
                    I = null;
                setInterval((function() {
                    var e, t;
                    w !== window.location.href && (w = window.location.href, e = window.location.href, t = u(e), chrome.runtime.sendMessage({
                            cmd: n.a.CONTEXT_PUSH,
                            url: e,
                            marketplace: Object(o.a)(e),
                            pageType: t,
                            asin: "product" === t ? d(e) : null,
                            active: "visible" === document.visibilityState
                        })),
                        function() {
                            var e = window.location.href;
                            if (I !== e && (I = e, document.querySelectorAll(".productor-inspect-btn").forEach((function(e) {
                                    return e.remove()
                                })), document.querySelectorAll(".productor-result-card--inspected").forEach((function(e) {
                                    return e.classList.remove("productor-result-card--inspected")
                                }))), "search" === u(e)) {
                                var t = Object(o.a)(e) || "US",
                                    r = C(t);
                                if (r && r.search && r.search.resultItem) {
                                    var a = document.querySelectorAll(r.search.resultItem);
                                    a.length && a.forEach((function(e) {
                                        if (!e.querySelector(".productor-inspect-btn") && h(e)) {
                                            var a = e.dataset && e.dataset.asin;
                                            if (a && /^[A-Z0-9]{10}$/i.test(a)) {
                                                var o = document.createElement("button");
                                                o.type = "button", o.className = "productor-inspect-btn", o.dataset.asin = a, o.innerHTML = '<svg class="productor-inspect-btn__icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/><path d="M8 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M16 16l-2.5 -2.5"/></svg> Inspect listing', o.addEventListener("click", (function() {
                                                    var i, l, s, c, d, u, p;
                                                    document.querySelectorAll(".productor-result-card--inspected").forEach((function(e) {
                                                        return e.classList.remove("productor-result-card--inspected")
                                                    })), document.querySelectorAll(".productor-inspect-btn.inspected").forEach((function(e) {
                                                        return e.classList.remove("inspected")
                                                    })), e.classList.add("productor-result-card--inspected"), o.classList.add("inspected");
                                                    var m = _.b.find((function(e) {
                                                            return e.marketplace === t
                                                        })),
                                                        h = "https://www." + (m && m.domain || "amazon.com") + "/dp/" + a,
                                                        y = {
                                                            title: ((null === (i = e.querySelector(r.search.title)) || void 0 === i ? void 0 : i.textContent) || "").trim(),
                                                            brand: ((null === (l = e.querySelector(r.search.brand)) || void 0 === l ? void 0 : l.textContent) || "").trim(),
                                                            price: g(null === (s = e.querySelector(r.search.price)) || void 0 === s ? void 0 : s.textContent, t),
                                                            reviewsRating: b((null === (c = e.querySelector(r.search.rating)) || void 0 === c ? void 0 : c.getAttribute("aria-label")) || (null === (d = e.querySelector(r.search.rating)) || void 0 === d ? void 0 : d.textContent)),
                                                            reviews: f((null === (u = e.querySelector(r.search.reviews)) || void 0 === u ? void 0 : u.textContent) || (null === (p = e.querySelector(r.search.reviews)) || void 0 === p ? void 0 : p.getAttribute("aria-label")))
                                                        };
                                                    chrome.runtime.sendMessage({
                                                        cmd: n.a.INSPECT_REQ,
                                                        asin: a,
                                                        pdpUrl: h,
                                                        marketplace: t,
                                                        preview: y
                                                    })
                                                }));
                                                var i, l = (r.search && r.search.innerCardAnchor || ".s-card-container, .sg-col-inner").split(",").map((function(e) {
                                                        return e.trim()
                                                    })).filter(Boolean),
                                                    s = e,
                                                    c = S(l);
                                                try {
                                                    for (c.s(); !(i = c.n()).done;) {
                                                        var d = i.value,
                                                            u = e.querySelector(d);
                                                        if (u) {
                                                            s = u;
                                                            break
                                                        }
                                                    }
                                                } catch (e) {
                                                    c.e(e)
                                                } finally {
                                                    c.f()
                                                }
                                                s.appendChild(o)
                                            }
                                        }
                                    }))
                                }
                            }
                        }()
                }), 500);
                var T = null,
                    R = null,
                    D = function() {
                        R || (R = setTimeout((function() {
                            R = null, O()
                        }), 500))
                    },
                    O = function() {
                        var e;
                        if (null !== (e = chrome.runtime) && void 0 !== e && e.id && !T) try {
                            var t = chrome.runtime.connect({
                                name: "productor-keepalive"
                            });
                            T = t, t.onDisconnect.addListener((function() {
                                T === t && (T = null), D()
                            })), t.onMessage.addListener((function() {
                                k();
                                try {
                                    t.postMessage({
                                        pong: Date.now()
                                    })
                                } catch (e) {}
                            }))
                        } catch (e) {
                            T = null, D()
                        }
                    };
                O(), setTimeout(k, 1e4), setInterval((function() {
                    try {
                        T && T.disconnect()
                    } catch (e) {}
                    T = null, O()
                }), 24e4);
                chrome.runtime.onMessage.addListener((function(e) {
                    if (e && e.cmd === n.a.SCRAPE_SERP_REQ) {
                        var t = function() {
                            var e = Object(o.a)(window.location.href) || "US",
                                t = C(e),
                                r = function() {
                                    try {
                                        var r = y(t, document);
                                        chrome.runtime.sendMessage({
                                            cmd: n.a.SCRAPE_SERP_RESULT,
                                            marketplace: e,
                                            results: r.results,
                                            searchTerm: r.searchTerm,
                                            totalResults: r.totalResults
                                        })
                                    } catch (t) {
                                        chrome.runtime.sendMessage({
                                            cmd: n.a.SCRAPE_SERP_RESULT,
                                            marketplace: e,
                                            results: [],
                                            searchTerm: "",
                                            totalResults: 0
                                        })
                                    }
                                };
                            if (t && t.search && t.search.resultItem) {
                                var a = 0,
                                    i = function() {
                                        document.querySelectorAll(t.search.resultItem).length > 0 || "complete" === document.readyState || a >= 10 ? r() : (a += 1, setTimeout(i, 500))
                                    };
                                i()
                            } else r()
                        };
                        "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", t, {
                            once: !0
                        }) : t()
                    }
                }))
            }
        },
        33: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            }));
            var a = {
                PANEL_OPEN: "panel:open",
                PANEL_SET_AVAIL: "panel:setAvail",
                CONTEXT_PUSH: "panel:context",
                CONTEXT_REQ: "panel:context-req",
                SCRAPE_SERP_REQ: "scrape:serp:req",
                SCRAPE_SERP_RESULT: "scrape:serp:result",
                INSPECT_REQ: "inspect:req",
                INSPECT_LOADING: "inspect:loading",
                SCRAPE_PRODUCT_REQ: "scrape:product:req",
                SCRAPE_PRODUCT_RESULT: "scrape:product:result",
                LISTING_RESULT: "listing:result",
                LISTING_ERROR: "listing:error",
                LISTING_CACHED: "listing:cached",
                LISTING_REVALIDATING: "listing:revalidating",
                EXPORT_CSV: "export:csv",
                AUTH_LOGIN_REQ: "auth:login:req",
                AUTH_LOGIN_RESULT: "auth:login:result",
                AUTH_LOGOUT: "auth:logout",
                AUTH_CHANGED: "auth:changed",
                SUBSCRIPTION_CHECK: "subscription:check",
                SUGGESTIONS_REQ: "suggestions:req",
                SUGGESTIONS_RESULT: "suggestions:result",
                GENERATE_REQ: "generate:req",
                GENERATE_RESULT: "generate:result"
            }
        },
        331: function(e, t, r) {
            "use strict";
            t.a = function(e) {
                var t = 0;
                return e.querySelectorAll("script").forEach((function(e) {
                    var r;
                    if (-1 !== (null == e || null === (r = e.innerText) || void 0 === r ? void 0 : r.indexOf("totalResultCount"))) try {
                        var a, n, o, i, l = e.innerText.trim(),
                            s = null === (a = l.substr(l.indexOf("{"))) || void 0 === a || null === (n = a.replace(");", "")) || void 0 === n || null === (o = n.replace(/\\/g, "")) || void 0 === o ? void 0 : o.trim();
                        t = null === (i = JSON.parse(s)) || void 0 === i ? void 0 : i.totalResultCount
                    } catch (e) {}
                })), t
            }
        },
        407: function(e, t, r) {
            "use strict";
            var a = {
                "amazon.com": "US",
                "amazon.co.uk": "GB",
                "amazon.de": "DE",
                "amazon.fr": "FR",
                "amazon.it": "IT",
                "amazon.es": "ES",
                "amazon.ca": "CA"
            };
            t.a = function(e) {
                var t;
                try {
                    t = new URL(e).host
                } catch (e) {
                    return null
                }
                var r = t.replace(/^(www|smile)\./i, "").replace(/:\d+$/, "");
                return a[r] || null
            }
        },
        64: function(e, t, r) {
            "use strict";
            t.a = function(e) {
                return new Promise((function(t) {
                    var r = document.querySelector(e);
                    r && t(r), new MutationObserver((function(r, a) {
                        Array.from(document.querySelectorAll(e)).forEach((function(e) {
                            t(e), a.disconnect()
                        }))
                    })).observe(document.documentElement, {
                        childList: !0,
                        subtree: !0
                    })
                }))
            }
        },
        75: function(e, t, r) {
            "use strict";
            t.a = function(e, t) {
                return new URL(e).searchParams.get(t)
            }
        }
    });
