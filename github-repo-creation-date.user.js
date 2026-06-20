// ==UserScript==
// @name         GitHub Repository Creation Date
// @namespace    https://github.com/bugrs-X
// @version      1.0.0
// @description  Display repository creation date and age on GitHub.
// @author       bugrs-X
// @license      MIT
// @icon         https://github.com/favicon.ico
// @homepageURL  https://github.com/bugrs-X/github-repo-creation-date
// @supportURL   https://github.com/bugrs-X/github-repo-creation-date/issues
// @downloadURL  https://github.com/bugrs-X/github-repo-creation-date/raw/main/github-repo-creation-date.user.js
// @updateURL    https://github.com/bugrs-X/github-repo-creation-date/raw/main/github-repo-creation-date.user.js
// @match        https://github.com/*/*
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const CONFIG = {
    // Language: en | zh
    LANGUAGE: "en",

    SELECTOR: "#repo-title-component",
  };

  const DISPLAY_CLASS = "repo-creation-date-display";

  const I18N = {
    en: {
      created: "Created",
      agePrefix: "",
      year: "year",
      years: "years",
      month: "month",
      months: "months",
    },

    zh: {
      created: "创建于",
      agePrefix: "已存在",
      year: "年",
      years: "年",
      month: "个月",
      months: "个月",
    },
  };

  //---------------------------------------------------------
  // Helpers
  //---------------------------------------------------------

  function t() {
    return I18N[CONFIG.LANGUAGE] || I18N.en;
  }

  function isRepoHomepage() {
    return location.pathname.split("/").filter(Boolean).length === 2;
  }

  function formatDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function getRepoAge(date) {
    const now = new Date();

    let totalMonths =
      (now.getFullYear() - date.getFullYear()) * 12 +
      (now.getMonth() - date.getMonth());

    if (now.getDate() < date.getDate()) {
      totalMonths--;
    }

    totalMonths = Math.max(0, totalMonths);

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const lang = t();

    if (CONFIG.LANGUAGE === "zh") {
      if (years === 0) {
        return `${months}${lang.month}`;
      }

      if (months === 0) {
        return `${years}${lang.year}`;
      }

      return `${years}${lang.year}${months}${lang.month}`;
    }

    const parts = [];

    if (years > 0) {
      parts.push(`${years} ${years === 1 ? lang.year : lang.years}`);
    }

    if (months > 0 || years === 0) {
      parts.push(`${months} ${months === 1 ? lang.month : lang.months}`);
    }

    return parts.join(" ");
  }

  //---------------------------------------------------------
  // Data Extraction
  //---------------------------------------------------------

  function extractCreationDate() {
    const scripts = document.querySelectorAll(
      'script[type="application/json"]',
    );

    for (const script of scripts) {
      try {
        const data = JSON.parse(script.textContent);

        const candidates = [
          data?.payload?.codeViewLayoutRoute?.repo?.createdAt,
          data?.payload?.codeViewRepoRoute?.repo?.createdAt,
          data?.payload?.repository?.createdAt,
          data?.payload?.repo?.createdAt,
        ];

        const createdAt = candidates.find(Boolean);

        if (createdAt) {
          return new Date(createdAt);
        }
      } catch (_) {}
    }

    return null;
  }

  //---------------------------------------------------------
  // UI
  //---------------------------------------------------------

  function removeExistingDisplay() {
    document.querySelectorAll(`.${DISPLAY_CLASS}`).forEach((el) => el.remove());
  }

  function createDateElement(date) {
    const lang = t();

    const formattedDate = formatDate(date);
    const age = getRepoAge(date);

    const wrapper = document.createElement("div");

    wrapper.className = DISPLAY_CLASS;
    wrapper.title = date.toISOString();

    wrapper.style.cssText = `
        margin-top:16px;
        color:var(--fgColor-muted, var(--color-fg-muted));
        font-size:12px;
        line-height:1.5;
    `;

    wrapper.innerHTML = `
        <span>
            ${lang.created}
            <strong style="font-weight:600;">
                ${formattedDate}
            </strong>
            <span style="opacity:.8;">
                · ${lang.agePrefix ? `${lang.agePrefix} ` : ""}${age}
            </span>
        </span>
    `;

    return wrapper;
  }

  function insertDateElement(element) {
    const repoTitle = document.querySelector(CONFIG.SELECTOR);

    if (!repoTitle) {
      return false;
    }

    removeExistingDisplay();

    repoTitle.insertAdjacentElement("afterend", element);

    return true;
  }

  //---------------------------------------------------------
  // Main
  //---------------------------------------------------------

  function render() {
    if (!isRepoHomepage()) {
      removeExistingDisplay();
      return;
    }

    const date = extractCreationDate();

    if (!date) {
      return;
    }

    insertDateElement(createDateElement(date));
  }

  //---------------------------------------------------------
  // Observer
  //---------------------------------------------------------

  let observer;
  let scheduled = false;

  function startObserver() {
    if (observer) {
      observer.disconnect();
    }

    observer = new MutationObserver(() => {
      if (scheduled) {
        return;
      }

      scheduled = true;

      requestAnimationFrame(() => {
        scheduled = false;

        if (!document.querySelector(`.${DISPLAY_CLASS}`)) {
          render();
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  //---------------------------------------------------------
  // Init
  //---------------------------------------------------------

  function init() {
    render();
    startObserver();
  }

  document.addEventListener("turbo:load", init);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
