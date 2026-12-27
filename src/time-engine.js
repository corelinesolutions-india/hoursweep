// Hoursweep — 100% client-side IANA Time Zone & Meeting Overlap Engine
// Powered exclusively by native Intl.DateTimeFormat (zero external APIs).

export const CITIES = [
  // Universal
  { id: "utc", city: "UTC", country: "Universal", region: "Universal", tz: "UTC", aliases: "gmt zulu coordinated universal time" },

  // North America
  { id: "new-york", city: "New York", country: "United States", region: "Americas", tz: "America/New_York", aliases: "nyc est edt eastern us usa" },
  { id: "san-francisco", city: "San Francisco", country: "United States", region: "Americas", tz: "America/Los_Angeles", aliases: "sf bay area california pst pdt pacific silicon valley" },
  { id: "los-angeles", city: "Los Angeles", country: "United States", region: "Americas", tz: "America/Los_Angeles", aliases: "la california pst pdt pacific" },
  { id: "seattle", city: "Seattle", country: "United States", region: "Americas", tz: "America/Los_Angeles", aliases: "wa pst pdt pacific" },
  { id: "chicago", city: "Chicago", country: "United States", region: "Americas", tz: "America/Chicago", aliases: "cst cdt central il" },
  { id: "austin", city: "Austin", country: "United States", region: "Americas", tz: "America/Chicago", aliases: "texas tx cst cdt central" },
  { id: "denver", city: "Denver", country: "United States", region: "Americas", tz: "America/Denver", aliases: "mst mdt mountain colorado" },
  { id: "phoenix", city: "Phoenix", country: "United States", region: "Americas", tz: "America/Phoenix", aliases: "arizona mst no dst" },
  { id: "miami", city: "Miami", country: "United States", region: "Americas", tz: "America/New_York", aliases: "florida est edt eastern" },
  { id: "boston", city: "Boston", country: "United States", region: "Americas", tz: "America/New_York", aliases: "massachusetts est edt" },
  { id: "anchorage", city: "Anchorage", country: "United States", region: "Americas", tz: "America/Anchorage", aliases: "alaska akst akdt" },
  { id: "honolulu", city: "Honolulu", country: "United States", region: "Americas", tz: "Pacific/Honolulu", aliases: "hawaii hst" },
  { id: "toronto", city: "Toronto", country: "Canada", region: "Americas", tz: "America/Toronto", aliases: "est edt ontario canada" },
  { id: "vancouver", city: "Vancouver", country: "Canada", region: "Americas", tz: "America/Vancouver", aliases: "pst pdt bc canada" },
  { id: "montreal", city: "Montreal", country: "Canada", region: "Americas", tz: "America/Toronto", aliases: "quebec est edt canada" },
  { id: "halifax", city: "Halifax", country: "Canada", region: "Americas", tz: "America/Halifax", aliases: "ast adt atlantic canada" },
  { id: "st-johns", city: "St. John's", country: "Canada", region: "Americas", tz: "America/St_Johns", aliases: "newfoundland nst ndt half hour -3:30" },
  { id: "mexico-city", city: "Mexico City", country: "Mexico", region: "Americas", tz: "America/Mexico_City", aliases: "cdmx cst mexico" },
  { id: "monterrey", city: "Monterrey", country: "Mexico", region: "Americas", tz: "America/Monterrey", aliases: "mexico cst" },

  // Central & South America
  { id: "bogota", city: "Bogotá", country: "Colombia", region: "Americas", tz: "America/Bogota", aliases: "colombia cot" },
  { id: "lima", city: "Lima", country: "Peru", region: "Americas", tz: "America/Lima", aliases: "peru pet" },
  { id: "santiago", city: "Santiago", country: "Chile", region: "Americas", tz: "America/Santiago", aliases: "chile clt clst" },
  { id: "sao-paulo", city: "São Paulo", country: "Brazil", region: "Americas", tz: "America/Sao_Paulo", aliases: "brazil brt rio" },
  { id: "buenos-aires", city: "Buenos Aires", country: "Argentina", region: "Americas", tz: "America/Argentina/Buenos_Aires", aliases: "argentina art" },
  { id: "montevideo", city: "Montevideo", country: "Uruguay", region: "Americas", tz: "America/Montevideo", aliases: "uruguay uyt" },
  { id: "panama-city", city: "Panama City", country: "Panama", region: "Americas", tz: "America/Panama", aliases: "panama est" },
  { id: "san-jose", city: "San José", country: "Costa Rica", region: "Americas", tz: "America/Costa_Rica", aliases: "costa rica cst" },

  // Europe
  { id: "london", city: "London", country: "United Kingdom", region: "Europe", tz: "Europe/London", aliases: "uk gmt bst britain england" },
  { id: "dublin", city: "Dublin", country: "Ireland", region: "Europe", tz: "Europe/Dublin", aliases: "ireland gmt ist" },
  { id: "lisbon", city: "Lisbon", country: "Portugal", region: "Europe", tz: "Europe/Lisbon", aliases: "portugal wet west" },
  { id: "madrid", city: "Madrid", country: "Spain", region: "Europe", tz: "Europe/Madrid", aliases: "spain cet cest" },
  { id: "paris", city: "Paris", country: "France", region: "Europe", tz: "Europe/Paris", aliases: "france cet cest" },
  { id: "amsterdam", city: "Amsterdam", country: "Netherlands", region: "Europe", tz: "Europe/Amsterdam", aliases: "netherlands holland cet cest" },
  { id: "brussels", city: "Brussels", country: "Belgium", region: "Europe", tz: "Europe/Brussels", aliases: "belgium cet cest" },
  { id: "berlin", city: "Berlin", country: "Germany", region: "Europe", tz: "Europe/Berlin", aliases: "germany cet cest munich frankfurt" },
  { id: "zurich", city: "Zurich", country: "Switzerland", region: "Europe", tz: "Europe/Zurich", aliases: "switzerland cet cest geneva" },
  { id: "rome", city: "Rome", country: "Italy", region: "Europe", tz: "Europe/Rome", aliases: "italy milan cet cest" },
  { id: "vienna", city: "Vienna", country: "Austria", region: "Europe", tz: "Europe/Vienna", aliases: "austria cet cest" },
  { id: "prague", city: "Prague", country: "Czechia", region: "Europe", tz: "Europe/Prague", aliases: "czech republic cet cest" },
  { id: "warsaw", city: "Warsaw", country: "Poland", region: "Europe", tz: "Europe/Warsaw", aliases: "poland cet cest" },
  { id: "stockholm", city: "Stockholm", country: "Sweden", region: "Europe", tz: "Europe/Stockholm", aliases: "sweden cet cest" },
  { id: "oslo", city: "Oslo", country: "Norway", region: "Europe", tz: "Europe/Oslo", aliases: "norway cet cest" },
  { id: "copenhagen", city: "Copenhagen", country: "Denmark", region: "Europe", tz: "Europe/Copenhagen", aliases: "denmark cet cest" },
  { id: "helsinki", city: "Helsinki", country: "Finland", region: "Europe", tz: "Europe/Helsinki", aliases: "finland eet eest" },
  { id: "athens", city: "Athens", country: "Greece", region: "Europe", tz: "Europe/Athens", aliases: "greece eet eest" },
  { id: "bucharest", city: "Bucharest", country: "Romania", region: "Europe", tz: "Europe/Bucharest", aliases: "romania eet eest" },
  { id: "kyiv", city: "Kyiv", country: "Ukraine", region: "Europe", tz: "Europe/Kyiv", aliases: "ukraine eet eest" },
  { id: "istanbul", city: "Istanbul", country: "Turkey", region: "Europe", tz: "Europe/Istanbul", aliases: "turkey trt" },
  { id: "reykjavik", city: "Reykjavik", country: "Iceland", region: "Europe", tz: "Atlantic/Reykjavik", aliases: "iceland gmt" },

  // Africa
  { id: "cairo", city: "Cairo", country: "Egypt", region: "Africa", tz: "Africa/Cairo", aliases: "egypt eet eest" },
  { id: "johannesburg", city: "Johannesburg", country: "South Africa", region: "Africa", tz: "Africa/Johannesburg", aliases: "south africa sast" },
  { id: "cape-town", city: "Cape Town", country: "South Africa", region: "Africa", tz: "Africa/Johannesburg", aliases: "south africa sast" },
  { id: "lagos", city: "Lagos", country: "Nigeria", region: "Africa", tz: "Africa/Lagos", aliases: "nigeria wat" },
  { id: "nairobi", city: "Nairobi", country: "Kenya", region: "Africa", tz: "Africa/Nairobi", aliases: "kenya eat" },
  { id: "casablanca", city: "Casablanca", country: "Morocco", region: "Africa", tz: "Africa/Casablanca", aliases: "morocco wet" },
  { id: "accra", city: "Accra", country: "Ghana", region: "Africa", tz: "Africa/Accra", aliases: "ghana gmt" },
  { id: "addis-ababa", city: "Addis Ababa", country: "Ethiopia", region: "Africa", tz: "Africa/Addis_Ababa", aliases: "ethiopia eat" },

  // Middle East
  { id: "dubai", city: "Dubai", country: "UAE", region: "Middle East", tz: "Asia/Dubai", aliases: "uae gst gulf abu dhabi" },
  { id: "riyadh", city: "Riyadh", country: "Saudi Arabia", region: "Middle East", tz: "Asia/Riyadh", aliases: "saudi ast" },
  { id: "doha", city: "Doha", country: "Qatar", region: "Middle East", tz: "Asia/Qatar", aliases: "qatar ast" },
  { id: "kuwait-city", city: "Kuwait City", country: "Kuwait", region: "Middle East", tz: "Asia/Kuwait", aliases: "kuwait ast" },
  { id: "jerusalem", city: "Jerusalem", country: "Israel", region: "Middle East", tz: "Asia/Jerusalem", aliases: "israel tel aviv ist idt" },
  { id: "amman", city: "Amman", country: "Jordan", region: "Middle East", tz: "Asia/Amman", aliases: "jordan eet" },
  { id: "tehran", city: "Tehran", country: "Iran", region: "Middle East", tz: "Asia/Tehran", aliases: "iran irst half hour +3:30" },

  // South Asia (including half-hour & 45-min offsets)
  { id: "new-delhi", city: "New Delhi", country: "India", region: "South Asia", tz: "Asia/Kolkata", aliases: "india ist delhi +5:30 half hour" },
  { id: "bengaluru", city: "Bengaluru", country: "India", region: "South Asia", tz: "Asia/Kolkata", aliases: "bangalore india ist +5:30" },
  { id: "mumbai", city: "Mumbai", country: "India", region: "South Asia", tz: "Asia/Kolkata", aliases: "bombay india ist +5:30" },
  { id: "kolkata", city: "Kolkata", country: "India", region: "South Asia", tz: "Asia/Kolkata", aliases: "calcutta india ist +5:30" },
  { id: "kathmandu", city: "Kathmandu", country: "Nepal", region: "South Asia", tz: "Asia/Kathmandu", aliases: "nepal npt +5:45 45 min" },
  { id: "colombo", city: "Colombo", country: "Sri Lanka", region: "South Asia", tz: "Asia/Colombo", aliases: "sri lanka +5:30" },
  { id: "dhaka", city: "Dhaka", country: "Bangladesh", region: "South Asia", tz: "Asia/Dhaka", aliases: "bangladesh bst +6" },
  { id: "karachi", city: "Karachi", country: "Pakistan", region: "South Asia", tz: "Asia/Karachi", aliases: "pakistan pkt +5" },
  { id: "kabul", city: "Kabul", country: "Afghanistan", region: "South Asia", tz: "Asia/Kabul", aliases: "afghanistan aft +4:30" },
  { id: "tashkent", city: "Tashkent", country: "Uzbekistan", region: "South Asia", tz: "Asia/Tashkent", aliases: "uzbekistan uzt +5" },

  // East & Southeast Asia
  { id: "yangon", city: "Yangon", country: "Myanmar", region: "East & SE Asia", tz: "Asia/Yangon", aliases: "myanmar mmt +6:30" },
  { id: "bangkok", city: "Bangkok", country: "Thailand", region: "East & SE Asia", tz: "Asia/Bangkok", aliases: "thailand ict +7" },
  { id: "ho-chi-minh", city: "Ho Chi Minh City", country: "Vietnam", region: "East & SE Asia", tz: "Asia/Ho_Chi_Minh", aliases: "vietnam saigon ict +7" },
  { id: "jakarta", city: "Jakarta", country: "Indonesia", region: "East & SE Asia", tz: "Asia/Jakarta", aliases: "indonesia wib +7" },
  { id: "singapore", city: "Singapore", country: "Singapore", region: "East & SE Asia", tz: "Asia/Singapore", aliases: "sgt +8 sg" },
  { id: "kuala-lumpur", city: "Kuala Lumpur", country: "Malaysia", region: "East & SE Asia", tz: "Asia/Kuala_Lumpur", aliases: "malaysia myt +8" },
  { id: "manila", city: "Manila", country: "Philippines", region: "East & SE Asia", tz: "Asia/Manila", aliases: "philippines pht +8" },
  { id: "hong-kong", city: "Hong Kong", country: "Hong Kong", region: "East & SE Asia", tz: "Asia/Hong_Kong", aliases: "hkt +8 hk" },
  { id: "taipei", city: "Taipei", country: "Taiwan", region: "East & SE Asia", tz: "Asia/Taipei", aliases: "taiwan cst +8" },
  { id: "shanghai", city: "Shanghai", country: "China", region: "East & SE Asia", tz: "Asia/Shanghai", aliases: "china beijing cst +8" },
  { id: "seoul", city: "Seoul", country: "South Korea", region: "East & SE Asia", tz: "Asia/Seoul", aliases: "korea kst +9" },
  { id: "tokyo", city: "Tokyo", country: "Japan", region: "East & SE Asia", tz: "Asia/Tokyo", aliases: "japan jst +9 osaka" },

  // Oceania (including half-hour & 45-min offsets)
  { id: "perth", city: "Perth", country: "Australia", region: "Oceania", tz: "Australia/Perth", aliases: "australia awst +8" },
  { id: "darwin", city: "Darwin", country: "Australia", region: "Oceania", tz: "Australia/Darwin", aliases: "australia acst +9:30" },
  { id: "adelaide", city: "Adelaide", country: "Australia", region: "Oceania", tz: "Australia/Adelaide", aliases: "australia acst acdt +9:30 +10:30 half hour" },
  { id: "brisbane", city: "Brisbane", country: "Australia", region: "Oceania", tz: "Australia/Brisbane", aliases: "australia aest +10" },
  { id: "sydney", city: "Sydney", country: "Australia", region: "Oceania", tz: "Australia/Sydney", aliases: "australia aest aedt +10 +11" },
  { id: "melbourne", city: "Melbourne", country: "Australia", region: "Oceania", tz: "Australia/Melbourne", aliases: "australia aest aedt +10 +11" },
  { id: "auckland", city: "Auckland", country: "New Zealand", region: "Oceania", tz: "Pacific/Auckland", aliases: "new zealand nzst nzdt +12 +13" },
  { id: "chatham", city: "Chatham Islands", country: "New Zealand", region: "Oceania", tz: "Pacific/Chatham", aliases: "new zealand chast chadt +12:45 +13:45 45 min" },
];

export const QUICK_ADD_IDS = [
  "new-york",
  "london",
  "bengaluru",
  "singapore",
  "tokyo",
  "sydney",
  "dubai",
  "berlin",
  "san-francisco",
  "sao-paulo",
];

const partsFmtCache = new Map();
const abbrFmtCache = new Map();
const dateFmtCache = new Map();

export function isValidTimeZone(tz) {
  if (typeof tz !== "string" || !tz.trim()) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function getPartsFormatter(tz) {
  let fmt = partsFmtCache.get(tz);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      weekday: "short",
      hourCycle: "h23",
    });
    partsFmtCache.set(tz, fmt);
  }
  return fmt;
}

function getAbbrFormatter(tz) {
  let fmt = abbrFmtCache.get(tz);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "short",
    });
    abbrFmtCache.set(tz, fmt);
  }
  return fmt;
}

function getDateFormatter(tz) {
  let fmt = dateFmtCache.get(tz);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    dateFmtCache.set(tz, fmt);
  }
  return fmt;
}

export function getZoneParts(epochMs, tz) {
  const parts = getPartsFormatter(tz).formatToParts(new Date(epochMs));
  const map = Object.create(null);
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = p.value;
  }
  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  const second = Number(map.second);
  const dateKey = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { year, month, day, hour, minute, second, weekday: map.weekday || "", dateKey };
}

export function getOffsetMinutes(epochMs, tz) {
  const secMs = Math.floor(epochMs / 1000) * 1000;
  const p = getZoneParts(secMs, tz);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - secMs) / 60000);
}

export function formatOffset(offsetMin) {
  const sign = offsetMin >= 0 ? "+" : "−";
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (offsetMin === 0) return "UTC+0";
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, "0")}`;
}

export function formatOffsetAscii(offsetMin) {
  const sign = offsetMin >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (offsetMin === 0) return "UTC+0";
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, "0")}`;
}

export function getZoneAbbr(epochMs, tz) {
  const parts = getAbbrFormatter(tz).formatToParts(new Date(epochMs));
  const tzPart = parts.find((p) => p.type === "timeZoneName");
  return tzPart ? tzPart.value : formatOffsetAscii(getOffsetMinutes(epochMs, tz));
}

export function formatLocalDate(epochMs, tz) {
  return getDateFormatter(tz).format(new Date(epochMs));
}

export function formatClockTime(hour, minute, hour12, second = null) {
  const mm = String(minute).padStart(2, "0");
  const ss = second !== null ? `:${String(second).padStart(2, "0")}` : "";
  if (hour12) {
    const suffix = hour >= 12 ? "PM" : "AM";
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    return `${h12}:${mm}${ss} ${suffix}`;
  }
  return `${String(hour).padStart(2, "0")}:${mm}${ss}`;
}

export function formatCellHour(hour, minute, hour12) {
  if (hour12) {
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    const ampm = hour >= 12 ? "p" : "a";
    return minute ? `${h12}:${String(minute).padStart(2, "0")}` : `${h12}${ampm}`;
  }
  return minute ? `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}` : String(hour).padStart(2, "0");
}

export function isDstAt(epochMs, tz) {
  const year = getZoneParts(epochMs, tz).year;
  const jan = getOffsetMinutes(Date.UTC(year, 0, 1, 12, 0, 0), tz);
  const jul = getOffsetMinutes(Date.UTC(year, 6, 1, 12, 0, 0), tz);
  if (jan === jul) return false;
  const cur = getOffsetMinutes(epochMs, tz);
  return cur === Math.max(jan, jul);
}

export function findNextDstTransition(epochMs, tz) {
  const startOffset = getOffsetMinutes(epochMs, tz);
  const dayMs = 86400000;
  let prevMs = epochMs;
  let prevOffset = startOffset;
  for (let d = 1; d <= 366; d++) {
    const probe = epochMs + d * dayMs;
    const off = getOffsetMinutes(probe, tz);
    if (off !== prevOffset) {
      // Binary search to exact minute
      let lo = prevMs;
      let hi = probe;
      while (hi - lo > 60000) {
        const mid = Math.floor((lo + hi) / 2);
        if (getOffsetMinutes(mid, tz) === prevOffset) lo = mid;
        else hi = mid;
      }
      const deltaMin = off - prevOffset;
      return {
        epochMs: hi,
        dateLabel: formatLocalDate(hi, tz),
        fromOffset: formatOffset(prevOffset),
        toOffset: formatOffset(off),
        deltaMin,
        direction: deltaMin > 0 ? "Spring forward" : "Fall back",
      };
    }
    prevMs = probe;
    prevOffset = off;
  }
  return null;
}

export function getSolarBand(hour) {
  if (hour >= 8 && hour <= 17) return "day";
  if ((hour >= 6 && hour <= 7) || (hour >= 18 && hour <= 20)) return "twilight";
  return "night";
}

export function isWorkingHour(hour, minute = 0) {
  const mins = hour * 60 + minute;
  return mins >= 9 * 60 && mins < 18 * 60;
}

export function isStretchHour(hour, minute = 0) {
  const mins = hour * 60 + minute;
  return mins >= 8 * 60 && mins < 20 * 60;
}

export function dateKeyDelta(dateKeyA, dateKeyB) {
  const a = Date.UTC(Number(dateKeyA.slice(0, 4)), Number(dateKeyA.slice(5, 7)) - 1, Number(dateKeyA.slice(8, 10)));
  const b = Date.UTC(Number(dateKeyB.slice(0, 4)), Number(dateKeyB.slice(5, 7)) - 1, Number(dateKeyB.slice(8, 10)));
  return Math.round((a - b) / 86400000);
}

export function getLocalMidnightUtc(epochMs, tz) {
  const p = getZoneParts(epochMs, tz);
  const guessOffset = getOffsetMinutes(epochMs, tz);
  let utc = Date.UTC(p.year, p.month - 1, p.day, 0, 0, 0) - guessOffset * 60000;
  // Refine in case midnight itself had a different DST offset than epochMs
  const offAtMidnight = getOffsetMinutes(utc, tz);
  if (offAtMidnight !== guessOffset) {
    utc = Date.UTC(p.year, p.month - 1, p.day, 0, 0, 0) - offAtMidnight * 60000;
  }
  return utc;
}

export function findCityById(id) {
  return CITIES.find((c) => c.id === id) || null;
}

export function findCityByTz(tz) {
  const exact = CITIES.find((c) => c.tz === tz);
  if (exact) return exact;
  if (!isValidTimeZone(tz)) return null;
  const label = tz.split("/").pop().replace(/_/g, " ");
  const region = tz.includes("/") ? tz.split("/")[0] : "Universal";
  return { id: `custom-${tz.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, city: label, country: region, region, tz, aliases: tz.toLowerCase() };
}

export function searchCities(query, excludeTzOrIds = []) {
  const q = (query || "").trim().toLowerCase();
  const excluded = new Set(excludeTzOrIds);
  const list = CITIES.filter((c) => !excluded.has(c.id));
  if (!q) return list.slice(0, 14);
  return list
    .map((c) => {
      const hay = `${c.city} ${c.country} ${c.tz} ${c.aliases}`.toLowerCase();
      let score = 0;
      if (c.city.toLowerCase().startsWith(q)) score = 100;
      else if (c.city.toLowerCase().includes(q)) score = 70;
      else if (c.country.toLowerCase().startsWith(q)) score = 50;
      else if (hay.includes(q)) score = 30;
      return { c, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.c.city.localeCompare(b.c.city))
    .slice(0, 14)
    .map((x) => x.c);
}

export function findOverlapSlots(cities, baseTz, anchorEpochMs, durationMin = 60) {
  const midnightUtc = getLocalMidnightUtc(anchorEpochMs, baseTz);
  const strictSlots = [];
  const stretchSlots = [];
  let bestSlot = null;
  let bestScore = -Infinity;

  for (let halfIdx = 0; halfIdx < 48; halfIdx++) {
    const slotMs = midnightUtc + halfIdx * 1800000;
    const endMs = slotMs + durationMin * 60000;
    let allStrict = true;
    let allStretch = true;
    let score = 0;

    for (const c of cities) {
      const startP = getZoneParts(slotMs, c.tz);
      const endP = getZoneParts(endMs - 60000, c.tz);
      const sMin = startP.hour * 60 + startP.minute;
      const eMin = endP.hour * 60 + endP.minute;
      const startOk = sMin >= 9 * 60 && sMin < 18 * 60;
      const endOk = eMin >= 9 * 60 && eMin < 18 * 60 && endP.dateKey === startP.dateKey;
      const stretchStartOk = sMin >= 8 * 60 && sMin < 20 * 60;
      const stretchEndOk = eMin >= 8 * 60 && eMin < 20 * 60 && endP.dateKey === startP.dateKey;

      if (!startOk || !endOk) allStrict = false;
      if (!stretchStartOk || !stretchEndOk) allStretch = false;

      // Comfort score: peak at 13:00 (780m), steep penalty outside 08:00-20:00
      const dist = Math.abs(sMin - 13 * 60);
      score += 720 - dist;
      if (startOk && endOk) score += 600;
      else if (stretchStartOk && stretchEndOk) score += 200;
      else score -= 800;
    }

    const baseP = getZoneParts(slotMs, baseTz);
    const slotObj = {
      halfIdx,
      epochMs: slotMs,
      baseHour: baseP.hour,
      baseMinute: baseP.minute,
      allStrict,
      allStretch,
      score,
    };

    if (allStrict) strictSlots.push(slotObj);
    if (allStretch) stretchSlots.push(slotObj);
    if (score > bestScore) {
      bestScore = score;
      bestSlot = slotObj;
    }
  }

  return { strictSlots, stretchSlots, bestSlot };
}

export function buildMeridianModel(cities, baseIdx, selectedEpochMs, durationMin = 60, hour12 = false) {
  const safeBaseIdx = Math.max(0, Math.min(baseIdx, cities.length - 1));
  const baseCity = cities[safeBaseIdx];
  const midnightUtc = getLocalMidnightUtc(selectedEpochMs, baseCity.tz);
  const baseParts = getZoneParts(selectedEpochMs, baseCity.tz);
  const elapsedHours = (selectedEpochMs - midnightUtc) / 3600000;
  const clampedHours = Math.max(0, Math.min(23.99, elapsedHours));
  const selectedSlotIndex = Math.max(0, Math.min(23, Math.floor(clampedHours)));

  // Precompute overlap per hourly column (0..23)
  const columnOverlap = [];
  for (let h = 0; h < 24; h++) {
    const colMs = midnightUtc + h * 3600000;
    let strict = true;
    let stretch = true;
    for (const c of cities) {
      const p = getZoneParts(colMs, c.tz);
      if (!isWorkingHour(p.hour, p.minute)) strict = false;
      if (!isStretchHour(p.hour, p.minute)) stretch = false;
    }
    columnOverlap.push({ strict, stretch });
  }

  const rows = cities.map((city, idx) => {
    const curParts = getZoneParts(selectedEpochMs, city.tz);
    const offsetMin = getOffsetMinutes(selectedEpochMs, city.tz);
    const abbr = getZoneAbbr(selectedEpochMs, city.tz);
    const dst = isDstAt(selectedEpochMs, city.tz);
    const delta = dateKeyDelta(curParts.dateKey, baseParts.dateKey);
    const deltaLabel = delta === 0 ? "" : delta > 0 ? `+${delta}d` : `${delta}d`;
    const solarBand = getSolarBand(curParts.hour);
    const working = isWorkingHour(curParts.hour, curParts.minute);
    const stretch = isStretchHour(curParts.hour, curParts.minute);

    const cells = [];
    for (let h = 0; h < 24; h++) {
      const cellMs = midnightUtc + h * 3600000;
      const cp = getZoneParts(cellMs, city.tz);
      const cellDelta = dateKeyDelta(cp.dateKey, baseParts.dateKey);
      cells.push({
        colIndex: h,
        epochMs: cellMs,
        hour: cp.hour,
        minute: cp.minute,
        label: formatCellHour(cp.hour, cp.minute, hour12),
        band: getSolarBand(cp.hour),
        working: isWorkingHour(cp.hour, cp.minute),
        allOverlap: columnOverlap[h].strict,
        isMidnight: cp.hour === 0,
        dayBadge: cp.hour === 0 ? `${cp.month}/${cp.day}` : "",
        cellDelta,
      });
    }

    return {
      index: idx,
      city,
      isBase: idx === safeBaseIdx,
      parts: curParts,
      timeFormatted: formatClockTime(curParts.hour, curParts.minute, hour12),
      dateFormatted: formatLocalDate(selectedEpochMs, city.tz),
      offsetMin,
      offsetLabel: formatOffset(offsetMin),
      offsetAscii: formatOffsetAscii(offsetMin),
      abbr,
      dst,
      delta,
      deltaLabel,
      solarBand,
      working,
      stretch,
      cells,
    };
  });

  const overlap = findOverlapSlots(cities, baseCity.tz, selectedEpochMs, durationMin);
  const currentAllStrict = rows.every((r) => r.working);
  const currentAllStretch = rows.every((r) => r.stretch);

  return {
    baseCity,
    baseIdx: safeBaseIdx,
    midnightUtc,
    selectedEpochMs,
    selectedSlotIndex,
    scrubberPct: (clampedHours / 24) * 100,
    columnOverlap,
    rows,
    overlap,
    currentStatus: currentAllStrict ? "strict" : currentAllStretch ? "stretch" : "off",
  };
}

export function formatTimeDifference(epochMs, cityA, cityB) {
  const offA = getOffsetMinutes(epochMs, cityA.tz);
  const offB = getOffsetMinutes(epochMs, cityB.tz);
  const diffMin = offB - offA;
  const abs = Math.abs(diffMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (diffMin === 0) {
    return { diffMin: 0, headline: "Same time (0 hours)", detail: `${cityB.city} and ${cityA.city} share the exact same UTC offset.` };
  }
  const dir = diffMin > 0 ? "ahead of" : "behind";
  const span = m === 0 ? `${h} hour${h === 1 ? "" : "s"}` : `${h}h ${m}m`;
  return {
    diffMin,
    headline: `${cityB.city} is ${span} ${dir} ${cityA.city}`,
    detail: `${cityA.city} (${formatOffset(offA)}) → ${cityB.city} (${formatOffset(offB)})`,
  };
}

export function formatInviteText({ cities, selectedEpochMs, durationMin = 60, hour12 = false, shareUrl = "https://hoursweep.vercel.app/", title = "Proposed Meeting Time" }) {
  const endMs = selectedEpochMs + durationMin * 60000;
  const lines = [
    `${title} (${durationMin} min)`,
    `Date (UTC): ${formatLocalDate(selectedEpochMs, "UTC")}`,
    "",
  ];
  for (const c of cities) {
    const sp = getZoneParts(selectedEpochMs, c.tz);
    const ep = getZoneParts(endMs, c.tz);
    const startStr = formatClockTime(sp.hour, sp.minute, hour12);
    const endStr = formatClockTime(ep.hour, ep.minute, hour12);
    const abbr = getZoneAbbr(selectedEpochMs, c.tz);
    const off = formatOffsetAscii(getOffsetMinutes(selectedEpochMs, c.tz));
    lines.push(`- ${c.city}: ${startStr} - ${endStr} ${abbr} (${off}, ${sp.weekday} ${sp.month}/${sp.day})`);
  }
  lines.push("", `Interactive time board: ${shareUrl}`);
  return lines.join("\n");
}

function toIcsUtcStamp(epochMs) {
  const d = new Date(epochMs);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcsText(str) {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export function generateIcs({ cities, selectedEpochMs, durationMin = 60, hour12 = false, shareUrl = "https://hoursweep.vercel.app/", title = "Cross-Timezone Meeting" }) {
  const dtStart = toIcsUtcStamp(selectedEpochMs);
  const dtEnd = toIcsUtcStamp(selectedEpochMs + durationMin * 60000);
  const dtStamp = toIcsUtcStamp(Date.now());
  const uid = `hs-${Math.floor(selectedEpochMs / 60000)}-${durationMin}@hoursweep.vercel.app`;
  const desc = formatInviteText({ cities, selectedEpochMs, durationMin, hour12, shareUrl, title });

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hoursweep//World Time Overlap Planner//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(desc)}`,
    `URL:${shareUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  return lines.join("\r\n");
}

// Shareable #s= state codec (compact base64url JSON)
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64) {
  const norm = b64.replace(/-/g, "+").replace(/_/g, "/");
  const pad = norm.length % 4 === 0 ? "" : "=".repeat(4 - (norm.length % 4));
  const bin = atob(norm + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function encodeState({ cityIds, tzList, selectedEpochMs, hour12, durationMin, baseIdx }) {
  const payload = {
    v: 1,
    z: cityIds && cityIds.length ? cityIds : tzList,
    m: Math.floor(selectedEpochMs / 60000),
    h: hour12 ? 1 : 0,
    d: durationMin || 60,
    b: baseIdx || 0,
  };
  return "s=" + toBase64Url(JSON.stringify(payload));
}

export function decodeState(hashStr) {
  if (!hashStr || !hashStr.includes("s=")) return { ok: true, empty: true };
  const raw = hashStr.replace(/^#/, "");
  const match = raw.match(/(?:^|&)s=([^&]+)/);
  if (!match || !match[1]) {
    return { ok: false, error: "Shared link parameter was empty; loaded default cities." };
  }
  try {
    const json = JSON.parse(fromBase64Url(match[1]));
    if (!json || json.v !== 1 || !Array.isArray(json.z) || json.z.length === 0) {
      return { ok: false, error: "Shared link format was unrecognized; loaded default cities." };
    }
    const resolvedCities = [];
    for (const token of json.z.slice(0, 8)) {
      if (typeof token !== "string") continue;
      const byId = findCityById(token);
      if (byId) {
        resolvedCities.push(byId);
      } else if (isValidTimeZone(token)) {
        const byTz = findCityByTz(token);
        if (byTz) resolvedCities.push(byTz);
      }
    }
    if (resolvedCities.length === 0) {
      return { ok: false, error: "Shared link contained no valid time zones; loaded default cities." };
    }
    const epochMin = Number(json.m);
    if (!Number.isFinite(epochMin) || epochMin < 0 || epochMin > 40000000) {
      return { ok: false, error: "Shared link timestamp was out of range; loaded default cities." };
    }
    const durationMin = [15, 30, 45, 60, 90, 120].includes(Number(json.d)) ? Number(json.d) : 60;
    const baseIdx = Math.max(0, Math.min(Number(json.b) || 0, resolvedCities.length - 1));
    return {
      ok: true,
      empty: false,
      state: {
        cities: resolvedCities,
        selectedEpochMs: epochMin * 60000,
        hour12: Boolean(json.h),
        durationMin,
        baseIdx,
      },
    };
  } catch {
    return { ok: false, error: "The shared link was incomplete or damaged, so Hoursweep loaded default cities." };
  }
}
