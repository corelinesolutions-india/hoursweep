// Hoursweep — Interactive World Clock, Time Zone Converter & Meeting Overlap Planner
import {
  CITIES,
  QUICK_ADD_IDS,
  findCityById,
  findCityByTz,
  searchCities,
  getZoneParts,
  getOffsetMinutes,
  formatOffset,
  getZoneAbbr,
  formatLocalDate,
  formatClockTime,
  isDstAt,
  findNextDstTransition,
  buildMeridianModel,
  formatTimeDifference,
  formatInviteText,
  generateIcs,
  encodeState,
  decodeState,
} from "./time-engine.js";
import { exportOverlapCardPng } from "./card.js";

const STORAGE_KEY = "hoursweep_saved_boards_v1";

// Inline SVG icons (1.75px stroke, zero emojis)
const ICONS = {
  sun: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  twilight: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M5.64 6.64l2.12 2.12M18.36 6.64l-2.12 2.12M3 16h18M7 16a5 5 0 0 1 10 0M5 20h14"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
};

const PAGE_DEFAULTS = {
  home: ["new-york", "london", "new-delhi", "tokyo"],
  "meeting-planner": ["san-francisco", "new-york", "london", "new-delhi"],
  "world-clock": ["new-york", "london", "new-delhi", "tokyo"],
  "est-to-ist": ["new-york", "new-delhi"],
  "pst-to-est": ["los-angeles", "new-york"],
  "est-to-gmt": ["new-york", "london"],
  "utc-converter": ["utc", "new-york", "london", "new-delhi"],
  "ist-to-gmt": ["new-delhi", "london"],
  "pst-to-ist": ["san-francisco", "bengaluru"],
  "time-difference": ["new-york", "london"],
};

const WORLD_CLOCK_IDS = [
  "new-york", "san-francisco", "chicago", "sao-paulo",
  "london", "paris", "berlin", "dubai",
  "new-delhi", "kathmandu", "singapore", "tokyo",
  "sydney", "auckland", "johannesburg", "utc",
];

function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;
  btn.addEventListener("click", () => {
    const open = drawer.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
}

function getDefaultCities(pageMode) {
  const ids = PAGE_DEFAULTS[pageMode] || PAGE_DEFAULTS.home;
  const list = ids.map(findCityById).filter(Boolean);
  if (pageMode === "home") {
    try {
      const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (localTz && !list.some((c) => c.tz === localTz)) {
        const localCity = findCityByTz(localTz);
        if (localCity) list.unshift(localCity);
      }
    } catch {
      // ignore
    }
  }
  return list.slice(0, 5);
}

function readSavedBoardsSafe() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSavedBoards(boards) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boards.slice(0, 6)));
  } catch {
    // ignore quota errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initToolApp() {
  const mainEl = document.querySelector("main[data-page]");
  if (!mainEl) return;
  const pageMode = mainEl.getAttribute("data-page");
  const boardRoot = document.getElementById("meridian-board");
  if (!boardRoot) return; // Editorial pages (/about, /privacy)

  const noticeEl = document.getElementById("notice-banner");
  const dateReadoutEl = document.getElementById("date-readout");
  const overlapSummaryEl = document.getElementById("overlap-summary");
  const overlapChipsEl = document.getElementById("overlap-chips");
  const scrubberTrackEl = document.getElementById("scrubber-track");
  const scrubberThumbEl = document.getElementById("scrubber-thumb");
  const scrubberUtcEl = document.getElementById("scrubber-utc");
  const citySearchEl = document.getElementById("city-search");
  const cityResultsEl = document.getElementById("city-results");
  const savedBoardsEl = document.getElementById("saved-boards-list");
  const refTableBodyEl = document.getElementById("pair-ref-tbody");
  const dstCalloutEl = document.getElementById("dst-callout");
  const clockWallEl = document.getElementById("world-clock-wall");
  const diffHeroEl = document.getElementById("diff-hero-box");
  const utcIsoInput = document.getElementById("utc-iso-input");
  const utcUnixInput = document.getElementById("utc-unix-input");

  // Snap initial time to nearest 30-min or current minute
  const nowRounded = Math.floor(Date.now() / 60000) * 60000;

  const state = {
    pageMode,
    cities: getDefaultCities(pageMode),
    baseIdx: 0,
    selectedEpochMs: nowRounded,
    hour12: pageMode === "pst-to-est" || pageMode === "est-to-ist" || pageMode === "pst-to-ist",
    durationMin: 60,
    clockRegion: "All",
    liveTick: pageMode === "world-clock",
  };

  function showNotice(msg, type = "warn") {
    if (!noticeEl) return;
    noticeEl.textContent = msg;
    noticeEl.className = "notice-banner is-visible" + (type === "success" ? " is-success" : "");
  }

  function clearNotice() {
    if (!noticeEl) return;
    noticeEl.className = "notice-banner";
    noticeEl.textContent = "";
  }

  // Decode #s= hash if present (strict validation + safe fallback)
  function applyHashState(shouldRender = false) {
    if (window.location.hash && window.location.hash.includes("s=")) {
      const decoded = decodeState(window.location.hash);
      if (decoded.ok && !decoded.empty) {
        state.cities = decoded.state.cities;
        state.selectedEpochMs = decoded.state.selectedEpochMs;
        state.hour12 = decoded.state.hour12;
        state.durationMin = decoded.state.durationMin;
        state.baseIdx = decoded.state.baseIdx;
        state.liveTick = false;
        clearNotice();
      } else if (!decoded.ok) {
        state.cities = getDefaultCities(pageMode);
        state.baseIdx = 0;
        showNotice(decoded.error, "warn");
      }
      if (shouldRender) renderAll();
    }
  }
  applyHashState(false);
  window.addEventListener("hashchange", () => applyHashState(true));

  let currentModel = null;

  function getShareUrl() {
    const hash = encodeState({
      cityIds: state.cities.map((c) => c.id),
      selectedEpochMs: state.selectedEpochMs,
      hour12: state.hour12,
      durationMin: state.durationMin,
      baseIdx: state.baseIdx,
    });
    return `${window.location.origin}${window.location.pathname}#${hash}`;
  }

  function renderAll() {
    currentModel = buildMeridianModel(
      state.cities,
      state.baseIdx,
      state.selectedEpochMs,
      state.durationMin,
      state.hour12
    );

    // Toggle 12h/24h buttons
    const b12 = document.getElementById("btn-12h");
    const b24 = document.getElementById("btn-24h");
    if (b12) b12.setAttribute("aria-pressed", String(state.hour12));
    if (b24) b24.setAttribute("aria-pressed", String(!state.hour12));

    // Duration pills
    document.querySelectorAll("[data-duration]").forEach((el) => {
      const val = Number(el.getAttribute("data-duration"));
      el.classList.toggle("is-active", val === state.durationMin);
      el.setAttribute("aria-pressed", String(val === state.durationMin));
    });

    // Date readout
    if (dateReadoutEl) {
      dateReadoutEl.textContent = formatLocalDate(state.selectedEpochMs, currentModel.baseCity.tz);
    }

    // Scrubber UTC readout & thumb
    const utcP = getZoneParts(state.selectedEpochMs, "UTC");
    if (scrubberUtcEl) {
      scrubberUtcEl.textContent = `${formatClockTime(utcP.hour, utcP.minute, false)} UTC`;
    }
    if (scrubberThumbEl) {
      scrubberThumbEl.style.left = `${currentModel.scrubberPct}%`;
    }
    if (scrubberTrackEl) {
      const halfStep = Math.round((currentModel.scrubberPct / 100) * 48);
      scrubberTrackEl.setAttribute("aria-valuenow", String(Math.min(47, Math.max(0, halfStep))));
      scrubberTrackEl.setAttribute("aria-valuetext", `${currentModel.rows[currentModel.baseIdx].timeFormatted} in ${currentModel.baseCity.city}`);
    }

    // Overlap summary badge
    if (overlapSummaryEl) {
      const st = currentModel.currentStatus;
      const label =
        st === "strict"
          ? "All cities in working hours (09:00–18:00)"
          : st === "stretch"
          ? "Stretch window (08:00–20:00)"
          : "Off-hours for at least one city";
      const count = currentModel.overlap.strictSlots.length;
      overlapSummaryEl.innerHTML = `<span class="status-badge is-${st}">${escapeHtml(label)}</span><span class="city-sub">${count} working overlap slot${count === 1 ? "" : "s"} today</span>`;
    }

    // Render Meridian Board
    boardRoot.innerHTML = currentModel.rows
      .map((row) => {
        const iconSvg =
          row.solarBand === "night" ? ICONS.moon : row.solarBand === "twilight" ? ICONS.twilight : ICONS.sun;
        const cellsHtml = row.cells
          .map((cell) => {
            const cls = [
              "ribbon-cell",
              `band-${cell.band}`,
              cell.allOverlap ? "is-overlap" : "",
              cell.colIndex === currentModel.selectedSlotIndex ? "is-selected" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return `<button type="button" class="${cls}" data-slot-ms="${cell.epochMs}" aria-label="${escapeHtml(row.city.city)} ${escapeHtml(cell.label)}">${escapeHtml(cell.label)}</button>`;
          })
          .join("");

        return `<article class="city-row ${row.isBase ? "is-base" : ""}" data-city-idx="${row.index}">
          <div class="city-meta">
            <div class="city-identity">
              <span class="solar-icon is-${row.solarBand}">${iconSvg}</span>
              <div class="city-name-block">
                <div class="city-name">
                  <span>${escapeHtml(row.city.city)}</span>
                  ${row.isBase ? '<span class="base-tag">Base</span>' : ""}
                </div>
                <div class="city-sub">${escapeHtml(row.city.country)} · ${escapeHtml(row.city.tz)} · ${escapeHtml(row.abbr)} (${escapeHtml(row.offsetLabel)})${row.dst ? " · DST" : ""}</div>
              </div>
            </div>
            <div class="city-clock-block">
              <div class="city-time">${escapeHtml(row.timeFormatted)}</div>
              <div class="city-date-meta">
                <span>${escapeHtml(row.dateFormatted)}${row.deltaLabel ? `<span class="day-shift-pill">${escapeHtml(row.deltaLabel)}</span>` : ""}</span>
                <span>${row.working ? "Working hours" : row.solarBand === "night" ? "Night" : row.solarBand === "twilight" ? "Dawn / Dusk" : "Daytime"}</span>
              </div>
              <div class="city-actions">
                ${!row.isBase ? `<button type="button" class="btn btn-sm btn-ghost" data-set-base="${row.index}">Set Base</button>` : ""}
                ${state.cities.length > 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-remove-city="${row.index}" aria-label="Remove ${escapeHtml(row.city.city)}">Remove</button>` : ""}
              </div>
            </div>
          </div>
          <div class="ribbon-scroll" aria-label="24-hour celestial meridian ribbon for ${escapeHtml(row.city.city)}">
            <div class="ribbon-track">
              ${cellsHtml}
              <div class="ribbon-hairline"></div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    boardRoot.querySelectorAll(".ribbon-hairline").forEach((el) => {
      el.style.left = `${currentModel.scrubberPct}%`;
    });

    // Render Overlap Jump Chips
    if (overlapChipsEl) {
      const slots = currentModel.overlap.strictSlots.length
        ? currentModel.overlap.strictSlots
        : currentModel.overlap.stretchSlots;
      const isStretch = currentModel.overlap.strictSlots.length === 0;
      if (slots.length === 0) {
        overlapChipsEl.innerHTML = '<span class="city-sub">No all-city 08:00–20:00 overlap for this city combination. Try clicking "Best Compromise" to jump to the highest-comfort slot.</span>';
      } else {
        const picked = slots.filter((_, i) => i % 2 === 0).slice(0, 8);
        overlapChipsEl.innerHTML = picked
          .map((s) => {
            const label = formatClockTime(s.baseHour, s.baseMinute, state.hour12);
            return `<button type="button" class="slot-chip ${isStretch ? "is-stretch" : ""}" data-jump-ms="${s.epochMs}">${escapeHtml(label)} ${escapeHtml(currentModel.baseCity.city)}</button>`;
          })
          .join("");
      }
    }

    // Render Pair Reference Table (on converter pair pages)
    if (refTableBodyEl && currentModel.rows.length >= 2) {
      const rA = currentModel.rows[0];
      const rB = currentModel.rows[1];
      refTableBodyEl.innerHTML = rA.cells
        .map((cA, idx) => {
          const cB = rB.cells[idx];
          const tA = formatClockTime(cA.hour, cA.minute, state.hour12);
          const tB = formatClockTime(cB.hour, cB.minute, state.hour12);
          const ov = cA.working && cB.working;
          return `<tr class="${ov ? "is-overlap-row" : ""}">
            <td class="mono">${escapeHtml(tA)}</td>
            <td class="mono">${escapeHtml(tB)}${cB.cellDelta ? ` (${cB.cellDelta > 0 ? "+" : ""}${cB.cellDelta}d)` : ""}</td>
            <td>${ov ? "Working Overlap" : cA.band === "night" || cB.band === "night" ? "Off-hours" : "Stretch"}</td>
            <td><button type="button" class="btn btn-sm" data-jump-ms="${cA.epochMs}">Select</button></td>
          </tr>`;
        })
        .join("");
    }

    // Render DST Callout
    if (dstCalloutEl && currentModel.rows.length >= 2) {
      const rA = currentModel.rows[0];
      const rB = currentModel.rows[1];
      const diff = formatTimeDifference(state.selectedEpochMs, rA.city, rB.city);
      const nextA = findNextDstTransition(state.selectedEpochMs, rA.city.tz);
      const nextB = findNextDstTransition(state.selectedEpochMs, rB.city.tz);
      dstCalloutEl.innerHTML = `
        <strong>${escapeHtml(diff.headline)}</strong> (${escapeHtml(diff.detail)}).
        ${nextA ? ` Next DST in ${escapeHtml(rA.city.city)}: ${escapeHtml(nextA.dateLabel)} (${escapeHtml(nextA.direction)}).` : ` ${escapeHtml(rA.city.city)} does not observe DST.`}
        ${nextB ? ` Next DST in ${escapeHtml(rB.city.city)}: ${escapeHtml(nextB.dateLabel)} (${escapeHtml(nextB.direction)}).` : ` ${escapeHtml(rB.city.city)} does not observe DST.`}
      `;
    }

    // Render Time Difference Hero
    if (diffHeroEl && currentModel.rows.length >= 2) {
      const rA = currentModel.rows[0];
      const rB = currentModel.rows[1];
      const diff = formatTimeDifference(state.selectedEpochMs, rA.city, rB.city);
      const nextA = findNextDstTransition(state.selectedEpochMs, rA.city.tz);
      const nextB = findNextDstTransition(state.selectedEpochMs, rB.city.tz);
      diffHeroEl.innerHTML = `
        <div>
          <p class="diff-headline">${escapeHtml(diff.headline)}</p>
          <div class="city-sub">${escapeHtml(diff.detail)} · ${nextA ? `${escapeHtml(rA.city.city)} DST: ${escapeHtml(nextA.dateLabel)}` : `${escapeHtml(rA.city.city)}: No DST`} · ${nextB ? `${escapeHtml(rB.city.city)} DST: ${escapeHtml(nextB.dateLabel)}` : `${escapeHtml(rB.city.city)}: No DST`}</div>
        </div>
        <button type="button" class="btn btn-primary" id="btn-swap-cities">Swap Cities</button>
      `;
      const swapBtn = document.getElementById("btn-swap-cities");
      if (swapBtn) {
        swapBtn.addEventListener("click", () => {
          if (state.cities.length >= 2) {
            const tmp = state.cities[0];
            state.cities[0] = state.cities[1];
            state.cities[1] = tmp;
            renderAll();
          }
        });
      }
    }

    // Render UTC Converter fields
    if (utcIsoInput && document.activeElement !== utcIsoInput) {
      utcIsoInput.value = new Date(state.selectedEpochMs).toISOString().replace(".000Z", "Z");
    }
    if (utcUnixInput && document.activeElement !== utcUnixInput) {
      utcUnixInput.value = String(Math.floor(state.selectedEpochMs / 1000));
    }

    renderCityResults();
    renderSavedBoards();
  }

  function renderCityResults() {
    if (!cityResultsEl) return;
    const q = citySearchEl ? citySearchEl.value : "";
    const exclude = state.cities.map((c) => c.id);
    const list = q.trim()
      ? searchCities(q, exclude)
      : QUICK_ADD_IDS.map(findCityById).filter((c) => c && !exclude.includes(c.id));

    if (list.length === 0) {
      cityResultsEl.innerHTML = '<span class="city-sub">No matching cities left to add. Try another city, country, or abbreviation (e.g., Kathmandu, Adelaide, St. John’s, CET).</span>';
      return;
    }

    cityResultsEl.innerHTML = list
      .map((c) => {
        const off = formatOffset(getOffsetMinutes(state.selectedEpochMs, c.tz));
        return `<button type="button" class="city-option-btn" data-add-city="${escapeHtml(c.id)}">
          <span>+ ${escapeHtml(c.city)}</span>
          <span class="city-option-tz">${escapeHtml(off)}</span>
        </button>`;
      })
      .join("");
  }

  function renderSavedBoards() {
    if (!savedBoardsEl) return;
    const boards = readSavedBoardsSafe();
    if (boards.length === 0) {
      savedBoardsEl.innerHTML = '<span class="city-sub">No saved boards yet. Click "Save Board" to store your pinned cities in this browser.</span>';
      return;
    }
    savedBoardsEl.innerHTML = boards
      .map(
        (b, idx) => `<div class="action-group">
          <button type="button" class="btn btn-sm" data-load-board="${idx}">${escapeHtml(b.name)}</button>
          <button type="button" class="btn btn-sm btn-ghost" data-del-board="${idx}" aria-label="Delete saved board ${escapeHtml(b.name)}">Delete</button>
        </div>`
      )
      .join("");
  }

  function renderWorldClockWall() {
    if (!clockWallEl) return;
    const nowMs = Date.now();
    const list = WORLD_CLOCK_IDS.map(findCityById)
      .filter(Boolean)
      .filter((c) => {
        if (state.clockRegion === "All") return true;
        if (state.clockRegion === "Asia & India") return c.region === "South Asia" || c.region === "East & SE Asia";
        if (state.clockRegion === "Oceania & Middle East") return c.region === "Oceania" || c.region === "Middle East" || c.region === "Africa" || c.region === "Universal";
        return c.region === state.clockRegion;
      });

    clockWallEl.innerHTML = list
      .map((c) => {
        const p = getZoneParts(nowMs, c.tz);
        const t = formatClockTime(p.hour, p.minute, state.hour12, p.second);
        const off = formatOffset(getOffsetMinutes(nowMs, c.tz));
        const abbr = getZoneAbbr(nowMs, c.tz);
        return `<div class="clock-tile">
          <div class="city-name">${escapeHtml(c.city)}</div>
          <div class="clock-tile-time">${escapeHtml(t)}</div>
          <div class="city-sub">${escapeHtml(c.country)} · ${escapeHtml(abbr)} (${escapeHtml(off)})</div>
        </div>`;
      })
      .join("");

    // Live document.title clock readout on /world-clock
    if (pageMode === "world-clock") {
      const utcP = getZoneParts(nowMs, "UTC");
      document.title = `${formatClockTime(utcP.hour, utcP.minute, false, utcP.second)} UTC · World Clock — Hoursweep`;
    }
  }

  // Event delegation on Meridian Board
  boardRoot.addEventListener("click", (e) => {
    const slotBtn = e.target.closest("[data-slot-ms]");
    if (slotBtn) {
      state.selectedEpochMs = Number(slotBtn.getAttribute("data-slot-ms"));
      state.liveTick = false;
      renderAll();
      return;
    }
    const baseBtn = e.target.closest("[data-set-base]");
    if (baseBtn) {
      state.baseIdx = Number(baseBtn.getAttribute("data-set-base"));
      renderAll();
      return;
    }
    const remBtn = e.target.closest("[data-remove-city]");
    if (remBtn && state.cities.length > 1) {
      const idx = Number(remBtn.getAttribute("data-remove-city"));
      state.cities.splice(idx, 1);
      if (state.baseIdx >= state.cities.length) state.baseIdx = 0;
      renderAll();
    }
  });

  // Event delegation on overlap chips & reference table
  document.addEventListener("click", (e) => {
    const jumpBtn = e.target.closest("[data-jump-ms]");
    if (jumpBtn) {
      state.selectedEpochMs = Number(jumpBtn.getAttribute("data-jump-ms"));
      state.liveTick = false;
      renderAll();
      return;
    }
    const addBtn = e.target.closest("[data-add-city]");
    if (addBtn) {
      const city = findCityById(addBtn.getAttribute("data-add-city"));
      if (city && !state.cities.some((c) => c.id === city.id)) {
        state.cities.push(city);
        if (citySearchEl) citySearchEl.value = "";
        renderAll();
        showNotice(`Added ${city.city} (${formatOffset(getOffsetMinutes(state.selectedEpochMs, city.tz))}) to the meridian board.`, "success");
      }
      return;
    }
    const durBtn = e.target.closest("[data-duration]");
    if (durBtn) {
      state.durationMin = Number(durBtn.getAttribute("data-duration"));
      renderAll();
      return;
    }
    const regBtn = e.target.closest("[data-region]");
    if (regBtn) {
      state.clockRegion = regBtn.getAttribute("data-region");
      document.querySelectorAll("[data-region]").forEach((b) => b.classList.toggle("is-active", b === regBtn));
      renderWorldClockWall();
      return;
    }
    const loadBtn = e.target.closest("[data-load-board]");
    if (loadBtn) {
      const boards = readSavedBoardsSafe();
      const b = boards[Number(loadBtn.getAttribute("data-load-board"))];
      if (b && Array.isArray(b.ids)) {
        const resolved = b.ids.map(findCityById).filter(Boolean);
        if (resolved.length) {
          state.cities = resolved;
          state.baseIdx = 0;
          renderAll();
          showNotice(`Loaded saved board "${b.name}".`, "success");
        }
      }
      return;
    }
    const delBtn = e.target.closest("[data-del-board]");
    if (delBtn) {
      const boards = readSavedBoardsSafe();
      boards.splice(Number(delBtn.getAttribute("data-del-board")), 1);
      writeSavedBoards(boards);
      renderSavedBoards();
    }
  });

  if (citySearchEl) {
    citySearchEl.addEventListener("input", () => renderCityResults());
  }

  // Primary CTA & Secondary Action Bar buttons
  const btnNow = document.getElementById("btn-snap-now");
  if (btnNow) {
    btnNow.addEventListener("click", () => {
      state.selectedEpochMs = Math.floor(Date.now() / 60000) * 60000;
      clearNotice();
      renderAll();
      showNotice("Snapped meridian scrubber to current live time.", "success");
    });
  }

  const btnBest = document.getElementById("btn-best-overlap");
  if (btnBest) {
    btnBest.addEventListener("click", () => {
      if (currentModel && currentModel.overlap.bestSlot) {
        state.selectedEpochMs = currentModel.overlap.bestSlot.epochMs;
        state.liveTick = false;
        renderAll();
        showNotice("Jumped to the highest-comfort overlap slot across all pinned cities.", "success");
      }
    });
  }

  const btn12h = document.getElementById("btn-12h");
  const btn24h = document.getElementById("btn-24h");
  if (btn12h) btn12h.addEventListener("click", () => { state.hour12 = true; renderAll(); renderWorldClockWall(); });
  if (btn24h) btn24h.addEventListener("click", () => { state.hour12 = false; renderAll(); renderWorldClockWall(); });

  // Date Stepper
  const stepDay = (days) => {
    state.selectedEpochMs += days * 86400000;
    state.liveTick = false;
    renderAll();
  };
  document.getElementById("btn-prev-day")?.addEventListener("click", () => stepDay(-1));
  document.getElementById("btn-today")?.addEventListener("click", () => {
    const nowP = getZoneParts(Date.now(), currentModel.baseCity.tz);
    const curP = getZoneParts(state.selectedEpochMs, currentModel.baseCity.tz);
    const deltaDays = Math.round(
      (Date.UTC(nowP.year, nowP.month - 1, nowP.day) - Date.UTC(curP.year, curP.month - 1, curP.day)) / 86400000
    );
    stepDay(deltaDays);
  });
  document.getElementById("btn-next-day")?.addEventListener("click", () => stepDay(1));
  document.getElementById("btn-next-week")?.addEventListener("click", () => stepDay(7));

  // Scrubber -30m / +30m & Pointer drag + Keyboard arrows
  document.getElementById("btn-scrub-prev")?.addEventListener("click", () => {
    state.selectedEpochMs -= 1800000;
    state.liveTick = false;
    renderAll();
  });
  document.getElementById("btn-scrub-next")?.addEventListener("click", () => {
    state.selectedEpochMs += 1800000;
    state.liveTick = false;
    renderAll();
  });

  if (scrubberTrackEl) {
    const updateFromClientX = (clientX) => {
      const rect = scrubberTrackEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
      const halfHours = Math.round(ratio * 47);
      state.selectedEpochMs = currentModel.midnightUtc + halfHours * 1800000;
      state.liveTick = false;
      renderAll();
    };

    let dragging = false;
    scrubberTrackEl.addEventListener("pointerdown", (e) => {
      dragging = true;
      scrubberTrackEl.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    scrubberTrackEl.addEventListener("pointermove", (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    scrubberTrackEl.addEventListener("pointerup", () => { dragging = false; });
    scrubberTrackEl.addEventListener("pointercancel", () => { dragging = false; });
    scrubberTrackEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        state.selectedEpochMs += 1800000;
        renderAll();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.selectedEpochMs -= 1800000;
        renderAll();
      }
    });
  }

  // Copy Invite
  document.getElementById("btn-copy-invite")?.addEventListener("click", async () => {
    const text = formatInviteText({
      cities: state.cities,
      selectedEpochMs: state.selectedEpochMs,
      durationMin: state.durationMin,
      hour12: state.hour12,
      shareUrl: getShareUrl(),
    });
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Copied formatted multi-city meeting invite to clipboard.", "success");
    } catch {
      showNotice("Invite ready: " + text.split("\n")[0], "success");
    }
  });

  // Download .ics
  document.getElementById("btn-download-ics")?.addEventListener("click", () => {
    const ics = generateIcs({
      cities: state.cities,
      selectedEpochMs: state.selectedEpochMs,
      durationMin: state.durationMin,
      hour12: state.hour12,
      shareUrl: getShareUrl(),
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hoursweep-meeting.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showNotice("Downloaded RFC 5545 calendar invite (hoursweep-meeting.ics).", "success");
  });

  // Download 1200x630 PNG Card
  document.getElementById("btn-download-png")?.addEventListener("click", async () => {
    if (!currentModel) return;
    const { blob, dataUrl } = await exportOverlapCardPng(currentModel, {
      hour12: state.hour12,
      durationMin: state.durationMin,
    });
    const url = blob ? URL.createObjectURL(blob) : dataUrl;
    const a = document.createElement("a");
    a.href = url;
    a.download = "hoursweep-overlap-card.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (blob) setTimeout(() => URL.revokeObjectURL(url), 1000);
    showNotice("Exported 1200×630 PNG Time-Zone Overlap Card.", "success");
  });

  // Share Link (#s=)
  document.getElementById("btn-share-link")?.addEventListener("click", async () => {
    const url = getShareUrl();
    window.history.replaceState(null, "", "#" + url.split("#")[1]);
    try {
      await navigator.clipboard.writeText(url);
      showNotice("Shareable #s= board link copied to clipboard.", "success");
    } catch {
      showNotice("Updated URL hash with shareable #s= link.", "success");
    }
  });

  // Save Board (ONLY explicit user action writes to localStorage!)
  document.getElementById("btn-save-board")?.addEventListener("click", () => {
    const boards = readSavedBoardsSafe();
    const name = state.cities.map((c) => c.city).slice(0, 3).join(" · ") + (state.cities.length > 3 ? ` +${state.cities.length - 3}` : "");
    boards.unshift({ name, ids: state.cities.map((c) => c.id), savedAt: Date.now() });
    writeSavedBoards(boards);
    renderSavedBoards();
    showNotice(`Saved board "${name}" in your browser.`, "success");
  });

  // UTC ISO / Unix Converter bindings
  if (utcIsoInput) {
    utcIsoInput.addEventListener("change", () => {
      const parsed = Date.parse(utcIsoInput.value.trim());
      if (Number.isFinite(parsed)) {
        state.selectedEpochMs = parsed;
        renderAll();
        showNotice("Converted ISO-8601 timestamp across all pinned cities.", "success");
      } else {
        showNotice("Enter a valid ISO-8601 timestamp such as 2026-12-28T14:00:00Z.", "warn");
      }
    });
  }
  if (utcUnixInput) {
    utcUnixInput.addEventListener("change", () => {
      const num = Number(utcUnixInput.value.trim());
      if (Number.isFinite(num)) {
        state.selectedEpochMs = Math.abs(num) > 1e11 ? num : num * 1000;
        renderAll();
        showNotice("Converted Unix timestamp across all pinned cities.", "success");
      } else {
        showNotice("Enter a numeric Unix timestamp in seconds or milliseconds.", "warn");
      }
    });
  }

  renderAll();
  if (clockWallEl) {
    renderWorldClockWall();
    setInterval(renderWorldClockWall, 1000);
  }
}

initMobileMenu();
registerServiceWorker();
initToolApp();
