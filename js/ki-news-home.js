/* ============================================================
 * KIFlowstate – KI-News homepage band
 * ------------------------------------------------------------
 *  Fills #ki-news-latest on index.html with the latest issue:
 *  its cover, the ball with the day's take, and the top three
 *  headlines with their topic. Everything links to the issue on
 *  ki-news.html. Pure read from window.KINews.
 * ============================================================ */

(function () {
  "use strict";
  if (typeof KINews === "undefined") return;

  const mount = document.getElementById("ki-news-latest");
  if (!mount) return;

  const TOP_N = 3;
  // The band promises today's news. If the newest digest is older than
  // this, or the feed cannot be read at all, the whole band hides instead
  // of presenting old news as current. Four days covers a quiet weekend.
  const MAX_AGE_DAYS = 4;
  let latest = null; // cache the fetched digest across re-renders

  function isStale(day) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((day && day.date) || "");
    if (!m) return true;
    const published = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return (today - published) / 86400000 > MAX_AGE_DAYS;
  }

  function hideBand() {
    const band = mount.closest(".ki-news-band");
    if (band) band.style.display = "none";
  }

  const K = KINews;
  const t = K.t;
  const esc = K.esc;

  K.bindMedia(mount);

  // The ball repaints on every frame, so it rests while it is out of view
  // (.is-offscreen in css/styles.css pauses its animations).
  const rest = "IntersectionObserver" in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
  });

  function skeleton() {
    mount.innerHTML =
      '<div class="ki-band-loading" role="status">' +
      K.ball({ mood: "curious", pool: false }) +
      "<span>" + esc(t("kinews_loading", "Loading news…")) + "</span></div>";
  }

  function render() {
    if (!latest) return;
    const day = latest;
    const date = day.date;
    const href = "ki-news.html#" + encodeURIComponent(date);
    const items = (day.items || []).slice(0, TOP_N);
    const itemCount = (day.items || []).length;
    const sourceCount = K.uniqueSources(day.sources).length || day.source_count || 0;
    const take = typeof day.ball_take === "string" ? K.cleanProse(day.ball_take) : "";
    const longDate = K.formatDate(date, "long");
    const image = (day.hero && day.hero.image) || "";

    const rows = items
      .map(function (item) {
        const cat = K.categoryLabel(item.category, item.category_label);
        return (
          '<li class="ki-band-item"><a class="ki-band-link" href="' + href + '">' +
          (cat ? '<span class="ki-band-cat">' + esc(cat) + "</span>" : "") +
          '<span class="ki-band-title" lang="de">' + esc(K.cleanProse(item.title || "")) + "</span>" +
          '<i class="fas fa-arrow-right" aria-hidden="true"></i>' +
          "</a></li>"
        );
      })
      .join("");

    mount.innerHTML =
      '<a class="ki-band-cover" href="' + href + '" aria-label="' +
      esc(K.tf("kinews_open_issue", "Open the issue from {date}", { date: longDate })) + '">' +
      K.media(image, { seed: date, alt: "", tag: "span", width: 1200, height: 630 }) +
      '<span class="ki-band-issue">' +
      (Number.isFinite(day.issue)
        ? '<span class="ki-band-issue-no">' + esc(t("kinews_issue", "Issue") + " " + day.issue) + "</span>"
        : "") +
      "<span>" + esc(longDate) + "</span></span>" +
      "</a>" +
      '<div class="ki-band-voice">' +
      K.ball({ mood: K.normMood(day.mood), pool: false }) +
      '<div class="ki-bubble">' +
      (take
        ? '<p class="ki-bubble-label">' + esc(t("kinews_take_label", "In short")) + "</p>" +
          '<p class="ki-bubble-text" lang="de">' + esc(take) + "</p>"
        : '<p class="ki-bubble-text">' + esc(K.countLine(itemCount, sourceCount)) + "</p>") +
      "</div></div>" +
      (rows ? '<ul class="ki-band-list">' + rows + "</ul>" : "") +
      '<div class="ki-band-foot"><a class="ki-band-cta" href="ki-news.html">' +
      esc(t("kinews_home_cta", "See all AI news")) +
      ' <i class="fas fa-arrow-right" aria-hidden="true"></i></a></div>';

    if (rest) {
      rest.disconnect();
      rest.observe(mount.querySelector(".ki-band-voice"));
    }
  }

  async function load() {
    skeleton();
    try {
      const day = await K.getLatest();
      if (isStale(day)) {
        hideBand();
        return;
      }
      latest = day;
      render();
      K.startLife();
    } catch (e) {
      // Feed unreachable or broken: no error box on the homepage, the
      // band simply stays away until the feed is back.
      hideBand();
    }
  }

  // Re-render labels/dates when the user flips DE/EN (content stays German).
  K.onLangChange(function () {
    if (latest) render();
  });

  load();
})();
