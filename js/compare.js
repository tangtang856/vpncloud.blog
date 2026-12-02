/* vpncloud.blog — Interactive 2-4 Airport Comparison Tool */
(function () {
  "use strict";

  var container = document.getElementById("compare-app");
  if (!container || !window.VPNCLOUD_AIRPORTS) return;

  var base = document.documentElement.getAttribute("data-base") || ".";
  var airports = window.VPNCLOUD_AIRPORTS;
  var selected = ["breezenet", "muguang", "feimaoyun"];

  function rel(path) {
    return base === "." ? path : base + "/" + path;
  }

  function formatPerGb(a) {
    if (!a.plans || !a.plans.length) return "尚未核实";
    var p = a.plans[0];
    if (!p.price || !p.trafficGb) return "尚未核实";
    var effectiveGb = p.trafficGb / (p.multiplier || 1);
    var perGb = p.price / effectiveGb;
    return "约 ¥" + perGb.toFixed(3) + " / GB (" + p.billingCycleLabel + ")";
  }

  function statusBadge(status) {
    if (status === "tested") return '<span class="badge badge-green">实测核验</span>';
    if (status === "official-data") return '<span class="badge badge-blue">公开参考资料</span>';
    return '<span class="badge badge-warn">尚未核实</span>';
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toggleSlug(slug) {
    var idx = selected.indexOf(slug);
    if (idx !== -1) {
      selected.splice(idx, 1);
    } else {
      if (selected.length >= 4) {
        selected.shift();
      }
      selected.push(slug);
    }
    render();
  }

  function render() {
    var pillsHtml = airports
      .map(function (a) {
        var active = selected.indexOf(a.slug) !== -1;
        return (
          '<button type="button" class="compare-pill' + (active ? " is-selected" : "") + '" data-slug="' + esc(a.slug) + '">' +
          (active ? "✓ " : "+ ") + esc(a.name) +
          "</button>"
        );
      })
      .join("");

    var chosen = selected
      .map(function (slug) {
        return airports.find(function (a) {
          return a.slug === slug;
        });
      })
      .filter(Boolean);

    var bodyHtml = "";
    if (chosen.length < 2) {
      bodyHtml =
        '<div class="empty-state">' +
        "<p><strong>请至少选择 2 家机场进行横向比较（最多 4 家）</strong></p>" +
        "<p>当前已选：" + chosen.length + " 家。点击上方品牌按钮即可添加对比。</p>" +
        "</div>";
    } else {
      var headerCells = chosen
        .map(function (a) {
          return (
            "<th>" +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">' +
            "<span>" + esc(a.name) + "</span>" +
            '<button type="button" class="btn btn-secondary btn-sm" data-remove="' + esc(a.slug) + '" aria-label="移除 ' + esc(a.name) + '">移除</button>' +
            "</div>" +
            "</th>"
          );
        })
        .join("");

      var rows = [
        {
          label: "资料状态",
          fn: function (a) {
            return statusBadge(a.testStatus) + "<br><small>核验：" + esc(a.lastVerified || "尚未核实") + "</small>";
          }
        },
        {
          label: "起步参考价",
          fn: function (a) {
            var coupon = a.couponCode ? "<br><span class=\"badge badge-green\">优惠码：" + esc(a.couponCode) + "</span>" : "";
            return (a.startingPrice ? "约 ¥" + a.startingPrice + " (" + esc(a.startingCycleLabel) + ")" : "尚未核实") + coupon;
          }
        },
        {
          label: "基础套餐流量",
          fn: function (a) {
            return a.plans && a.plans[0] ? esc(a.plans[0].name + " · " + a.plans[0].trafficLabel) : "尚未核实";
          }
        },
        {
          label: "参考每 GB 成本",
          fn: function (a) {
            return formatPerGb(a);
          }
        },
        {
          label: "线路与协议",
          fn: function (a) {
            return esc((a.lineType || "尚未核实") + " / " + (a.protocols.length ? a.protocols.join(", ") : "尚未核实"));
          }
        },
        {
          label: "节点地区",
          fn: function (a) {
            return a.regions.length ? esc(a.regions.join("、")) : "尚未核实";
          }
        },
        {
          label: "设备限制",
          fn: function (a) {
            return esc(a.deviceLimit || "尚未核实");
          }
        },
        {
          label: "AI 支持（参考）",
          fn: function (a) {
            return a.aiSupport && a.aiSupport.length ? esc(a.aiSupport.join("、")) : "尚未核实";
          }
        },
        {
          label: "流媒体支持（参考）",
          fn: function (a) {
            return a.streamingSupport && a.streamingSupport.length ? esc(a.streamingSupport.join("、")) : "尚未核实";
          }
        },
        {
          label: "主要优点",
          fn: function (a) {
            return "<ul style='margin:0;padding-left:1rem;'>" + a.advantages.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
          }
        },
        {
          label: "注意事项 / 缺点",
          fn: function (a) {
            return "<ul style='margin:0;padding-left:1rem;'>" + a.disadvantages.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
          }
        },
        {
          label: "实测速度",
          fn: function () {
            return '<span class="badge badge-warn">尚未核实（无虚构测速）</span>';
          }
        },
        {
          label: "直达官网 / 评测",
          fn: function (a) {
            return (
              '<a class="btn btn-primary btn-sm" href="' + esc(a.affiliateUrl) + '" target="_blank" rel="noopener noreferrer nofollow">直达官网</a> ' +
              '<a class="btn btn-secondary btn-sm" href="' + rel("review/" + a.slug + "/index.html") + '">阅读评测</a>'
            );
          }
        }
      ];

      var rowsHtml = rows
        .map(function (r) {
          return (
            "<tr><th>" +
            esc(r.label) +
            "</th>" +
            chosen
              .map(function (a) {
                return "<td>" + r.fn(a) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("");

      bodyHtml =
        '<div class="table-wrap">' +
        "<table><thead><tr><th>比较维度</th>" +
        headerCells +
        "</tr></thead><tbody>" +
        rowsHtml +
        "</tbody></table></div>";
    }

    container.innerHTML =
      '<div class="compare-controls">' +
      '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;align-items:center;">' +
      "<strong>选择 2–4 家机场对比（已选 " + chosen.length + "/4）：</strong>" +
      '<button type="button" class="btn btn-secondary btn-sm" id="compare-reset">恢复默认对比</button>' +
      "</div>" +
      '<div class="compare-pills">' + pillsHtml + "</div>" +
      "</div>" +
      bodyHtml;

    container.querySelectorAll("[data-slug]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleSlug(btn.getAttribute("data-slug"));
      });
    });

    container.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleSlug(btn.getAttribute("data-remove"));
      });
    });

    var resetBtn = document.getElementById("compare-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        selected = ["breezenet", "muguang", "feimaoyun"];
        render();
      });
    }
  }

  render();
})();
