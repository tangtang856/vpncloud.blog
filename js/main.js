/* vpncloud.blog — Lightweight UI Interactions (No Heavy Frameworks) */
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
    }).slice(0, 12);

    if (!items.length) {
      searchResults.innerHTML = '<p style="padding:1rem;color:#64748b;margin:0;">未找到匹配内容，可尝试搜索：机场推荐、性价比、Clash、WgetCloud、魔戒。</p>';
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
    if (e.key === "Escape") closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
  });

  // Generic Category Filter for Cards
  var filterBtns = document.querySelectorAll("[data-filter-group] [data-filter]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest("[data-filter-group]");
      var targetId = group.getAttribute("data-filter-group");
      var list = document.getElementById(targetId);
      if (!list) return;
      group.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      var filterVal = btn.getAttribute("data-filter");
      list.querySelectorAll("[data-tags]").forEach(function (card) {
        var tags = (card.getAttribute("data-tags") || "").split(",");
        if (filterVal === "all" || tags.indexOf(filterVal) !== -1) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
