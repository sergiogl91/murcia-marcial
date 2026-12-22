import { DojoClass, Weekday, WEEKDAYS } from './dojo';

export interface DaySchedule {
  day: Weekday;
  classes: DojoClass[];
}

export function weeklySchedule(classes: DojoClass[]): DaySchedule[] {
  // Se recorre WEEKDAYS y no las clases para que salgan los seis días, también los que no tienen clase.
  return WEEKDAYS.map((day) => ({
    day,
    classes: classes
      .filter((c) => c.day === day)
      // Las horas son "HH:MM", así que el orden alfabético coincide con el cronológico.
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
  }));
}
