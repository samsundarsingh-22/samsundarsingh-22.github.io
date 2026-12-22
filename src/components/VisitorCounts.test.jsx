import { loadVisitors } from "./VisitorCounts";

const originalFetch = global.fetch;
const dayOne = Date.parse("2026-12-22T18:29:59Z");

beforeEach(() => {
  jest.spyOn(Date, "now").mockReturnValue(dayOne);
  localStorage.clear();
  const counts = new Map();
  global.fetch = jest.fn(async url => {
    const key = url.split("/").pop();
    if (url.includes("/hit/")) counts.set(key, (counts.get(key) || 0) + 1);
    return {ok: true, json: async () => ({key, value: String(counts.get(key) || 0)})};
  });
});

afterEach(() => {
  localStorage.clear();
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

test("refreshes read both counters, and only the day changes at midnight IST", async () => {
  expect(await loadVisitors()).toEqual({day: "2026-12-22", today: 1, overall: 1});
  expect(await loadVisitors()).toMatchObject({today: 1, overall: 1});
  Date.now.mockReturnValue(dayOne + 1000);
  expect(await loadVisitors()).toEqual({day: "2026-12-23", today: 1, overall: 1});
  const calls = global.fetch.mock.calls;
  expect(calls.filter(([url]) => url.includes("/hit/"))).toHaveLength(3);
  expect(calls[4][0]).toMatch(/hit\/\w+_20261223$/);
  expect(calls[5][0]).toMatch(/get\/\w+_overall$/);
  calls.forEach(([, options]) => expect(options).toMatchObject({credentials: "omit", referrerPolicy: "no-referrer"}));
  localStorage.clear();
  expect(await loadVisitors()).toMatchObject({today: 2, overall: 2});
});

test("an unavailable counter isn't presented as zero or counted twice on recovery", async () => {
  global.fetch.mockRejectedValueOnce(new Error("Offline"));
  expect(await loadVisitors()).toMatchObject({today: null, overall: 1});
  expect(await loadVisitors()).toMatchObject({today: 1, overall: 1});
  global.fetch.mockResolvedValueOnce({ok: true, json: async () => ({value: "invalid"})});
  expect(await loadVisitors()).toMatchObject({today: null, overall: 1});
});

test("blocked browser storage only permits reads", async () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("Blocked"); });
  await loadVisitors();
  expect(global.fetch.mock.calls.every(([url]) => url.includes("/get/"))).toBe(true);
});
