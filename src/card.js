// Hoursweep — Dynamic 1200x630 PNG Time-Zone Overlap Card Exporter
import { formatLocalDate, formatClockTime, getZoneParts } from "./time-engine.js";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function renderOverlapCardCanvas(model, options = {}) {
  const { hour12 = false, durationMin = 60, headingOverride = "" } = options;
  const W = 1200;
  const H = 630;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Outer warm parchment-sand frame
  ctx.fillStyle = "#F7F1E3";
  ctx.fillRect(0, 0, W, H);

  // Inner flight-card ivory board
  const pad = 28;
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 18);
  ctx.fillStyle = "#FFFDF8";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#DDD3BF";
  ctx.stroke();

  // Deep Celestial Ultramarine header band
  ctx.save();
  roundRect(ctx, pad, pad, W - pad * 2, 108, 18);
  ctx.clip();
  ctx.fillStyle = "#162B5C";
  ctx.fillRect(pad, pad, W - pad * 2, 108);
  // Flat bottom edge of header
  ctx.fillRect(pad, pad + 80, W - pad * 2, 28);
  ctx.restore();

  // Solar amber meridian hairline bar under header
  ctx.fillStyle = "#C96A14";
  ctx.fillRect(pad, pad + 108, W - pad * 2, 4);

  // Dynamic heading
  const utcParts = getZoneParts(model.selectedEpochMs, "UTC");
  const utcClock = formatClockTime(utcParts.hour, utcParts.minute, false);
  const baseDate = formatLocalDate(model.selectedEpochMs, model.baseCity.tz);
  const cityCount = model.rows.length;
  const titleText =
    headingOverride ||
    (cityCount === 2
      ? `${model.rows[0].city.city} ↔ ${model.rows[1].city.city} · ${baseDate} · ${utcClock} UTC`
      : `${cityCount}-City Overlap · ${baseDate} · ${utcClock} UTC`);

  ctx.fillStyle = "#FFFDF8";
  ctx.font = '700 28px "Red Hat Display", system-ui, sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText(titleText, pad + 32, pad + 44, W - pad * 2 - 280);

  ctx.fillStyle = "#FDE7C8";
  ctx.font = '500 16px "Golos Text", system-ui, sans-serif';
  const extraNote = cityCount > 5 ? ` · showing top 5 of ${cityCount}` : "";
  ctx.fillText(`Hoursweep Meridian Board · ${durationMin}-min window${extraNote} · IANA Intl Engine`, pad + 32, pad + 82);

  // Overlap status pill in header right
  const statusMap = {
    strict: { label: "All Cities Working Hours", bg: "#156B45", ink: "#FFFDF8" },
    stretch: { label: "Stretch Overlap Window", bg: "#C96A14", ink: "#FFFDF8" },
    off: { label: "Off-Hours Slot", bg: "#2B447D", ink: "#FFFDF8" },
  };
  const st = statusMap[model.currentStatus] || statusMap.off;
  const pillW = 236;
  const pillH = 40;
  const pillX = W - pad - 32 - pillW;
  const pillY = pad + 34;
  roundRect(ctx, pillX, pillY, pillW, pillH, 20);
  ctx.fillStyle = st.bg;
  ctx.fill();
  ctx.fillStyle = st.ink;
  ctx.font = '600 15px "Golos Text", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(st.label, pillX + pillW / 2, pillY + pillH / 2 + 1);
  ctx.textAlign = "left";

  // City rows (up to 5)
  const visibleRows = model.rows.slice(0, 5);
  const startY = pad + 132;
  const footerY = H - pad - 50;
  const availH = footerY - startY - 10;
  const rowH = Math.min(82, Math.floor(availH / Math.max(visibleRows.length, 1)) - 8);

  visibleRows.forEach((row, idx) => {
    const y = startY + idx * (rowH + 8);
    const x = pad + 28;
    const rw = W - pad * 2 - 56;

    roundRect(ctx, x, y, rw, rowH, 10);
    ctx.fillStyle = row.isBase ? "#F7F1E3" : "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = row.isBase ? "#C96A14" : "#DDD3BF";
    ctx.stroke();

    // City name & zone
    ctx.fillStyle = "#151B28";
    ctx.font = '700 20px "Red Hat Display", system-ui, sans-serif';
    ctx.fillText(row.city.city, x + 18, y + rowH * 0.36, 230);

    ctx.fillStyle = "#4A5568";
    ctx.font = '500 14px "Golos Text", system-ui, sans-serif';
    const sub = `${row.abbr} · ${row.offsetLabel}${row.deltaLabel ? " · " + row.deltaLabel : ""}`;
    ctx.fillText(sub, x + 18, y + rowH * 0.72, 240);

    // Local time in Azeret Mono
    ctx.fillStyle = "#162B5C";
    ctx.font = '600 24px "Azeret Mono", monospace';
    ctx.fillText(row.timeFormatted, x + 266, y + rowH * 0.42, 180);

    // Solar band label
    const bandLabel = row.working ? "Working" : row.solarBand === "night" ? "Night" : row.solarBand === "twilight" ? "Dawn/Dusk" : "Daytime";
    ctx.fillStyle = row.working ? "#156B45" : row.solarBand === "night" ? "#162B5C" : "#8F4808";
    ctx.font = '600 14px "Golos Text", system-ui, sans-serif';
    ctx.fillText(bandLabel, x + 266, y + rowH * 0.76);

    // Mini 24-hour celestial meridian ribbon on the right
    const barX = x + 462;
    const barW = rw - 480;
    const barH = Math.min(38, rowH - 22);
    const barY = y + Math.floor((rowH - barH) / 2);
    const cellW = barW / 24;

    row.cells.forEach((cell, cIdx) => {
      const cx = barX + cIdx * cellW;
      ctx.fillStyle = cell.band === "night" ? "#162B5C" : cell.band === "twilight" ? "#FDE7C8" : "#FFFDF8";
      ctx.fillRect(cx, barY, cellW - 0.5, barH);
      if (cell.allOverlap) {
        ctx.fillStyle = "#156B45";
        ctx.fillRect(cx, barY, cellW - 0.5, 5);
      }
      if (cIdx % 4 === 0) {
        ctx.fillStyle = cell.band === "night" ? "#E8EEF9" : cell.band === "twilight" ? "#7C3A06" : "#151B28";
        ctx.font = '500 14px "Azeret Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(String(cell.hour).padStart(2, "0"), cx + cellW / 2, barY + barH / 2 + 2);
        ctx.textAlign = "left";
      }
    });

    // Ribbon border
    ctx.strokeStyle = "#DDD3BF";
    ctx.lineWidth = 1;
    ctx.strokeRect(barX, barY, barW, barH);

    // Solar Amber vertical scrubber hairline
    const scrubX = barX + (model.scrubberPct / 100) * barW;
    ctx.fillStyle = "#C96A14";
    ctx.fillRect(scrubX - 2, barY - 4, 4, barH + 8);
  });

  // Footer strip
  ctx.fillStyle = "#DDD3BF";
  ctx.fillRect(pad + 28, footerY, W - pad * 2 - 56, 1.5);

  ctx.fillStyle = "#4A5568";
  ctx.font = '500 15px "Golos Text", system-ui, sans-serif';
  const overlapCount = model.overlap.strictSlots.length;
  const footerNote =
    overlapCount > 0
      ? `${overlapCount} half-hour all-city working overlap slots available on this date`
      : `${model.overlap.stretchSlots.length} stretch overlap slots (08:00–20:00) on this date`;
  ctx.fillText(footerNote, pad + 28, footerY + 26);

  ctx.fillStyle = "#162B5C";
  ctx.font = '600 16px "Azeret Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText("hoursweep.vercel.app", W - pad - 28, footerY + 26);
  ctx.textAlign = "left";

  return canvas;
}

export function exportOverlapCardPng(model, options = {}) {
  const canvas = renderOverlapCardCanvas(model, options);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve({ blob, dataUrl: canvas.toDataURL("image/png") }), "image/png");
  });
}
