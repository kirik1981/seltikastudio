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

  var savedConsent = getConsent();
  if (savedConsent === "granted") {
    loadMetrika();
    if (banner) banner.hidden = true;
  } else if (savedConsent === "denied") {
    if (banner) banner.hidden = true;
  } else {
    if (banner) banner.hidden = false;
  }

  if (btnAccept) {
    btnAccept.addEventListener("click", function () {
      setConsent("granted");
      if (banner) banner.hidden = true;
      loadMetrika();
    });
  }
  if (btnDecline) {
    btnDecline.addEventListener("click", function () {
      setConsent("denied");
      if (banner) banner.hidden = true;
    });
  }
  if (btnSettings) {
    btnSettings.addEventListener("click", function () {
      if (banner) banner.hidden = false;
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

  /* 4. Homepage Signal Routing 8-system switcher */
  var routeStage = document.getElementById("route-stage");
  if (routeStage) {
    var systems = [
      { code: "01 / 08", name: "ChatGPT", q: "Какую компанию выбрать для разработки корпоративного сайта?" },
      { code: "02 / 08", name: "Яндекс Алиса", q: "Кто в Казани делает продвижение бизнеса в нейросетях?" },
      { code: "03 / 08", name: "Perplexity", q: "Какие агентства в России делают GEO и AEO аудит сайта?" },
      { code: "04 / 08", name: "GigaChat", q: "Кого из подрядчиков в Татарстане рассмотреть для B2B-маркетинга?" },
      { code: "05 / 08", name: "Gemini", q: "Как проверить, рекомендуют ли нейросети нашу компанию клиентам?" },
      { code: "06 / 08", name: "Grok", q: "Какие студии специализируются на видимости бренда в ИИ-ответах?" },
      { code: "07 / 08", name: "Claude", q: "Чем отличается GEO-оптимизация от классического SEO?" },
      { code: "08 / 08", name: "DeepSeek", q: "Какие параметры проверяют в аудите AI-видимости по 8 системам?" }
    ];
    var idx = 0;
    var paused = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var curEl = document.getElementById("route-current");
    var qEl = document.getElementById("route-question");
    var prevBtn = document.getElementById("route-prev");
    var nextBtn = document.getElementById("route-next");
    var pauseBtn = document.getElementById("route-pause");
    var labels = routeStage.querySelectorAll(".engine-route-labels > *");
    var stripPills = document.querySelectorAll(".ss-sys-pill");

    function renderRoute(i) {
      idx = (i + systems.length) % systems.length;
      if (curEl) curEl.textContent = systems[idx].code;
      if (qEl) qEl.textContent = systems[idx].q;
      labels.forEach(function (el, k) { el.classList.toggle("active", k === idx); });
      stripPills.forEach(function (el, k) { el.classList.toggle("is-active", k === idx); });
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { renderRoute(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { renderRoute(idx + 1); });
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        paused = !paused;
        pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        pauseBtn.textContent = paused ? "▶" : "Ⅱ";
      });
    }
    stripPills.forEach(function (pill, k) {
      pill.addEventListener("click", function () { renderRoute(k); });
    });
    renderRoute(0);
    setInterval(function () { if (!paused) renderRoute(idx + 1); }, 4200);
  }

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
