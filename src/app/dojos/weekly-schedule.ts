import { DojoClass, Weekday, WEEKDAYS } from './dojo';

export interface DaySchedule {
  day: Weekday;
  classes: DojoClass[];
}

export function weeklySchedule(classes: DojoClass[]): DaySchedule[] {
  // Se recorre WEEKDAYS y no las clases para que los días salgan siempre de lunes a sábado.
  return WEEKDAYS.map((day) => ({
    day,
    classes: classes
      .filter((c) => c.day === day)
      // Las horas son "HH:MM", así que el orden alfabético coincide con el cronológico.
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
  })).filter(({ classes }) => classes.length > 0);
}
