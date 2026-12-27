import assert from "node:assert/strict";
import {
  CITIES,
  getOffsetMinutes,
  formatOffset,
  getZoneParts,
  isDstAt,
  findNextDstTransition,
  buildMeridianModel,
  findOverlapSlots,
  formatInviteText,
  generateIcs,
  encodeState,
  decodeState,
  findCityById,
  formatTimeDifference,
} from "../src/time-engine.js";

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log("PASS:", name);
}

test("85+ curated IANA cities with required half-hour and 45-min zones", () => {
  assert.ok(CITIES.length >= 85, `Expected >= 85 cities, got ${CITIES.length}`);
  for (const id of ["new-delhi", "kathmandu", "adelaide", "st-johns", "tehran", "chatham", "utc"]) {
    assert.ok(findCityById(id), `Missing required city ${id}`);
  }
});

test("Half-hour and 45-minute IANA offsets (Kolkata, Kathmandu, Adelaide, St. John's, Tehran, Chatham)", () => {
  const winterUtc = Date.UTC(2026, 0, 15, 12, 0, 0); // Jan 15, 2026
  const summerUtc = Date.UTC(2026, 6, 15, 12, 0, 0); // Jul 15, 2026

  assert.equal(getOffsetMinutes(winterUtc, "Asia/Kolkata"), 330);
  assert.equal(formatOffset(330), "UTC+5:30");
  assert.equal(getOffsetMinutes(summerUtc, "Asia/Kolkata"), 330);

  assert.equal(getOffsetMinutes(winterUtc, "Asia/Kathmandu"), 345);
  assert.equal(formatOffset(345), "UTC+5:45");

  assert.equal(getOffsetMinutes(winterUtc, "Australia/Adelaide"), 630); // ACDT +10:30 in Jan
  assert.equal(getOffsetMinutes(summerUtc, "Australia/Adelaide"), 570); // ACST +09:30 in Jul

  assert.equal(getOffsetMinutes(winterUtc, "America/St_Johns"), -210); // NST -03:30 in Jan
  assert.equal(getOffsetMinutes(summerUtc, "America/St_Johns"), -150); // NDT -02:30 in Jul

  assert.equal(getOffsetMinutes(winterUtc, "Asia/Tehran"), 210); // +03:30

  assert.equal(getOffsetMinutes(winterUtc, "Pacific/Chatham"), 825); // CHADT +13:45 in Jan
  assert.equal(getOffsetMinutes(summerUtc, "Pacific/Chatham"), 765); // CHAST +12:45 in Jul
});

test("US/EU DST transitions & mismatch week accuracy", () => {
  // March 15, 2026: US already sprung forward (EDT -4), UK still on GMT (0) -> 4h gap instead of 5h
  const mismatchMs = Date.UTC(2026, 2, 15, 15, 0, 0);
  assert.equal(getOffsetMinutes(mismatchMs, "America/New_York"), -240);
  assert.equal(getOffsetMinutes(mismatchMs, "Europe/London"), 0);
  assert.equal(isDstAt(mismatchMs, "America/New_York"), true);
  assert.equal(isDstAt(mismatchMs, "Europe/London"), false);
  const diff = formatTimeDifference(mismatchMs, findCityById("new-york"), findCityById("london"));
  assert.equal(diff.diffMin, 240);

  // April 5, 2026: Both US (EDT -4) and UK (BST +1) in DST -> 5h gap
  const bothDstMs = Date.UTC(2026, 3, 5, 15, 0, 0);
  assert.equal(getOffsetMinutes(bothDstMs, "Europe/London"), 60);
  assert.equal(isDstAt(bothDstMs, "Europe/London"), true);

  // Next DST transition for New York from Jan 15, 2026 should be in March 2026
  const nextNy = findNextDstTransition(Date.UTC(2026, 0, 15, 12, 0, 0), "America/New_York");
  assert.ok(nextNy && nextNy.direction === "Spring forward" && nextNy.deltaMin === 60);

  // India does not observe DST
  assert.equal(findNextDstTransition(Date.UTC(2026, 0, 15, 12, 0, 0), "Asia/Kolkata"), null);
});

test("Working-hours overlap finder & meridian model", () => {
  const ny = findCityById("new-york");
  const lon = findCityById("london");
  const anchor = Date.UTC(2026, 0, 15, 14, 0, 0); // 09:00 EST / 14:00 GMT
  const ov = findOverlapSlots([ny, lon], ny.tz, anchor, 60);
  assert.ok(ov.strictSlots.length >= 4, "NY + London should have multiple strict overlap slots");
  assert.ok(ov.bestSlot && ov.bestSlot.allStrict, "Best slot for NY + London should be strict");

  const model = buildMeridianModel([ny, lon, findCityById("new-delhi")], 0, anchor, 60, false);
  assert.equal(model.rows.length, 3);
  assert.equal(model.rows[0].cells.length, 24);
  // New Delhi at 14:00 UTC is 19:30 IST
  assert.equal(model.rows[2].parts.hour, 19);
  assert.equal(model.rows[2].parts.minute, 30);
});

test("RFC 5545 .ics calendar file generator", () => {
  const cities = [findCityById("new-york"), findCityById("new-delhi")];
  const ics = generateIcs({
    cities,
    selectedEpochMs: Date.UTC(2026, 11, 28, 14, 0, 0),
    durationMin: 60,
    hour12: false,
    shareUrl: "https://hoursweep.vercel.app/#s=test",
    title: "Q1 Planning, Team; Sync",
  });
  assert.ok(ics.includes("\r\n"), "Must use CRLF line endings");
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.includes("BEGIN:VEVENT\r\n"));
  assert.ok(ics.includes("DTSTART:20261228T140000Z\r\n"));
  assert.ok(ics.includes("DTEND:20261228T150000Z\r\n"));
  assert.ok(ics.includes("SUMMARY:Q1 Planning\\, Team\\; Sync\r\n"));
  assert.ok(ics.includes("END:VEVENT\r\nEND:VCALENDAR\r\n"));

  const invite = formatInviteText({ cities, selectedEpochMs: Date.UTC(2026, 11, 28, 14, 0, 0), durationMin: 60, hour12: true });
  assert.ok(invite.includes("New York") && invite.includes("New Delhi"));
});

test("Shareable #s= codec round-trip + damaged-hash safe fallback", () => {
  const encoded = encodeState({
    cityIds: ["new-york", "london", "kathmandu"],
    selectedEpochMs: Date.UTC(2026, 11, 28, 14, 30, 0),
    hour12: true,
    durationMin: 30,
    baseIdx: 1,
  });
  assert.ok(encoded.startsWith("s="));
  const decoded = decodeState("#" + encoded);
  assert.equal(decoded.ok, true);
  assert.equal(decoded.empty, false);
  assert.equal(decoded.state.cities.length, 3);
  assert.equal(decoded.state.cities[2].tz, "Asia/Kathmandu");
  assert.equal(decoded.state.hour12, true);
  assert.equal(decoded.state.durationMin, 30);
  assert.equal(decoded.state.baseIdx, 1);

  // Damaged hashes must return ok: false with safe error message
  const bad1 = decodeState("#s=!!!not-valid-base64!!!");
  assert.equal(bad1.ok, false);
  assert.ok(bad1.error.length > 10);

  const bad2 = decodeState("#s=e30"); // {}
  assert.equal(bad2.ok, false);

  const empty = decodeState("");
  assert.equal(empty.ok, true);
  assert.equal(empty.empty, true);
});

console.log(`\nAll ${passed} Hoursweep engine unit tests PASSED.`);
