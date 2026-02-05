// companies_data.js

// --- основной объект, который будет наполняться после загрузки JSON ---
export let COMPANIES_BY_GROUP = {};

// внутренние переменные для контроля загрузки
let companiesPromise = null;
let companiesLoadError = null;

/**
 * Асинхронная загрузка companies.json.
 * Вызывать один раз в init (или дождаться через await там, где нужно).
 */
export function ensureCompaniesLoaded() {
  if (companiesPromise) return companiesPromise;

  companiesPromise = (async () => {
    try {
      const resp = await fetch("./data/companies.json");
      if (!resp.ok) {
        throw new Error("Failed to load companies.json: HTTP " + resp.status);
      }

      const json = await resp.json();

      // Здесь ожидаем структуру:
      // { groupId: [ "Company 1", "Company 2", ... ], ... }
      if (typeof json !== "object" || json === null) {
        throw new Error("companies.json has invalid format");
      }

      COMPANIES_BY_GROUP = json;
      companiesLoadError = null;
      return COMPANIES_BY_GROUP;
    } catch (err) {
      console.error("Error loading companies.json:", err);
      companiesLoadError = err;
      // сбрасываем промис, чтобы можно было попробовать загрузить ещё раз
      companiesPromise = null;
      throw err;
    }
  })();

  return companiesPromise;
}

/**
 * Флаг – успешно ли всё загрузилось.
 * Не обязателен, но может быть полезен для UI.
 */
export function isCompaniesLoaded() {
  return !!COMPANIES_BY_GROUP && Object.keys(COMPANIES_BY_GROUP).length > 0;
}

/**
 * Получить всю мапу groupId -> [companyStrings].
 * Если данные ещё не загрузились, возвращает пустой объект и пишет warning.
 */
export function getCompaniesByGroup() {
  if (!isCompaniesLoaded()) {
    console.warn("getCompaniesByGroup() called before ensureCompaniesLoaded() finished");
    return {};
  }
  return COMPANIES_BY_GROUP;
}

/**
 * Получить компании для конкретной группы (например, "stem_cells").
 */
export function getCompaniesForGroup(groupId) {
  if (!isCompaniesLoaded()) {
    console.warn("getCompaniesForGroup() called before ensureCompaniesLoaded() finished");
    return [];
  }
  return COMPANIES_BY_GROUP[groupId] || [];
}

/**
 * Если нужно показывать ошибку в HUD или логе.
 */
export function getCompaniesLoadError() {
  return companiesLoadError;
}
