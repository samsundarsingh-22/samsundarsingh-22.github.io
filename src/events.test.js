import { entries, timeline } from "./events";

test("news expires a day after publication; events use their own start times", () => {
  const publishedAt = "2027-01-10T14:30:00+05:30";
  const news = {id: "news", publishedAt};
  const event = {id: "event", publishedAt, startsAt: "2027-01-15T11:00:00+05:30"};
  const all = [news, event];
  const before = timeline(all, Date.parse(publishedAt) - 1);
  expect(before).toEqual({archive: [], active: [], nextChange: Date.parse(publishedAt)});
  const both = timeline(all, Date.parse(publishedAt));
  expect(both.active).toEqual([news, event]);
  expect(both.nextChange).toBe(Date.parse("2027-01-11T14:30:00+05:30"));
  const onlyEvent = timeline(all, both.nextChange);
  expect(onlyEvent.active).toEqual([event]);
  expect(onlyEvent.archive).toEqual([event, news]);
  expect(onlyEvent.nextChange).toBe(Date.parse("2027-01-16T11:00:00+05:30"));
  expect(timeline(all, onlyEvent.nextChange)).toEqual({archive: [event, news], active: [], nextChange: Infinity});
});

test("every entry has a unique permanent link and an explicit time zone", () => {
  expect(new Set(entries.map(item => item.id)).size).toBe(entries.length);
  for (const item of entries) {
    expect(item.id).toMatch(/^[a-z0-9-]+$/);
    for (const date of [item.publishedAt, item.startsAt].filter(Boolean)) {
      expect(date).toMatch(/(Z|[+-]\d\d:\d\d)$/);
      expect(Number.isFinite(Date.parse(date))).toBe(true);
    }
  }
});
