/* ==========================================================================
   NOLA CAFÉ & COCINA — Interactive Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.NOLA_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "nola_bga_last_reservation";

  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedDishIds: new Set()
  };

  // DOM References
  const els = {
    header: document.getElementById("siteHeader"),
    statusDot: document.getElementById("statusDot"),
    statusText: document.getElementById("statusText"),
    todayHoursText: document.getElementById("todayHoursText"),
    scheduleBody: document.getElementById("scheduleBody"),
    menuTabs: document.getElementById("menuTabs"),
    menuSearch: document.getElementById("menuSearch"),
    menuGrid: document.getElementById("menuGrid"),
    preselectBar: document.getElementById("preselectBar"),
    preselectSummary: document.getElementById("preselectSummary"),
    btnApplyPreselect: document.getElementById("btnApplyPreselect"),
    btnClearPreselect: document.getElementById("btnClearPreselect"),
    navToggle: document.getElementById("navToggle"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    reserveForm: document.getElementById("reserveForm"),
    resDate: document.getElementById("resDate"),
    resTime: document.getElementById("resTime"),
    resGuests: document.getElementById("resGuests"),
    resName: document.getElementById("resName"),
    resPhone: document.getElementById("resPhone"),
    resNotes: document.getElementById("resNotes"),
    ticketBox: document.getElementById("ticketBox"),
    ticketCode: document.getElementById("ticketCode"),
    ticketDetails: document.getElementById("ticketDetails"),
    btnWhatsappConfirm: document.getElementById("btnWhatsappConfirm"),
    btnCopyReservation: document.getElementById("btnCopyReservation"),
    btnNewReservation: document.getElementById("btnNewReservation"),
    btnCopyAddress: document.getElementById("btnCopyAddress"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function formatCOP(amount) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getBogotaNow() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Bogota",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      if (p.type !== "literal") map[p.type] = p.value;
    });

    const dateStr = `${map.year}-${map.month}-${map.day}`;
    const localDate = new Date(`${dateStr}T${map.hour}:${map.minute}:00`);
    return {
      dateStr,
      dayOfWeek: localDate.getDay(),
      minutesNow: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10)
    };
  }

  function toMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function formatDisplayTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const period = h >= 12 ? "p.m." : "a.m.";
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 3000);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast("No fue posible copiar automáticamente.");
    }
  }

  /* ------------------------------------------------------------------------
     Live Business Status & Schedule Table
     ------------------------------------------------------------------------ */
  function renderStatusAndSchedule() {
    const bogota = getBogotaNow();
    const todayCfg = DATA.schedule[bogota.dayOfWeek];
    const openMin = toMinutes(todayCfg.open);
    const closeMin = toMinutes(todayCfg.close);
    const isOpen = bogota.minutesNow >= openMin && bogota.minutesNow < closeMin;

    if (els.statusDot && els.statusText) {
      els.statusDot.classList.toggle("is-closed", !isOpen);
      els.statusText.textContent = isOpen
        ? `Abierto ahora en Cabecera (${todayCfg.label})`
        : `Cerrado ahora — Hoy ${todayCfg.label}`;
    }

    if (els.todayHoursText) {
      els.todayHoursText.textContent = `${todayCfg.day}: ${todayCfg.label}`;
    }

    if (els.scheduleBody) {
      const order = [1, 2, 3, 4, 5, 6, 0];
      els.scheduleBody.innerHTML = order
        .map((dayIdx) => {
          const item = DATA.schedule[dayIdx];
          const isToday = dayIdx === bogota.dayOfWeek;
          return `
            <tr class="${isToday ? "is-today" : ""}">
              <td>${item.day}${isToday ? " (Hoy)" : ""}</td>
              <td>${item.label}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Menu Rendering, Filtering & Table Pre-selection
     ------------------------------------------------------------------------ */
  function renderMenuTabs() {
    if (!els.menuTabs) return;
    els.menuTabs.innerHTML = DATA.categories
      .map((cat) => {
        const active = cat.id === state.activeCategory;
        return `
          <button
            type="button"
            class="menu-tab ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${cat.id}"
          >
            ${cat.label}
          </button>
        `;
      })
      .join("");
  }

  function renderMenuItems() {
    if (!els.menuGrid) return;
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = DATA.menuItems.filter((item) => {
      const matchesCat =
        state.activeCategory === "all" || item.category === state.activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
      els.menuGrid.innerHTML = `
        <div class="menu-empty">
          No encontramos platos que coincidan con "${state.searchQuery}". Prueba con otra palabra o categoría.
        </div>
      `;
      return;
    }

    els.menuGrid.innerHTML = filtered
      .map((item) => {
        const isSelected = state.selectedDishIds.has(item.id);
        return `
          <article class="menu-item" data-id="${item.id}">
            <div class="menu-item-info">
              <div class="menu-item-header">
                <h3 class="menu-item-name">${item.name}</h3>
                <span class="menu-tag">${item.tag}</span>
              </div>
              <p class="menu-item-desc">${item.description}</p>
            </div>
            <div class="menu-item-aside">
              <span class="menu-item-price">${formatCOP(item.price)}</span>
              <button
                type="button"
                class="btn-preselect ${isSelected ? "is-selected" : ""}"
                data-preselect="${item.id}"
                aria-pressed="${isSelected}"
              >
                ${isSelected ? "En tu mesa" : "+ Sugerir"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function updatePreselectBar() {
    if (!els.preselectBar || !els.preselectSummary) return;
    const count = state.selectedDishIds.size;
    if (count === 0) {
      els.preselectBar.hidden = true;
      return;
    }

    const selectedNames = DATA.menuItems
      .filter((item) => state.selectedDishIds.has(item.id))
      .map((item) => item.name);

    els.preselectBar.hidden = false;
    els.preselectSummary.innerHTML = `
      <strong>${count} ${count === 1 ? "elección" : "elecciones"}</strong> para tu reserva: ${selectedNames.join(", ")}.
    `;
  }

  function applyPreselectionToReservation() {
    const selectedNames = DATA.menuItems
      .filter((item) => state.selectedDishIds.has(item.id))
      .map((item) => item.name);

    if (selectedNames.length === 0) return;

    const notePrefix = "Preferencias de carta: ";
    const current = els.resNotes.value.trim();
    const cleaned = current
      .split("\n")
      .filter((line) => !line.startsWith(notePrefix))
      .join("\n")
      .trim();

    const newLine = `${notePrefix}${selectedNames.join(", ")}.`;
    els.resNotes.value = cleaned ? `${cleaned}\n${newLine}` : newLine;

    document.getElementById("reservar").scrollIntoView({ behavior: "smooth" });
    showToast("Platos añadidos a las notas de tu reserva.");
  }

  /* ------------------------------------------------------------------------
     Dynamic Reservation Time Slots & Form Handling
     ------------------------------------------------------------------------ */
  function populateTimeSlots(dateValue) {
    if (!els.resTime || !dateValue) return;
    const bogota = getBogotaNow();
    const chosenDate = new Date(`${dateValue}T12:00:00`);
    const dayIdx = chosenDate.getDay();
    const schedule = DATA.schedule[dayIdx];

    const openMin = toMinutes(schedule.open);
    // Last reservation slot 45 minutes before closing
    const lastSlotMin = toMinutes(schedule.close) - 45;
    const isToday = dateValue === bogota.dateStr;

    const slots = [];
    for (let m = openMin; m <= lastSlotMin; m += 30) {
      if (isToday && m <= bogota.minutesNow + 30) continue;
      const hh = String(Math.floor(m / 60)).padStart(2, "0");
      const mm = String(m % 60).padStart(2, "0");
      const val = `${hh}:${mm}`;
      slots.push({ value: val, label: formatDisplayTime(val) });
    }

    if (slots.length === 0) {
      els.resTime.innerHTML = `<option value="">Sin disponibilidad hoy — elige otra fecha</option>`;
      return;
    }

    els.resTime.innerHTML = slots
      .map((s) => `<option value="${s.value}">${s.label}</option>`)
      .join("");
  }

  function initReservationDate() {
    if (!els.resDate) return;
    const bogota = getBogotaNow();
    els.resDate.min = bogota.dateStr;
    els.resDate.value = bogota.dateStr;
    populateTimeSlots(bogota.dateStr);
  }

  function setFieldError(inputEl, message) {
    const errEl = document.getElementById(`${inputEl.id}Error`);
    if (message) {
      inputEl.classList.add("is-invalid");
      if (errEl) errEl.textContent = message;
    } else {
      inputEl.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }
  }

  function buildReservationMessage(res) {
    const lines = [
      `Hola Nola (@nola.bga), quisiera confirmar mi reserva:`,
      `- Código: ${res.code}`,
      `- Nombre: ${res.name}`,
      `- Fecha: ${res.dateLabel}`,
      `- Hora: ${res.timeLabel}`,
      `- Personas: ${res.guests}`,
      `- Zona: ${res.zone}`,
      `- Teléfono: ${res.phone}`
    ];
    if (res.notes) {
      lines.push(`- Notas: ${res.notes}`);
    }
    return lines.join("\n");
  }

  function showTicket(res) {
    if (!els.ticketBox || !els.reserveForm) return;
    els.reserveForm.hidden = true;
    els.ticketBox.hidden = false;

    els.ticketCode.textContent = res.code;
    els.ticketDetails.innerHTML = `
      <div><dt>Titular</dt><dd>${res.name}</dd></div>
      <div><dt>Personas</dt><dd>${res.guests}</dd></div>
      <div><dt>Fecha</dt><dd>${res.dateLabel}</dd></div>
      <div><dt>Hora</dt><dd>${res.timeLabel}</dd></div>
      <div><dt>Ambiente</dt><dd>${res.zone}</dd></div>
      <div><dt>Contacto</dt><dd>${res.phone}</dd></div>
    `;

    const msg = buildReservationMessage(res);
    const waUrl = `https://wa.me/${DATA.business.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    els.btnWhatsappConfirm.href = waUrl;
    els.btnCopyReservation.onclick = () =>
      copyText(msg, "Detalles de reserva copiados para enviar por Instagram DM.");
  }

  function handleReservationSubmit(e) {
    e.preventDefault();

    let valid = true;
    const nameVal = els.resName.value.trim();
    const phoneVal = els.resPhone.value.trim();
    const dateVal = els.resDate.value;
    const timeVal = els.resTime.value;

    if (nameVal.length < 2) {
      setFieldError(els.resName, "Ingresa tu nombre completo.");
      valid = false;
    } else {
      setFieldError(els.resName, "");
    }

    if (phoneVal.replace(/\D/g, "").length < 7) {
      setFieldError(els.resPhone, "Ingresa un número de WhatsApp o teléfono válido.");
      valid = false;
    } else {
      setFieldError(els.resPhone, "");
    }

    if (!dateVal) {
      setFieldError(els.resDate, "Selecciona una fecha.");
      valid = false;
    } else {
      setFieldError(els.resDate, "");
    }

    if (!timeVal) {
      setFieldError(els.resTime, "Selecciona un horario disponible.");
      valid = false;
    } else {
      setFieldError(els.resTime, "");
    }

    if (!valid) return;

    const zoneInput = els.reserveForm.querySelector('input[name="zone"]:checked');
    const dateObj = new Date(`${dateVal}T12:00:00`);
    const dateLabel = new Intl.DateTimeFormat("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(dateObj);

    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const reservation = {
      code: `NOLA-${codeSuffix}`,
      name: nameVal,
      phone: phoneVal,
      date: dateVal,
      dateLabel: dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1),
      time: timeVal,
      timeLabel: formatDisplayTime(timeVal),
      guests: els.resGuests.value,
      zone: zoneInput ? zoneInput.value : "Salón Principal",
      notes: els.resNotes.value.trim()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage quota errors
    }

    showTicket(reservation);
    showToast("Solicitud de reserva generada. Confírmala por WhatsApp o DM.");
  }

  function restoreSavedReservation() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      const bogota = getBogotaNow();
      if (saved && saved.date >= bogota.dateStr) {
        showTicket(saved);
      }
    } catch {
      // Ignore malformed storage
    }
  }

  /* ------------------------------------------------------------------------
     Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener("scroll", () => {
      if (els.header) {
        els.header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    });

    if (els.navToggle && els.mobileDrawer) {
      els.navToggle.addEventListener("click", () => {
        const isOpen = els.mobileDrawer.classList.toggle("is-open");
        els.navToggle.setAttribute("aria-expanded", String(isOpen));
      });

      els.mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          els.mobileDrawer.classList.remove("is-open");
          els.navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    if (els.menuTabs) {
      els.menuTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.activeCategory = btn.dataset.category;
        renderMenuTabs();
        renderMenuItems();
      });
    }

    if (els.menuSearch) {
      els.menuSearch.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderMenuItems();
      });
    }

    if (els.menuGrid) {
      els.menuGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-preselect]");
        if (!btn) return;
        const id = btn.dataset.preselect;
        if (state.selectedDishIds.has(id)) {
          state.selectedDishIds.delete(id);
        } else {
          state.selectedDishIds.add(id);
        }
        renderMenuItems();
        updatePreselectBar();
      });
    }

    if (els.btnApplyPreselect) {
      els.btnApplyPreselect.addEventListener("click", applyPreselectionToReservation);
    }

    if (els.btnClearPreselect) {
      els.btnClearPreselect.addEventListener("click", () => {
        state.selectedDishIds.clear();
        renderMenuItems();
        updatePreselectBar();
      });
    }

    if (els.resDate) {
      els.resDate.addEventListener("change", (e) => {
        populateTimeSlots(e.target.value);
      });
    }

    if (els.reserveForm) {
      els.reserveForm.addEventListener("submit", handleReservationSubmit);
    }

    if (els.btnNewReservation) {
      els.btnNewReservation.addEventListener("click", () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // Ignore
        }
        els.ticketBox.hidden = true;
        els.reserveForm.hidden = false;
        els.reserveForm.reset();
        initReservationDate();
      });
    }

    if (els.btnCopyAddress) {
      els.btnCopyAddress.addEventListener("click", () => {
        copyText(DATA.business.address, "Dirección copiada al portapapeles.");
      });
    }
  }

  function init() {
    renderStatusAndSchedule();
    renderMenuTabs();
    renderMenuItems();
    initReservationDate();
    restoreSavedReservation();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
