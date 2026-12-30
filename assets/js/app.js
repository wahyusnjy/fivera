(function () {
  "use strict";

  var html = document.documentElement;
  var STORAGE_KEY = "fivera-config";

  var DEFAULT_CONFIG = {
    uiStyle: "native",
    theme: "light",
    sidenavColor: "dark",
    topbarColor: "light",
    sidenavSize: "default",
    layoutWidth: "fluid",
    sidenavUser: false,
  };

  var PRESETS = {
    default: { uiStyle: "native", theme: "light", sidenavColor: "dark", topbarColor: "light" },
    minimal: { uiStyle: "native", theme: "light", sidenavColor: "gray", topbarColor: "gray" },
    modern: { uiStyle: "native", theme: "light", sidenavColor: "gradient", topbarColor: "light" },
    material: { uiStyle: "native", theme: "light", sidenavColor: "light", topbarColor: "light" },
    saas: { uiStyle: "native", theme: "light", sidenavColor: "navy", topbarColor: "light" },
    flat: { uiStyle: "native", theme: "light", sidenavColor: "gray", topbarColor: "light" },
    galaxy: { uiStyle: "native", theme: "dark", sidenavColor: "dark", topbarColor: "dark" },
    luxe: { uiStyle: "native", theme: "light", sidenavColor: "light", topbarColor: "dark" },
    shadcn: { uiStyle: "shadcn", theme: "light", sidenavColor: "light", topbarColor: "light" },
    "shadcn-dark": { uiStyle: "shadcn", theme: "dark", sidenavColor: "dark", topbarColor: "dark" },
    astryx: { uiStyle: "astryx", theme: "light", sidenavColor: "light", topbarColor: "light" },
    "astryx-dark": { uiStyle: "astryx", theme: "dark", sidenavColor: "dark", topbarColor: "dark" },
  };

  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var config = loadConfig();

  function loadConfig() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return Object.assign({}, DEFAULT_CONFIG, JSON.parse(raw));
    } catch (e) {
      /* storage unavailable */
    }
    return Object.assign({}, DEFAULT_CONFIG);
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      /* storage unavailable */
    }
  }

  function resolvedTheme() {
    return config.theme === "system" ? (mq.matches ? "dark" : "light") : config.theme;
  }

  function isDark() {
    return html.getAttribute("data-theme") === "dark";
  }

  function isDesktop() {
    return window.matchMedia("(min-width: 1024px)").matches;
  }

  /* ---------------------------------------------------------------
     Theme + customizer state
     --------------------------------------------------------------- */
  function applyConfig() {
    html.setAttribute("data-ui-style", config.uiStyle || "native");
    html.setAttribute("data-theme", resolvedTheme());
    html.setAttribute("data-sidenav-color", config.sidenavColor);
    html.setAttribute("data-topbar-color", config.topbarColor);
    html.setAttribute("data-sidenav-size", config.sidenavSize);
    html.setAttribute("data-layout-width", config.layoutWidth);
    if (config.sidenavUser) html.setAttribute("data-sidenav-user", "true");
    else html.removeAttribute("data-sidenav-user");

    var icon = document.getElementById("theme-icon");
    if (icon) {
      icon.className = resolvedTheme() === "dark" ? "ti ti-sun text-[19px]" : "ti ti-moon text-[19px]";
    }
    var collapseBtn = document.getElementById("sidenav-collapse");
    if (collapseBtn) {
      var collapseLabel = config.sidenavSize === "compact" ? "Expand sidebar" : "Collapse sidebar";
      collapseBtn.setAttribute("aria-label", collapseLabel);
      collapseBtn.setAttribute("title", collapseLabel);
    }
    syncMenuTitles();
  }

  function syncMenuTitles() {
    document.querySelectorAll(".app-sidenav .fv-menu-link").forEach(function (link) {
      var textEl = link.querySelector(".menu-text");
      if (!textEl) return;
      if (config.sidenavSize === "compact") link.setAttribute("title", textEl.textContent.trim());
      else link.removeAttribute("title");
    });
  }

  function syncCustomizer() {
    document.querySelectorAll("input[data-ui-style]").forEach(function (el) {
      el.checked = el.value === (config.uiStyle || "native");
    });
    document.querySelectorAll("input[data-color-scheme]").forEach(function (el) {
      el.checked = el.value === config.theme;
    });
    document.querySelectorAll("input[data-topbar-color]").forEach(function (el) {
      el.checked = el.value === config.topbarColor;
    });
    document.querySelectorAll("input[data-sidenav-color]").forEach(function (el) {
      el.checked = el.value === config.sidenavColor;
    });
    document.querySelectorAll("input[data-sidenav-size]").forEach(function (el) {
      el.checked = el.value === config.sidenavSize;
    });
    document.querySelectorAll("input[data-layout-width]").forEach(function (el) {
      el.checked = el.value === config.layoutWidth;
    });
    var userToggle = document.getElementById("sidenav-user-toggle");
    if (userToggle) userToggle.checked = !!config.sidenavUser;

    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      var preset = PRESETS[btn.dataset.preset];
      var active =
        !!preset &&
        (preset.uiStyle || "native") === (config.uiStyle || "native") &&
        preset.theme === config.theme &&
        preset.sidenavColor === config.sidenavColor &&
        preset.topbarColor === config.topbarColor;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* ---------------------------------------------------------------
     Sidebar
     --------------------------------------------------------------- */
  var sidenav = document.getElementById("app-sidenav");

  function openSidebar() {
    sidenav.classList.add("is-open");
    html.classList.add("sidebar-open");
  }

  function closeSidebar() {
    sidenav.classList.remove("is-open");
    html.classList.remove("sidebar-open");
  }

  function toggleSidenav() {
    if (config.sidenavSize === "offcanvas" || !isDesktop()) {
      if (sidenav.classList.contains("is-open")) closeSidebar();
      else openSidebar();
      return;
    }
    config.sidenavSize = config.sidenavSize === "compact" ? "default" : "compact";
    closeSidebar();
    applyConfig();
    saveConfig();
    syncCustomizer();
  }

  /* ---------------------------------------------------------------
     Dropdowns
     --------------------------------------------------------------- */
  function closeAllDropdowns(except) {
    document.querySelectorAll(".fv-dd.is-open").forEach(function (dd) {
      if (dd !== except) dd.classList.remove("is-open");
    });
  }

  /* ---------------------------------------------------------------
     Customizer panel
     --------------------------------------------------------------- */
  var customizer = document.getElementById("customizer");
  var customizerBackdrop = document.getElementById("customizer-backdrop");

  function openCustomizer() {
    syncCustomizer();
    customizer.classList.remove("translate-x-full");
    customizer.setAttribute("aria-hidden", "false");
    customizerBackdrop.classList.remove("pointer-events-none", "opacity-0");
  }

  function closeCustomizer() {
    customizer.classList.add("translate-x-full");
    customizer.setAttribute("aria-hidden", "true");
    customizerBackdrop.classList.add("pointer-events-none", "opacity-0");
  }

  function customizerIsOpen() {
    return !customizer.classList.contains("translate-x-full");
  }

  /* ---------------------------------------------------------------
     Charts
     --------------------------------------------------------------- */
  var chartState = {
    donut: [52, 31, 25],
    tab: "week",
    charts: [],
    donutChart: null,
    salesChart: null,
    map: null,
  };

  var SALES = {
    day: {
      revenue: 3184.5,
      orders: 184,
      growth: 2.4,
      area: [12, 18, 15, 24, 21, 30, 27, 36, 33, 42, 38, 46, 41, 52, 47, 58, 54, 64, 58, 49, 42, 50, 45, 55, 62],
      line: [20, 26, 22, 30, 26, 34, 28, 38, 32, 28, 24, 30, 26, 36, 32, 40, 36, 44, 38, 30, 24, 32, 28, 38, 44],
    },
    week: {
      revenue: 24318.75,
      orders: 1942,
      growth: 8.6,
      area: [26, 26, 26, 34, 34, 34, 42, 42, 42, 50, 50, 50, 44, 44, 68, 68, 82, 82, 70, 70, 38, 38, 48, 52, 52],
      line: [36, 36, 36, 46, 46, 38, 30, 30, 30, 22, 22, 30, 30, 38, 38, 35, 35, 36, 37, 35, 46, 46, 50, 50, 50],
    },
    month: {
      revenue: 86420.3,
      orders: 7482,
      growth: 14.85,
      area: [34, 38, 42, 46, 52, 50, 58, 64, 62, 70, 76, 72, 78, 84, 80, 88, 92, 86, 82, 90, 94, 88, 92, 96, 98],
      line: [46, 44, 50, 48, 54, 52, 56, 54, 60, 58, 64, 60, 66, 62, 68, 66, 72, 68, 70, 66, 72, 70, 74, 72, 76],
    },
  };

  function chartColors() {
    var cs = getComputedStyle(html);
    function v(name) {
      return cs.getPropertyValue(name).trim();
    }
    return {
      primary: v("--fv-chart-primary"),
      secondary: v("--fv-chart-secondary"),
      teal: v("--fv-chart-teal"),
      gold: v("--fv-chart-gold"),
      gray: v("--fv-chart-gray"),
      grid: v("--fv-chart-grid"),
      muted: v("--fv-chart-muted"),
      ink: v("--fv-chart-ink"),
      map: v("--fv-map-region"),
      mapStroke: v("--fv-map-stroke"),
    };
  }

  function makeChart(el, options) {
    if (!window.ApexCharts || !el) return null;
    var chart = new ApexCharts(el, options);
    chart.render();
    chartState.charts.push(chart);
    return chart;
  }

  function donutOptions() {
    var c = chartColors();
    var dark = isDark();
    return {
      chart: {
        type: "donut",
        height: 210,
        fontFamily: "Nunito, sans-serif",
        animations: { speed: 500 },
      },
      series: chartState.donut.slice(),
      labels: ["Direct", "Marketplace", "Retail"],
      colors: [c.primary, c.gold, c.gray],
      stroke: { width: 0 },
      dataLabels: { enabled: false },
      legend: { show: false },
      plotOptions: {
        pie: {
          donut: {
            size: "74%",
            labels: { show: false },
          },
        },
      },
      tooltip: {
        theme: dark ? "dark" : "light",
        y: { formatter: function (val) { return val + "k"; } },
      },
    };
  }

  function weeklyOptions() {
    var c = chartColors();
    var dark = isDark();
    return {
      series: [{ name: "Orders", data: [128, 164, 142, 198, 176, 214, 158] }],
      chart: {
        type: "bar",
        height: 247,
        toolbar: { show: false },
        fontFamily: "Nunito, sans-serif",
      },
      plotOptions: {
        bar: { borderRadius: 6, columnWidth: "36%", borderRadiusApplication: "end" },
      },
      colors: [c.primary],
      fill: {
        type: "gradient",
        gradient: { type: "vertical", shadeIntensity: 0.25, opacityFrom: 1, opacityTo: 0.55, stops: [0, 100] },
      },
      dataLabels: { enabled: false },
      grid: { borderColor: c.grid, strokeDashArray: 6, padding: { top: -8, left: 4, right: 4 } },
      xaxis: {
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: c.muted, fontSize: "11.5px" } },
      },
      yaxis: { labels: { style: { colors: c.muted, fontSize: "11px" } } },
      tooltip: { theme: dark ? "dark" : "light" },
    };
  }

  function salesOptions() {
    var c = chartColors();
    var dark = isDark();
    var d = SALES[chartState.tab];
    return {
      chart: {
        type: "line",
        height: 330,
        toolbar: { show: false },
        fontFamily: "Nunito, sans-serif",
      },
      series: [
        { name: "Total Revenue", type: "area", data: d.area.slice() },
        { name: "Orders", type: "line", data: d.line.slice() },
      ],
      colors: [c.secondary, c.teal],
      stroke: { width: [3, 2], curve: "smooth", dashArray: [0, 8] },
      fill: {
        opacity: [0.9, 0.9],
        type: ["gradient", "solid"],
        gradient: {
          type: "vertical",
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0,
          stops: [0, 72],
        },
      },
      grid: {
        strokeDashArray: 6,
        borderColor: c.grid,
        padding: { left: 4, right: 8, top: 6 },
      },
      xaxis: {
        type: "category",
        categories: Array.from({ length: 25 }, function (_, i) { return String(i + 1); }),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: c.muted, fontSize: "11px" }, offsetY: 2 },
      },
      yaxis: {
        tickAmount: 4,
        min: 0,
        max: 100,
        labels: {
          style: { colors: c.muted, fontSize: "11px" },
          offsetX: -4,
          formatter: function (v) { return Math.round(v) + "k"; },
        },
      },
      dataLabels: { enabled: false },
      markers: { size: 0 },
      legend: {
        offsetY: 8,
        labels: { colors: c.muted },
        markers: { size: 5 },
        itemMargin: { horizontal: 8 },
      },
      tooltip: {
        theme: dark ? "dark" : "light",
        y: { formatter: function (v) { return "$" + v + "k"; } },
      },
    };
  }

  function createMap() {
    var el = document.getElementById("revenue-by-location");
    if (!el || !window.jsVectorMap) return;
    el.innerHTML = "";
    var c = chartColors();
    var dark = isDark();

    chartState.map = new jsVectorMap({
      selector: el,
      map: "world_merc",
      zoomOnScroll: false,
      zoomButtons: false,
      markers: [
        { name: "United States", coords: [37.0902, -95.7129] },
        { name: "Canada", coords: [56.1304, -106.3468] },
        { name: "Brazil", coords: [-14.235, -51.9253] },
        { name: "Germany", coords: [51.1657, 10.4515] },
        { name: "Spain", coords: [40.4637, -3.7492] },
        { name: "UAE", coords: [23.4241, 53.8478] },
        { name: "India", coords: [20.5937, 78.9629] },
        { name: "Japan", coords: [36.2048, 138.2529] },
        { name: "South Korea", coords: [35.9078, 127.7669] },
        { name: "Australia", coords: [-25.2744, 133.7751] },
      ],
      lines: [
        { from: "United States", to: "Germany" },
        { from: "Canada", to: "Spain" },
        { from: "Brazil", to: "UAE" },
        { from: "India", to: "Japan" },
        { from: "Japan", to: "Australia" },
        { from: "South Korea", to: "United States" },
        { from: "Germany", to: "India" },
        { from: "Australia", to: "UAE" },
      ],
      regionStyle: {
        initial: {
          stroke: c.mapStroke,
          strokeWidth: 0.4,
          fill: c.map,
          fillOpacity: dark ? 0.55 : 0.75,
        },
      },
      markerStyle: {
        initial: { fill: c.secondary, stroke: "#ffffff", strokeWidth: 1.5 },
        selected: { fill: c.secondary },
      },
      lineStyle: {
        stroke: c.primary,
        strokeWidth: 1,
        strokeDasharray: "4 4",
        animation: true,
      },
    });
  }

  function createWorldMap() {
    var el = document.getElementById("world-map");
    if (!el || !window.jsVectorMap) return;
    el.innerHTML = "";
    var c = chartColors();
    var dark = isDark();

    chartState.map = new jsVectorMap({
      selector: el,
      map: "world_merc",
      zoomOnScroll: false,
      zoomButtons: false,
      markers: [
        { name: "New York", coords: [40.7128, -74.006] },
        { name: "London", coords: [51.5074, -0.1278] },
        { name: "Berlin", coords: [52.52, 13.405] },
        { name: "Dubai", coords: [25.2048, 55.2708] },
        { name: "Mumbai", coords: [19.076, 72.8777] },
        { name: "Singapore", coords: [1.3521, 103.8198] },
        { name: "Tokyo", coords: [35.6762, 139.6503] },
        { name: "Sydney", coords: [-33.8688, 151.2093] },
        { name: "Sao Paulo", coords: [-23.5505, -46.6333] },
        { name: "Cape Town", coords: [-33.9249, 18.4241] },
      ],
      regionStyle: {
        initial: {
          stroke: c.mapStroke,
          strokeWidth: 0.4,
          fill: c.map,
          fillOpacity: dark ? 0.55 : 0.75,
        },
      },
      markerStyle: {
        initial: { fill: c.primary, stroke: "#ffffff", strokeWidth: 1.5 },
        selected: { fill: c.primary },
      },
    });

    document.querySelectorAll("[data-map-focus]").forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        var region = btn.getAttribute("data-map-focus");
        document.querySelectorAll("[data-map-focus]").forEach(function (b) {
          b.classList.remove("fv-btn-primary");
          b.classList.add("fv-btn-outline");
        });
        btn.classList.remove("fv-btn-outline");
        btn.classList.add("fv-btn-primary");
        if (!chartState.map || !chartState.map.setFocus) return;
        var presets = {
          world: { scale: 1, animate: true },
          americas: { regions: ["US", "BR"], animate: true },
          europe: { regions: ["GB", "DE", "FR"], animate: true },
          apac: { regions: ["JP", "SG", "AU"], animate: true },
        };
        if (region === "world") {
          chartState.map.reset();
        } else if (presets[region]) {
          chartState.map.setFocus(presets[region]);
        }
      });
    });
  }

  function createExtraMaps() {
    if (!window.jsVectorMap) return;
    var c = chartColors();
    var dark = isDark();
    chartState.extraMaps = chartState.extraMaps || [];

    var choroEl = document.getElementById("choropleth-map");
    if (choroEl) {
      choroEl.innerHTML = "";
      chartState.extraMaps.push(new jsVectorMap({
        selector: choroEl,
        map: "world_merc",
        zoomOnScroll: false,
        zoomButtons: true,
        regionStyle: {
          initial: {
            stroke: c.mapStroke,
            strokeWidth: 0.4,
            fill: c.map,
            fillOpacity: dark ? 0.55 : 0.75,
          },
        },
        series: {
          regions: [{
            attribute: "fill",
            scale: {
              high: c.primary,
              medium: c.secondary,
              growing: c.teal,
            },
            values: {
              US: "high",
              GB: "high",
              DE: "high",
              JP: "high",
              CA: "medium",
              FR: "medium",
              AU: "medium",
              SG: "medium",
              ID: "growing",
              IN: "growing",
              BR: "growing",
              AE: "growing",
            },
          }],
        },
      }));
    }

    var hubsEl = document.getElementById("hubs-map");
    if (hubsEl) {
      hubsEl.innerHTML = "";
      var hubs = [
        { name: "US East Hub (Newark)", coords: [40.7357, -74.1724] },
        { name: "EU West Hub (London)", coords: [51.5074, -0.1278] },
        { name: "MENA Hub (Dubai)", coords: [25.2048, 55.2708] },
        { name: "APAC Hub (Singapore)", coords: [1.3521, 103.8198] },
        { name: "East Asia Hub (Tokyo)", coords: [35.6762, 139.6503] },
        { name: "Oceania Hub (Sydney)", coords: [-33.8688, 151.2093] },
      ];
      chartState.extraMaps.push(new jsVectorMap({
        selector: hubsEl,
        map: "world_merc",
        zoomOnScroll: false,
        zoomButtons: true,
        markers: hubs,
        lines: [
          { from: "US East Hub (Newark)", to: "EU West Hub (London)" },
          { from: "EU West Hub (London)", to: "MENA Hub (Dubai)" },
          { from: "MENA Hub (Dubai)", to: "APAC Hub (Singapore)" },
          { from: "APAC Hub (Singapore)", to: "East Asia Hub (Tokyo)" },
          { from: "APAC Hub (Singapore)", to: "Oceania Hub (Sydney)" },
        ],
        regionStyle: {
          initial: {
            stroke: c.mapStroke,
            strokeWidth: 0.4,
            fill: c.map,
            fillOpacity: dark ? 0.5 : 0.7,
          },
        },
        markerStyle: {
          initial: { fill: c.gold, stroke: "#ffffff", strokeWidth: 2, r: 6 },
        },
        lineStyle: {
          stroke: c.primary,
          strokeWidth: 1.8,
          strokeDasharray: "4 4",
          animation: true,
        },
      }));
    }
  }

  function initExtraCharts(c, dark) {
    function add(id, options) {
      var el = document.getElementById(id);
      if (el) makeChart(el, options);
    }

    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var tip = dark ? "dark" : "light";

    function donut(id, series, labels, colors, height) {
      add(id, {
        chart: { type: "donut", height: height, fontFamily: "Nunito, sans-serif" },
        series: series,
        labels: labels,
        colors: colors,
        stroke: { width: 0 },
        dataLabels: { enabled: false },
        legend: {
          position: "bottom",
          labels: { colors: c.muted },
          markers: { size: 5 },
          itemMargin: { horizontal: 8 },
        },
        plotOptions: { pie: { donut: { size: "72%" } } },
        tooltip: { theme: tip },
      });
    }

    function column(id, categories, data, color, height) {
      add(id, {
        chart: { type: "bar", height: height, toolbar: { show: false }, fontFamily: "Nunito, sans-serif" },
        series: [{ name: "Value", data: data }],
        colors: [color],
        plotOptions: { bar: { borderRadius: 5, columnWidth: "40%" } },
        dataLabels: { enabled: false },
        grid: { borderColor: c.grid, strokeDashArray: 6 },
        xaxis: {
          categories: categories,
          axisBorder: { show: false },
          axisTicks: { show: false },
          labels: { style: { colors: c.muted, fontSize: "11px" } },
        },
        yaxis: { labels: { style: { colors: c.muted, fontSize: "11px" } } },
        tooltip: { theme: tip },
      });
    }

    function area(id, categories, series, colors, height, extra) {
      add(
        id,
        Object.assign(
          {
            chart: { type: "line", height: height, toolbar: { show: false }, fontFamily: "Nunito, sans-serif" },
            series: series,
            colors: colors,
            stroke: { width: 2.5, curve: "smooth" },
            fill: {
              type: "gradient",
              gradient: { shadeIntensity: 0.3, opacityFrom: 0.4, opacityTo: 0, stops: [0, 90] },
            },
            dataLabels: { enabled: false },
            grid: { borderColor: c.grid, strokeDashArray: 6, padding: { left: 4, right: 8 } },
            xaxis: {
              categories: categories,
              axisBorder: { show: false },
              axisTicks: { show: false },
              labels: { style: { colors: c.muted, fontSize: "11px" } },
            },
            yaxis: { labels: { style: { colors: c.muted, fontSize: "11px" } } },
            legend: {
              position: "top",
              horizontalAlign: "right",
              labels: { colors: c.muted },
              markers: { size: 5 },
              itemMargin: { horizontal: 8 },
            },
            tooltip: { theme: tip },
          },
          extra || {}
        )
      );
    }

    area(
      "traffic-chart",
      months,
      [
        { name: "Visitors", data: [32, 41, 38, 52, 48, 62, 58, 71, 66, 82, 78, 94] },
        { name: "New Users", data: [14, 18, 16, 22, 20, 27, 25, 31, 29, 36, 33, 41] },
      ],
      [c.primary, c.secondary],
      300
    );
    donut("sources-chart", [48, 26, 16, 10], ["Organic", "Direct", "Referral", "Social"], [c.primary, c.secondary, c.teal, c.gold], 300);

    column("crm-deals-chart", ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed"], [24, 18, 12, 9, 15], c.primary, 300);
    donut("crm-sources-chart", [34, 26, 22, 18], ["Referral", "Website", "Campaign", "Outbound"], [c.primary, c.gold, c.teal, c.secondary], 300);

    area(
      "cashflow-chart",
      months,
      [
        { name: "Income", type: "area", data: [28, 32, 30, 38, 36, 42, 40, 46, 44, 50, 48, 54] },
        { name: "Expenses", type: "line", data: [18, 20, 19, 22, 21, 24, 23, 26, 25, 28, 26, 28] },
      ],
      [c.teal, c.danger],
      300,
      {
        stroke: { width: [2.5, 2], curve: "smooth", dashArray: [0, 6] },
        fill: {
          type: ["gradient", "solid"],
          opacity: [0.9, 0],
          gradient: { opacityFrom: 0.35, opacityTo: 0, stops: [0, 90] },
        },
        yaxis: {
          labels: {
            style: { colors: c.muted, fontSize: "11px" },
            formatter: function (v) { return "$" + Math.round(v) + "k"; },
          },
        },
      }
    );
    donut("finance-category-chart", [32, 24, 18, 14, 12], ["Payroll", "Operations", "Marketing", "Tools", "Other"], [c.primary, c.secondary, c.teal, c.gold, c.gray], 300);

    donut("project-status-chart", [46, 28, 18, 8], ["On Track", "At Risk", "Delayed", "Completed"], [c.primary, c.gold, c.danger, c.teal], 300);
    column("project-tasks-chart", days, [12, 18, 14, 22, 16, 9, 6], c.secondary, 300);

    column("inventory-chart", ["Sofas", "Chairs", "Tables", "Beds", "Storage", "Lighting"], [142, 208, 96, 74, 181, 141], c.teal, 280);
    column("report-sales-chart", months, [42, 48, 45, 58, 61, 55, 68, 72, 66, 79, 84, 91], c.primary, 300);
    donut("report-channel-chart", [42, 28, 18, 12], ["Store", "Online", "Wholesale", "Marketplace"], [c.primary, c.gold, c.teal, c.secondary], 300);

    area("chart-area-demo", months, [{ name: "Revenue", data: [12, 19, 14, 26, 22, 31, 28, 38, 35, 44, 41, 52] }], [c.primary], 280);
    column("chart-bar-demo", ["Q1", "Q2", "Q3", "Q4"], [19, 28, 24, 34], c.secondary, 280);
    donut("chart-donut-demo", [38, 27, 20, 15], ["Product", "Services", "Support", "Other"], [c.primary, c.teal, c.gold, c.secondary], 280);
    area(
      "chart-line-demo",
      months,
      [
        { name: "This Year", type: "line", data: [30, 42, 38, 55, 48, 62, 58, 74, 66, 84, 78, 92] },
        { name: "Last Year", type: "line", data: [22, 28, 26, 34, 31, 39, 36, 45, 42, 50, 47, 56] },
      ],
      [c.primary, c.gold],
      280,
      {
        stroke: { width: [2.5, 2], curve: "smooth", dashArray: [0, 6] },
        fill: { type: "solid", opacity: [0, 0] },
      }
    );
  }

  function destroyCharts() {
    chartState.charts.forEach(function (chart) {
      try {
        chart.destroy();
      } catch (e) {
        /* already destroyed */
      }
    });
    chartState.charts = [];
    chartState.donutChart = null;
    chartState.salesChart = null;
    if (chartState.map) {
      try {
        chartState.map.destroy();
      } catch (e) {
        /* already destroyed */
      }
      chartState.map = null;
    }
    if (chartState.extraMaps && chartState.extraMaps.length) {
      chartState.extraMaps.forEach(function (m) {
        try {
          m.destroy();
        } catch (e) {
          /* already destroyed */
        }
      });
      chartState.extraMaps = [];
    }
  }

  function updateDonutTotal() {
    var totalEl = document.getElementById("donut-total");
    if (totalEl) {
      totalEl.textContent = String(chartState.donut.reduce(function (a, b) { return a + b; }, 0));
    }
  }

  function initCharts() {
    destroyCharts();
    if (window.ApexCharts) {
      chartState.donutChart = makeChart(document.getElementById("store-performance-chart"), donutOptions());
      makeChart(document.getElementById("weekly-performance-chart"), weeklyOptions());
      chartState.salesChart = makeChart(document.getElementById("sales-report-chart"), salesOptions());
      initExtraCharts(chartColors(), isDark());
    }
    createMap();
    createWorldMap();
    createExtraMaps();
    updateDonutTotal();
  }

  function refreshCharts() {
    initCharts();
  }

  /* ---------------------------------------------------------------
     Number counters
     --------------------------------------------------------------- */
  function formatNumber(value, decimals) {
    if (decimals > 0) {
      return value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    }
    return Math.round(value).toLocaleString("en-US");
  }

  function animateNumber(el, to, decimals, duration) {
    duration = duration || 850;
    var from = parseFloat(el.dataset.from || "0");
    var start = performance.now();

    function tick(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(from + (to - from) * eased, decimals);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(to, decimals);
        el.dataset.from = String(to);
      }
    }
    requestAnimationFrame(tick);
  }

  function animateStatById(id, to, decimals) {
    var el = document.getElementById(id);
    if (el) animateNumber(el, to, decimals);
  }

  var salesTabs = document.querySelectorAll("[data-sales-tab]");

  function setSalesTab(tab) {
    if (!SALES[tab]) return;
    chartState.tab = tab;
    salesTabs.forEach(function (btn) {
      var active = btn.dataset.salesTab === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    var d = SALES[tab];
    animateStatById("sales-revenue", d.revenue, 2);
    animateStatById("sales-orders", d.orders, 0);
    animateStatById("sales-growth", d.growth, 2);
    if (chartState.salesChart) {
      chartState.salesChart.updateSeries([
        { name: "Total Revenue", type: "area", data: d.area.slice() },
        { name: "Orders", type: "line", data: d.line.slice() },
      ]);
    }
  }

  /* ---------------------------------------------------------------
     Table pagination
     --------------------------------------------------------------- */
  function initTables() {
    document.querySelectorAll("[data-table]").forEach(function (card) {
      var rows = Array.from(card.querySelectorAll("tbody tr"));
      var perPage = parseInt(card.dataset.rowsPerPage || "6", 10);
      var totalPages = Math.max(1, Math.ceil(rows.length / perPage));
      var info = card.querySelector("[data-table-info]");
      var pager = card.querySelector("[data-table-pager]");
      var page = 1;

      function makePageBtn(label, disabled, onClick, icon) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "fv-page-btn";
        if (icon) {
          var i = document.createElement("i");
          i.className = "ti " + icon + " text-[13px]";
          btn.appendChild(i);
        } else {
          btn.textContent = label;
        }
        btn.disabled = disabled;
        btn.addEventListener("click", onClick);
        return btn;
      }

      function render() {
        var start = (page - 1) * perPage;
        var end = Math.min(start + perPage, rows.length);
        rows.forEach(function (row, i) {
          row.classList.toggle("hidden", i < start || i >= end);
        });
        if (info) info.textContent = "Showing " + (start + 1) + "–" + end + " of " + rows.length + " entries";
        if (pager) {
          pager.innerHTML = "";
          pager.appendChild(makePageBtn("", page === 1, function () { page--; render(); }, "ti-chevron-left"));
          for (var p = 1; p <= totalPages; p++) {
            (function (target) {
              var btn = makePageBtn(String(target), false, function () { page = target; render(); });
              if (target === page) {
                btn.classList.add("is-active");
                btn.setAttribute("aria-current", "page");
              }
              pager.appendChild(btn);
            })(p);
          }
          pager.appendChild(makePageBtn("", page === totalPages, function () { page++; render(); }, "ti-chevron-right"));
        }
      }

      render();
    });
  }

  /* ---------------------------------------------------------------
     Clock + date
     --------------------------------------------------------------- */
  var clockEl = document.getElementById("clock-widget");
  var dateEl = document.getElementById("today-date");

  function updateClock() {
    var now = new Date();
    if (clockEl) clockEl.textContent = now.toLocaleTimeString("en-US");
    if (dateEl) dateEl.textContent = now.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
  }

  /* ---------------------------------------------------------------
     Wire up events
     --------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    var anchor = e.target.closest('a[href="#"]');
    if (anchor) e.preventDefault();

    var toggle = e.target.closest(".fv-dd-toggle");
    if (toggle) {
      var dd = toggle.closest(".fv-dd");
      var willOpen = !dd.classList.contains("is-open");
      closeAllDropdowns(dd);
      dd.classList.toggle("is-open", willOpen);
      return;
    }

    var insideDropdown = e.target.closest(".fv-dd");
    if (insideDropdown) {
      var item = e.target.closest(".fv-dd-item, .fv-dd-menu a, .fv-dd-menu button");
      if (item) insideDropdown.classList.remove("is-open");
      return;
    }
    closeAllDropdowns();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeAllDropdowns();
    if (customizerIsOpen()) closeCustomizer();
    closeSidebar();
  });

  function syncModeColors() {
    var dark = resolvedTheme() === "dark";
    if (config.uiStyle === "shadcn" || config.uiStyle === "astryx") {
      config.sidenavColor = dark ? "dark" : "light";
      config.topbarColor = dark ? "dark" : "light";
    } else {
      if (config.topbarColor !== "gradient") {
        config.topbarColor = dark ? "dark" : "light";
      }
      if (dark && (config.sidenavColor === "light" || config.sidenavColor === "gray")) {
        config.sidenavColor = "dark";
      }
    }
  }

  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      config.theme = resolvedTheme() === "dark" ? "light" : "dark";
      syncModeColors();
      applyConfig();
      saveConfig();
      syncCustomizer();
      refreshCharts();
    });
  }

  mq.addEventListener("change", function () {
    if (config.theme === "system") {
      syncModeColors();
      applyConfig();
      syncCustomizer();
      refreshCharts();
    }
  });

  var customizerToggle = document.getElementById("customizer-toggle");
  if (customizerToggle) customizerToggle.addEventListener("click", openCustomizer);

  var customizerClose = document.getElementById("customizer-close");
  if (customizerClose) customizerClose.addEventListener("click", closeCustomizer);

  customizerBackdrop.addEventListener("click", closeCustomizer);

  var customizerReset = document.getElementById("customizer-reset");
  if (customizerReset) {
    customizerReset.addEventListener("click", function () {
      config = Object.assign({}, DEFAULT_CONFIG);
      closeSidebar();
      applyConfig();
      saveConfig();
      syncCustomizer();
      refreshCharts();
    });
  }

  customizer.addEventListener("change", function (e) {
    var target = e.target;
    if (target.matches("input[data-ui-style]")) {
      config.uiStyle = target.value;
      if (config.uiStyle === "shadcn" || config.uiStyle === "astryx") {
        config.sidenavColor = resolvedTheme() === "dark" ? "dark" : "light";
        config.topbarColor = resolvedTheme() === "dark" ? "dark" : "light";
      } else {
        config.sidenavColor = "dark";
        config.topbarColor = resolvedTheme() === "dark" ? "dark" : "light";
      }
      applyConfig();
      refreshCharts();
    } else if (target.matches("input[data-color-scheme]")) {
      config.theme = target.value;
      syncModeColors();
      applyConfig();
      refreshCharts();
    } else if (target.matches("input[data-topbar-color]")) {
      config.topbarColor = target.value;
      applyConfig();
    } else if (target.matches("input[data-sidenav-color]")) {
      config.sidenavColor = target.value;
      applyConfig();
    } else if (target.matches("input[data-sidenav-size]")) {
      config.sidenavSize = target.value;
      closeSidebar();
      applyConfig();
    } else if (target.matches("input[data-layout-width]")) {
      config.layoutWidth = target.value;
      applyConfig();
    } else if (target.matches("#sidenav-user-toggle")) {
      config.sidenavUser = target.checked;
      applyConfig();
    } else {
      return;
    }
    saveConfig();
    syncCustomizer();
  });

  document.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      config.uiStyle = preset.uiStyle || "native";
      config.theme = preset.theme;
      config.sidenavColor = preset.sidenavColor;
      config.topbarColor = preset.topbarColor;
      config.sidenavSize = "default";
      closeSidebar();
      applyConfig();
      saveConfig();
      syncCustomizer();
      refreshCharts();
    });
  });

  var sidenavCollapse = document.getElementById("sidenav-collapse");
  if (sidenavCollapse) sidenavCollapse.addEventListener("click", toggleSidenav);

  var sidenavMobileToggle = document.getElementById("sidenav-mobile-toggle");
  if (sidenavMobileToggle) {
    sidenavMobileToggle.addEventListener("click", function () {
      if (sidenav.classList.contains("is-open")) closeSidebar();
      else openSidebar();
    });
  }

  var sidenavClose = document.getElementById("sidenav-close");
  if (sidenavClose) sidenavClose.addEventListener("click", closeSidebar);

  var appBackdrop = document.getElementById("app-backdrop");
  if (appBackdrop) appBackdrop.addEventListener("click", closeSidebar);

  sidenav.addEventListener("click", function (e) {
    if (e.target.closest("a.fv-menu-link") && (!isDesktop() || config.sidenavSize === "offcanvas")) {
      closeSidebar();
    }
  });

  window.addEventListener("resize", function () {
    if (isDesktop() && config.sidenavSize !== "offcanvas" && sidenav.classList.contains("is-open")) {
      closeSidebar();
    }
  });

  document.querySelectorAll("[data-menu-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest(".fv-menu-group");
      if (config.sidenavSize === "compact" && isDesktop()) {
        config.sidenavSize = "default";
        applyConfig();
        saveConfig();
        syncCustomizer();
        group.classList.add("is-expanded");
        btn.setAttribute("aria-expanded", "true");
        return;
      }
      var expanded = group.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  });

  salesTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setSalesTab(btn.dataset.salesTab);
    });
  });

  var storeRefresh = document.getElementById("store-refresh");
  if (storeRefresh) {
    storeRefresh.addEventListener("click", function () {
      function rand(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      chartState.donut = [rand(28, 62), rand(28, 62), rand(18, 48)];
      updateDonutTotal();
      if (chartState.donutChart) chartState.donutChart.updateSeries(chartState.donut);
    });
  }

  var notifReadAll = document.getElementById("notif-read-all");
  if (notifReadAll) {
    notifReadAll.addEventListener("click", function () {
      var badge = document.getElementById("notif-badge");
      if (badge) badge.classList.add("hidden");
    });
  }

  /* ---------------------------------------------------------------
     Boot
     --------------------------------------------------------------- */
  var params = new URLSearchParams(window.location.search);
  if (params.has("preset") && PRESETS[params.get("preset")]) {
    var pCfg = PRESETS[params.get("preset")];
    config.uiStyle = pCfg.uiStyle || "native";
    config.theme = pCfg.theme;
    config.sidenavColor = pCfg.sidenavColor;
    config.topbarColor = pCfg.topbarColor;
    saveConfig();
  }
  var queryMap = {
    ui: "uiStyle",
    "ui-style": "uiStyle",
    theme: "theme",
    sidenav: "sidenavColor",
    "sidenav-color": "sidenavColor",
    topbar: "topbarColor",
    "topbar-color": "topbarColor",
    size: "sidenavSize",
    "sidenav-size": "sidenavSize",
    width: "layoutWidth",
    "layout-width": "layoutWidth",
    "sidenav-user": "sidenavUser",
  };
  var overridden = false;
  Object.keys(queryMap).forEach(function (key) {
    if (!params.has(key)) return;
    var field = queryMap[key];
    var value = params.get(key);
    if (field === "sidenavUser") config.sidenavUser = value === "true" || value === "1";
    else config[field] = value;
    overridden = true;
  });
  if (overridden) saveConfig();

  function syncActiveSidebar() {
    if (!sidenav) return;
    function normPath(p) {
      return p.replace(/\/$/, "/index.html");
    }
    var currentPath = normPath(window.location.pathname);
    var links = sidenav.querySelectorAll("a.fv-menu-link[href]");
    var matchedLink = null;

    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href === "#" || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;
      try {
        var linkPath = normPath(new URL(href, window.location.href).pathname);
        if (linkPath === currentPath) matchedLink = link;
      } catch (e) {
        /* ignore invalid URL */
      }
    });

    if (!matchedLink) return;

    sidenav.querySelectorAll(".fv-menu-link.is-active").forEach(function (el) {
      el.classList.remove("is-active");
    });
    sidenav.querySelectorAll(".fv-menu-group.is-expanded").forEach(function (grp) {
      grp.classList.remove("is-expanded");
      var btn = grp.querySelector(":scope > [data-menu-toggle]");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    matchedLink.classList.add("is-active");
    var parentGroup = matchedLink.closest(".fv-menu-group");
    while (parentGroup) {
      parentGroup.classList.add("is-expanded");
      var toggleBtn = parentGroup.querySelector(":scope > [data-menu-toggle]");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
      parentGroup = parentGroup.parentElement ? parentGroup.parentElement.closest(".fv-menu-group") : null;
    }
  }

  syncActiveSidebar();
  applyConfig();
  syncCustomizer();
  if (params.get("customizer") === "open") openCustomizer();
  updateClock();
  setInterval(updateClock, 1000);
  /* ---------------------------------------------------------------
     Searchable Select & Multi-Select Combobox
     --------------------------------------------------------------- */
  function initSearchableSelects() {
    document.querySelectorAll("[data-fv-select]").forEach(function (wrap) {
      if (wrap.dataset.bound) return;
      wrap.dataset.bound = "1";

      var isMulti = wrap.hasAttribute("data-multiple");
      var placeholder = wrap.getAttribute("data-placeholder") || "Select an option...";
      var trigger = wrap.querySelector("[data-select-trigger]");
      var labelEl = wrap.querySelector("[data-select-label]");
      var searchInput = wrap.querySelector("[data-select-search]");
      var options = Array.prototype.slice.call(wrap.querySelectorAll("[data-select-option]"));
      var emptyEl = wrap.querySelector("[data-select-empty]");

      function syncDisplay() {
        var selected = options.filter(function (o) {
          return o.classList.contains("is-selected");
        });
        if (!selected.length) {
          labelEl.innerHTML = '<span class="text-subtle">' + placeholder + "</span>";
          return;
        }
        if (!isMulti) {
          labelEl.textContent = selected[0].getAttribute("data-label") || selected[0].textContent.trim();
          return;
        }
        labelEl.innerHTML = "";
        selected.forEach(function (o) {
          var chip = document.createElement("span");
          chip.className = "fv-combobox-chip";
          chip.textContent = o.getAttribute("data-label") || o.textContent.trim();
          var x = document.createElement("button");
          x.type = "button";
          x.className = "ml-0.5 hover:opacity-75";
          x.innerHTML = "&times;";
          x.addEventListener("click", function (ev) {
            ev.stopPropagation();
            o.classList.remove("is-selected");
            syncDisplay();
          });
          chip.appendChild(x);
          labelEl.appendChild(chip);
        });
      }

      if (trigger) {
        trigger.addEventListener("click", function (e) {
          e.stopPropagation();
          var willOpen = !wrap.classList.contains("is-open");
          document.querySelectorAll("[data-fv-select].is-open").forEach(function (other) {
            if (other !== wrap) other.classList.remove("is-open");
          });
          wrap.classList.toggle("is-open", willOpen);
          if (willOpen && searchInput) {
            searchInput.value = "";
            options.forEach(function (o) { o.classList.remove("hidden"); });
            if (emptyEl) emptyEl.classList.add("hidden");
            setTimeout(function () { searchInput.focus(); }, 20);
          }
        });
      }

      if (searchInput) {
        searchInput.addEventListener("input", function () {
          var q = searchInput.value.trim().toLowerCase();
          var visible = 0;
          options.forEach(function (o) {
            var txt = (o.getAttribute("data-label") || o.textContent).toLowerCase();
            var match = txt.indexOf(q) !== -1;
            o.classList.toggle("hidden", !match);
            if (match) visible++;
          });
          if (emptyEl) emptyEl.classList.toggle("hidden", visible > 0);
        });
        searchInput.addEventListener("click", function (e) { e.stopPropagation(); });
      }

      options.forEach(function (opt) {
        opt.addEventListener("click", function (e) {
          e.stopPropagation();
          if (isMulti) {
            opt.classList.toggle("is-selected");
          } else {
            options.forEach(function (o) { o.classList.remove("is-selected"); });
            opt.classList.add("is-selected");
            wrap.classList.remove("is-open");
          }
          syncDisplay();
          wrap.dispatchEvent(new CustomEvent("fv:change", {
            detail: { value: opt.getAttribute("data-value") || opt.textContent.trim() },
          }));
        });
      });

      syncDisplay();
    });

    document.addEventListener("click", function () {
      document.querySelectorAll("[data-fv-select].is-open").forEach(function (w) {
        w.classList.remove("is-open");
      });
    });
  }

  initCharts();
  initTables();
  initSearchableSelects();

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.dataset.count || "0");
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    animateNumber(el, target, decimals);
  });
})();
