/* ============================================================
   慢步府城 Tainan Walk｜主程式
   功能：景點卡片渲染、條件篩選器、
         個人收藏夾（localStorage）、臺語語音導覽、主題路線分頁、
         FAQ 手風琴、電子報訂閱、滾動進場動畫
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 收藏狀態（存在瀏覽器 localStorage） ---------- */
  var FAV_KEY = "tainanWalkFavorites";
  var favorites = [];
  try {
    favorites = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
  } catch (e) { favorites = []; }

  function saveFavorites() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch (e) {}
    document.getElementById("favCount").textContent = favorites.length;
  }
  function isFav(id) { return favorites.indexOf(id) !== -1; }
  function toggleFav(id) {
    var i = favorites.indexOf(id);
    if (i === -1) favorites.push(id); else favorites.splice(i, 1);
    saveFavorites();
    renderCards(currentFiltered);
    renderFavorites();
    syncCardFavButtons(id);
  }

  /* ---------- 篩選狀態 ---------- */
  var state = { category: "all", district: "all", budget: "all", keyword: "" };
  var currentFiltered = PLACES.slice();
  /* ---------- 卡片渲染 ---------- */
  function mediaHtml(p, big) {
    if (p.img) return '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '">';
    return '<div class="motif">' + escapeHtml(p.name.charAt(0)) + "</div>";
  }

  function renderCards(list) {
    var box = document.getElementById("placeCards");
    document.getElementById("resultCount").textContent = "共找到 " + list.length + " 個景點／店家";
    if (!list.length) {
      box.innerHTML = '<div class="empty-state">沒有符合條件的景點，試試放寬篩選條件或清除關鍵字吧！</div>';
      return;
    }
    box.innerHTML = list.map(function (p) {
      var faved = isFav(p.id);
      return '<article class="place-card" data-id="' + p.id + '">' +
        '<div class="place-media">' + mediaHtml(p) +
          '<span class="cat-chip">' + escapeHtml(p.categoryLabel) + "</span></div>" +
        '<div class="place-body">' +
          "<h3>" + escapeHtml(p.name) + "</h3>" +
          '<p class="place-meta">📍 ' + escapeHtml(p.district) + " · " + escapeHtml(p.budgetLabel) + "<br>🕐 " + escapeHtml(p.hours) + "</p>" +
          '<p class="place-desc">' + escapeHtml(p.desc) + "</p>" +
          '<div class="tag-row">' + p.tags.map(function (t) { return '<span class="tag">#' + escapeHtml(t) + "</span>"; }).join("") + "</div>" +
          '<div class="place-actions">' +
            '<button class="icon-btn fav-btn' + (faved ? " faved" : "") + '" data-fav="' + p.id + '" type="button">' + (faved ? "♥ 已收藏" : "♥ 加入收藏") + "</button>" +
            '<button class="icon-btn audio-btn" data-audio="' + p.id + '" type="button">▶ 聽導覽</button>' +
            '<button class="icon-btn" data-detail="' + p.id + '" type="button">詳情</button>' +
          "</div>" +
        "</div></article>";
    }).join("");

    box.querySelectorAll("[data-fav]").forEach(function (b) {
      b.addEventListener("click", function () { toggleFav(parseInt(b.dataset.fav, 10)); });
    });
    box.querySelectorAll("[data-audio]").forEach(function (b) {
      b.addEventListener("click", function () { toggleAudio(parseInt(b.dataset.audio, 10), b); });
    });
    box.querySelectorAll("[data-detail]").forEach(function (b) {
      b.addEventListener("click", function () { openDetail(parseInt(b.dataset.detail, 10)); });
    });
  }

  function syncCardFavButtons(id) {
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) {
      var f = isFav(id);
      b.classList.toggle("faved", f);
      b.textContent = f ? "♥ 已收藏" : "♥ 加入收藏";
    });
  }

  /* ---------- 篩選邏輯 ---------- */
  function applyFilters() {
    currentFiltered = PLACES.filter(function (p) {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.district !== "all" && p.district !== state.district) return false;
      if (state.budget !== "all" && String(p.budgetLevel) !== state.budget) return false;
      if (state.keyword) {
        var hay = (p.name + p.district + p.categoryLabel + p.tags.join(" ") + p.desc).toLowerCase();
        if (hay.indexOf(state.keyword.toLowerCase()) === -1) return false;
      }
      return true;
    });
    renderCards(currentFiltered);
  }

  /* ---------- 詳情彈窗 ---------- */
  var overlay = document.getElementById("modalOverlay");
  function openDetail(id) {
    var p = PLACES.find(function (x) { return x.id === id; });
    if (!p) return;
    document.getElementById("modalMedia").innerHTML = mediaHtml(p, true);
    document.getElementById("modalTitle").textContent = p.name;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalInfo").innerHTML =
      "<div><b>行政區</b><br>" + escapeHtml(p.district) + "</div>" +
      "<div><b>預算參考</b><br>" + escapeHtml(p.budgetLabel) + "</div>" +
      "<div><b>營業時間</b><br>" + escapeHtml(p.hours) + "</div>" +
      "<div><b>交通建議</b><br>" + escapeHtml(p.transport) + "</div>" +
      "<div><b>資料更新日期</b><br>" + escapeHtml(p.updated) + "</div>" +
      "<div><b>分類</b><br>" + escapeHtml(p.categoryLabel) + "</div>";
    document.getElementById("modalTags").innerHTML =
      p.tags.map(function (t) { return '<span class="tag">#' + escapeHtml(t) + "</span>"; }).join("");
    var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " 台南");
    document.getElementById("modalActions").innerHTML =
      '<button class="btn btn-primary btn-small" id="modalFav" type="button">' + (isFav(p.id) ? "♥ 已在行程單" : "♥ 加入我的行程單") + "</button>" +
      '<button class="btn btn-green btn-small" id="modalAudio" type="button">▶ 聽臺語導覽</button>' +
      '<a class="btn btn-small" style="background:#fff;border:1.5px solid #DECFB4;color:#2E2A26" target="_blank" rel="noopener" href="' + mapsUrl + '">在 Google 地圖查看 ↗</a>';
    document.getElementById("modalFav").addEventListener("click", function () {
      toggleFav(p.id);
      this.textContent = isFav(p.id) ? "♥ 已在行程單" : "♥ 加入我的行程單";
    });
    document.getElementById("modalAudio").addEventListener("click", function () { toggleAudio(p.id, this); });
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeDetail() {
    overlay.classList.remove("show");
    document.body.style.overflow = "";
    stopAudio();
  }
  document.getElementById("modalClose").addEventListener("click", closeDetail);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeDetail(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDetail(); });

  /* ---------- 臺語語音導覽（瀏覽器 speechSynthesis） ---------- */
  var speakingId = null;
  function pickVoice() {
    var voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    return voices.find(function (v) { return /zh[-_](TW|HK)/i.test(v.lang); }) ||
           voices.find(function (v) { return /^zh/i.test(v.lang); }) || null;
  }
  function stopAudio() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    speakingId = null;
    document.querySelectorAll(".audio-btn.playing, #modalAudio.playing").forEach(function (b) {
      b.classList.remove("playing");
      if (b.id === "modalAudio") b.textContent = "▶ 聽臺語導覽";
      else b.textContent = "▶ 聽導覽";
    });
  }
  function toggleAudio(id, btn) {
    if (!window.speechSynthesis) {
      alert("你的瀏覽器不支援語音播放，請改用 Chrome 或 Edge 瀏覽器。");
      return;
    }
    if (speakingId === id) { stopAudio(); return; }
    stopAudio();
    var p = PLACES.find(function (x) { return x.id === id; });
    if (!p) return;
    var u = new SpeechSynthesisUtterance(p.audio);
    u.lang = "zh-TW"; u.rate = 0.95;
    var v = pickVoice(); if (v) u.voice = v;
    u.onend = function () { stopAudio(); };
    u.onerror = function () { stopAudio(); };
    speakingId = id;
    if (btn) {
      btn.classList.add("playing");
      btn.textContent = "■ 停止播放";
    }
    speechSynthesis.speak(u);
  }
  if (window.speechSynthesis && speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = function () {};
  }

  /* ---------- 語音導覽區塊 ---------- */
  function renderAudioList() {
    var picks = [1, 5, 12, 4, 3, 8];
    document.getElementById("audioList").innerHTML = picks.map(function (id) {
      var p = PLACES.find(function (x) { return x.id === id; });
      return '<div class="audio-item reveal"><h3>' + escapeHtml(p.name) + "</h3><p>" + escapeHtml(p.audio) + "</p>" +
        '<button class="icon-btn audio-btn" data-audio="' + p.id + '" type="button">▶ 播放導覽</button></div>';
    }).join("");
    document.querySelectorAll("#audioList [data-audio]").forEach(function (b) {
      b.addEventListener("click", function () { toggleAudio(parseInt(b.dataset.audio, 10), b); });
    });
  }

  /* ---------- 主題路線分頁 ---------- */
  function renderRoutes() {
    var tabs = document.getElementById("routeTabs");
    var card = document.getElementById("routeCard");
    var names = Object.keys(ITINERARIES);
    tabs.innerHTML = names.map(function (n, i) {
      return '<button class="tab' + (i === 0 ? " active" : "") + '" data-route="' + escapeHtml(n) + '" type="button">' + escapeHtml(n) + "</button>";
    }).join("");
    function show(name) {
      var r = ITINERARIES[name];
      card.innerHTML = "<h3>" + escapeHtml(r.title) + '</h3><p class="route-time">' + escapeHtml(r.time) + "</p>" +
        '<ol class="route-steps">' + r.stops.map(function (s) {
          return "<li><b>" + escapeHtml(s.name) + "</b><span>" + escapeHtml(s.note) + "</span></li>";
        }).join("") + "</ol>";
      tabs.querySelectorAll(".tab").forEach(function (t) { t.classList.toggle("active", t.dataset.route === name); });
    }
    tabs.querySelectorAll(".tab").forEach(function (t) {
      t.addEventListener("click", function () { show(t.dataset.route); });
    });
    show(names[0]);
  }

  /* ---------- 收藏清單 ---------- */
  function renderFavorites() {
    var list = document.getElementById("favList");
    var empty = document.getElementById("favEmpty");
    var items = favorites.map(function (id) { return PLACES.find(function (p) { return p.id === id; }); })
      .filter(Boolean);
    empty.style.display = items.length ? "none" : "block";
    list.innerHTML = items.map(function (p) {
      return "<li><div><div class='fav-name'>" + escapeHtml(p.name) + "</div>" +
        "<div class='fav-meta'>📍 " + escapeHtml(p.district) + " · " + escapeHtml(p.budgetLabel) + " · 🕐 " + escapeHtml(p.hours) + "</div></div>" +
        '<button class="remove" data-unfav="' + p.id + '" type="button">移除 ✕</button></li>';
    }).join("");
    list.querySelectorAll("[data-unfav]").forEach(function (b) {
      b.addEventListener("click", function () { toggleFav(parseInt(b.dataset.unfav, 10)); });
    });
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    document.getElementById("faqList").innerHTML = TIPS.map(function (t) {
      return '<div class="faq-item"><button class="faq-q" type="button"><span>' + escapeHtml(t.q) +
        '</span><span class="arrow">＋</span></button><div class="faq-a"><p>' + escapeHtml(t.a) + "</p></div></div>";
    }).join("");
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
      q.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
      });
    });
  }

  /* ---------- 工具函式 ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- 事件綁定 ---------- */
  document.getElementById("categoryPills").addEventListener("click", function (e) {
    var pill = e.target.closest(".pill");
    if (!pill) return;
    this.querySelectorAll(".pill").forEach(function (p) { p.classList.remove("active"); });
    pill.classList.add("active");
    state.category = pill.dataset.cat;
    applyFilters();
  });
  document.getElementById("districtSelect").addEventListener("change", function () {
    state.district = this.value; applyFilters();
  });
  document.getElementById("budgetSelect").addEventListener("change", function () {
    state.budget = this.value; applyFilters();
  });
  document.getElementById("searchInput").addEventListener("input", function () {
    state.keyword = this.value.trim(); applyFilters();
  });

  document.querySelectorAll("[data-cat-jump]").forEach(function (card) {
    card.addEventListener("click", function () {
      var cat = card.dataset.catJump;
      state.category = cat;
      document.querySelectorAll("#categoryPills .pill").forEach(function (p) {
        p.classList.toggle("active", p.dataset.cat === cat);
      });
      applyFilters();
      scrollToId("explore");
    });
  });
  document.querySelectorAll("[data-goto]").forEach(function (card) {
    card.addEventListener("click", function () { scrollToId(card.dataset.goto); });
  });

  document.getElementById("favNavBtn").addEventListener("click", function () { scrollToId("favorites"); });

  document.getElementById("newsletterForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("newsletterOk").hidden = false;
    this.reset();
  });

  /* ---------- 滾動進場動畫（提案書 AOS／GSAP 的輕量替代，離線也能用） ---------- */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 初始化 ---------- */
  saveFavorites();
  renderAudioList();
  renderRoutes();
  renderFavorites();
  renderFaq();
  applyFilters();
  observeReveals();
})();
