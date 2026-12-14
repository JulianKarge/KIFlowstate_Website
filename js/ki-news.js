/* ============================================================
 * KIFlowstate – KI-News shared layer
 * ------------------------------------------------------------
 *  Reads the daily news feed published by the separate
 *  "DailyNews" repo and exposes window.KINews for the homepage
 *  band (ki-news-home.js) and the news page (ki-news-page.js):
 *
 *    data     getIndex / getLatest / getDay
 *    text     cleanProse, formatDate, category helpers, t / tf
 *    pictures media() with a built-in placeholder for missing covers
 *    mascot   ball() – the KIFlowstate ball as inline SVG
 *
 *  Feed paths (below the feed base):
 *    index.json            list of day summaries
 *    latest.json           the newest full day
 *    days/YYYY-MM-DD.json  one full day
 *
 *  Every editorial extra (mood, ball_take, fact, category, image,
 *  published, backfilled, issue) is optional. Old days are messy
 *  (essays inside why_it_matters, "**Quelle:** url" markers), so
 *  every render path has to survive that.
 * ============================================================ */

window.KINews = (function () {
  "use strict";

  const PRIMARY_BASE = "https://juliankarge.github.io/DailyNews/data/api";
  // Same files, served straight from the repo. Allows cross-origin reads.
  const FALLBACK_BASE = "https://raw.githubusercontent.com/JulianKarge/DailyNews/main/data/api";
  const FEED_ROOT = "https://juliankarge.github.io/DailyNews/";
  const CACHE_PREFIX = "kif_kinews_cache_";
  const CACHE_TTL_MS = 30 * 60 * 1000;
  const FETCH_TIMEOUT_MS = 9000;
  const DEV_KEY = "kif_kinews_dev_feed";

  /* ── development override ────────────────────────────────── *
   * Only when the page itself runs on localhost or 127.0.0.1:
   *   ?feed=http://localhost:8012/data/api   use this feed base
   *   ?feed=                                 back to the live feed
   * The choice is remembered for the browser tab (sessionStorage).
   * Feed URLs that point at the published feed are rewritten to
   * the override's root, so local covers load too.               */
  const DEV = (function () {
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") return null;
    let value = "";
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("feed")) {
        value = (params.get("feed") || "").trim();
        if (value) sessionStorage.setItem(DEV_KEY, value);
        else sessionStorage.removeItem(DEV_KEY);
      } else {
        value = sessionStorage.getItem(DEV_KEY) || "";
      }
    } catch (e) {
      value = "";
    }
    if (!/^https?:\/\//i.test(value)) return null;
    const base = value.replace(/\/+$/, "");
    let root;
    if (/\/data\/api$/i.test(base)) {
      root = base.slice(0, base.length - "data/api".length);
    } else {
      try {
        root = new URL(base).origin + "/";
      } catch (e) {
        return null;
      }
    }
    return { base: base, root: root };
  })();

  const BASES = DEV ? [DEV.base] : [PRIMARY_BASE, FALLBACK_BASE];

  function rewriteUrls(value) {
    if (typeof value === "string") {
      return value.indexOf(FEED_ROOT) === 0 ? DEV.root + value.slice(FEED_ROOT.length) : value;
    }
    if (Array.isArray(value)) return value.map(rewriteUrls);
    if (value && typeof value === "object") {
      const out = {};
      Object.keys(value).forEach(function (key) {
        out[key] = rewriteUrls(value[key]);
      });
      return out;
    }
    return value;
  }

  /* ── i18n helpers ────────────────────────────────────────── */
  function lang() {
    return document.documentElement.lang === "en" ? "en" : "de";
  }

  function t(key, fallback) {
    const table = (typeof translations !== "undefined" && translations[lang()]) || null;
    // hasOwnProperty, not truthiness: an intentionally empty string
    // (kinews_lang_note in German) must come back as "".
    if (table && Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    return fallback != null ? fallback : key;
  }

  // t() with {placeholders}.
  function tf(key, fallback, vars) {
    return String(t(key, fallback)).replace(/\{(\w+)\}/g, function (match, name) {
      return vars && vars[name] != null ? vars[name] : match;
    });
  }

  /* ── fetch: primary, then fallback base, then cache ──────── *
   * A response only counts when it is valid JSON of the expected
   * shape. Empty bodies, HTML error pages and half-written files
   * are failures, so the next base (or the last good copy in
   * localStorage) takes over instead of a blank page.            */
  async function requestJSON(url, isValid) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, FETCH_TIMEOUT_MS)
      : null;
    try {
      const res = await fetch(url, {
        cache: "no-cache",
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      if (!text || !text.trim()) throw new Error("empty response");
      const data = JSON.parse(text); // throws on invalid JSON
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("unexpected JSON");
      }
      if (isValid && !isValid(data)) throw new Error("unexpected feed shape");
      return data;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchFeed(path, isValid) {
    const cacheKey = BASES[0] + path;
    let lastError = null;
    for (let i = 0; i < BASES.length; i++) {
      try {
        let data = await requestJSON(BASES[i] + path, isValid);
        if (DEV) data = rewriteUrls(data);
        writeCache(cacheKey, data);
        return data;
      } catch (err) {
        lastError = err;
      }
    }
    const cached = readCache(cacheKey);
    if (cached) return cached.data;
    throw lastError || new Error("feed unavailable");
  }

  function readCache(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.data) return null;
      return parsed; // { data, ts }
    } catch (e) {
      return null;
    }
  }

  function writeCache(key, data) {
    try {
      localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ data: data, ts: Date.now() }));
    } catch (e) {
      /* quota or private mode: the network path still works */
    }
  }

  function isFresh(path) {
    const c = readCache(BASES[0] + path);
    return !!c && Date.now() - (c.ts || 0) < CACHE_TTL_MS;
  }

  const isIndex = (d) => Array.isArray(d.days);
  const isDay = (d) => typeof d.date === "string" && Array.isArray(d.items);

  const getIndex = () => fetchFeed("/index.json", isIndex);
  const getLatest = () => fetchFeed("/latest.json", isDay);
  // A day file is asked for by its date, so a missing "date" field is filled
  // in rather than treated as a broken file; "items" stays mandatory.
  const getDay = (date) =>
    fetchFeed("/days/" + encodeURIComponent(date) + ".json", (d) => Array.isArray(d.items)).then((d) =>
      typeof d.date === "string" ? d : Object.assign({}, d, { date: date })
    );

  /* ── text cleaning ───────────────────────────────────────── *
   * Old days sometimes pack the source URL and a whole follow-up
   * essay into why_it_matters behind a "**Quelle:** ..." marker.
   * Cut from that marker on (sources are shown separately), strip
   * markdown, collapse whitespace.                               */
  function cleanProse(text) {
    if (!text || typeof text !== "string") return "";
    let out = text;

    const markers = [/\*\*\s*Quelle\s*:?\s*\*\*/i, /\n\s*Quelle\s*:/i];
    for (const m of markers) {
      const idx = out.search(m);
      if (idx > -1) out = out.slice(0, idx);
    }

    out = out
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/`([^`]*)`/g, "$1")
      // Brand rule: no em or en dashes in site copy. A spaced dash is
      // prose punctuation (comma), a tight one a range (hyphen).
      .replace(/\s+[—–]\s+/g, ", ")
      .replace(/[—–]/g, "-")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\s*\n\s*\n\s*/g, "\n")
      .trim();

    return out;
  }

  const cleanSummary = (text) => cleanProse(text);

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url || "";
    }
  }

  // The feed names a source with "name"; some older days use "label".
  function sourceLabel(src) {
    if (!src) return "";
    if (typeof src === "string") return hostOf(src);
    const text = [src.name, src.label, src.title].find((v) => typeof v === "string" && v.trim());
    return text ? text.trim() : hostOf(src.url);
  }

  // Only web addresses reach href and src attributes.
  function safeUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim()) ? url.trim() : "";
  }

  function uniqueSources(sources) {
    const seen = new Set();
    const out = [];
    (Array.isArray(sources) ? sources : []).forEach(function (s) {
      if (typeof s === "string") s = { url: s };
      const url = s && safeUrl(s.url);
      if (!url || seen.has(url)) return;
      seen.add(url);
      out.push(s);
    });
    return out;
  }

  function confidenceLabel(level) {
    if (level === "high") return t("kinews_confidence_high", "high confidence");
    if (level === "low") return t("kinews_confidence_low", "low confidence");
    return t("kinews_confidence_medium", "medium confidence");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ── dates ───────────────────────────────────────────────── */
  function parseISO(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
  }

  const DATE_STYLES = {
    long: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
    date: { day: "numeric", month: "long", year: "numeric" },
    weekday: { weekday: "long" },
    short: { day: "2-digit", month: "2-digit", year: "numeric" },
    month: { month: "long", year: "numeric" },
    monthShort: { month: "short" },
    dayMonth: { day: "numeric", month: "long" },
  };

  function formatDate(iso, style) {
    const d = iso instanceof Date ? iso : parseISO(iso);
    if (!d) return typeof iso === "string" ? iso : "";
    try {
      const opts = Object.assign({ timeZone: "UTC" }, DATE_STYLES[style] || DATE_STYLES.long);
      return new Intl.DateTimeFormat(lang() === "en" ? "en-GB" : "de-DE", opts).format(d);
    } catch (e) {
      return typeof iso === "string" ? iso : "";
    }
  }

  function countLabel(n, oneKey, oneFallback, manyKey, manyFallback) {
    return n + " " + (n === 1 ? t(oneKey, oneFallback) : t(manyKey, manyFallback));
  }

  // "3 Meldungen aus 4 Quellen": the factual line for days without a take.
  function countLine(itemCount, sourceCount) {
    const items = countLabel(itemCount, "kinews_item_one", "update", "kinews_items_label", "updates");
    if (!sourceCount) return items;
    const sources = countLabel(sourceCount, "kinews_source_one", "source", "kinews_sources_label", "sources");
    return tf("kinews_count_line", "{items} from {sources} in this issue.", { items: items, sources: sources });
  }

  /* ── categories and moods ────────────────────────────────── */
  const CATEGORIES = {
    tools: { icon: "fa-screwdriver-wrench", fallback: "Tools" },
    rules: { icon: "fa-scale-balanced", fallback: "Rules and law" },
    study: { icon: "fa-chart-simple", fallback: "Studies and numbers" },
    models: { icon: "fa-layer-group", fallback: "Models and agents" },
    security: { icon: "fa-shield-halved", fallback: "Security" },
    practice: { icon: "fa-briefcase", fallback: "In practice" },
  };
  const CATEGORY_ORDER = ["tools", "models", "rules", "security", "study", "practice"];

  function categoryKey(value) {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(CATEGORIES, value) ? value : "";
  }

  // German prefers the feed's own label; English uses the site's table.
  function categoryLabel(key, feedLabel) {
    const known = categoryKey(key);
    if (lang() === "de" && feedLabel) return String(feedLabel);
    if (known) return t("kinews_cat_" + known, CATEGORIES[known].fallback);
    return feedLabel ? String(feedLabel) : "";
  }

  function categoryIcon(key) {
    const known = categoryKey(key);
    return known ? CATEGORIES[known].icon : "";
  }

  const MOODS = ["neutral", "happy", "curious", "amazed", "skeptical", "alert", "calm"];

  function normMood(mood) {
    return MOODS.indexOf(mood) > 0 ? mood : "neutral";
  }

  /* ── pictures ────────────────────────────────────────────── *
   * media() renders a cover inside a fixed-ratio frame. A missing
   * URL, or an image that fails to load (bindMedia), is replaced
   * by a small generated wave scene that differs per day, never
   * by a broken-image icon or an empty box.                      */
  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    let a = seed || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function wavePath(width, height, base, amp, halfLength, phase) {
    const start = -phase * halfLength * 2;
    let d = "M " + start.toFixed(1) + " " + base.toFixed(1);
    d += " Q " + (start + halfLength / 2).toFixed(1) + " " + (base - amp * 2).toFixed(1) + " " +
      (start + halfLength).toFixed(1) + " " + base.toFixed(1);
    let x = start + halfLength;
    while (x < width) {
      x += halfLength;
      d += " T " + x.toFixed(1) + " " + base.toFixed(1);
    }
    return d + " V " + height + " H " + start.toFixed(1) + " Z";
  }

  function placeholder(seed) {
    const rnd = seededRandom(hashString(String(seed || "kiflowstate")));
    const W = 800;
    const H = 450;
    const sunX = 150 + rnd() * 500;
    const sunY = 120 + rnd() * 70;
    const sunR = 44 + rnd() * 30;
    const back = wavePath(W, H, 250 + rnd() * 30, 20 + rnd() * 14, 230 + rnd() * 90, rnd());
    const mid = wavePath(W, H, 315 + rnd() * 24, 16 + rnd() * 12, 170 + rnd() * 80, rnd());
    const front = wavePath(W, H, 380 + rnd() * 20, 12 + rnd() * 10, 200 + rnd() * 100, rnd());
    return (
      '<svg class="ki-ph" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" ' +
      'aria-hidden="true" focusable="false">' +
      '<rect class="ki-ph-sky" width="' + W + '" height="' + H + '"/>' +
      '<circle class="ki-ph-sun" cx="' + sunX.toFixed(0) + '" cy="' + sunY.toFixed(0) + '" r="' + sunR.toFixed(0) + '"/>' +
      '<path class="ki-ph-w1" d="' + back + '"/>' +
      '<path class="ki-ph-w2" d="' + mid + '"/>' +
      '<path class="ki-ph-w3" d="' + front + '"/>' +
      "</svg>"
    );
  }

  function media(url, opts) {
    opts = opts || {};
    const seed = opts.seed || url || "kiflowstate";
    const cls = "ki-media" + (opts.className ? " " + opts.className : "");
    const src = safeUrl(url);
    // "span" where a figure is not allowed (inside buttons and links).
    const tag = opts.tag === "span" ? "span" : "figure";
    if (!src) {
      return (
        "<" + tag + ' class="' + cls + ' is-placeholder" data-seed="' + esc(seed) + '">' +
        placeholder(seed) + "</" + tag + ">"
      );
    }
    return (
      "<" + tag + ' class="' + cls + '" data-seed="' + esc(seed) + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(opts.alt || "") + '"' +
      (opts.altLang ? ' lang="' + esc(opts.altLang) + '"' : "") +
      ' width="' + (opts.width || 800) + '" height="' + (opts.height || 450) + '"' +
      ' loading="' + (opts.eager ? "eager" : "lazy") + '" decoding="async" draggable="false">' +
      "</" + tag + ">"
    );
  }

  // Error events do not bubble, so listen in the capture phase.
  function bindMedia(root) {
    if (!root || root.dataset.kiMediaBound) return;
    root.dataset.kiMediaBound = "1";
    root.addEventListener(
      "error",
      function (event) {
        const img = event.target;
        if (!img || img.tagName !== "IMG") return;
        const frame = img.closest(".ki-media");
        if (!frame) return;
        frame.classList.add("is-placeholder");
        frame.innerHTML = placeholder(frame.getAttribute("data-seed"));
      },
      true
    );
  }

  /* ── the ball ────────────────────────────────────────────── *
   * The KIFlowstate mascot as inline SVG, built from the numbers
   * of the studio rig (library/mascot-ball): ball radius 50, the
   * face is the 100 unit face box at 0.6 scale, shifted 2 down,
   * eyes at x -15 / +15, y -5, rx 6.7, ry 9.3.
   * Expressions are CSS (data-mood) plus a morphing mouth path.
   * Life: breathing, blinking and floating are CSS animations,
   * the eyes follow the pointer through one shared listener.
   * Under prefers-reduced-motion the ball is a still picture.    */
  const INK = "#0e1a33";
  const MOUTHS = {
    neutral: "M -8.5 11 Q 0 16 8.5 11 Q 0 19.5 -8.5 11 Z",
    happy: "M -14.5 8.5 Q 0 11.5 14.5 8.5 Q 0 33 -14.5 8.5 Z",
    curious: "M -5 12.5 Q 0 6 5 12.5 Q 0 21 -5 12.5 Z",
    amazed: "M -6.5 13 Q 0 3.5 6.5 13 Q 0 27 -6.5 13 Z",
    skeptical: "M -9 14.5 Q 0 13.6 9 11.6 Q 0 14.6 -9 14.5 Z",
    alert: "M -4.5 13.5 Q 0 11 4.5 13.5 Q 0 17.5 -4.5 13.5 Z",
    calm: "M -7.5 12 Q 0 16 7.5 12 Q 0 17.6 -7.5 12 Z",
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ballUid = 0;

  function ball(opts) {
    opts = opts || {};
    const mood = normMood(opts.mood);
    const id = "kiball" + ++ballUid;
    const eye = function (side, x) {
      return (
        '<g class="ki-ball-lid"><g class="ki-ball-eye ' + side + '">' +
        '<ellipse cx="' + x + '" cy="-5" rx="6.7" ry="9.3" fill="' + INK + '"/>' +
        '<circle cx="' + (x + 2.4) + '" cy="-8.8" r="2.9" fill="#fff"/>' +
        '<circle cx="' + (x - 2.3) + '" cy="-0.8" r="1.35" fill="#fff" opacity=".75"/>' +
        "</g></g>"
      );
    };
    return (
      '<svg class="ki-ball' + (opts.className ? " " + esc(opts.className) : "") + '" data-mood="' + mood + '"' +
      ' viewBox="-54 -54 108 ' + (opts.pool === false ? 108 : 114) + '" aria-hidden="true" focusable="false"' +
      ' style="--ki-ball-delay:-' + ((ballUid * 1.37) % 5).toFixed(2) + 's">' +
      "<defs>" +
      '<radialGradient id="' + id + 'b" gradientUnits="userSpaceOnUse" cx="-15" cy="-21" r="96.3">' +
      '<stop offset="0" stop-color="#e4ecff"/><stop offset=".08" stop-color="#a9c4ff"/>' +
      '<stop offset=".23" stop-color="#6f9bff"/><stop offset=".42" stop-color="#4479f5"/>' +
      '<stop offset=".58" stop-color="#3369f2"/><stop offset=".77" stop-color="#2a58d6"/>' +
      '<stop offset="1" stop-color="#1d3f9e"/></radialGradient>' +
      '<radialGradient id="' + id + 's" gradientUnits="userSpaceOnUse" cx="-7" cy="-10" r="60">' +
      '<stop offset=".6" stop-color="#08143a" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#08143a" stop-opacity=".5"/></radialGradient>' +
      '<radialGradient id="' + id + 'r" gradientUnits="userSpaceOnUse" cx="-2.5" cy="-3.5" r="53">' +
      '<stop offset=".9" stop-color="#a5c6ff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#a5c6ff" stop-opacity=".45"/></radialGradient>' +
      '<radialGradient id="' + id + 'h"><stop offset="0" stop-color="#fff" stop-opacity=".9"/>' +
      '<stop offset=".45" stop-color="#fff" stop-opacity=".35"/>' +
      '<stop offset=".72" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + 'c"><stop offset="0" stop-color="#ffb6d3" stop-opacity=".85"/>' +
      '<stop offset=".6" stop-color="#ff9fc6" stop-opacity=".35"/>' +
      '<stop offset="1" stop-color="#ff9fc6" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="' + id + 'k"><circle r="50"/></clipPath>' +
      "</defs>" +
      (opts.pool === false ? "" : '<ellipse class="ki-ball-pool" cx="0" cy="54" rx="30" ry="4.5"/>') +
      '<g class="ki-ball-float"><g class="ki-ball-jump"><g class="ki-ball-squash"><g class="ki-ball-sway">' +
      '<g class="ki-ball-breath"><g class="ki-ball-lean">' +
      '<circle r="50" fill="url(#' + id + 'b)"/>' +
      '<g clip-path="url(#' + id + 'k)">' +
      '<circle r="50" fill="url(#' + id + 's)"/><circle r="50" fill="url(#' + id + 'r)"/>' +
      '<ellipse cx="-14" cy="-28" rx="19" ry="12" transform="rotate(-32 -14 -28)" fill="url(#' + id + 'h)"/>' +
      '<ellipse cx="-18.5" cy="-29.5" rx="4.5" ry="3.5" fill="#fff" opacity=".95"/>' +
      "</g>" +
      '<g transform="translate(0 2) scale(.6)">' +
      '<ellipse class="ki-ball-cheek" cx="-25" cy="8.5" rx="8.5" ry="5.5" fill="url(#' + id + 'c)"/>' +
      '<ellipse class="ki-ball-cheek" cx="25" cy="8.5" rx="8.5" ry="5.5" fill="url(#' + id + 'c)"/>' +
      '<g class="ki-ball-gaze">' + eye("l", -15) + eye("r", 15) + "</g>" +
      '<path class="ki-ball-mouth" d="' + MOUTHS[mood] + '" fill="' + INK + '" stroke="' + INK + '"' +
      ' stroke-width="3.2" stroke-linejoin="round"/>' +
      '<ellipse class="ki-ball-tongue" cx="0" cy="16.6" rx="5.6" ry="2.7" fill="#ff8fb5"/>' +
      "</g>" +
      "</g></g></g></g></g></g>" +
      "</svg>"
    );
  }

  function pathNumbers(d) {
    return (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  }

  function buildMouth(n) {
    const r = (v) => Math.round(v * 100) / 100;
    return (
      "M " + r(n[0]) + " " + r(n[1]) + " Q " + r(n[2]) + " " + r(n[3]) + " " + r(n[4]) + " " + r(n[5]) +
      " Q " + r(n[6]) + " " + r(n[7]) + " " + r(n[8]) + " " + r(n[9]) + " Z"
    );
  }

  const mouthTweens = new WeakMap();

  function setBallMood(svg, mood) {
    if (!svg) return;
    const next = normMood(mood);
    const mouth = svg.querySelector(".ki-ball-mouth");
    svg.setAttribute("data-mood", next);
    if (!mouth) return;
    const target = MOUTHS[next];
    const running = mouthTweens.get(mouth);
    if (running) cancelAnimationFrame(running);
    if (reducedMotion.matches || mouth.getAttribute("d") === target) {
      mouth.setAttribute("d", target);
      return;
    }
    const from = pathNumbers(mouth.getAttribute("d") || target);
    const to = pathNumbers(target);
    if (from.length !== to.length) {
      mouth.setAttribute("d", target);
      return;
    }
    const start = performance.now();
    const duration = 320;
    const step = function (now) {
      const p = Math.min(1, (now - start) / duration);
      const k = 1 - Math.pow(1 - p, 3); // ease out
      mouth.setAttribute("d", buildMouth(from.map((v, i) => v + (to[i] - v) * k)));
      if (p < 1) mouthTweens.set(mouth, requestAnimationFrame(step));
      else mouth.setAttribute("d", target);
    };
    mouthTweens.set(mouth, requestAnimationFrame(step));
  }

  /* eyes: pointer following, quiet glances when nothing moves */
  const GLANCES = [[2.6, -1.2], [-2.8, 0.6], [0.8, 1.5], [0, 0], [-1.6, -1.6], [3, 0.8], [0, 0], [-2.4, -0.4]];
  const life = { started: false, x: 0, y: 0, lastMove: 0, frame: 0, glance: 0 };
  const lookHolds = new WeakMap();

  function setGaze(svg, gx, gy) {
    const gaze = svg.querySelector(".ki-ball-gaze");
    if (gaze) gaze.style.transform = "translate(" + gx.toFixed(2) + "px," + gy.toFixed(2) + "px)";
  }

  function gazeTowards(svg, clientX, clientY) {
    const box = svg.getBoundingClientRect();
    if (!box.width) return;
    const dx = clientX - (box.left + box.width / 2);
    const dy = clientY - (box.top + box.height * 0.47);
    const dist = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, dist / Math.max(140, box.width * 2.2));
    setGaze(svg, (dx / dist) * 4.6 * reach, (dy / dist) * 3.6 * reach);
  }

  function liveBalls() {
    return document.querySelectorAll("svg.ki-ball");
  }

  function held(svg) {
    return (lookHolds.get(svg) || 0) > performance.now();
  }

  function startLife() {
    if (life.started) return;
    life.started = true;
    window.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType === "touch") return;
        life.x = event.clientX;
        life.y = event.clientY;
        life.lastMove = performance.now();
        if (life.frame || reducedMotion.matches) return;
        life.frame = requestAnimationFrame(function () {
          life.frame = 0;
          liveBalls().forEach(function (svg) {
            if (!held(svg)) gazeTowards(svg, life.x, life.y);
          });
        });
      },
      { passive: true }
    );
    window.setInterval(function () {
      if (reducedMotion.matches || document.hidden) return;
      if (performance.now() - life.lastMove < 2600) return;
      life.glance = (life.glance + 1) % GLANCES.length;
      liveBalls().forEach(function (svg, i) {
        if (held(svg)) return;
        const g = GLANCES[(life.glance + i * 3) % GLANCES.length];
        setGaze(svg, g[0], g[1]);
      });
    }, 2300);
  }

  // Hold the eyes on a point of the page for a moment (archive cells).
  function ballLookAt(svg, clientX, clientY, holdMs) {
    if (!svg || reducedMotion.matches) return;
    lookHolds.set(svg, performance.now() + (holdMs || 900));
    gazeTowards(svg, clientX, clientY);
  }

  // A small reaction: ride up like on a swell and glance in a direction.
  function ballReact(svg, direction) {
    if (!svg || reducedMotion.matches) return;
    svg.classList.remove("is-hop");
    void svg.getBoundingClientRect(); // restart the animation
    svg.classList.add("is-hop");
    window.setTimeout(function () {
      svg.classList.remove("is-hop");
    }, 1100);
    if (direction) {
      lookHolds.set(svg, performance.now() + 950);
      setGaze(svg, direction < 0 ? -4.4 : 4.4, -0.6);
    }
  }

  // Re-render hook: fires after the DE/EN switch has been applied.
  function onLangChange(cb) {
    ["lang-de", "lang-en"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", () => setTimeout(cb, 0));
    });
  }

  return {
    FEED_BASE: BASES[0],
    FALLBACK_BASE: DEV ? null : FALLBACK_BASE,
    DEV: DEV,
    lang,
    t,
    tf,
    getIndex,
    getLatest,
    getDay,
    isFresh,
    cleanProse,
    cleanSummary,
    sourceLabel,
    hostOf,
    safeUrl,
    uniqueSources,
    confidenceLabel,
    esc,
    parseISO,
    formatDate,
    countLabel,
    countLine,
    CATEGORY_ORDER,
    categoryKey,
    categoryLabel,
    categoryIcon,
    normMood,
    media,
    bindMedia,
    placeholder,
    ball,
    setBallMood,
    ballLookAt,
    ballReact,
    startLife,
    reducedMotion,
    onLangChange,
  };
})();
