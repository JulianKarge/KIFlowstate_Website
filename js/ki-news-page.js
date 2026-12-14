/* ============================================================
 * KIFlowstate – KI-News page
 * ------------------------------------------------------------
 *  Each day is a small issue:
 *    masthead   issue number, older / newer, jump to the archive
 *    cover      the day's picture, date, dek, the ball's take
 *               ("Kurz gesagt") and the number of the day
 *    stories    one lead story and supporting ones, laid out in
 *               one of three ways depending on the issue number
 *    archive    month calendar with cover thumbnails and a
 *               topic filter, built from index.json
 *
 *  Deep links: ki-news.html#YYYY-MM-DD opens that day, and the
 *  hash follows the reader. Arrow keys left / right move between
 *  issues. Everything beyond title, text and sources is optional
 *  in the feed and degrades quietly.
 * ============================================================ */

(function () {
  "use strict";
  if (typeof KINews === "undefined") return;

  const issueEl = document.getElementById("ki-issue");
  const archiveEl = document.getElementById("ki-archive");
  const statusEl = document.getElementById("ki-status");
  const langNoteEl = document.getElementById("ki-lang-note");
  if (!issueEl || !archiveEl) return;

  const K = KINews;
  const t = K.t;
  const tf = K.tf;
  const esc = K.esc;

  let days = []; // index entries, oldest first, each with .issueNo
  const byDate = {};
  const dayCache = {};
  let activeDate = null;
  let viewMonth = null; // "YYYY-MM" shown in the calendar
  let filter = ""; // category key, "" = all
  let previewDate = null; // day shown in the archive preview
  let requestToken = 0;

  K.bindMedia(issueEl);
  K.bindMedia(archiveEl);
  K.startLife();

  /* ── small helpers ───────────────────────────────────────── */
  const icon = (name) => '<i class="fas ' + name + '" aria-hidden="true"></i>';

  function indexOf(date) {
    const entry = byDate[date];
    return entry ? days.indexOf(entry) : -1;
  }

  function neighbour(date, step) {
    const i = indexOf(date);
    if (i < 0) return null;
    return days[i + step] || null;
  }

  function issueNo(entry, day) {
    if (day && Number.isFinite(day.issue)) return day.issue;
    return entry ? entry.issueNo : null;
  }

  function issueLabel(no) {
    return no ? t("kinews_issue", "Issue") + " " + no : "";
  }

  function longDate(date) {
    return K.formatDate(date, "long");
  }

  function prefersReducedMotion() {
    return K.reducedMotion.matches;
  }

  function announce(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function hashDate() {
    let raw = window.location.hash.replace(/^#/, "");
    try {
      raw = decodeURIComponent(raw);
    } catch (e) {}
    return /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "";
  }

  function updateLangNote() {
    if (!langNoteEl) return;
    const note = t("kinews_lang_note", "");
    langNoteEl.hidden = !note;
    langNoteEl.textContent = note;
  }

  /* ── states: loading, empty, error ───────────────────────── */
  function stateBlock(mood, title, text, action) {
    return (
      '<div class="ki-state">' +
      '<div class="ki-state-ball">' + K.ball({ mood: mood }) + "</div>" +
      '<div class="ki-state-text">' +
      (title ? '<h2 class="ki-state-title">' + esc(title) + "</h2>" : "") +
      "<p>" + esc(text) + "</p>" +
      (action || "") +
      "</div></div>"
    );
  }

  function showLoading() {
    issueEl.setAttribute("aria-busy", "true");
    issueEl.innerHTML = stateBlock("curious", "", t("kinews_loading", "Loading news…"));
  }

  function showEmpty() {
    issueEl.removeAttribute("aria-busy");
    issueEl.innerHTML = stateBlock("calm", "", t("kinews_empty", "No news available yet."));
    archiveEl.hidden = true;
  }

  function showError(retryDate) {
    issueEl.removeAttribute("aria-busy");
    issueEl.classList.remove("is-switching");
    issueEl.innerHTML = stateBlock(
      "skeptical",
      t("kinews_error_title", "News not reachable right now"),
      t("kinews_error_text", "The news feed is currently unavailable. Please check back shortly."),
      '<button type="button" class="ki-btn" data-action="retry"' +
        (retryDate ? ' data-date="' + esc(retryDate) + '"' : "") +
        ">" + icon("fa-rotate-right") + "<span>" + esc(t("kinews_retry", "Try again")) + "</span></button>"
    );
    announce(t("kinews_error_title", "News not reachable right now"));
  }

  /* ── story ───────────────────────────────────────────────── */
  function chip(key, feedLabel) {
    const label = K.categoryLabel(key, feedLabel);
    if (!label) return "";
    const ic = K.categoryIcon(key);
    return (
      '<span class="ki-chip">' + (ic ? icon(ic) : "") + "<span>" + esc(label) + "</span></span>"
    );
  }

  function sourcesLine(item) {
    const list = K.uniqueSources(item.sources && item.sources.length ? item.sources : [item.source]);
    if (!list.length) return "";
    const label = list.length > 1 ? t("kinews_sources", "Sources") : t("kinews_source", "Source");
    return (
      '<p class="ki-story-sources"><span class="ki-story-sources-label">' + esc(label) + "</span>" +
      list
        .map(function (s) {
          return (
            '<a class="ki-source" href="' + esc(K.safeUrl(s.url)) + '" target="_blank" rel="noopener noreferrer">' +
            "<span>" + esc(K.sourceLabel(s)) + "</span>" + icon("fa-arrow-up-right-from-square") + "</a>"
          );
        })
        .join("") +
      "</p>"
    );
  }

  function tagList(tags) {
    if (!Array.isArray(tags) || !tags.length) return "";
    return (
      '<ul class="ki-tags" lang="de">' +
      tags
        .slice(0, 6)
        .map((tag) => "<li>#" + esc(String(tag).replace(/\s+/g, " ")) + "</li>")
        .join("") +
      "</ul>"
    );
  }

  // Three ways to lay out a day, so neighbouring issues do not share a skeleton:
  //   0  lead with the picture on the left, then a grid of cards
  //   1  lead with the picture on the right, then wide rows on alternating sides
  //   2  lead in a wide column that stays in view, two stories beside it, then cards
  // A card that would sit alone in the last grid row becomes a wide row.
  function layoutClass(variant, i, n) {
    if (i === 0) {
      if (variant === 2 && n > 1) return " ki-story--lead ki-story--stack";
      return " ki-story--lead" + (variant === 1 ? " ki-story--flip" : "");
    }
    if (variant === 1) return " ki-story--row" + (i % 2 ? "" : " ki-story--flip");
    if (variant === 2) {
      if (i <= 2) return " ki-story--side";
      return (n - 3) % 2 === 1 && i === n - 1 ? " ki-story--row" : "";
    }
    return (n - 1) % 2 === 1 && i === n - 1 ? " ki-story--row" : "";
  }

  function story(item, i, date, layout) {
    const title = K.cleanProse(item.title || "");
    let summary = K.cleanProse(item.summary || "");
    // Old days sometimes repeat the title as the summary.
    if (summary && summary.replace(/\W+/g, "").toLowerCase() === title.replace(/\W+/g, "").toLowerCase()) {
      summary = "";
    }
    const why = K.cleanProse(item.why_it_matters || "");
    const meta = [];
    const published = K.parseISO(item.published);
    if (published) {
      meta.push(
        '<span class="ki-story-date" title="' + esc(t("kinews_published_hint", "Publication date of the main source")) + '">' +
          icon("fa-calendar-day") +
          esc(tf("kinews_published", "Source dated {date}", { date: K.formatDate(item.published, "short") })) +
          "</span>"
      );
    }
    if (item.confidence === "high" || item.confidence === "medium") {
      meta.push('<span class="ki-story-conf">' + esc(K.confidenceLabel(item.confidence)) + "</span>");
    }
    const headingId = "ki-story-" + (i + 1);

    return (
      '<article class="ki-story' + layout + '" aria-labelledby="' + headingId + '"' +
      ' style="--ki-i:' + i + '">' +
      K.media(item.image, { seed: date + "-" + (i + 1), className: "ki-story-media", alt: "" }) +
      '<div class="ki-story-head">' +
      chip(item.category, item.category_label) +
      '<h3 class="ki-story-title" id="' + headingId + '" lang="de">' + esc(title) + "</h3>" +
      (summary ? '<p class="ki-story-summary" lang="de">' + esc(summary) + "</p>" : "") +
      "</div>" +
      (why
        ? '<div class="ki-why"><p class="ki-why-label">' + esc(t("kinews_why", "Why it matters")) + "</p>" +
          '<p class="ki-why-text" lang="de">' + esc(why) + "</p></div>"
        : "") +
      '<div class="ki-story-foot">' +
      (meta.length ? '<p class="ki-story-meta">' + meta.join("") + "</p>" : "") +
      sourcesLine(item) +
      tagList(item.tags) +
      "</div>" +
      "</article>"
    );
  }

  /* ── issue: masthead, cover, stories, pager ──────────────── */
  function navButton(step, target) {
    const older = step < 0;
    const word = older ? t("kinews_older", "Older") : t("kinews_newer", "Newer");
    const label = target
      ? (older ? t("kinews_older_issue", "Older issue") : t("kinews_newer_issue", "Newer issue")) +
        ": " + longDate(target.date)
      : word;
    return (
      '<button type="button" class="ki-nav-btn" data-step="' + step + '"' +
      (target ? "" : " disabled") +
      ' aria-label="' + esc(label) + '" aria-keyshortcuts="' + (older ? "ArrowLeft" : "ArrowRight") + '">' +
      (older ? icon("fa-arrow-left") : "") +
      '<span class="ki-nav-word">' + esc(word) + "</span>" +
      (older ? "" : icon("fa-arrow-right")) +
      "</button>"
    );
  }

  function masthead(entry, day) {
    const no = issueNo(entry, day);
    const date = day.date;
    const backfilled = day.backfilled === true || (entry && entry.backfilled === true);
    return (
      '<header class="ki-mast">' +
      '<p class="ki-mast-id">' +
      (no
        ? '<span class="ki-mast-label">' + esc(t("kinews_issue", "Issue")) + "</span>" +
          '<span class="ki-mast-num">' + esc(no) + "</span>"
        : '<span class="ki-mast-label">' + esc(t("kinews_eyebrow", "Daily AI News")) + "</span>") +
      "</p>" +
      (backfilled
        ? '<span class="ki-backfilled">' +
          '<button type="button" class="ki-backfilled-btn" aria-describedby="ki-backfilled-tip">' +
          icon("fa-clock-rotate-left") + "<span>" + esc(t("kinews_backfilled", "Added later")) + "</span></button>" +
          '<span class="ki-tip" role="tooltip" id="ki-backfilled-tip">' +
          esc(t("kinews_backfilled_hint", "This issue was written later, from sources published that day.")) +
          "</span></span>"
        : "") +
      '<nav class="ki-mast-nav" aria-label="' + esc(t("kinews_nav_label", "Browse issues")) + '">' +
      navButton(-1, neighbour(date, -1)) +
      navButton(1, neighbour(date, 1)) +
      '<button type="button" class="ki-nav-btn ki-nav-btn--archive" data-action="archive">' +
      icon("fa-calendar-days") + '<span class="ki-nav-word">' + esc(t("kinews_archive", "Archive")) + "</span></button>" +
      "</nav>" +
      "</header>"
    );
  }

  function water() {
    // Two wave layers; the front one overlaps the ball so it sits in the water.
    // Each SVG is twice as wide as the cover and drifts by half its width, so
    // the wave lengths (200 and 300 units) have to divide 600 for a seamless loop.
    const wave = function (base, lift, half) {
      let d = "M0 " + base + " Q " + half / 2 + " " + (base - lift) + " " + half + " " + base;
      for (let x = half * 2; x <= 1200; x += half) d += " T " + x + " " + base;
      return d + " V 64 H 0 Z";
    };
    const layer = (cls, d) =>
      '<svg class="ki-water ' + cls + '" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<path d="' + d + '"/></svg>';
    return { back: layer("ki-water--back", wave(26, 22, 100)), front: layer("ki-water--front", wave(38, 20, 150)) };
  }

  function cover(entry, day, startMood) {
    const date = day.date;
    const items = day.items || [];
    const dek = K.cleanSummary(day.dek || day.summary || "");
    const take = typeof day.ball_take === "string" ? K.cleanProse(day.ball_take) : "";
    const sourceCount = K.uniqueSources(day.sources).length || day.source_count || 0;
    const fact = day.fact && day.fact.value != null && day.fact.label ? day.fact : null;
    const image = (day.hero && day.hero.image) || (entry && entry.image) || "";
    const alt = (day.hero && day.hero.image_alt) || "";
    const w = water();

    const metaBits = [];
    if (take) {
      metaBits.push(K.countLabel(items.length, "kinews_item_one", "update", "kinews_items_label", "updates"));
      if (sourceCount) {
        metaBits.push(K.countLabel(sourceCount, "kinews_source_one", "source", "kinews_sources_label", "sources"));
      }
    }

    return (
      '<section class="ki-cover" aria-labelledby="ki-cover-title">' +
      K.media(image, {
        seed: date,
        className: "ki-cover-media",
        alt: alt || tf("kinews_cover_alt", "Cover of the issue from {date}", { date: longDate(date) }),
        altLang: alt ? "de" : "",
        width: 1200,
        height: 630,
        eager: true,
      }) +
      '<div class="ki-cover-text">' +
      '<p class="ki-cover-weekday">' + esc(K.formatDate(date, "weekday")) + "</p>" +
      '<h2 class="ki-cover-date" id="ki-cover-title" tabindex="-1">' + esc(K.formatDate(date, "date")) + "</h2>" +
      (dek ? '<p class="ki-cover-dek" lang="de">' + esc(dek) + "</p>" : "") +
      (metaBits.length ? '<p class="ki-cover-meta">' + esc(metaBits.join(" · ")) + "</p>" : "") +
      "</div>" +
      '<div class="ki-voice' + (fact ? " has-fact" : "") + '">' +
      w.back +
      '<div class="ki-voice-ball">' + K.ball({ mood: startMood, pool: false }) + "</div>" +
      '<div class="ki-bubble">' +
      (take
        ? '<p class="ki-bubble-label">' + esc(t("kinews_take_label", "In short")) + "</p>" +
          '<p class="ki-bubble-text" lang="de">' + esc(take) + "</p>"
        : '<p class="ki-bubble-text">' + esc(K.countLine(items.length, sourceCount)) + "</p>") +
      "</div>" +
      (fact
        ? '<div class="ki-fact"><p class="ki-fact-label">' + esc(t("kinews_fact_label", "Number of the day")) + "</p>" +
          '<p class="ki-fact-value" lang="de">' + esc(fact.value) + "</p>" +
          '<p class="ki-fact-text" lang="de">' + esc(K.cleanProse(String(fact.label))) + "</p></div>"
        : "") +
      w.front +
      "</div>" +
      "</section>"
    );
  }

  function pagerCard(step, target) {
    if (!target) return '<span class="ki-pager-gap" aria-hidden="true"></span>';
    const older = step < 0;
    const no = target.issueNo;
    return (
      '<button type="button" class="ki-pager-card' + (older ? "" : " ki-pager-card--newer") + '" data-goto="' + esc(target.date) + '">' +
      K.media(target.image, { seed: target.date, className: "ki-pager-thumb", alt: "", tag: "span", width: 240, height: 126 }) +
      '<span class="ki-pager-text">' +
      '<span class="ki-pager-label">' +
      (older ? icon("fa-arrow-left") : "") +
      esc(older ? t("kinews_older_issue", "Older issue") : t("kinews_newer_issue", "Newer issue")) +
      (older ? "" : icon("fa-arrow-right")) +
      "</span>" +
      '<span class="ki-pager-date">' + esc(longDate(target.date)) + "</span>" +
      (no ? '<span class="ki-pager-issue">' + esc(issueLabel(no)) + "</span>" : "") +
      "</span></button>"
    );
  }

  function renderIssue(day, direction) {
    const entry = byDate[day.date] || null;
    const no = issueNo(entry, day);
    const seedNo = no || Math.floor((K.parseISO(day.date) || new Date(0)).getTime() / 86400000);
    const variant = ((seedNo % 3) + 3) % 3;
    const mood = K.normMood(day.mood || (entry && entry.mood));
    const items = Array.isArray(day.items) ? day.items : [];

    // The ball keeps its face across the swap and then changes expression.
    const oldBall = issueEl.querySelector(".ki-voice-ball .ki-ball");
    const startMood = oldBall ? oldBall.getAttribute("data-mood") : mood;
    const focused = document.activeElement && issueEl.contains(document.activeElement) ? document.activeElement : null;
    const focusStep = focused ? focused.getAttribute("data-step") : null;

    issueEl.className =
      "ki-issue ki-issue--v" + variant + " ki-issue--mood-" + mood + (seedNo % 2 ? " ki-issue--flip" : "") +
      // No story pictures at all (older issues): the placeholder bands stay slim.
      ((day.items || []).some((it) => it && K.safeUrl(it.image)) ? "" : " ki-issue--plain");
    issueEl.removeAttribute("aria-busy");
    issueEl.setAttribute("data-date", day.date);
    issueEl.innerHTML =
      '<div class="ki-front">' + masthead(entry, day) + cover(entry, day, startMood) + "</div>" +
      (items.length
        ? '<div class="ki-stories">' + items.map((item, i) => story(item, i, day.date, layoutClass(variant, i, items.length))).join("") + "</div>"
        : "") +
      '<nav class="ki-pager" aria-label="' + esc(t("kinews_nav_label", "Browse issues")) + '">' +
      pagerCard(-1, neighbour(day.date, -1)) +
      pagerCard(1, neighbour(day.date, 1)) +
      "</nav>";

    if (!prefersReducedMotion() && direction !== undefined) {
      issueEl.classList.add("is-entering");
      window.setTimeout(() => issueEl.classList.remove("is-entering"), 900);
    }

    const ball = issueEl.querySelector(".ki-voice-ball .ki-ball");
    if (ball) {
      requestAnimationFrame(function () {
        K.setBallMood(ball, mood);
        if (direction !== undefined) K.ballReact(ball, direction);
      });
    }

    if (focusStep) {
      const again = issueEl.querySelector('.ki-nav-btn[data-step="' + focusStep + '"]:not([disabled])') ||
        issueEl.querySelector(".ki-nav-btn:not([disabled])");
      if (again) again.focus({ preventScroll: true });
    }

    announce((no ? issueLabel(no) + ", " : "") + longDate(day.date));
  }

  /* ── archive ─────────────────────────────────────────────── */
  function monthsDesc() {
    const seen = {};
    const list = [];
    for (let i = days.length - 1; i >= 0; i--) {
      const m = days[i].date.slice(0, 7);
      if (!seen[m]) {
        seen[m] = { key: m, total: 0, match: 0 };
        list.push(seen[m]);
      }
      seen[m].total++;
      if (matches(days[i])) seen[m].match++;
    }
    return list;
  }

  function matches(entry) {
    if (!filter) return true;
    return Array.isArray(entry.categories) && entry.categories.indexOf(filter) > -1;
  }

  function availableCategories() {
    const found = {};
    days.forEach(function (entry) {
      (entry.categories || []).forEach(function (c) {
        if (K.categoryKey(c)) found[c] = true;
      });
    });
    return K.CATEGORY_ORDER.filter((c) => found[c]);
  }

  function weekdayHeads() {
    // 2024-01-01 was a Monday.
    const out = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(Date.UTC(2024, 0, 1 + i, 12));
      let short = "";
      let long = "";
      try {
        const loc = K.lang() === "en" ? "en-GB" : "de-DE";
        short = new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" }).format(d).replace(/\.$/, "");
        long = new Intl.DateTimeFormat(loc, { weekday: "long", timeZone: "UTC" }).format(d);
      } catch (e) {}
      out.push('<span class="ki-cal-wd"><abbr title="' + esc(long) + '">' + esc(short) + "</abbr></span>");
    }
    return out.join("");
  }

  function calendarCells(month) {
    const year = +month.slice(0, 4);
    const mon = +month.slice(5, 7) - 1;
    const first = new Date(Date.UTC(year, mon, 1, 12));
    const lead = (first.getUTCDay() + 6) % 7; // Monday first
    const count = new Date(Date.UTC(year, mon + 1, 0, 12)).getUTCDate();
    let html = "";
    for (let i = 0; i < lead; i++) html += '<span class="ki-cal-cell ki-cal-cell--pad" aria-hidden="true"></span>';
    let tabStop = "";
    const inMonth = days.filter((e) => e.date.slice(0, 7) === month);
    if (inMonth.length) {
      tabStop = (inMonth.find((e) => e.date === activeDate) || inMonth[inMonth.length - 1]).date;
    }
    for (let d = 1; d <= count; d++) {
      const date = month + "-" + (d < 10 ? "0" + d : d);
      const entry = byDate[date];
      if (!entry) {
        html += '<span class="ki-cal-cell ki-cal-cell--empty"><span class="ki-cal-num">' + d + "</span></span>";
        continue;
      }
      const selected = date === activeDate;
      const label =
        (entry.issueNo ? issueLabel(entry.issueNo) + ", " : "") + longDate(date) +
        (entry.item_count ? ", " + K.countLabel(entry.item_count, "kinews_item_one", "update", "kinews_items_label", "updates") : "");
      html +=
        '<button type="button" class="ki-cal-cell ki-cal-day' +
        (selected ? " is-selected" : "") + (matches(entry) ? "" : " is-dim") + '"' +
        ' data-date="' + date + '" tabindex="' + (date === tabStop ? "0" : "-1") + '"' +
        (selected ? ' aria-current="date"' : "") +
        ' aria-label="' + esc(label) + '">' +
        K.media(entry.image, { seed: date, className: "ki-cal-thumb", alt: "", tag: "span", width: 240, height: 126 }) +
        '<span class="ki-cal-num">' + d + "</span>" +
        "</button>";
    }
    return html;
  }

  function previewHTML(entry) {
    if (!entry) return "";
    const text = K.cleanProse(entry.ball_take || entry.dek || "");
    return (
      '<p class="ki-preview-head">' +
      (entry.issueNo ? '<span class="ki-preview-issue">' + esc(issueLabel(entry.issueNo)) + "</span>" : "") +
      '<span class="ki-preview-date">' + esc(longDate(entry.date)) + "</span>" +
      (entry.backfilled === true ? '<span class="ki-preview-note">' + esc(t("kinews_backfilled", "Added later")) + "</span>" : "") +
      "</p>" +
      (text ? '<p class="ki-preview-text" lang="de">' + esc(text) + "</p>" : "")
    );
  }

  function renderArchive() {
    if (!days.length) {
      archiveEl.hidden = true;
      return;
    }
    archiveEl.hidden = false;
    const months = monthsDesc();
    if (!viewMonth || !months.some((m) => m.key === viewMonth)) {
      viewMonth = (activeDate || days[days.length - 1].date).slice(0, 7);
    }
    const pos = months.findIndex((m) => m.key === viewMonth);
    const olderMonth = months[pos + 1];
    const newerMonth = months[pos - 1];
    const cats = availableCategories();
    if (filter && cats.indexOf(filter) < 0) filter = "";

    const hadFocus = archiveEl.contains(document.activeElement) ? document.activeElement : null;
    const focusKey = hadFocus
      ? hadFocus.getAttribute("data-date") || hadFocus.getAttribute("data-month") ||
        (hadFocus.hasAttribute("data-filter") ? "filter:" + hadFocus.getAttribute("data-filter") : "") ||
        (hadFocus.hasAttribute("data-month-step") ? "step:" + hadFocus.getAttribute("data-month-step") : "")
      : "";

    let lastYear = "";
    const monthChips = months
      .map(function (m) {
        const year = m.key.slice(0, 4);
        const head = year !== lastYear ? '<span class="ki-months-year">' + year + "</span>" : "";
        lastYear = year;
        const n = filter ? m.match : m.total;
        const full = K.formatDate(m.key + "-01", "month");
        return (
          head +
          '<button type="button" class="ki-month' + (m.key === viewMonth ? " is-active" : "") +
          (n ? "" : " is-dim") + '" data-month="' + m.key + '" aria-pressed="' + (m.key === viewMonth) + '"' +
          ' aria-label="' + esc(full + ", " + K.countLabel(n, "kinews_issue_one", "issue", "kinews_issues", "issues")) + '">' +
          '<span class="ki-month-name">' + esc(K.formatDate(m.key + "-01", "monthShort").replace(/\.$/, "")) + "</span>" +
          '<span class="ki-month-count">' + n + "</span></button>"
        );
      })
      .join("");

    const filterChips = cats.length
      ? '<div class="ki-filter" role="group" aria-label="' + esc(t("kinews_filter_label", "Filter by topic")) + '">' +
        '<button type="button" class="ki-filter-chip' + (filter ? "" : " is-active") + '" data-filter="" aria-pressed="' + !filter + '">' +
        esc(t("kinews_filter_all", "All topics")) + "</button>" +
        cats
          .map(function (c) {
            return (
              '<button type="button" class="ki-filter-chip' + (filter === c ? " is-active" : "") + '" data-filter="' + c + '"' +
              ' aria-pressed="' + (filter === c) + '">' + icon(K.categoryIcon(c)) +
              "<span>" + esc(K.categoryLabel(c)) + "</span></button>"
            );
          })
          .join("") +
        "</div>"
      : "";

    const first = days[0];
    const selectedEntry = byDate[activeDate] || days[days.length - 1];
    previewDate = selectedEntry.date;

    archiveEl.innerHTML =
      '<div class="ki-archive-head">' +
      "<div>" +
      '<p class="ki-eyebrow">' + esc(t("kinews_archive", "Archive")) + "</p>" +
      '<h2 class="ki-archive-title" id="ki-archive-title" tabindex="-1">' + esc(t("kinews_archive_title", "All issues")) + "</h2>" +
      '<p class="ki-archive-sub">' +
      esc(tf("kinews_archive_count", "{n} issues since {month}", { n: days.length, month: K.formatDate(first.date, "month") })) +
      "</p>" +
      "</div>" +
      '<div class="ki-archive-ball">' + K.ball({ mood: K.normMood(selectedEntry.mood), pool: false }) + "</div>" +
      "</div>" +
      '<div class="ki-archive-panel">' +
      '<div class="ki-archive-side">' +
      '<div class="ki-months" role="group" aria-label="' + esc(t("kinews_month_label", "Choose a month")) + '">' + monthChips + "</div>" +
      filterChips +
      '<div class="ki-preview" id="ki-preview" aria-hidden="true">' + previewHTML(selectedEntry) + "</div>" +
      "</div>" +
      '<div class="ki-cal">' +
      '<div class="ki-cal-head">' +
      '<button type="button" class="ki-cal-step" data-month-step="1"' + (olderMonth ? ' data-target="' + olderMonth.key + '"' : " disabled") +
      ' aria-label="' + esc(t("kinews_prev_month", "Previous month")) + '">' + icon("fa-chevron-left") + "</button>" +
      '<h3 class="ki-cal-title" aria-live="polite">' + esc(K.formatDate(viewMonth + "-01", "month")) + "</h3>" +
      '<button type="button" class="ki-cal-step" data-month-step="-1"' + (newerMonth ? ' data-target="' + newerMonth.key + '"' : " disabled") +
      ' aria-label="' + esc(t("kinews_next_month", "Next month")) + '">' + icon("fa-chevron-right") + "</button>" +
      "</div>" +
      '<div class="ki-cal-week" aria-hidden="true">' + weekdayHeads() + "</div>" +
      '<div class="ki-cal-grid">' + calendarCells(viewMonth) + "</div>" +
      '<p class="ki-cal-hint">' + esc(t("kinews_keys_hint", "Tip: the left and right arrow keys move between issues.")) + "</p>" +
      "</div>" +
      "</div>";

    if (focusKey) {
      let again = null;
      if (focusKey.indexOf("filter:") === 0) {
        again = archiveEl.querySelector('[data-filter="' + focusKey.slice(7) + '"]');
      } else if (focusKey.indexOf("step:") === 0) {
        again = archiveEl.querySelector('[data-month-step="' + focusKey.slice(5) + '"]:not([disabled])') ||
          archiveEl.querySelector(".ki-cal-step:not([disabled])");
      } else {
        again = archiveEl.querySelector('[data-date="' + focusKey + '"]') ||
          archiveEl.querySelector('[data-month="' + focusKey + '"]');
      }
      if (again) again.focus({ preventScroll: true });
    }
  }

  function archiveBall() {
    return archiveEl.querySelector(".ki-archive-ball .ki-ball");
  }

  function previewDay(date, cell) {
    const entry = byDate[date];
    const box = document.getElementById("ki-preview");
    if (!entry || !box) return;
    previewDate = date;
    box.innerHTML = previewHTML(entry);
    const ball = archiveBall();
    if (!ball) return;
    K.setBallMood(ball, entry.mood);
    if (cell) {
      const r = cell.getBoundingClientRect();
      K.ballLookAt(ball, r.left + r.width / 2, r.top + r.height / 2, 1600);
    }
  }

  /* ── selection ───────────────────────────────────────────── */
  function setHash(date) {
    try {
      history.replaceState(null, "", "#" + date);
    } catch (e) {
      window.location.hash = date;
    }
  }

  function scrollToIssue(force) {
    const top = issueEl.getBoundingClientRect().top;
    if (!force && top >= 0) return;
    issueEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  async function selectDay(date, opts) {
    opts = opts || {};
    if (!byDate[date]) return;
    const previous = activeDate;
    const direction = previous && previous !== date ? (date < previous ? -1 : 1) : previous ? 0 : undefined;
    activeDate = date;
    viewMonth = date.slice(0, 7);
    if (opts.hash !== false) setHash(date);
    renderArchive();

    const token = ++requestToken;
    if (!dayCache[date]) {
      if (issueEl.querySelector(".ki-front")) issueEl.classList.add("is-switching");
      else showLoading();
    }
    try {
      const day = dayCache[date] || (await K.getDay(date));
      dayCache[date] = day;
      if (token !== requestToken) return;
      issueEl.classList.remove("is-switching");
      renderIssue(day, direction);
      if (opts.scroll) scrollToIssue(opts.scroll === "force");
      if (opts.focus) {
        const title = document.getElementById("ki-cover-title");
        if (title) title.focus({ preventScroll: true });
      }
      warmNeighbours(date);
    } catch (e) {
      if (token !== requestToken) return;
      showError(date);
    }
  }

  // Fetch the days next door while the reader is busy, so switching is instant.
  function warmNeighbours(date) {
    [-1, 1].forEach(function (step) {
      const n = neighbour(date, step);
      if (!n || dayCache[n.date]) return;
      window.setTimeout(function () {
        if (dayCache[n.date]) return;
        K.getDay(n.date)
          .then(function (day) {
            dayCache[n.date] = day;
          })
          .catch(function () {});
      }, 600);
    });
  }

  function step(dir, opts) {
    if (!activeDate) return;
    const target = neighbour(activeDate, dir);
    if (target) selectDay(target.date, opts || { scroll: true });
  }

  /* ── events ──────────────────────────────────────────────── */
  issueEl.addEventListener("click", function (event) {
    // "Nachgetragen": a tap opens and closes the explanation (hover and
    // keyboard focus show it through CSS).
    const note = event.target.closest && event.target.closest(".ki-backfilled-btn");
    const openNote = issueEl.querySelector(".ki-backfilled.is-open");
    if (note) {
      note.parentNode.classList.toggle("is-open");
      note.setAttribute("aria-expanded", String(note.parentNode.classList.contains("is-open")));
      return;
    }
    if (openNote) openNote.classList.remove("is-open");
    const el = event.target.closest && event.target.closest("[data-step],[data-goto],[data-action]");
    if (!el || !issueEl.contains(el)) return;
    if (el.hasAttribute("data-step")) {
      step(parseInt(el.getAttribute("data-step"), 10) || 1);
    } else if (el.hasAttribute("data-goto")) {
      selectDay(el.getAttribute("data-goto"), { scroll: "force", focus: true });
    } else if (el.getAttribute("data-action") === "archive") {
      archiveEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      const title = document.getElementById("ki-archive-title");
      if (title) title.focus({ preventScroll: true });
    } else if (el.getAttribute("data-action") === "retry") {
      const date = el.getAttribute("data-date");
      if (date && byDate[date]) selectDay(date);
      else init();
    }
  });

  archiveEl.addEventListener("click", function (event) {
    const el = event.target.closest && event.target.closest("[data-date],[data-month],[data-filter],[data-month-step]");
    if (!el || !archiveEl.contains(el)) return;
    if (el.hasAttribute("data-date")) {
      selectDay(el.getAttribute("data-date"), { scroll: "force", focus: true });
    } else if (el.hasAttribute("data-month")) {
      viewMonth = el.getAttribute("data-month");
      renderArchive();
    } else if (el.hasAttribute("data-filter")) {
      filter = el.getAttribute("data-filter");
      // Jump to the newest month that has a match.
      const hit = monthsDesc().find((m) => m.match > 0);
      const current = monthsDesc().find((m) => m.key === viewMonth);
      if (filter && hit && current && !current.match) viewMonth = hit.key;
      renderArchive();
    } else if (el.hasAttribute("data-month-step") && el.getAttribute("data-target")) {
      viewMonth = el.getAttribute("data-target");
      renderArchive();
    }
  });

  // Hover or focus on a calendar day: preview it, the ball looks at it.
  // Away from the calendar the preview returns to the open issue.
  function onPreview(event) {
    if (!event.target.closest) return;
    const cell = event.target.closest(".ki-cal-day");
    if (cell && archiveEl.contains(cell)) {
      if (cell.getAttribute("data-date") !== previewDate) previewDay(cell.getAttribute("data-date"), cell);
    } else if (activeDate && previewDate !== activeDate && !event.target.closest(".ki-cal-grid")) {
      previewDay(activeDate, null);
    }
  }
  archiveEl.addEventListener("pointerover", onPreview);
  archiveEl.addEventListener("focusin", onPreview);
  archiveEl.addEventListener("pointerleave", function () {
    if (activeDate && previewDate !== activeDate) previewDay(activeDate, null);
  });

  // Arrow keys inside the calendar move between days of the month.
  archiveEl.addEventListener("keydown", function (event) {
    const cell = event.target.closest && event.target.closest(".ki-cal-day");
    if (!cell) return;
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"];
    if (keys.indexOf(event.key) < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();

    if (event.key === "PageUp" || event.key === "PageDown") {
      const btn = archiveEl.querySelector('[data-month-step="' + (event.key === "PageUp" ? "1" : "-1") + '"]');
      if (btn && btn.getAttribute("data-target")) {
        viewMonth = btn.getAttribute("data-target");
        renderArchive();
        const firstDay = archiveEl.querySelector('.ki-cal-day[tabindex="0"]');
        if (firstDay) firstDay.focus();
      }
      return;
    }

    const cells = Array.from(archiveEl.querySelectorAll(".ki-cal-day"));
    const i = cells.indexOf(cell);
    let target = null;
    if (event.key === "ArrowLeft") target = cells[i - 1];
    else if (event.key === "ArrowRight") target = cells[i + 1];
    else if (event.key === "Home") target = cells[0];
    else if (event.key === "End") target = cells[cells.length - 1];
    else {
      // Up / down: the same weekday one week away, else the nearest day beyond it.
      const dayNum = +cell.getAttribute("data-date").slice(8);
      const wanted = dayNum + (event.key === "ArrowUp" ? -7 : 7);
      const sorted = event.key === "ArrowUp" ? cells.slice(0, i).reverse() : cells.slice(i + 1);
      target = sorted.find(function (c) {
        const n = +c.getAttribute("data-date").slice(8);
        return event.key === "ArrowUp" ? n <= wanted : n >= wanted;
      }) || sorted[sorted.length - 1];
    }
    if (!target) return;
    cells.forEach((c) => c.setAttribute("tabindex", c === target ? "0" : "-1"));
    target.focus();
  });

  // Arrow keys anywhere else on the page: older / newer issue.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      const openNote = issueEl.querySelector(".ki-backfilled.is-open");
      if (openNote) openNote.classList.remove("is-open");
    }
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const el = event.target;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    if (el && el.closest && el.closest(".navbar, .ki-cal-grid")) return;
    if (!activeDate) return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1, { scroll: true });
  });

  window.addEventListener("hashchange", function () {
    const date = hashDate();
    if (date && date !== activeDate && byDate[date]) selectDay(date, { hash: false, scroll: "force" });
  });

  K.onLangChange(function () {
    updateLangNote();
    if (!days.length) return;
    renderArchive();
    if (activeDate && dayCache[activeDate]) renderIssue(dayCache[activeDate]);
  });

  /* ── boot ────────────────────────────────────────────────── */
  async function init() {
    updateLangNote();
    showLoading();
    let index;
    try {
      index = await K.getIndex();
    } catch (e) {
      archiveEl.hidden = true;
      showError("");
      return;
    }

    days = (index.days || [])
      .filter((d) => d && K.parseISO(d.date))
      .slice()
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    Object.keys(byDate).forEach((k) => delete byDate[k]);
    days.forEach(function (entry, i) {
      entry.issueNo = Number.isFinite(entry.issue) ? entry.issue : i + 1;
      byDate[entry.date] = entry;
    });

    if (!days.length) {
      showEmpty();
      return;
    }

    const wanted = hashDate();
    const start = byDate[wanted] ? wanted : days[days.length - 1].date;
    activeDate = null;
    // The hash follows the reader; a plain visit stays on "the latest issue".
    selectDay(start, { hash: false });
  }

  init();
})();
