import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ORIGIN = "https://hoursweep.vercel.app";
const GSC_META = '<meta name="google-site-verification" content="tOJptyvaE9GlFDanRX7YAf15_Y9Ti-y9KfUM5iKymT0" />';

const BRAND_SVG = `<svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
  <rect width="64" height="64" rx="14" fill="#162B5C"/>
  <rect x="10" y="18" width="12" height="28" rx="3" fill="#233E7A"/>
  <rect x="22" y="18" width="10" height="28" rx="2" fill="#FDE7C8"/>
  <rect x="32" y="18" width="22" height="28" rx="3" fill="#FFFDF8"/>
  <rect x="34" y="18" width="12" height="5" rx="1.5" fill="#156B45"/>
  <rect x="31" y="11" width="4" height="42" rx="2" fill="#C96A14"/>
  <circle cx="33" cy="11" r="4" fill="#C96A14"/>
</svg>`;

const NAV_LINKS = [
  { href: "/", label: "Converter" },
  { href: "/meeting-planner", label: "Meeting Planner" },
  { href: "/world-clock", label: "World Clock" },
  { href: "/est-to-ist", label: "EST → IST" },
  { href: "/utc-converter", label: "UTC" },
  { href: "/time-difference", label: "Time Diff" },
];

const ALL_DRAWER_LINKS = [
  { href: "/", label: "Time Converter" },
  { href: "/meeting-planner", label: "Meeting Planner" },
  { href: "/world-clock", label: "World Clock" },
  { href: "/est-to-ist", label: "EST to IST" },
  { href: "/pst-to-est", label: "PST to EST" },
  { href: "/est-to-gmt", label: "EST to GMT" },
  { href: "/utc-converter", label: "UTC Converter" },
  { href: "/ist-to-gmt", label: "IST to GMT" },
  { href: "/pst-to-ist", label: "PST to IST" },
  { href: "/time-difference", label: "Time Difference" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

const PAGES = [
  {
    file: "index.html",
    path: "/",
    mode: "home",
    title: "Hoursweep — Time Zone Converter, World Clock & Meeting Overlap Planner",
    description: "Convert time zones across 85+ worldwide cities with a 24-hour celestial meridian ribbon, automatic DST and half-hour offset accuracy, .ics invites, and PNG overlap cards.",
    h1: "Time Zone Converter & World Clock",
    subtitle: "Sweep the solar meridian hairline across cities to convert times, spot working-hours overlaps, and export .ics invites.",
    primaryCta: { id: "btn-snap-now", label: "Snap to Now" },
    faqs: [
      { q: "How does Hoursweep calculate Daylight Saving Time and half-hour offsets?", a: "Hoursweep uses your browser's built-in IANA Intl.DateTimeFormat engine, which tracks historical and future DST transitions as well as 30-minute (India UTC+5:30, Adelaide, St. John's) and 45-minute (Nepal UTC+5:45, Chatham Islands) offsets with zero external APIs." },
      { q: "Can I share my exact pinned cities and selected meeting time?", a: "Yes. Click Share Link to encode your pinned IANA zones, selected minute, 12h/24h preference, and meeting duration into a compact #s= URL hash." },
      { q: "Does Hoursweep work offline or send my schedule to a server?", a: "Everything runs 100% in your browser. Your pinned cities and calendar invites never leave your device, and the service worker caches the app for offline use." },
    ],
  },
  {
    file: "meeting-planner.html",
    path: "/meeting-planner",
    mode: "meeting-planner",
    title: "World Meeting Time Overlap Planner — Hoursweep",
    description: "Find sane working-hours meeting overlaps across 2 to 6 global cities. Jump straight to the best slot, copy a formatted invite, or download an RFC 5545 .ics file.",
    h1: "World Meeting Time Overlap Planner",
    subtitle: "Highlight green 09:00–18:00 overlaps across every pinned city and export a ready-to-send .ics calendar invite.",
    primaryCta: { id: "btn-best-overlap", label: "Find Best Overlap" },
    showDurationPills: true,
    faqs: [
      { q: "What counts as a green working-hours overlap slot?", a: "A slot is highlighted in emerald pine when both the start and end of your chosen meeting duration fall between 09:00 and 18:00 local time in every pinned city." },
      { q: "What if my cities have no strict 09:00–18:00 overlap?", a: "Hoursweep automatically surfaces Stretch windows (08:00–20:00) and computes a highest-comfort compromise slot when teams span distant longitudes like San Francisco, London, and Bengaluru." },
    ],
  },
  {
    file: "world-clock.html",
    path: "/world-clock",
    mode: "world-clock",
    title: "Live World Clock & 24-Hour Daylight Wall — Hoursweep",
    description: "Check live second-by-second local times across major global cities with regional filters, UTC offsets, DST status, and an interactive 24-hour daylight ribbon.",
    h1: "Live World Clock & Daylight Wall",
    subtitle: "Real-time 1-second global clocks with regional filters, UTC offsets, and a 24-hour solar meridian board below.",
    primaryCta: { id: "btn-snap-now", label: "Snap to Now" },
    showClockWall: true,
    faqs: [
      { q: "Does the world clock update automatically without refreshing?", a: "Yes. Every tile ticks every second using your device clock and native IANA time-zone rules, and the browser tab title shows live UTC time." },
      { q: "Why do some cities show :30 or :45 offsets?", a: "Regions like India (UTC+5:30), Nepal (UTC+5:45), South Australia (UTC+9:30/+10:30), and Newfoundland (UTC-3:30/-2:30) use non-integer UTC offsets that Hoursweep displays accurately." },
    ],
  },
  {
    file: "est-to-ist.html",
    path: "/est-to-ist",
    mode: "est-to-ist",
    title: "EST / EDT to IST Time Zone Converter (New York to India) — Hoursweep",
    description: "Convert Eastern Time (EST/EDT) to India Standard Time (IST, UTC+5:30) with live DST status, 24-hour conversion table, and US–India meeting overlap slots.",
    h1: "EST / EDT to IST Time Converter",
    subtitle: "New York (Eastern Time) ↔ New Delhi (IST, UTC+5:30) with automatic 9h 30m / 10h 30m DST tracking.",
    primaryCta: { id: "btn-best-overlap", label: "Best US–India Slot" },
    pairTable: { colA: "New York (EST/EDT)", colB: "New Delhi (IST)" },
    faqs: [
      { q: "How many hours ahead is IST from EST and EDT?", a: "India Standard Time (UTC+5:30) does not observe Daylight Saving Time. IST is 10 hours 30 minutes ahead of EST (winter) and 9 hours 30 minutes ahead of EDT (summer)." },
      { q: "What is the best meeting time between New York and India?", a: "08:30–10:30 AM Eastern Time corresponds to 6:00–8:00 PM IST in summer (EDT) or 7:00–9:00 PM IST in winter (EST), giving both teams a comfortable overlap." },
    ],
  },
  {
    file: "pst-to-est.html",
    path: "/pst-to-est",
    mode: "pst-to-est",
    title: "PST / PDT to EST / EDT Time Zone Converter (US Coast-to-Coast) — Hoursweep",
    description: "Convert Pacific Time (Los Angeles, PST/PDT) to Eastern Time (New York, EST/EDT) with a 24-hour reference table and instant coast-to-coast overlap finder.",
    h1: "PST / PDT to EST / EDT Converter",
    subtitle: "Los Angeles (Pacific Time) ↔ New York (Eastern Time) with live 3-hour coast-to-coast working overlap.",
    primaryCta: { id: "btn-best-overlap", label: "Best Coast-to-Coast Slot" },
    pairTable: { colA: "Los Angeles (PST/PDT)", colB: "New York (EST/EDT)" },
    faqs: [
      { q: "Is EST always 3 hours ahead of PST?", a: "Yes. Both US Pacific and Eastern zones transition to and from Daylight Saving Time on the same Sunday dates (second Sunday in March and first Sunday in November), keeping the gap at 3 hours year-round." },
      { q: "What are the overlapping business hours between PST and EST?", a: "09:00 AM–03:00 PM Pacific (12:00 PM–06:00 PM Eastern) provides six full hours of simultaneous 09:00–18:00 working overlap." },
    ],
  },
  {
    file: "est-to-gmt.html",
    path: "/est-to-gmt",
    mode: "est-to-gmt",
    title: "EST / EDT to GMT / BST Converter (New York to London) — Hoursweep",
    description: "Convert New York (EST/EDT) to London (GMT/BST) with live spring/fall DST mismatch week detection, 24-hour conversion table, and transatlantic meeting overlap.",
    h1: "EST / EDT to GMT / BST Converter",
    subtitle: "New York ↔ London with automatic spring and autumn DST mismatch-week detection (4h vs 5h gap).",
    primaryCta: { id: "btn-best-overlap", label: "Best NY–London Slot" },
    pairTable: { colA: "New York (EST/EDT)", colB: "London (GMT/BST)" },
    faqs: [
      { q: "Why is New York to London sometimes 4 hours instead of 5 hours?", a: "The United States starts Daylight Saving Time 2–3 weeks earlier than the United Kingdom in March and ends it 1 week later in November. During those mismatch weeks, London is only 4 hours ahead of New York instead of 5." },
      { q: "What is the best transatlantic meeting window?", a: "09:00 AM–12:00 PM New York time (2:00 PM–5:00 PM London time normally) sits cleanly inside working hours for both cities." },
    ],
  },
  {
    file: "utc-converter.html",
    path: "/utc-converter",
    mode: "utc-converter",
    title: "UTC / GMT to Local Time, ISO-8601 & Unix Timestamp Converter — Hoursweep",
    description: "Convert Coordinated Universal Time (UTC), ISO-8601 strings, and Unix epoch timestamps to any IANA city with a 24-hour meridian board.",
    h1: "UTC / GMT & Timestamp Converter",
    subtitle: "Paste an ISO-8601 timestamp or Unix epoch seconds to convert instantaneously across every pinned city.",
    primaryCta: { id: "btn-snap-now", label: "Snap to UTC Now" },
    showUtcFields: true,
    faqs: [
      { q: "Does UTC ever observe Daylight Saving Time?", a: "No. Coordinated Universal Time (UTC) stays fixed at UTC+0 year-round, making it the standard reference for logs, APIs, aviation, and calendar .ics files." },
      { q: "Can I paste Unix timestamps in milliseconds or seconds?", a: "Yes. Hoursweep automatically detects whether a numeric Unix timestamp is in seconds (10 digits) or milliseconds (13 digits)." },
    ],
  },
  {
    file: "ist-to-gmt.html",
    path: "/ist-to-gmt",
    mode: "ist-to-gmt",
    title: "IST to GMT / BST Time Converter (India to UK) — Hoursweep",
    description: "Convert India Standard Time (IST, UTC+5:30) to London (GMT/BST) with automatic +5:30 winter / +4:30 summer shift tracking and 24-hour reference table.",
    h1: "IST to GMT / BST Converter",
    subtitle: "New Delhi (IST, UTC+5:30) ↔ London (GMT / BST) with live +5h 30m winter and +4h 30m summer offsets.",
    primaryCta: { id: "btn-best-overlap", label: "Best India–UK Slot" },
    pairTable: { colA: "New Delhi (IST)", colB: "London (GMT/BST)" },
    faqs: [
      { q: "How does the India–UK time difference change during British Summer Time?", a: "When the UK moves to BST (UTC+1) from late March to late October, India (UTC+5:30) is 4 hours 30 minutes ahead of London. In winter (GMT, UTC+0), India is 5 hours 30 minutes ahead." },
      { q: "When do India and UK working hours overlap?", a: "In winter, 2:30 PM–6:00 PM IST aligns with 9:00 AM–12:30 PM GMT. In summer (BST), the overlap expands to 1:30 PM–6:00 PM IST (9:00 AM–1:30 PM BST)." },
    ],
  },
  {
    file: "pst-to-ist.html",
    path: "/pst-to-ist",
    mode: "pst-to-ist",
    title: "PST / PDT to IST Converter (California to India) — Hoursweep",
    description: "Convert Pacific Time (San Francisco, PST/PDT) to India Standard Time (Bengaluru, IST UTC+5:30) with morning/evening overlap slots and 24-hour table.",
    h1: "PST / PDT to IST Converter",
    subtitle: "San Francisco (Pacific Time) ↔ Bengaluru (IST, UTC+5:30) with automatic 12h 30m / 13h 30m gap and overlap slots.",
    primaryCta: { id: "btn-best-overlap", label: "Best SF–Bengaluru Slot" },
    pairTable: { colA: "San Francisco (PST/PDT)", colB: "Bengaluru (IST)" },
    faqs: [
      { q: "What is the time difference between California and Bengaluru?", a: "Bengaluru (IST, UTC+5:30) is 13 hours 30 minutes ahead of PST (winter) and 12 hours 30 minutes ahead of PDT (summer)." },
      { q: "What are the best meeting windows for Silicon Valley and India teams?", a: "Teams typically pick either California morning (08:00–09:30 AM PT / 8:30–11:00 PM IST) or California evening (07:30–09:00 PM PT / 8:00–10:30 AM IST next day)." },
    ],
  },
  {
    file: "time-difference.html",
    path: "/time-difference",
    mode: "time-difference",
    title: "City-to-City Time Difference Finder — Hoursweep",
    description: "Measure the exact hour and minute time difference between any two worldwide IANA cities, swap cities in one click, and view upcoming DST transitions.",
    h1: "City-to-City Time Difference Finder",
    subtitle: "Compare any two of 85+ global cities with exact hour/minute deltas, day shifts, and upcoming DST change dates.",
    primaryCta: { id: "btn-snap-now", label: "Snap to Now" },
    showDiffHero: true,
    faqs: [
      { q: "How does Hoursweep compute exact minute differences?", a: "It queries Intl.DateTimeFormat for both cities at the selected date and subtracts their exact UTC offsets in minutes, handling half-hour and 45-minute zones without rounding." },
      { q: "Can I check time differences on a future flight date?", a: "Yes. Step the date forward with +1d or +1w to check whether a DST transition changes the gap between your departure and arrival cities." },
    ],
  },
  {
    file: "about.html",
    path: "/about",
    mode: "about",
    title: "About Hoursweep — Client-Side IANA Time Zone Engine",
    description: "Learn how Hoursweep computes global time zones, Daylight Saving Time transitions, and working-hours overlaps 100% inside your browser using native IANA Intl APIs.",
    h1: "About Hoursweep",
    subtitle: "A fast, ad-free, 100% browser-side world clock and meeting overlap planner built on native IANA time-zone rules.",
    editorial: true,
  },
  {
    file: "privacy.html",
    path: "/privacy",
    mode: "privacy",
    title: "Privacy Policy — Hoursweep",
    description: "Hoursweep runs entirely in your browser with zero cookies, zero accounts, and zero server-side tracking of your pinned cities or meeting schedules.",
    h1: "Privacy Policy",
    subtitle: "Zero accounts, zero cookies, and zero server uploads — your cities and invites stay on your device.",
    editorial: true,
  },
];

function renderHeader(currentPath) {
  const navHtml = NAV_LINKS.map(
    (l) => `<a href="${l.href}"${l.href === currentPath ? ' aria-current="page"' : ""}>${l.label}</a>`
  ).join("");
  const drawerHtml = ALL_DRAWER_LINKS.map(
    (l) => `<a href="${l.href}"${l.href === currentPath ? ' aria-current="page"' : ""}>${l.label}</a>`
  ).join("");

  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="/">
      ${BRAND_SVG}
      <span>Hoursweep</span>
    </a>
    <nav class="desktop-nav" aria-label="Primary">
      ${navHtml}
    </nav>
    <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer">Menu</button>
  </div>
  <nav class="mobile-drawer" id="mobile-drawer" aria-label="All pages">
    <div class="mobile-drawer-grid">
      ${drawerHtml}
    </div>
  </nav>
</header>`;
}

function renderFooter() {
  return `<footer class="site-footer">
  <div class="container footer-inner">
    <div>Hoursweep · 100% browser-side IANA time-zone engine · No sign-up required</div>
    <nav class="footer-links" aria-label="Footer">
      <a href="/">Converter</a>
      <a href="/meeting-planner">Meeting Planner</a>
      <a href="/world-clock">World Clock</a>
      <a href="/time-difference">Time Diff</a>
      <a href="/about">About</a>
      <a href="/privacy">Privacy</a>
    </nav>
  </div>
</footer>`;
}

function renderToolBody(p) {
  return `
  <section class="action-bar" aria-label="Primary actions">
    <div class="action-group">
      <button type="button" class="btn btn-primary" id="${p.primaryCta.id}">${p.primaryCta.label}</button>
      ${p.primaryCta.id !== "btn-best-overlap" ? '<button type="button" class="btn btn-pine" id="btn-best-overlap">Best Overlap</button>' : '<button type="button" class="btn" id="btn-snap-now">Snap to Now</button>'}
      <button type="button" class="btn" id="btn-copy-invite">Copy Invite</button>
      <button type="button" class="btn" id="btn-download-ics">Download .ics</button>
      <button type="button" class="btn" id="btn-download-png">Download PNG</button>
      <button type="button" class="btn" id="btn-share-link">Share Link</button>
    </div>
    <div class="action-group">
      <div class="pill-toggle" role="group" aria-label="Clock format">
        <button type="button" id="btn-12h" aria-pressed="false">12h</button>
        <button type="button" id="btn-24h" aria-pressed="true">24h</button>
      </div>
      ${p.showDurationPills ? `<div class="action-group" role="group" aria-label="Meeting duration">
        <button type="button" class="btn btn-sm" data-duration="30" aria-pressed="false">30 min</button>
        <button type="button" class="btn btn-sm is-active" data-duration="60" aria-pressed="true">60 min</button>
        <button type="button" class="btn btn-sm" data-duration="90" aria-pressed="false">90 min</button>
      </div>` : ""}
    </div>
  </section>

  <div class="notice-banner" id="notice-banner" role="status" aria-live="polite"></div>

  <div class="control-strip">
    <div class="date-stepper" role="group" aria-label="Date stepper">
      <button type="button" class="btn btn-sm" id="btn-prev-day">Prev</button>
      <button type="button" class="btn btn-sm" id="btn-today">Today</button>
      <button type="button" class="btn btn-sm" id="btn-next-day">Next</button>
      <button type="button" class="btn btn-sm" id="btn-next-week">+1 wk</button>
      <span class="date-readout" id="date-readout">Loading date…</span>
    </div>
    <div class="overlap-summary" id="overlap-summary"></div>
  </div>

  ${p.showDiffHero ? '<div class="diff-hero-box" id="diff-hero-box"></div>' : ""}

  ${p.showUtcFields ? `<section class="mode-panel" aria-label="ISO-8601 and Unix converter">
    <h2 class="panel-heading">ISO-8601 &amp; Unix Epoch Converter</h2>
    <div class="utc-grid">
      <label>
        <span class="city-sub">ISO-8601 UTC String</span>
        <input type="text" class="mono-field" id="utc-iso-input" inputmode="text" autocomplete="off" />
      </label>
      <label>
        <span class="city-sub">Unix Timestamp (seconds or ms)</span>
        <input type="text" class="mono-field" id="utc-unix-input" inputmode="numeric" autocomplete="off" />
      </label>
    </div>
  </section>` : ""}

  ${p.showClockWall ? `<section class="mode-panel" aria-label="Live World Clock Wall">
    <div class="scrubber-head">
      <h2 class="panel-heading">Live Global Clock Wall</h2>
      <div class="chip-row" role="group" aria-label="Filter clocks by region">
        <button type="button" class="btn btn-sm is-active" data-region="All">All</button>
        <button type="button" class="btn btn-sm" data-region="Americas">Americas</button>
        <button type="button" class="btn btn-sm" data-region="Europe">Europe</button>
        <button type="button" class="btn btn-sm" data-region="Asia & India">Asia &amp; India</button>
        <button type="button" class="btn btn-sm" data-region="Oceania & Middle East">Oceania &amp; MEA</button>
      </div>
    </div>
    <div class="clock-wall-grid" id="world-clock-wall"></div>
  </section>` : ""}

  <section class="scrubber-panel" aria-label="Solar meridian time scrubber">
    <div class="scrubber-head">
      <div class="scrubber-title">
        <span>Solar Meridian Hairline Scrubber (drag, click any hour, or press ← / →)</span>
        <span class="scrubber-utc" id="scrubber-utc">--:-- UTC</span>
      </div>
    </div>
    <div class="scrubber-track-wrap">
      <button type="button" class="btn btn-sm" id="btn-scrub-prev" aria-label="Step back 30 minutes">−30m</button>
      <div class="scrubber-track" id="scrubber-track" role="slider" tabindex="0" aria-label="Scrub time of day across all cities" aria-valuemin="0" aria-valuemax="47" aria-valuenow="24">
        <div class="scrubber-ticks">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span>
        </div>
        <div class="scrubber-thumb" id="scrubber-thumb"></div>
      </div>
      <button type="button" class="btn btn-sm" id="btn-scrub-next" aria-label="Step forward 30 minutes">+30m</button>
    </div>
  </section>

  <section class="meridian-board" id="meridian-board" aria-label="Pinned cities 24-hour meridian board"></section>

  <section class="overlap-panel" aria-label="Best working-hours overlap slots">
    <h2 class="panel-heading">One-Click Working-Hours Overlap Slots</h2>
    <div class="chip-row" id="overlap-chips"></div>
  </section>

  <section class="adder-panel" aria-label="Add a city to the board">
    <h2 class="panel-heading">Add City (85+ Worldwide IANA Zones)</h2>
    <div class="search-row">
      <label for="city-search" class="skip-link">Search city, country, or time zone</label>
      <input type="search" id="city-search" class="city-search-input" role="combobox" aria-expanded="true" aria-controls="city-results" placeholder="Search city, country, or zone (e.g. Kathmandu, Adelaide, St. John's, CET)…" autocomplete="off" />
      <button type="button" class="btn" id="btn-save-board">Save Board</button>
    </div>
    <div class="city-results" id="city-results" role="listbox" aria-label="Matching cities"></div>
    <div>
      <div class="city-sub saved-boards-label">Saved Boards (stored locally only when you click Save Board)</div>
      <div class="chip-row" id="saved-boards-list"></div>
    </div>
  </section>

  <div class="trust-bar">
    <span>Runs 100% in your browser</span>
    <span>Native IANA Intl.DateTimeFormat DST &amp; half-hour accuracy</span>
    <span>Zero sign-up · Free forever</span>
  </div>

  ${p.pairTable ? `<section class="content-section">
    <h2>24-Hour ${p.pairTable.colA} to ${p.pairTable.colB} Reference Table</h2>
    <p id="dst-callout"></p>
    <div class="table-scroll">
      <table class="ref-table">
        <thead>
          <tr>
            <th>${p.pairTable.colA}</th>
            <th>${p.pairTable.colB}</th>
            <th>Window</th>
            <th>Jump</th>
          </tr>
        </thead>
        <tbody id="pair-ref-tbody"></tbody>
      </table>
    </div>
  </section>` : ""}

  <section class="content-section">
    <h2>Popular Converters &amp; Tools</h2>
    <div class="related-links">
      <a class="btn btn-sm" href="/meeting-planner">Meeting Overlap Planner</a>
      <a class="btn btn-sm" href="/world-clock">Live World Clock</a>
      <a class="btn btn-sm" href="/est-to-ist">EST to IST</a>
      <a class="btn btn-sm" href="/pst-to-est">PST to EST</a>
      <a class="btn btn-sm" href="/est-to-gmt">EST to GMT</a>
      <a class="btn btn-sm" href="/utc-converter">UTC Converter</a>
      <a class="btn btn-sm" href="/ist-to-gmt">IST to GMT</a>
      <a class="btn btn-sm" href="/pst-to-ist">PST to IST</a>
      <a class="btn btn-sm" href="/time-difference">Time Difference</a>
    </div>
  </section>

  ${p.faqs ? `<section class="content-section">
    <h2>Frequently Asked Questions</h2>
    ${p.faqs.map((f) => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
  </section>` : ""}
  `;
}

function renderEditorialBody(p) {
  if (p.mode === "about") {
    return `
    <div class="action-bar">
      <a class="btn btn-primary" href="/">Open Time Converter</a>
      <a class="btn" href="/meeting-planner">Meeting Overlap Planner</a>
      <a class="btn" href="/world-clock">Live World Clock</a>
    </div>
    <section class="content-section">
      <h2>How Hoursweep Works</h2>
      <p>Hoursweep is a 100% browser-side world clock, time-zone converter, and meeting overlap planner. Instead of relying on hardcoded UTC offset tables that break twice a year during Daylight Saving Time changes, Hoursweep delegates every conversion to your browser's native IANA <code>Intl.DateTimeFormat</code> engine.</p>
      <h3>Full DST, Half-Hour &amp; 45-Minute Accuracy</h3>
      <p>Every pinned city queries its canonical IANA identifier — including half-hour offsets such as <code>Asia/Kolkata</code> (UTC+5:30), <code>Australia/Adelaide</code> (UTC+9:30/+10:30), <code>America/St_Johns</code> (UTC−3:30/−2:30), and <code>Asia/Tehran</code> (UTC+3:30), as well as 45-minute offsets like <code>Asia/Kathmandu</code> (UTC+5:45) and <code>Pacific/Chatham</code> (UTC+12:45/+13:45).</p>
      <h3>Zero-Server Architecture</h3>
      <p>There is no backend database, no external font CDN, and no third-party time API. Shareable board links encode your pinned cities and selected minute directly in the URL fragment (<code>#s=...</code>), and RFC 5545 <code>.ics</code> files plus <code>1200×630</code> PNG overlap cards are generated locally in memory.</p>
    </section>`;
  }
  return `
  <div class="action-bar">
    <a class="btn btn-primary" href="/">Open Time Converter</a>
    <a class="btn" href="/about">About Hoursweep</a>
  </div>
  <section class="content-section">
    <h2>Browser-Only Processing</h2>
    <p>Hoursweep runs entirely inside your web browser. Your pinned cities, selected meeting times, copied invite blocks, downloaded <code>.ics</code> calendar files, and exported <code>1200×630</code> PNG overlap cards are computed locally and never uploaded to any server.</p>
    <h3>Cookies &amp; Local Storage</h3>
    <p>Hoursweep sets zero advertising or tracking cookies. On a fresh visit, Hoursweep writes zero keys to <code>localStorage</code>. Browser storage (<code>hoursweep_saved_boards_v1</code>) is written only when you explicitly click <strong>Save Board</strong>, and you can delete saved boards at any time with one click.</p>
    <h3>Shareable Links &amp; Analytics</h3>
    <p>When you click <strong>Share Link</strong>, your selected cities and timestamp are placed in the client-side URL hash (<code>#s=...</code>), which browsers do not transmit in HTTP requests. We use privacy-friendly Vercel Web Analytics (<code>/_vercel/insights/script.js</code>) for aggregate page-view counts without cookies or personal profiles.</p>
  </section>`;
}

function buildJsonLd(p) {
  const canonical = ORIGIN + (p.path === "/" ? "/" : p.path);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Hoursweep",
      url: canonical,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      description: p.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ];
  if (p.faqs && p.faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n");
}

function renderHtml(p) {
  const canonical = ORIGIN + (p.path === "/" ? "/" : p.path);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${p.title}</title>
  <meta name="description" content="${p.description}" />
  <link rel="canonical" href="${canonical}" />
  ${GSC_META}
  <meta name="theme-color" content="#162B5C" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${p.title}" />
  <meta property="og:description" content="${p.description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ORIGIN}/og.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${p.title}" />
  <meta name="twitter:description" content="${p.description}" />
  <meta name="twitter:image" content="${ORIGIN}/og.jpg" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preload" as="font" type="font/woff2" href="/fonts/red-hat-display-latin-700-normal.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/fonts/golos-text-latin-400-normal.woff2" crossorigin />
  <link rel="stylesheet" href="/assets/styles.css" />
  ${buildJsonLd(p)}
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${renderHeader(p.path)}
  <main id="main-content" data-page="${p.mode}">
    <div class="container">
      <div class="page-hero">
        <h1>${p.h1}</h1>
        <p class="page-subtitle">${p.subtitle}</p>
      </div>
      ${p.editorial ? renderEditorialBody(p) : renderToolBody(p)}
    </div>
  </main>
  ${renderFooter()}
  <script type="module" src="/src/app.js"></script>
</body>
</html>
`;
}

for (const p of PAGES) {
  writeFileSync(resolve(p.file), renderHtml(p), "utf8");
}

// Styled 404.html
const html404 = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Page Not Found — Hoursweep</title>
  <meta name="description" content="The requested page could not be found on Hoursweep." />
  <meta name="robots" content="noindex" />
  ${GSC_META}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="stylesheet" href="/assets/styles.css" />
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${renderHeader("/404")}
  <main id="main-content" data-page="404">
    <div class="container">
      <div class="page-hero">
        <h1>404 — Time Zone Route Not Found</h1>
        <p class="page-subtitle">That page does not exist on Hoursweep. Jump back to the live time converter or meeting overlap planner.</p>
      </div>
      <div class="action-bar">
        <a class="btn btn-primary" href="/">Open Time Converter</a>
        <a class="btn" href="/meeting-planner">Meeting Overlap Planner</a>
        <a class="btn" href="/world-clock">Live World Clock</a>
      </div>
    </div>
  </main>
  ${renderFooter()}
  <script type="module" src="/src/app.js"></script>
</body>
</html>
`;
writeFileSync(resolve("404.html"), html404, "utf8");

// sitemap.xml (all 12 pages)
const today = "2026-12-27";
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${ORIGIN}${p.path === "/" ? "/" : p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.path === "/" ? "1.0" : p.editorial ? "0.5" : "0.8"}</priority>
  </url>`
).join("\n")}
</urlset>
`;
writeFileSync(resolve("sitemap.xml"), sitemap, "utf8");

console.log(`Generated ${PAGES.length} static HTML pages + 404.html + sitemap.xml.`);
