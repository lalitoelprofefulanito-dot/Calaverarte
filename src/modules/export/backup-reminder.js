/**
 * Recordatorio de respaldo: decide cuándo avisar que hay calaveritas sin
 * respaldar. Las obras viven solo en este navegador; el respaldo JSON es la
 * única copia fuera de él.
 */
export const REMINDER_RULES = Object.freeze({
  /** Días desde el último respaldo a partir de los cuales se recuerda. */
  days: 7,
  /** Obras nuevas o modificadas que activan el aviso aunque no pasen los días. */
  pendingLimit: 5,
  /** Días que se pospone el aviso con «Recordármelo después». */
  snoozeDays: 3,
});

const DAY = 24 * 60 * 60 * 1000;
const time = (iso) => (typeof iso === 'string' ? Date.parse(iso) : NaN);

/**
 * Devuelve { pending, show, neverBackedUp, daysSince }.
 * pending: obras creadas o modificadas después del último respaldo.
 */
export function backupStatus(poems, { lastBackupAt = null, backupSnoozeUntil = null } = {}, now = Date.now()) {
  const last = time(lastBackupAt);
  const neverBackedUp = !Number.isFinite(last);
  const pending = poems.filter((p) => neverBackedUp || time(p.updatedAt) > last).length;
  const daysSince = neverBackedUp ? null : Math.floor((now - last) / DAY);
  const snoozed = Number.isFinite(time(backupSnoozeUntil)) && time(backupSnoozeUntil) > now;
  const due = neverBackedUp || daysSince >= REMINDER_RULES.days || pending >= REMINDER_RULES.pendingLimit;
  return { pending, show: pending > 0 && due && !snoozed, neverBackedUp, daysSince };
}

export function reminderMessage({ pending, neverBackedUp, daysSince }) {
  const obras = pending === 1 ? '1 calaverita' : `${pending} calaveritas`;
  if (neverBackedUp) return `Tienes ${obras} guardada${pending === 1 ? '' : 's'} solo en este navegador y todavía no has descargado ningún respaldo.`;
  const cuando = daysSince === 0 ? 'hoy' : daysSince === 1 ? 'ayer' : `hace ${daysSince} días`;
  return `Tienes ${obras} nueva${pending === 1 ? '' : 's'} o con cambios desde tu último respaldo (${cuando}).`;
}

export function snoozeUntil(now = Date.now()) {
  return new Date(now + REMINDER_RULES.snoozeDays * DAY).toISOString();
}
