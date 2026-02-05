// metrics.js

import {
  sectors as rawSectors,
  ARTICLES_BY_GROUP,
  TRIALS_BY_GROUP
} from "./data_static.js";

/**
 * Готовый список секторов с рассчитанными полями:
 * - sharePct
 * - trials
 * и отфильтрованный по наличию статей.
 */
export function getSectors() {
  // 1) копия объектов, чтобы не мутировать исходные
  const list = (rawSectors || []).map(s => ({ ...s }));

  // 2) Share by capital
  const totalCapital = list.reduce((sum, s) => sum + (s.capital || 0), 0) || 1;
  for (const s of list) {
    const cap = s.capital || 0;
    s.sharePct = (cap / totalCapital) * 100;
  }

  // 3) Удаляем сектора, для которых нет данных по статьям
  const filtered = list.filter(
    s => ARTICLES_BY_GROUP && ARTICLES_BY_GROUP[s.group] !== undefined
  );

  // 4) Trials counts
  for (const s of filtered) {
    s.trials = (TRIALS_BY_GROUP && TRIALS_BY_GROUP[s.group]) ?? 0;
  }

  return filtered;
}

/**
 * Максимальное число триалов по секторам.
 */
export function getMaxTrials() {
  const secs = getSectors();
  if (!secs.length) return 1;
  return Math.max(1, ...secs.map(s => s.trials ?? 0));
}

/**
 * Heat score: articles per $M funding, по группам.
 * Возвращает объект { groupId: score }.
 */
export function getHeatScoreByGroup() {
  const secs = getSectors();
  const out = Object.create(null);

  for (const s of secs) {
    const a = (ARTICLES_BY_GROUP && ARTICLES_BY_GROUP[s.group]) ?? 0;
    const cap = Math.max(1e-6, s.capital || 0); // capital в $M
    out[s.group] = a / cap; // статей на 1 млн $
  }

  return out;
}
