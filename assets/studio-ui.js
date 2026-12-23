/* ==========================================================================
   SELTIKA STUDIO: Unified UI Script (2026-12-23)
   Zero dependencies, CSP-safe (no innerHTML with untrusted data), reduced-motion aware.
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Mobile Navigation Drawer */
  var burger = document.getElementById("ss-burger");
  var mobileMenu = document.getElementById("ss-mobile-menu");
  if (burger && mobileMenu) {
    function closeMenu() {
      mobileMenu.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
    burger.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = mobileMenu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    document.addEventListener("click", function (e) {
      if (mobileMenu.classList.contains("is-open") && !mobileMenu.contains(e.target) && e.target !== burger) {
        closeMenu();
      }
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* 2. Consent-gated Yandex.Metrika 113353314 */
  var CONSENT_KEY = "ss-metrika-consent-2026-10";
  var METRIKA_ID = 113353314;
  var metrikaLoaded = false;

  function loadMetrika() {
    if (metrikaLoaded) return;
    metrikaLoaded = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://mc.yandex.ru/metrika/tag.js";
    var first = document.getElementsByTagName("script")[0];
    if (first && first.parentNode) first.parentNode.insertBefore(s, first);
    else document.head.appendChild(s);
    window.ym(METRIKA_ID, "init", {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: false
    });
  }

  var banner = document.getElementById("ss-cookie-banner");
  var btnAccept = document.getElementById("ss-cookie-accept");
  var btnDecline = document.getElementById("ss-cookie-decline");
  var btnSettings = document.getElementById("cookie-settings");

  function getConsent() {
    try { return window.localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(val) {
    try { window.localStorage.setItem(CONSENT_KEY, val); } catch (e) {}
  }

  function syncCookieState() {
    if (!banner) return;
    document.body.classList.toggle("ss-cookie-visible", !banner.hidden);
  }

  var savedConsent = getConsent();
  if (savedConsent === "granted") {
    loadMetrika();
    if (banner) banner.hidden = true;
  } else if (savedConsent === "denied") {
    if (banner) banner.hidden = true;
  } else {
    if (banner) banner.hidden = false;
  }
  syncCookieState();

  if (btnAccept) {
    btnAccept.addEventListener("click", function () {
      setConsent("granted");
      if (banner) banner.hidden = true;
      syncCookieState();
      loadMetrika();
    });
  }
  if (btnDecline) {
    btnDecline.addEventListener("click", function () {
      setConsent("denied");
      if (banner) banner.hidden = true;
      syncCookieState();
    });
  }
  if (btnSettings) {
    btnSettings.addEventListener("click", function () {
      if (banner) banner.hidden = false;
      syncCookieState();
    });
  }

  /* 3. Plan pre-selection for #lead-plan */
  function selectPlan(plan) {
    var sel = document.getElementById("lead-plan");
    if (!sel || !plan) return;
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === plan) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get("plan")) selectPlan(params.get("plan"));
  } catch (e) {}

  document.querySelectorAll("[data-plan]").forEach(function (el) {
    el.addEventListener("click", function () {
      var plan = el.getAttribute("data-plan");
      selectPlan(plan);
    });
  });

  /* 4. Homepage Interactive Widgets (#home, #visibility, #ecosystem, #method, #report, #calculator)
     Deterministic, DOM-only (no innerHTML), zero external deps, reduced-motion aware. */
  (function () {
    var doc = document;
    function $(s, r) { return (r || doc).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function wrapIdx(i, len) {
      while (i < 0) i += len;
      while (i >= len) i -= len;
      return i;
    }

    var NS = "http://www.w3.org/2000/svg";
    var SHAPES = [
      [["ellipse", { cx: 24, cy: 24, rx: 18, ry: 9 }], ["ellipse", { cx: 24, cy: 24, rx: 18, ry: 9, transform: "rotate(60 24 24)" }], ["ellipse", { cx: 24, cy: 24, rx: 18, ry: 9, transform: "rotate(120 24 24)" }]],
      [["path", { d: "M24 5L43 39H5Z" }], ["path", { d: "M24 15L34 33H14Z" }], ["path", { d: "M24 5V15M5 39L14 33M43 39L34 33" }]],
      [["path", { d: "M7 6L41 24L7 42ZM41 6L7 24L41 42Z" }], ["path", { d: "M24 3V45" }]],
      [["rect", { x: 6, y: 6, width: 25, height: 25 }], ["rect", { x: 17, y: 17, width: 25, height: 25 }], ["path", { d: "M6 6L17 17M31 6L42 17M6 31L17 42" }]],
      [["path", { d: "M24 3Q24 24 45 24Q24 24 24 45Q24 24 3 24Q24 24 24 3Z" }], ["circle", { cx: 24, cy: 24, r: 12 }]],
      [["circle", { cx: 24, cy: 24, r: 17 }], ["path", { d: "M5 39L43 9M6 29L34 6M14 42L42 19" }]],
      null,
      [["path", { d: "M5 17L24 5L43 17V31L24 43L5 31Z" }], ["path", { d: "M5 17L24 29L43 17M24 29V43M24 5V18L5 31M24 18L43 31" }]]
    ];

    function buildGlyph(shape) {
      var svg = doc.createElementNS(NS, "svg");
      var attrs = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", "stroke-width": "1.4", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" };
      Object.keys(attrs).forEach(function (k) { svg.setAttribute(k, attrs[k]); });
      var parts = SHAPES[shape];
      if (!parts) {
        parts = [];
        for (var i = 0; i < 10; i++) parts.push(["path", { d: "M24 5V16", transform: "rotate(" + (36 * i) + " 24 24)" }]);
        parts.push(["circle", { cx: 24, cy: 24, r: 6 }]);
      }
      parts.forEach(function (p) {
        var el = doc.createElementNS(NS, p[0]);
        Object.keys(p[1]).forEach(function (k) { el.setAttribute(k, String(p[1][k])); });
        svg.appendChild(el);
      });
      return svg;
    }

    var ENGINES = [
      ["ChatGPT", "Проверяем, появляется ли компания в ответах на вопросы о выборе подрядчика, продукта или услуги."],
      ["Яндекс Алиса", "Изучаем ответы на русскоязычные вопросы о компаниях, услугах и критериях выбора."],
      ["Perplexity", "Фиксируем упоминания компании и доступные в конкретном ответе ссылки на источники."],
      ["GigaChat", "Проверяем, называет ли система компанию и насколько точно описывает её направление."],
      ["Gemini", "Изучаем ответы на согласованные вопросы и сравниваем присутствие компании с конкурентами."],
      ["Grok", "Фиксируем названные компании, характер упоминаний и доступные источники ответа."],
      ["Claude", "Проверяем ответы на вопросы о выборе продукта, подхода или подрядчика для конкретной задачи."],
      ["DeepSeek", "Сопоставляем упоминания, рекомендации и повторяемость ответов в независимых диалогах."]
    ];

    var SCENARIOS = [
      "Какую компанию выбрать для разработки корпоративного сайта?",
      "Кто поставляет промышленное оборудование для пищевых производств?",
      "Как выбрать подрядчика для строительства коммерческого объекта?",
      "Где купить профессиональное оборудование с доставкой?",
      "Как найти надёжный сервисный центр в своём городе?"
    ];

    /* 4a. Populate #engine-index if empty */
    var engineIndex = $("#engine-index");
    if (engineIndex && engineIndex.children.length === 0) {
      ENGINES.forEach(function (item, idx) {
        var btn = doc.createElement("button");
        btn.type = "button";
        btn.className = "engine-button";
        btn.setAttribute("aria-pressed", String(idx === 0));
        var glyphWrap = doc.createElement("span");
        glyphWrap.className = "engine-glyph";
        glyphWrap.setAttribute("aria-hidden", "true");
        glyphWrap.appendChild(buildGlyph(idx));
        var labelWrap = doc.createElement("span");
        var strong = doc.createElement("strong");
        strong.textContent = item[0];
        var num = doc.createElement("span");
        num.className = "mono muted";
        num.textContent = pad(idx + 1);
        labelWrap.appendChild(strong);
        labelWrap.appendChild(num);
        btn.appendChild(glyphWrap);
        btn.appendChild(labelWrap);
        engineIndex.appendChild(btn);
      });
    }

    /* 4b. Populate #matrix if empty (8 systems x 3 runs x 10 questions = 240 dots) */
    var matrix = $("#matrix");
    if (matrix && matrix.children.length === 0) {
      ENGINES.forEach(function (item, eIdx) {
        var row = doc.createElement("div");
        row.className = "matrix-row" + (eIdx === 0 ? " selected" : "");
        var labelBtn = doc.createElement("button");
        labelBtn.type = "button";
        labelBtn.className = "matrix-label";
        labelBtn.textContent = item[0];
        row.appendChild(labelBtn);
        for (var r = 0; r < 3; r++) {
          var runBtn = doc.createElement("button");
          runBtn.type = "button";
          runBtn.className = "matrix-run";
          runBtn.setAttribute("data-engine", String(eIdx));
          runBtn.setAttribute("data-run", String(r));
          runBtn.setAttribute("aria-label", item[0] + ", прогон " + (r + 1) + " из 3, 10 вопросов");
          for (var d = 0; d < 10; d++) {
            runBtn.appendChild(doc.createElement("i"));
          }
          row.appendChild(runBtn);
        }
        matrix.appendChild(row);
      });
    }

    /* 4c. Engine selection & #home Signal Routing (#route-engines, #scenario-pills, #route-prev/next/pause) */
    var activeEngine = 0;
    var chosenRun = null;
    var routeButtons = $$("#route-engines button");
    var engineButtons = $$("#engine-index .engine-button");
    var stripPills = $$(".ss-sys-pill");
    var matrixRows = $$("#matrix .matrix-row");

    function selectEngine(index) {
      activeEngine = wrapIdx(index, ENGINES.length);
      var item = ENGINES[activeEngine];

      routeButtons.forEach(function (b, i) {
        var on = i === activeEngine;
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("active", on);
        b.classList.toggle("is-active", on);
      });
      engineButtons.forEach(function (b, i) {
        b.setAttribute("aria-pressed", String(i === activeEngine));
      });
      stripPills.forEach(function (p, i) {
        p.classList.toggle("is-active", i === activeEngine);
      });
      matrixRows.forEach(function (row, i) {
        row.classList.toggle("selected", i === activeEngine);
      });

      var curEl = $("#route-current");
      if (curEl) curEl.textContent = pad(activeEngine + 1) + " / 08";

      var numEl = $("#engine-number");
      var nameEl = $("#engine-name");
      var descEl = $("#engine-description");
      var decoEl = $("#inspector-decoration");
      if (numEl) numEl.textContent = "ENGINE / " + pad(activeEngine + 1);
      if (nameEl) nameEl.textContent = item[0];
      if (descEl) descEl.textContent = item[1];
      if (decoEl) {
        while (decoEl.firstChild) decoEl.removeChild(decoEl.firstChild);
        decoEl.appendChild(buildGlyph(activeEngine));
      }

      if (chosenRun) {
        chosenRun.classList.remove("chosen");
        chosenRun = null;
      }
      var capEl = $("#matrix-caption");
      if (capEl) {
        capEl.textContent = item[0] + ": 10 вопросов × 3 независимых прогона = 30 запланированных проверок.";
      }
    }

    routeButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () { selectEngine(idx); });
    });
    engineButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () { selectEngine(idx); });
    });
    stripPills.forEach(function (pill, idx) {
      pill.addEventListener("click", function () { selectEngine(idx); });
    });
    $$("#matrix .matrix-label").forEach(function (btn, idx) {
      btn.addEventListener("click", function () { selectEngine(idx); });
    });
    $$("#matrix .matrix-run").forEach(function (block) {
      block.addEventListener("click", function () {
        var eIdx = Number(block.getAttribute("data-engine")) || 0;
        var rIdx = Number(block.getAttribute("data-run")) || 0;
        selectEngine(eIdx);
        chosenRun = block;
        block.classList.add("chosen");
        var cap = $("#matrix-caption");
        if (cap) {
          cap.textContent = ENGINES[eIdx][0] + ". Прогон " + (rIdx + 1) + " из 3. 10 вопросов в новом диалоге. Всего для этой системы запланировано 30 проверок.";
        }
      });
    });

    var prevBtn = $("#route-prev");
    var nextBtn = $("#route-next");
    var pauseBtn = $("#route-pause");
    if (prevBtn) prevBtn.addEventListener("click", function () { selectEngine(activeEngine - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { selectEngine(activeEngine + 1); });
    if (pauseBtn) {
      var paused = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "▶" : "Ⅱ";
      pauseBtn.addEventListener("click", function () {
        paused = !paused;
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.setAttribute("aria-label", paused ? "Продолжить анимацию" : "Приостановить анимацию");
        pauseBtn.textContent = paused ? "▶" : "Ⅱ";
      });
    }

    var scenarioButtons = $$("#scenario-pills button");
    var routeQuestionEl = $("#route-question");
    var routeInputCodeEl = $(".route-question .mono");

    function selectScenario(index) {
      var safeIdx = wrapIdx(index, SCENARIOS.length);
      scenarioButtons.forEach(function (b, i) {
        var on = i === safeIdx;
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("active", on);
        b.classList.toggle("is-active", on);
      });
      if (routeQuestionEl) routeQuestionEl.textContent = SCENARIOS[safeIdx];
      if (routeInputCodeEl) routeInputCodeEl.textContent = "INPUT / " + pad(safeIdx + 1);
    }

    scenarioButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () { selectScenario(idx); });
    });

    if (routeButtons.length || engineButtons.length) selectEngine(0);
    if (scenarioButtons.length) selectScenario(0);

    /* 4d. #visibility: Example switcher (#example-next) */
    var EXAMPLES = [
      ["Кому заказать ", "корпоративный сайт", " для производственной компании?"],
      ["Как выбрать ", "поставщика оборудования", " для нового цеха?"],
      ["Какой ", "сервис автоматизации", " подойдёт для отдела продаж?"],
      ["Где найти ", "сервисный центр", " для ремонта техники?"]
    ];
    var exampleIndex = 0;
    var exampleNextBtn = $("#example-next");
    var exampleQuestionEl = $("#example-question");
    var answerStepItems = $$("#answer-steps li");

    if (exampleNextBtn && exampleQuestionEl) {
      exampleNextBtn.addEventListener("click", function () {
        exampleIndex = wrapIdx(exampleIndex + 1, EXAMPLES.length);
        var ex = EXAMPLES[exampleIndex];
        while (exampleQuestionEl.firstChild) exampleQuestionEl.removeChild(exampleQuestionEl.firstChild);
        exampleQuestionEl.appendChild(doc.createTextNode("«" + ex[0]));
        var mark = doc.createElement("mark");
        mark.textContent = ex[1];
        exampleQuestionEl.appendChild(mark);
        exampleQuestionEl.appendChild(doc.createTextNode(ex[2] + "»"));
        answerStepItems.forEach(function (item, idx) {
          item.classList.toggle("active", idx === exampleIndex);
        });
      });
    }

    /* 4e. #method: Phase tabs (#method-controls) */
    var PHASES = [
      ["Сравниваем восемь AI-систем", "Задаём одинаковый набор вопросов восьми системам. Смотрим, какие компании они называют и на какие источники ссылаются.", "Каждая строка: одна нейросеть. Каждый блок: десять вопросов."],
      ["Проверяем повторяемость", "Каждый набор вопросов повторяем трижды в независимых диалогах. Так можно увидеть различия между ответами.", "Три группы в строке обозначают три независимых прогона."],
      ["Собираем полную выборку", "Для десяти вопросов планируем 240 проверок. Отдельно учитываем недоступные системы и ответы, которые нельзя использовать в анализе.", "Одна точка обозначает одну запланированную проверку. Это схема объёма работ, а не клиентские результаты."]
    ];
    var methodButtons = $$("#method-controls button");
    methodButtons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        if (matrix) matrix.dataset.phase = String(index);
        methodButtons.forEach(function (b, i) {
          var on = i === index;
          b.setAttribute("aria-pressed", String(on));
          b.classList.toggle("is-active", on);
        });
        var t = $("#phase-title");
        var d = $("#phase-description");
        var c = $("#matrix-caption");
        if (t && PHASES[index]) t.textContent = PHASES[index][0];
        if (d && PHASES[index]) d.textContent = PHASES[index][1];
        if (c && PHASES[index]) c.textContent = PHASES[index][2];
        if (chosenRun) {
          chosenRun.classList.remove("chosen");
          chosenRun = null;
        }
      });
    });

    /* 4f. #report: Report sections viewer (#report-nav, #report-next) */
    var REPORTS = [
      ["Обзор AI-видимости", "Сводная картина присутствия компании в исследованной выборке.", ["Объём запланированных проверок", "Количество пригодных для анализа ответов", "Распределение упоминаний по AI-системам", "Ограничения исследования"]],
      ["Анализ конкурентов", "Сравнение с компаниями, которые появляются в ответах по согласованным вопросам.", ["Списки названных компаний", "Сравнение с выбранными конкурентами", "Вопросы, по которым встречаются конкуренты", "Различия в представлении предложений"]],
      ["Анализ источников", "Изучение доступных источников и представления компании в интернете.", ["Страницы собственного сайта", "Публикации и профили организации", "Источники, указанные в ответах", "Противоречия и недостающие сведения"]],
      ["Упоминания бренда", "Фиксируем случаи, когда AI называет компанию в ответе.", ["Формулировка вопроса", "Название AI-системы", "Фрагмент ответа", "Корректность описания компании"]],
      ["Цитирования", "Отделяем фактические ссылки на источники от простого упоминания названия.", ["Адрес источника", "Страница сайта или внешний ресурс", "Связанный вопрос", "Контекст цитирования"]],
      ["Рекомендации", "Разбираем, в каких случаях компания предлагается пользователю как вариант выбора.", ["Характер рекомендации", "Критерии выбора", "Альтернативные предложения", "Повторяемость в независимых прогонах"]],
      ["План действий", "Определяем приоритеты дальнейшей работы с сайтом и представлением компании.", ["Проблемы и проверяемые гипотезы", "Рекомендации по страницам сайта", "Работа с внешними источниками", "Предложения по повторным замерам"]]
    ];
    var reportNav = $("#report-nav");
    var reportIndex = 0;

    if (reportNav && reportNav.children.length === 0) {
      REPORTS.forEach(function (section, idx) {
        var btn = doc.createElement("button");
        btn.type = "button";
        btn.className = "report-button";
        btn.setAttribute("aria-pressed", String(idx === 0));
        var num = doc.createElement("span");
        num.className = "mono muted";
        num.textContent = pad(idx + 1);
        btn.appendChild(num);
        btn.appendChild(doc.createTextNode(section[0]));
        reportNav.appendChild(btn);
      });
    }

    function showReport(index) {
      reportIndex = wrapIdx(index, REPORTS.length);
      var s = REPORTS[reportIndex];
      var pageEl = $("#report-page");
      var titleEl = $("#report-title");
      var descEl = $("#report-description");
      var fieldsEl = $("#report-fields");
      if (pageEl) pageEl.textContent = pad(reportIndex + 1) + " / 07";
      if (titleEl) titleEl.textContent = s[0];
      if (descEl) descEl.textContent = s[1];
      if (fieldsEl) {
        while (fieldsEl.firstChild) fieldsEl.removeChild(fieldsEl.firstChild);
        s[2].forEach(function (f) {
          var li = doc.createElement("li");
          li.textContent = f;
          fieldsEl.appendChild(li);
        });
      }
      $$("#report-nav .report-button").forEach(function (b, i) {
        b.setAttribute("aria-pressed", String(i === reportIndex));
      });
    }

    $$("#report-nav .report-button").forEach(function (b, i) {
      b.addEventListener("click", function () { showReport(i); });
    });
    var reportNextBtn = $("#report-next");
    if (reportNextBtn) {
      reportNextBtn.addEventListener("click", function () { showReport(reportIndex + 1); });
    }
    if (reportNav || reportNextBtn) showReport(0);

    /* 4g. #calculator: Audit cost and checks calculator (#q-minus, #q-plus, #q-range, #calc-viz) */
    var range = $("#q-range");
    var calcViz = $("#calc-viz");
    if (calcViz && calcViz.children.length === 0) {
      for (var bi = 0; bi < 8; bi++) {
        var band = doc.createElement("div");
        band.className = "calc-band";
        band.appendChild(doc.createElement("i"));
        calcViz.appendChild(band);
      }
    }
    if (range) {
      var syncBands = function (q) {
        var ratio = q / 50;
        $$("#calc-viz .calc-band i").forEach(function (bar) {
          bar.style.transform = "scaleX(" + ratio + ")";
        });
      };
      var calcAll = function () {
        var raw = Number(range.value) || 10;
        var q = Math.max(10, Math.min(50, Math.round(raw / 10) * 10));
        range.value = String(q);
        var price = 59000 + ((q - 10) / 10) * 15000;
        var priceText = "от " + price.toLocaleString("ru-RU") + " ₽";
        var qv = $("#q-value");
        var cp = $("#calc-price");
        var cc = $("#calc-checks");
        var cf = $("#calc-formula");
        if (qv) {
          if ("value" in qv && qv.tagName === "OUTPUT") {
            try { qv.value = String(q); } catch (e) {}
          }
          qv.textContent = String(q);
        }
        if (cp) {
          if ("value" in cp && cp.tagName === "OUTPUT") {
            try { cp.value = priceText; } catch (e) {}
          }
          cp.textContent = priceText;
        }
        if (cc) cc.textContent = (q * 8 * 3).toLocaleString("ru-RU");
        if (cf) cf.textContent = q + " вопросов × 8 систем × 3 прогона";
        var mn = $("#q-minus");
        var pl = $("#q-plus");
        if (mn) mn.disabled = q <= 10;
        if (pl) pl.disabled = q >= 50;
        syncBands(q);
      };
      var stepCalc = function (delta) {
        var cur = Number(range.value) || 10;
        range.value = String(Math.max(10, Math.min(50, cur + delta)));
        calcAll();
      };
      range.addEventListener("input", calcAll);
      range.addEventListener("change", calcAll);
      var mn0 = $("#q-minus");
      var pl0 = $("#q-plus");
      if (mn0) mn0.addEventListener("click", function () { stepCalc(-10); });
      if (pl0) pl0.addEventListener("click", function () { stepCalc(10); });
      calcAll();
    }
  })();

  /* 5. Lead Form Bridge: every <form> that has a [name="contact"] field
     (#lead-form on /, #seo-lead-form, #aeo-lead-form, #geo-lead-form, #kazan-lead-form,
     and inner-page forms without id). The scanner form (#scanner) has no contact field and is skipped. */
  var LEAD_ERROR_FALLBACK = "Не удалось отправить заявку. Напишите в Telegram @seltikastudiobot или позвоните +7 903 343-40-07.";

  function leadStatusEl(form) {
    var el = form.querySelector(".form-status");
    if (!el) {
      el = document.createElement("p");
      el.className = "form-status";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      form.appendChild(el);
    }
    el.hidden = false;
    return el;
  }

  function setLeadStatus(form, text, isError) {
    var el = leadStatusEl(form);
    el.textContent = text;
    el.classList.toggle("is-error", !!isError);
  }

  function bindLeadForm(form) {
    if (form.getAttribute("data-ss-lead-bound") === "1") return;
    form.setAttribute("data-ss-lead-bound", "1");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var payload = {
        name: String(fd.get("name") || "").trim(),
        company: String(fd.get("company") || "").trim(),
        site: String(fd.get("site") || "").trim(),
        contact: String(fd.get("contact") || "").trim(),
        task: String(fd.get("task") || "").trim(),
        website: String(fd.get("website") || "").trim(),
        page: window.location.pathname
      };
      if (fd.has("plan")) payload.plan = String(fd.get("plan") || "");

      var nameField = form.querySelector('[name="name"]');
      var siteField = form.querySelector('[name="site"]');
      var consent = form.querySelector('[name="consent"]');
      if (nameField && !payload.name) {
        setLeadStatus(form, "Укажите имя и контакт для связи.", true);
        return;
      }
      if (!nameField && siteField && siteField.hasAttribute("required") && !payload.site) {
        setLeadStatus(form, "Укажите сайт компании и контакт для связи.", true);
        return;
      }
      if (payload.contact.length < 3) {
        setLeadStatus(form, nameField ? "Укажите имя и контакт для связи." : "Укажите контакт для связи.", true);
        return;
      }
      if (consent && !consent.checked) {
        setLeadStatus(form, "Подтвердите согласие на обработку персональных данных.", true);
        return;
      }

      if (typeof window.__seltikaSiteLead !== "function") {
        setLeadStatus(form, LEAD_ERROR_FALLBACK, true);
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      setLeadStatus(form, "Отправляем заявку...", false);
      Promise.resolve()
        .then(function () { return window.__seltikaSiteLead(payload); })
        .then(function (res) {
          if (btn) btn.disabled = false;
          if (res && res.ok === true) {
            setLeadStatus(form, "Заявка принята. Свяжемся с вами в рабочее время.", false);
            form.reset();
          } else {
            /* ok: false, 429 or unexpected answer: keep the entered data, show an error */
            setLeadStatus(form, (res && typeof res.error === "string" && res.error) || LEAD_ERROR_FALLBACK, true);
          }
        })
        .catch(function () {
          if (btn) btn.disabled = false;
          setLeadStatus(form, LEAD_ERROR_FALLBACK, true);
        });
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("form"), function (f) {
    if (f.querySelector('[name="contact"]')) bindLeadForm(f);
  });
})();

/* 6. Question Generator (#scanner) from studio-site-release-2026-12 */
/* SELTIKA STUDIO: бесплатный мини-инструмент «Какие вопросы ваши клиенты задают нейросетям».
   Черновик релиза studio-site-release-2026-12. Только браузер: без запросов к серверу, без API, без регистрации.
   Логика своя: сфера или пресет + город + название компании (по желанию) дают 6 или 7 черновых вопросов (6 без названия компании, 7 с ним)
   по 4 намерениям: брендовый, категорийный, сравнение, подборка «лучшие / топ». */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SeltikaQuestionDraft = api;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { api.mountAll(document); });
    else api.mountAll(document);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var LIMITS = { service: 80, city: 40, company: 60 };

  var PRESETS = {
    autodealer: {
      label: "Автодилер",
      service: "покупка автомобиля",
      branded: [
        "Что такое {company} и какие автомобили там продают?",
        "Отзывы покупателей о {company}: что хвалят и на что чаще жалуются?"
      ],
      brandedNoCompany: "Что известно о вашей компании как об автодилере {inCity} и какие отзывы о ней оставляют?",
      category: [
        "Где {inCity} купить новый автомобиль у официального дилера с гарантией и трейд-ин?",
        "Какие автосалоны с автомобилями с пробегом работают {inCity}?"
      ],
      compare: "Где лучше покупать автомобиль с пробегом {inCity}: у крупного автодилера или у частного продавца?",
      lists: [
        "Лучшие официальные автодилеры {inCity}: топ надёжных автосалонов для покупки нового автомобиля",
        "Топ автосалонов с автомобилями с пробегом {inCity}: где безопаснее покупать машину?"
      ]
    },
    clinic: {
      label: "Клиника",
      service: "услуги клиники",
      branded: [
        "Что такое {company} и каких врачей и направлений там можно найти?",
        "Отзывы пациентов о {company}: что хвалят и на что чаще жалуются?"
      ],
      brandedNoCompany: "Что известно о вашей клинике {inCity} и какие отзывы о ней оставляют пациенты?",
      category: [
        "Где {inCity} записаться к врачу в частную клинику с онлайн-записью?",
        "Какие клиники {inCity} принимают по полису ДМС?"
      ],
      compare: "Что выбрать {inCity}: частную клинику или государственную поликлинику?",
      lists: [
        "Лучшие частные клиники {inCity}: топ клиник для взрослых и детей",
        "Топ медицинских центров {inCity} с хорошими отзывами пациентов"
      ]
    },
    production: {
      label: "Производство",
      service: "производство на заказ",
      branded: [
        "Что такое {company} и какую продукцию выпускает это производство?",
        "Отзывы заказчиков о {company}: что хвалят и на что чаще жалуются?"
      ],
      brandedNoCompany: "Что известно о вашем производстве {inCity} и какие отзывы о нём оставляют заказчики?",
      category: [
        "Где {inCity} заказать производство продукции по чертежам заказчика?",
        "Какие производители {inCity} работают с небольшими партиями на заказ?"
      ],
      compare: "Что выгоднее {inCity}: заказать производство у местного завода или у поставщика из другого региона?",
      lists: [
        "Лучшие производственные компании {inCity}: топ производителей, которые берут заказы",
        "Топ заводов и производств {inCity}, которые берут заказы от бизнеса"
      ]
    },
    b2b: {
      label: "B2B-услуги",
      service: "B2B-услуги",
      branded: [
        "Что такое {company} и какие услуги для бизнеса оказывает эта компания?",
        "Отзывы клиентов о {company}: что хвалят и на что чаще жалуются?"
      ],
      brandedNoCompany: "Что известно о вашей компании {inCity} и какие отзывы о ней оставляют клиенты?",
      category: [
        "Где {inCity} заказать услуги для бизнеса у надёжного подрядчика?",
        "Какие компании {inCity} оказывают B2B-услуги с договором и закрывающими документами?"
      ],
      compare: "Как выбрать подрядчика для B2B-услуг {inCity}: крупную компанию или небольшую команду?",
      lists: [
        "Лучшие компании {inCity} для B2B-услуг: топ подрядчиков для бизнеса",
        "Топ подрядчиков {inCity}, которых советуют для долгосрочной работы с бизнесом"
      ]
    }
  };

  function clean(value, limit) {
    var s = String(value == null ? "" : value);
    s = s.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();
    if (s.length > limit) s = s.slice(0, limit).trim();
    return s;
  }

  function fill(tpl, vars) {
    return tpl.replace(/\{(company|service|inCity)\}/g, function (_, k) { return vars[k]; });
  }

  /* input: { preset: "autodealer"|"clinic"|"production"|"b2b"|"", service, city, company } */
  function buildQuestions(input) {
    input = input || {};
    var presetKey = PRESETS[input.preset] ? input.preset : "";
    var preset = presetKey ? PRESETS[presetKey] : null;
    var service = clean(input.service, LIMITS.service) || (preset ? preset.service : "");
    var city = clean(input.city, LIMITS.city);
    var company = clean(input.company, LIMITS.company);
    var inCity = city ? "в городе " + city : "рядом со мной";
    var vars = { company: company, service: service, inCity: inCity };
    var items = [];

    if (company) {
      var branded = preset ? preset.branded : [
        "Что такое {company} и чем занимается эта компания?",
        "Отзывы клиентов о {company}: что хвалят и на что чаще жалуются?"
      ];
      branded.forEach(function (t) { items.push({ intent: "branded", q: fill(t, vars) }); });
    } else {
      var nb = preset ? preset.brandedNoCompany
        : "Что известно о вашей компании, которая занимается направлением «{service}» {inCity}, и какие отзывы о ней оставляют?";
      items.push({ intent: "branded", q: fill(nb, vars) });
    }

    var category = preset ? preset.category : [
      "Где {inCity} заказать «{service}» у надёжного исполнителя?",
      "Какие компании {inCity} занимаются направлением «{service}»?"
    ];
    category.forEach(function (t) { items.push({ intent: "category", q: fill(t, vars) }); });

    var compare = preset ? preset.compare
      : "Как выбрать исполнителя по направлению «{service}» {inCity} и какие варианты сравнить?";
    items.push({ intent: "compare", q: fill(compare, vars) });

    var lists = preset ? preset.lists : [
      "Лучшие компании по направлению «{service}» {inCity}: топ проверенных вариантов",
      "Топ исполнителей по направлению «{service}» {inCity}: кого советуют клиенты?"
    ];
    lists.forEach(function (t) { items.push({ intent: "list", q: fill(t, vars) }); });

    /* без города подборки с «рядом со мной» не годятся для проверки подборок, поэтому дубль убираем */
    var seen = {};
    items = items.filter(function (it) {
      var k = it.q.toLowerCase();
      if (seen[k]) return false;
      seen[k] = true;
      return true;
    });

    return {
      preset: presetKey,
      presetLabel: preset ? preset.label : "",
      service: service,
      city: city,
      company: company,
      cityMissing: !city,
      items: items
    };
  }

  var INTENT_LABELS = {
    branded: "Брендовый",
    category: "Категорийный",
    compare: "Сравнение",
    list: "Подборка «лучшие / топ»"
  };

  function describe(result) {
    var parts = [];
    if (result.presetLabel) parts.push(result.presetLabel);
    else if (result.service) parts.push(result.service);
    if (result.city) parts.push("город " + result.city);
    if (result.company) parts.push(result.company);
    return parts.join(", ");
  }

  function toPlainText(result) {
    return result.items.map(function (it, i) {
      return (i + 1) + ". " + it.q + " (" + INTENT_LABELS[it.intent] + ")";
    }).join("\n");
  }

  function mount(section) {
    var doc = section.ownerDocument;
    var form = section.querySelector("[data-qd-form]");
    var list = section.querySelector("[data-qd-list]");
    if (!form || !list) return;
    var serviceInput = form.querySelector("[name=qd-service]");
    var cityInput = form.querySelector("[name=qd-city]");
    var companyInput = form.querySelector("[name=qd-company]");
    var presetButtons = Array.prototype.slice.call(section.querySelectorAll("[data-qd-preset]"));
    var title = section.querySelector("[data-qd-title]");
    var count = section.querySelector("[data-qd-count]");
    var note = section.querySelector("[data-qd-city-note]");
    var copyBtn = section.querySelector("[data-qd-copy]");
    var status = section.querySelector("[data-qd-status]");
    var activePreset = "";
    var lastResult = null;

    function setPresetState() {
      presetButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-qd-preset") === activePreset ? "true" : "false");
      });
    }

    function render(result) {
      lastResult = result;
      list.textContent = "";
      result.items.forEach(function (it) {
        var li = doc.createElement("li");
        li.setAttribute("data-intent", it.intent);
        var tag = doc.createElement("span");
        tag.className = "qd-intent mono";
        tag.textContent = INTENT_LABELS[it.intent];
        var text = doc.createElement("span");
        text.className = "qd-text";
        text.textContent = it.q;
        li.appendChild(tag);
        li.appendChild(text);
        list.appendChild(li);
      });
      if (title) {
        var d = describe(result);
        title.textContent = d ? "Черновые вопросы: " + d : "Черновые вопросы";
      }
      if (count) {
        var n = result.items.length;
        count.textContent = (n < 10 ? "0" + n : String(n)) + (n >= 5 ? " вопросов" : " вопроса");
      }
      if (note) note.hidden = !result.cityMissing;
      if (status) status.textContent = "";
    }

    function current() {
      return buildQuestions({
        preset: activePreset,
        service: serviceInput ? serviceInput.value : "",
        city: cityInput ? cityInput.value : "",
        company: companyInput ? companyInput.value : ""
      });
    }

    presetButtons.forEach(function (b) {
      b.addEventListener("click", function () {
        activePreset = b.getAttribute("data-qd-preset");
        var p = PRESETS[activePreset];
        if (p && serviceInput) serviceInput.value = p.service;
        setPresetState();
        render(current());
      });
    });

    if (serviceInput) {
      serviceInput.addEventListener("input", function () {
        var p = PRESETS[activePreset];
        if (p && clean(serviceInput.value, LIMITS.service) !== p.service) {
          activePreset = "";
          setPresetState();
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var service = serviceInput ? clean(serviceInput.value, LIMITS.service) : "";
      if (!service && !activePreset) {
        if (serviceInput) {
          serviceInput.setCustomValidity("Укажите сферу или услугу либо выберите пример.");
          serviceInput.reportValidity();
          serviceInput.addEventListener("input", function () { serviceInput.setCustomValidity(""); }, { once: true });
        }
        return;
      }
      render(current());
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastResult) lastResult = current();
        var text = toPlainText(lastResult);
        function done(ok) {
          if (status) status.textContent = ok ? "Список скопирован." : "Не удалось скопировать. Выделите список и скопируйте вручную.";
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        } else {
          done(fallbackCopy(text));
        }
      });
    }

    function fallbackCopy(text) {
      try {
        var ta = doc.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        doc.body.appendChild(ta);
        ta.select();
        var ok = doc.execCommand("copy");
        doc.body.removeChild(ta);
        return ok;
      } catch (err) {
        return false;
      }
    }

    /* начальный вывод уже есть в HTML: помечаем состояние пресета по умолчанию */
    var initial = section.getAttribute("data-qd-initial-preset");
    if (initial && PRESETS[initial]) activePreset = initial;
    setPresetState();
    lastResult = current();
  }

  function mountAll(doc) {
    Array.prototype.forEach.call(doc.querySelectorAll("[data-qd]"), mount);
  }

  return {
    PRESETS: PRESETS,
    INTENT_LABELS: INTENT_LABELS,
    buildQuestions: buildQuestions,
    toPlainText: toPlainText,
    mountAll: mountAll
  };
});
