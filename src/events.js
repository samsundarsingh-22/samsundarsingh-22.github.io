// Add each announcement here once. Use an ISO timestamp with an explicit offset.
// For an event, include startsAt. For news, omit it. Published entries stay in
// the archive; the homepage removes them 24 hours after the event or publication.
export const entries = [
  {
    id: "phd-defence-photos",
    title: "PhD defence in photos",
    publishedAt: "2026-12-30T22:46:00+05:30",
    headline: "I defended my PhD thesis at IISc Bengaluru on 28 December 2026.",
    summary: "I studied how water and energy use relate to crop production in the Pennaiyar River Basin and whether irrigation charges could be based on the volume of water used.",
    image: {
      src: "/photos/iisc-phd-defence.jpg",
      alt: "Sam Sundar Singh E presenting his doctoral research at IISc, with group photos at the Department of Management Studies and maps of the Pennaiyar River Basin.",
      width: 1080,
      height: 1350,
    },
    linkLabel: "View collage",
  },
  {
    id: "phd-defence",
    title: "PhD defence",
    publishedAt: "2026-12-22T20:25:00+05:30",
    startsAt: "2026-12-28T11:00:00+05:30",
    headline: "PhD defence of Sam Sundar Singh E",
    summary: "Volumetric irrigation pricing in the Pennaiyar River Basin",
    venue: "Meeting Room 105, Department of Management Studies, IISc Bengaluru",
    note: "All are welcome",
    linkLabel: "Invitation & abstract",
  },
];

export const dateOf = item => item.startsAt || item.publishedAt;
const day = 24 * 60 * 60 * 1000;

export function timeline(items, now) {
  const archive = [];
  const active = [];
  let nextChange = Infinity;
  for (const item of items) {
    const published = Date.parse(item.publishedAt);
    const expires = Date.parse(dateOf(item)) + day;
    if (now < published) {
      nextChange = Math.min(nextChange, published);
      continue;
    }
    archive.push(item);
    if (now < expires) {
      active.push(item);
      nextChange = Math.min(nextChange, expires);
    }
  }
  archive.sort((a, b) => Date.parse(dateOf(b)) - Date.parse(dateOf(a)));
  active.sort((a, b) => Date.parse(dateOf(a)) - Date.parse(dateOf(b)));
  return {archive, active, nextChange};
}
