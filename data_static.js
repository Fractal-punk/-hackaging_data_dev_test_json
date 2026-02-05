// data_static.js

// Живые биндинги — будут заполняться после загрузки JSON
export let sectors = [];
export let ARTICLES_BY_GROUP = {};
export let TRIALS_BY_GROUP = {};
export let CATEGORY_TO_GROUP = {};
export let SCALES = {};

// внутренний стейт загрузки
let staticDataPromise = null;
let staticDataError = null;

/**
 * Асинхронно грузим ./data/core_stats.json и заполняем
 * экспортируемые переменные.
 */
export function ensureStaticDataLoaded() {
  if (staticDataPromise) return staticDataPromise;

  staticDataPromise = (async () => {
    try {
      const resp = await fetch("./data/core_stats.json");
      if (!resp.ok) {
        throw new Error("Failed to load core_stats.json: HTTP " + resp.status);
      }

      const json = await resp.json();

      // Подстраховки, чтобы не упасть, если чего-то нет
      sectors           = Array.isArray(json.sectors) ? json.sectors : [];
      ARTICLES_BY_GROUP = json.ARTICLES_BY_GROUP || {};
      TRIALS_BY_GROUP   = json.TRIALS_BY_GROUP   || {};
      CATEGORY_TO_GROUP = json.CATEGORY_TO_GROUP || {};
      SCALES            = json.scales            || {};

      staticDataError = null;
      return json;
    } catch (err) {
      console.error("Error loading core_stats.json:", err);
      staticDataError = err;

      // Сбрасываем промис, чтобы можно было попробовать ещё раз
      staticDataPromise = null;
      throw err;
    }
  })();

  return staticDataPromise;
}

/**
 * Удобные геттеры — необязательно использовать, но иногда приятнее.
 */

export function getSectors() {
  return sectors;
}

export function getArticlesByGroup() {
  return ARTICLES_BY_GROUP;
}

export function getTrialsByGroupAggregated() {
  return TRIALS_BY_GROUP;
}

export function getCategoryToGroup() {
  return CATEGORY_TO_GROUP;
}

export function getScales() {
  return SCALES;
}

export function getStaticDataLoadError() {
  return staticDataError;
}
