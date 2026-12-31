interface Evento {
  id: string;
  titulo: string;
  lugar: string;
  inicio: string;
  fin: string;
}

const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escapar = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');

export const aCalendario = (e: Evento) =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cortate Bien//ES',
    'BEGIN:VEVENT',
    `UID:${e.id}@cortatebien.com`,
    `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(e.inicio)}`,
    `DTEND:${utc(e.fin)}`,
    `SUMMARY:${escapar(e.titulo)}`,
    `LOCATION:${escapar(e.lugar)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

/** Un .ics: lo abren Google, Apple y Outlook. */
export function descargarCalendario(e: Evento) {
  const url = URL.createObjectURL(new Blob([aCalendario(e)], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'turno.ics' });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
