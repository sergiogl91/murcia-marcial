import { DojoClass, Weekday } from './dojo';
import { weeklySchedule } from './weekly-schedule';

export interface ClassGroup extends Omit<DojoClass, 'day'> {
  days: Weekday[];
}

// Junta las clases que solo se diferencian en el día: "Mar, Jue" en una línea y no en dos.
export function groupClasses(classes: DojoClass[]): ClassGroup[] {
  const groups = new Map<string, ClassGroup>();

  for (const { day, ...rest } of weeklySchedule(classes).flatMap((d) => d.classes)) {
    const key = [rest.art, rest.startTime, rest.endTime, rest.minAge, rest.maxAge].join('|');
    const group = groups.get(key);
    if (group) {
      group.days.push(day);
    } else {
      groups.set(key, { ...rest, days: [day] });
    }
  }

  return [...groups.values()];
}
