// Furano-First Plan — Interactive Itinerary, Dynamic Photos, Checklist & Budget Tracker

const STORAGE_KEYS = {
  checklist: "furano_first_checklist_v1",
  budget: "furano_first_budget_v1",
  fxRate: "furano_first_fx_v1"
};

const CATEGORY_COLORS = {
  "Lodging": "#1D5B4C",
  "Flights": "#284E7D",
  "Car & Transit": "#B85D19",
  "Ski & Activities": "#2E7D9A",
  "Food & Onsen": "#8E3755",
  "Shopping & Buffer": "#6B7280"
};

let activeFilter = "all";
let checklistItems = loadStorage(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST);
let budgetItems = loadStorage(STORAGE_KEYS.budget, DEFAULT_BUDGET);
let fxRateHkdPer100Jpy = loadStorage(STORAGE_KEYS.fxRate, 5.15);

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    return parsed ?? structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 1. Render Day-by-Day Itinerary Cards
function renderItinerary() {
  const grid = document.getElementById("itinerary-grid");
  const jumpPills = document.getElementById("day-jump-pills");

  jumpPills.innerHTML = ITINERARY_DAYS.map(
    (d) => `<a class="day-pill" href="#${d.id}">Day ${d.dayNumber} · ${d.date.split(", ")[1].replace(", 2027", "")}</a>`
  ).join("");

  grid.innerHTML = ITINERARY_DAYS.map((day) => {
    const stopsHtml = day.stops
      .map(
        (stop) => `
        <li class="stop-item">
          <div class="stop-head">
            <div>
              <span class="stop-time">${escapeHtml(stop.time)}</span>
              <span class="stop-name">${escapeHtml(stop.name)}</span>
              <div class="stop-hours">Hours: ${escapeHtml(stop.hours)}</div>
            </div>
            <a class="map-link" href="${escapeHtml(stop.mapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(stop.name)} in Google Maps">
              Map ↗
            </a>
          </div>
          <p class="stop-detail">${escapeHtml(stop.detail)}</p>
        </li>
      `
      )
      .join("");

    return `
      <article class="day-card" id="${day.id}" data-categories="${day.categories.join(",")}">
        <div class="day-media theme-${day.fallbackTheme}" data-wiki="${escapeHtml(day.wikiQuery)}">
          <img class="day-photo" alt="${escapeHtml(day.fallbackLabel)}" loading="lazy" />
          <div class="media-top-badges">
            <span class="day-num-badge">Day ${day.dayNumber} · ${escapeHtml(day.date)}</span>
            <span class="region-badge">${escapeHtml(day.region)}</span>
          </div>
          <div class="day-fallback">
            <div class="photo-caption">
              <span>${escapeHtml(day.fallbackLabel)}</span>
              <span class="photo-credit">Illustrated fallback</span>
            </div>
          </div>
        </div>

        <div class="day-body">
          <div class="day-title-row">
            <h3>${escapeHtml(day.title)}</h3>
            <div class="day-meta-strip">
              <span class="meta-chip meta-chip-hours">⏱ ${escapeHtml(day.hoursSummary)}</span>
              <span class="meta-chip">🏨 ${escapeHtml(day.stay)}</span>
            </div>
          </div>

          <ul class="stops-list">
            ${stopsHtml}
          </ul>

          <div class="day-notes-grid">
            <div class="note-box note-kids">
              <strong>Kids (Ages 11, 8, 6)</strong>
              ${escapeHtml(day.kidNotes)}
            </div>
            <div class="note-box note-wife">
              <strong>Non-Skier / Wife's Plan</strong>
              ${escapeHtml(day.wifeNotes)}
            </div>
            <div class="note-box note-transit">
              <strong>Parking &amp; Transit</strong>
              ${escapeHtml(day.transitNote)}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  fetchDynamicPhotos();
}

// Fetch real destination photos from Wikipedia REST API with Wikimedia Commons fallback
async function fetchDynamicPhotos() {
  const mediaBlocks = document.querySelectorAll(".day-media[data-wiki]");
  await Promise.all(
    Array.from(mediaBlocks).map(async (block) => {
      const query = block.dataset.wiki;
      const img = block.querySelector(".day-photo");
      const credit = block.querySelector(".photo-credit");

      try {
        const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
        const res = await fetch(wikiUrl, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("Summary not found");
        const data = await res.json();
        const photoUrl = data.thumbnail?.source || data.originalimage?.source;
        if (!photoUrl) throw new Error("No thumbnail in summary");

        // Request a crisp width if it's a Wikimedia thumb URL
        const highResUrl = photoUrl.replace(/\/\d+px-/, "/800px-");
        await loadImageIntoCard(img, block, credit, highResUrl, "Photo: Wikimedia");
      } catch {
        // Secondary fallback: Wikimedia Commons search API
        try {
          const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json&origin=*`;
          const cRes = await fetch(commonsUrl);
          if (!cRes.ok) throw new Error("Commons failed");
          const cData = await cRes.json();
          const pages = cData.query?.pages ? Object.values(cData.query.pages) : [];
          const thumbUrl = pages[0]?.imageinfo?.[0]?.thumburl;
          if (!thumbUrl) throw new Error("No commons thumb");
          await loadImageIntoCard(img, block, credit, thumbUrl, "Photo: Wikimedia Commons");
        } catch {
          // Keep clean illustrated gradient fallback
          if (credit) credit.textContent = "Offline-safe card";
        }
      }
    })
  );
}

function loadImageIntoCard(img, block, credit, url, creditText) {
  return new Promise((resolve, reject) => {
    img.onload = () => {
      img.classList.add("loaded");
      block.classList.add("has-photo");
      if (credit) credit.textContent = creditText;
      resolve();
    };
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = url;
  });
}

// 2. Render Sapporo 5-Venue Parking Matrix
function renderVenueParking() {
  const container = document.getElementById("venue-parking-grid");
  container.innerHTML = VENUE_PARKING.map(
    (v) => `
      <div class="venue-card">
        <div class="venue-head">
          <h4>${escapeHtml(v.name)}</h4>
          <span class="venue-badge ${v.badgeClass}">${escapeHtml(v.badge)}</span>
        </div>
        <div class="venue-meta"><strong>Clearance:</strong> ${escapeHtml(v.clearance)}</div>
        <div class="venue-meta"><strong>Cost:</strong> ${escapeHtml(v.cost)}</div>
        <p class="venue-tip">${escapeHtml(v.tip)}</p>
        <div>
          <a class="map-link" href="${escapeHtml(v.mapsUrl)}" target="_blank" rel="noopener noreferrer">Open Parking Map ↗</a>
        </div>
      </div>
    `
  ).join("");
}

// 3. Filter Logic
function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const statusEl = document.getElementById("filter-status");
  const parkingPanel = document.getElementById("parking-guide");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      applyFilter(statusEl, parkingPanel);
    });
  });
}

function applyFilter(statusEl, parkingPanel) {
  const cards = document.querySelectorAll(".day-card");
  let visibleCount = 0;

  cards.forEach((card) => {
    const cats = card.dataset.categories.split(",");
    const show = activeFilter === "all" || cats.includes(activeFilter);
    card.classList.toggle("hidden", !show);
    if (show) visibleCount++;
  });

  parkingPanel.classList.toggle("highlighted", activeFilter === "parking");

  if (activeFilter === "all") {
    statusEl.classList.remove("visible");
    statusEl.innerHTML = "";
  } else {
    const labels = {
      furano: "Furano & Ski",
      sapporo: "Sapporo & Outlet",
      taipei: "Taipei Stopover",
      parking: "Parking & Transit"
    };
    const extra =
      activeFilter === "parking"
        ? ` · <a href="#parking-guide" style="font-weight:700;">Jump to Parking &amp; Transit Guide ↓</a>`
        : "";
    statusEl.innerHTML = `
      <span>Showing <strong>${visibleCount}</strong> itinerary day${visibleCount === 1 ? "" : "s"} for <strong>${labels[activeFilter]}</strong>${extra}</span>
      <button type="button" class="btn-ghost" id="clear-filter-btn">Show all 9 days</button>
    `;
    statusEl.classList.add("visible");
    document.getElementById("clear-filter-btn")?.addEventListener("click", () => {
      document.querySelector('.filter-btn[data-filter="all"]')?.click();
    });
  }
}

// 4. Pre-Trip Checklist
function renderChecklist() {
  const groupsEl = document.getElementById("checklist-groups");
  const countEl = document.getElementById("checklist-count");
  const barEl = document.getElementById("checklist-bar");

  const doneCount = checklistItems.filter((i) => i.done).length;
  const total = checklistItems.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  countEl.textContent = `${doneCount} / ${total} done`;
  barEl.style.width = `${pct}%`;

  const categories = [...new Set(checklistItems.map((i) => i.category))];
  groupsEl.innerHTML = categories
    .map((cat) => {
      const items = checklistItems.filter((i) => i.category === cat);
      return `
        <div class="checklist-group">
          <h3>${escapeHtml(cat)}</h3>
          <ul class="check-list">
            ${items
              .map(
                (item) => `
              <li class="check-item ${item.done ? "done" : ""}">
                <input type="checkbox" id="chk-${item.id}" data-id="${item.id}" ${item.done ? "checked" : ""} />
                <label for="chk-${item.id}">${escapeHtml(item.text)}</label>
                <button type="button" class="delete-btn" data-del-check="${item.id}" aria-label="Remove item">×</button>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `;
    })
    .join("");
}

function setupChecklistEvents() {
  const groupsEl = document.getElementById("checklist-groups");
  const form = document.getElementById("add-checklist-form");

  groupsEl.addEventListener("change", (e) => {
    const id = e.target.dataset.id;
    if (!id) return;
    const item = checklistItems.find((i) => i.id === id);
    if (item) {
      item.done = e.target.checked;
      saveStorage(STORAGE_KEYS.checklist, checklistItems);
      renderChecklist();
    }
  });

  groupsEl.addEventListener("click", (e) => {
    const delId = e.target.dataset.delCheck;
    if (!delId) return;
    checklistItems = checklistItems.filter((i) => i.id !== delId);
    saveStorage(STORAGE_KEYS.checklist, checklistItems);
    renderChecklist();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("new-checklist-input");
    const cat = document.getElementById("new-checklist-cat").value;
    const text = input.value.trim();
    if (!text) return;
    checklistItems.push({
      id: "c-" + Date.now(),
      category: cat,
      text,
      done: false
    });
    saveStorage(STORAGE_KEYS.checklist, checklistItems);
    input.value = "";
    renderChecklist();
  });
}

// 5. HKD / JPY Budget Tracker
function hkdToJpy(hkd) {
  return Math.round((hkd / fxRateHkdPer100Jpy) * 100);
}

function jpyToHkd(jpy) {
  return Math.round((jpy * fxRateHkdPer100Jpy) / 100);
}

function formatNum(n) {
  return Number(n || 0).toLocaleString("en-HK");
}

function renderBudget() {
  const fxInput = document.getElementById("fx-rate-input");
  const jpyPerHkdEl = document.getElementById("jpy-per-hkd");
  const tbody = document.getElementById("budget-tbody");
  const totalHkdEl = document.getElementById("total-hkd");
  const totalJpyEl = document.getElementById("total-jpy");
  const perPersonEl = document.getElementById("per-person-hkd");
  const barWrap = document.getElementById("budget-breakdown-bar");

  fxInput.value = Number(fxRateHkdPer100Jpy).toFixed(2);
  jpyPerHkdEl.textContent = (100 / fxRateHkdPer100Jpy).toFixed(2);

  const totalHkd = budgetItems.reduce((sum, item) => sum + Number(item.hkd || 0), 0);
  const totalJpy = hkdToJpy(totalHkd);

  totalHkdEl.textContent = `HK$${formatNum(totalHkd)}`;
  totalJpyEl.textContent = `¥${formatNum(totalJpy)}`;
  perPersonEl.textContent = `HK$${formatNum(Math.round(totalHkd / 5))}`;

  // Category breakdown bar
  const catTotals = {};
  budgetItems.forEach((item) => {
    catTotals[item.category] = (catTotals[item.category] || 0) + Number(item.hkd || 0);
  });

  barWrap.innerHTML = Object.entries(catTotals)
    .filter(([, amt]) => amt > 0)
    .map(([cat, amt]) => {
      const pct = totalHkd > 0 ? (amt / totalHkd) * 100 : 0;
      const color = CATEGORY_COLORS[cat] || "#64748B";
      return `<div style="width:${pct.toFixed(1)}%;background:${color};" title="${escapeHtml(cat)}: HK$${formatNum(amt)} (${pct.toFixed(0)}%)"></div>`;
    })
    .join("");

  tbody.innerHTML = budgetItems
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(item.name)}</td>
        <td><span class="budget-cat-pill">${escapeHtml(item.category)}</span></td>
        <td class="num-col">
          <input type="number" class="hkd-edit-input" data-budget-id="${item.id}" value="${item.hkd}" min="0" step="50" aria-label="HKD amount for ${escapeHtml(item.name)}" />
        </td>
        <td class="num-col">¥${formatNum(hkdToJpy(item.hkd))}</td>
        <td class="act-col">
          <button type="button" class="delete-btn" data-del-budget="${item.id}" aria-label="Remove expense">×</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function setupBudgetEvents() {
  const fxInput = document.getElementById("fx-rate-input");
  const tbody = document.getElementById("budget-tbody");
  const form = document.getElementById("add-budget-form");
  const resetBtn = document.getElementById("reset-budget-btn");

  fxInput.addEventListener("change", () => {
    const val = parseFloat(fxInput.value);
    if (!Number.isNaN(val) && val > 0) {
      fxRateHkdPer100Jpy = val;
      saveStorage(STORAGE_KEYS.fxRate, fxRateHkdPer100Jpy);
      renderBudget();
    }
  });

  tbody.addEventListener("change", (e) => {
    const id = e.target.dataset.budgetId;
    if (!id) return;
    const item = budgetItems.find((b) => b.id === id);
    if (item) {
      item.hkd = Math.max(0, Math.round(Number(e.target.value) || 0));
      saveStorage(STORAGE_KEYS.budget, budgetItems);
      renderBudget();
    }
  });

  tbody.addEventListener("click", (e) => {
    const delId = e.target.dataset.delBudget;
    if (!delId) return;
    budgetItems = budgetItems.filter((b) => b.id !== delId);
    saveStorage(STORAGE_KEYS.budget, budgetItems);
    renderBudget();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("budget-item-name");
    const catEl = document.getElementById("budget-item-cat");
    const amtEl = document.getElementById("budget-item-amount");
    const curEl = document.getElementById("budget-item-currency");

    const name = nameEl.value.trim();
    const rawAmt = Number(amtEl.value);
    if (!name || Number.isNaN(rawAmt) || rawAmt < 0) return;

    const hkd = curEl.value === "JPY" ? jpyToHkd(rawAmt) : Math.round(rawAmt);
    budgetItems.push({
      id: "b-" + Date.now(),
      name,
      category: catEl.value,
      hkd
    });
    saveStorage(STORAGE_KEYS.budget, budgetItems);
    nameEl.value = "";
    amtEl.value = "";
    renderBudget();
  });

  resetBtn.addEventListener("click", () => {
    budgetItems = structuredClone(DEFAULT_BUDGET);
    fxRateHkdPer100Jpy = 5.15;
    saveStorage(STORAGE_KEYS.budget, budgetItems);
    saveStorage(STORAGE_KEYS.fxRate, fxRateHkdPer100Jpy);
    renderBudget();
  });
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  renderItinerary();
  renderVenueParking();
  setupFilters();
  renderChecklist();
  setupChecklistEvents();
  renderBudget();
  setupBudgetEvents();
});
