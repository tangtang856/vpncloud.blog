/* vpncloud.blog — Lightweight UI Interactions (Zero Heavy Frameworks) */
(function () {
  "use strict";

  var base = document.documentElement.getAttribute("data-base") || ".";

  function relUrl(target) {
    if (!target) return base + "/index.html";
    if (base === ".") return target;
    return base + "/" + target;
  }

  // Mobile Menu Drawer
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });
  }

  // Search Modal
  var searchOpenBtns = document.querySelectorAll("[data-open-search]");
  var searchBackdrop = document.getElementById("search-modal");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");
  var searchCloseBtn = document.getElementById("site-search-close");

  function renderSearch(query) {
    if (!searchResults || !window.VPNCLOUD_SEARCH_INDEX) return;
    var q = (query || "").trim().toLowerCase();
    var items = window.VPNCLOUD_SEARCH_INDEX.filter(function (item) {
      if (!q) return true;
      var hay = (item.title + " " + item.category + " " + item.keywords + " " + item.summary).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 14);

    if (!items.length) {
      searchResults.innerHTML = '<p style="padding:1rem;color:#64748b;margin:0;">未找到匹配内容，可尝试搜索：机场推荐、性价比、Clash、微风网络、飞V、隐形人。</p>';
      return;
    }

    searchResults.innerHTML = items
      .map(function (item) {
        return (
          '<a class="search-item" href="' + relUrl(item.url) + '">' +
          '<div class="search-item-title">' + escapeHtml(item.title) + "</div>" +
          '<div class="search-item-meta">' + escapeHtml(item.category) + " · " + escapeHtml(item.summary) + "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function openSearch() {
    if (!searchBackdrop) return;
    searchBackdrop.classList.add("is-open");
    renderSearch(searchInput ? searchInput.value : "");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 30);
    }
  }

  function closeSearch() {
    if (!searchBackdrop) return;
    searchBackdrop.classList.remove("is-open");
  }

  searchOpenBtns.forEach(function (btn) {
    btn.addEventListener("click", openSearch);
  });

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }

  if (searchBackdrop) {
    searchBackdrop.addEventListener("click", function (e) {
      if (e.target === searchBackdrop) closeSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  // Contact Modal
  var contactModal = document.getElementById("contact-modal");
  var contactCloseBtn = document.getElementById("contact-modal-close");

  function openContact() {
    if (!contactModal) return;
    contactModal.classList.add("is-open");
  }

  function closeContact() {
    if (!contactModal) return;
    contactModal.classList.remove("is-open");
  }

  document.querySelectorAll("[data-open-contact]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      }
      openContact();
    });
  });

  if (contactCloseBtn) {
    contactCloseBtn.addEventListener("click", closeContact);
  }

  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  // Hub Filter + Optional Live Keyword Filter
  function applyHubFilters(targetId) {
    var list = document.getElementById(targetId);
    if (!list) return;
    var activeBtn = document.querySelector('[data-filter-group="' + targetId + '"] .filter-btn.is-active');
    var activeTag = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
    var searchEl = document.querySelector('[data-hub-search="' + targetId + '"]');
    var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";

    list.querySelectorAll("[data-tags]").forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(",");
      var tagMatch = activeTag === "all" || tags.indexOf(activeTag) !== -1;
      var textMatch = !q || (card.textContent || "").toLowerCase().indexOf(q) !== -1;
      card.style.display = tagMatch && textMatch ? "" : "none";
    });
  }

  document.querySelectorAll("[data-filter-group] [data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest("[data-filter-group]");
      var targetId = group.getAttribute("data-filter-group");
      group.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      applyHubFilters(targetId);
    });
  });

  document.querySelectorAll("[data-hub-search]").forEach(function (inp) {
    inp.addEventListener("input", function () {
      applyHubFilters(inp.getAttribute("data-hub-search"));
    });
  });

  // Coupon Code One-Click Copy Toast
  var toastEl = document.getElementById("copy-toast");
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  document.addEventListener("click", function (e) {
    var couponBtn = e.target.closest("[data-copy-coupon]");
    var textBtn = e.target.closest("[data-copy-text]");
    var val = couponBtn
      ? couponBtn.getAttribute("data-copy-coupon")
      : textBtn
      ? textBtn.getAttribute("data-copy-text")
      : null;
    if (!val) return;
    var prefix = couponBtn ? "已复制优惠码：" : "已复制联系方式：";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(
        function () {
          showToast(prefix + val);
        },
        function () {
          showToast(val);
        }
      );
    } else {
      showToast(val);
    }
  });

  // Back-to-Top Floating Button
  var topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 360) topBtn.classList.add("is-visible");
        else topBtn.classList.remove("is-visible");
      },
      { passive: true }
    );
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
