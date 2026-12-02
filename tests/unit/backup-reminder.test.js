import { describe, it, expect } from 'vitest';
import { backupStatus, reminderMessage, snoozeUntil, REMINDER_RULES } from '../../src/modules/export/backup-reminder.js';

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.parse('2026-12-02T12:00:00Z');
const iso = (offsetDays) => new Date(NOW + offsetDays * DAY).toISOString();
const poems = (...days) => days.map((d, i) => ({ id: `obra_${i}`, updatedAt: iso(d) }));

describe('recordatorio de respaldo', () => {
  it('no avisa si no hay obras', () => {
    expect(backupStatus([], {}, NOW).show).toBe(false);
  });
  it('avisa si nunca se ha descargado un respaldo', () => {
    const status = backupStatus(poems(-1), {}, NOW);
    expect(status).toMatchObject({ show: true, pending: 1, neverBackedUp: true });
    expect(reminderMessage(status)).toContain('todavía no has descargado');
  });
  it('no avisa con pocas obras nuevas y un respaldo reciente', () => {
    expect(backupStatus(poems(-1, -0.5), { lastBackupAt: iso(-2) }, NOW)).toMatchObject({ show: false, pending: 2 });
  });
  it('avisa cuando pasan 7 días y hay obras pendientes', () => {
    const status = backupStatus(poems(-3), { lastBackupAt: iso(-REMINDER_RULES.days) }, NOW);
    expect(status.show).toBe(true);
    expect(reminderMessage(status)).toContain('hace 7 días');
  });
  it('no avisa si pasaron los días pero todo está respaldado', () => {
    expect(backupStatus(poems(-20), { lastBackupAt: iso(-10) }, NOW)).toMatchObject({ show: false, pending: 0 });
  });
  it('avisa antes de los 7 días si hay 5 o más obras pendientes', () => {
    expect(backupStatus(poems(-0.1, -0.2, -0.3, -0.4, -0.5), { lastBackupAt: iso(-1) }, NOW).show).toBe(true);
  });
  it('respeta «Recordármelo después» y vuelve a avisar al vencer', () => {
    const until = snoozeUntil(NOW);
    expect(backupStatus(poems(-1), { backupSnoozeUntil: until }, NOW).show).toBe(false);
    expect(backupStatus(poems(-1), { backupSnoozeUntil: until }, NOW + (REMINDER_RULES.snoozeDays + 0.1) * DAY).show).toBe(true);
  });
});
