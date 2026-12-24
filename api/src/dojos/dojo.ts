export interface DojoClass {
  art: string;
  day: string;
  startTime: string;
  endTime: string;
  minAge: number;
  // null significa que no hay edad máxima.
  maxAge: number | null;
}

export interface Dojo {
  id: string;
  name: string;
  municipality: string;
  description: string;
  classes: DojoClass[];
}
