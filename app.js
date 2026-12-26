/* 디지픽 생활템 · 쇼츠 상품 바로가기 — 렌더링/검색 스크립트 (데이터: data/items.js) */
(function () {
  "use strict";

  var DATA = (window.DGPICK_ITEMS || []).slice().sort(function (a, b) { return b.no - a.no; });
  var state = { q: "", kind: "all" };

  var cardsEl = document.getElementById("cards");
  var qEl = document.getElementById("q");
  var clearEl = document.getElementById("clear");
  var countEl = document.getElementById("count");
  var stripEl = document.getElementById("numstrip");
  var chipEls = Array.prototype.slice.call(document.querySelectorAll(".chip"));

  var KIND_TAG = { coupang: "쿠팡 파트너스", official: "공식몰 · 제휴 아님", info: "참고 · 링크 없음" };
  var KIND_TAG_CLS = { coupang: "tag-coupang", official: "tag-official", info: "tag-info" };
  var KIND_BTN = { coupang: "쿠팡에서 바로 보기", official: "공식몰 보기" };
  var KIND_BTN_CLS = { coupang: "btn-coupang", official: "btn-official" };
  var KIND_REL = { coupang: "nofollow sponsored noopener", official: "noopener" };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cardText(c) {
    var parts = [c.no + "호", String(c.no), c.title, c.summary || "", c.meta || "", (c.keywords || []).join(" ")];
    (c.groups || []).forEach(function (g) {
      parts.push(g.label || "");
      (g.items || []).forEach(function (it) {
        parts.push(it.name || "", it.price || "", it.note || "");
      });
    });
    return parts.join(" ").toLowerCase();
  }

  function itemHtml(c, it) {
    var priceHtml = "";
    if (it.price) {
      priceHtml = '<strong>' + esc(it.price) + '</strong><span class="sep" aria-hidden="true">·</span>';
    }
    if (it.kind === "info" || !it.url) {
      return (
        '<li class="item item-info">' +
          '<div class="item-top">' +
            '<span class="item-name">' + esc(it.name) + '</span>' +
            '<span class="tag tag-info">' + KIND_TAG.info + '</span>' +
          '</div>' +
          '<div class="item-price">' + priceHtml + '<span class="detail">' + esc(it.note || "") + '</span></div>' +
        '</li>'
      );
    }
    var label = it.cta || KIND_BTN[it.kind];
    return (
      '<li class="item">' +
        '<div class="item-top">' +
          '<span class="item-name">' + esc(it.name) + '</span>' +
          '<span class="tag ' + KIND_TAG_CLS[it.kind] + '">' + KIND_TAG[it.kind] + '</span>' +
        '</div>' +
        '<div class="item-price">' + priceHtml + '<span class="detail">' + esc(it.note || "") + '</span></div>' +
        '<a class="btn ' + KIND_BTN_CLS[it.kind] + '" href="' + esc(it.url) + '" target="_blank" rel="' + KIND_REL[it.kind] + '"' +
          ' aria-label="' + esc(it.name + " — " + label + " (새 창)") + '">' +
          label + ' <span class="arrow" aria-hidden="true">↗</span>' +
        '</a>' +
      '</li>'
    );
  }

  function render() {
    var tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var out = [];
    var shownCards = 0;
    var shownItems = 0;

    DATA.forEach(function (c) {
      var text = cardText(c);
      var textOk = tokens.every(function (t) { return text.indexOf(t) !== -1; });
      if (!textOk) return;

      var groups = [];
      (c.groups || []).forEach(function (g) {
        var items = (g.items || []).filter(function (it) {
          if (state.kind === "all") return true;
          return it.kind === state.kind;
        });
        if (items.length) groups.push({ label: g.label || "", items: items });
      });
      if (!groups.length) return;

      var itemCount = 0;
      groups.forEach(function (g) { itemCount += g.items.length; });
      shownCards += 1;
      shownItems += itemCount;

      out.push('<article class="card" id="card-' + c.no + '" data-no="' + c.no + '">');
      out.push(
        '<div class="thumb">' +
          '<img class="thumb-bg" src="' + esc(c.cover) + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
          '<img class="thumb-fg" src="' + esc(c.cover) + '" alt="' + c.no + '호 ' + esc(c.title) + ' 커버" width="540" height="960" loading="lazy" decoding="async">' +
        '</div>'
      );
      out.push(
        '<div class="card-head">' +
          '<h2><span class="no">' + c.no + '호</span> · ' + esc(c.title) + '</h2>' +
          (c.badge ? '<span class="badge">' + esc(c.badge) + '</span>' : '') +
        '</div>'
      );
      out.push('<p class="summary">' + esc(c.summary || "") + '</p>');
      out.push('<p class="card-meta">' + esc(c.meta || "") + '</p>');

      groups.forEach(function (g) {
        out.push('<div class="group">');
        if (g.label) out.push('<p class="group-label">' + esc(g.label) + '</p>');
        out.push('<ul class="items">');
        g.items.forEach(function (it) { out.push(itemHtml(c, it)); });
        out.push('</ul></div>');
      });
      out.push('</article>');
    });

    if (!out.length) {
      out.push(
        '<div class="empty">조건에 맞는 쇼츠 상품이 없어요.<br>번호(예: 5호)나 키워드(예: 안경·매트)로 다시 찾아보세요.' +
        '<br><button type="button" id="resetBtn">전체 보기</button></div>'
      );
    }
    cardsEl.innerHTML = out.join("");

    var filtered = tokens.length > 0 || state.kind !== "all";
    countEl.textContent = filtered
      ? "검색 결과 " + shownCards + "개 회차 · 상품 " + shownItems + "개"
      : "전체 " + shownCards + "개 회차 · 상품 " + shownItems + "개 링크";

    var resetBtn = document.getElementById("resetBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetAll);
  }

  function buildStrip() {
    var html = [];
    DATA.forEach(function (c, i) {
      html.push(
        '<a href="#card-' + c.no + '" data-no="' + c.no + '"' + (i === 0 ? ' class="latest"' : '') + '>' + c.no + '호</a>'
      );
    });
    stripEl.innerHTML = html.join("");
    stripEl.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-no]");
      if (!a) return;
      e.preventDefault();
      var no = Number(a.getAttribute("data-no"));
      // 필터가 걸려 있어도 해당 회차가 보이도록 초기화 후 스크롤
      if (state.q || state.kind !== "all") {
        state.q = "";
        state.kind = "all";
        qEl.value = "";
        clearEl.classList.remove("show");
        syncChips();
        render();
      }
      var card = document.getElementById("card-" + no);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function syncChips() {
    chipEls.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-kind") === state.kind ? "true" : "false");
    });
  }

  function resetAll() {
    state.q = "";
    state.kind = "all";
    qEl.value = "";
    clearEl.classList.remove("show");
    syncChips();
    render();
  }

  qEl.addEventListener("input", function () {
    state.q = qEl.value;
    clearEl.classList.toggle("show", qEl.value.length > 0);
    render();
  });
  qEl.addEventListener("search", function () {
    state.q = qEl.value;
    clearEl.classList.toggle("show", qEl.value.length > 0);
    render();
  });
  clearEl.addEventListener("click", function () {
    qEl.value = "";
    state.q = "";
    clearEl.classList.remove("show");
    render();
    qEl.focus();
  });
  chipEls.forEach(function (b) {
    b.addEventListener("click", function () {
      state.kind = b.getAttribute("data-kind");
      syncChips();
      render();
    });
  });

  buildStrip();
  render();

  // URL 해시(#card-5)로 들어온 경우 렌더 후 해당 카드로 이동
  if (location.hash && /^#card-\d+$/.test(location.hash)) {
    var target = document.querySelector(location.hash);
    if (target) target.scrollIntoView({ block: "start" });
  }
})();
