const knowledgeMap = {
  P2P: {
    WIRE: {
      EMEA: ["Invoice Reception", "Dispute Management", "German VAT"],
      APAC: ["Cut Over", "Ticketing"],
      Americas: ["Invoice Reception", "Dispute Management"],
    },
    GVCC: {
      EMEA: ["Ticketing", "German VAT"],
      APAC: ["Cut Over"],
      Americas: ["Invoice Reception"],
    },
  },
  O2C: {
    Billing: {
      EMEA: ["e-Billing", "Invoicing", "Direct Debit"],
      APAC: ["Payment Terms", "Prepay Collections"],
      Americas: ["Merchant Refunds", "Cash Application"],
    },
    "Cash Application": {
      EMEA: ["Cash Application", "Direct Debit"],
      APAC: ["Payment Terms"],
      Americas: ["Cash Application"],
    },
    PrePay: {
      EMEA: ["Prepay Collections"],
      APAC: ["Prepay Collections"],
      Americas: ["Prepay Collections"],
    },
    Merchant: {
      EMEA: ["Merchant Refunds"],
      APAC: ["Merchant Refunds"],
      Americas: ["Merchant Refunds"],
    },
  },
  R2R: {
    Close: {
      Global: [],
    },
    Compliance: {
      Global: [],
    },
  },
};

const acronymGlossary = {
  dpm: "Document Process Manual",
  km: "Knowledge Management",
  vat: "Value Added Tax",
  p2p: "Procure-to-Pay",
  o2c: "Order-to-Cash",
  r2r: "Record-to-Report",
};

const dpmRows = [
  {
    id: 1,
    tower: "P2P",
    category: "WIRE",
    region: "EMEA",
    subcategory: "German VAT",
    originalDpm: "P2P_WIRE_EMEA_GermanVAT_v1.pdf",
    latestDpm: "P2P_WIRE_EMEA_GermanVAT_v2.pdf",
    updateStatus: "In Progress",
    ingestionStatus: "Exception",
    lastUpdatedOn: "2026-03-24",
    lastUpdatedBy: "smita.r",
    enabled: true,
    history: [
      {
        originalDpm: "P2P_WIRE_EMEA_GermanVAT_v1.pdf",
        latestDpm: "P2P_WIRE_EMEA_GermanVAT_v1.pdf",
        lastUpdatedOn: "2026-02-14",
        lastUpdatedBy: "smita.r",
      },
      {
        originalDpm: "P2P_WIRE_EMEA_GermanVAT_v1.pdf",
        latestDpm: "P2P_WIRE_EMEA_GermanVAT_v2.pdf",
        lastUpdatedOn: "2026-03-24",
        lastUpdatedBy: "smita.r",
      },
    ],
  },
  {
    id: 2,
    tower: "O2C",
    category: "Billing",
    region: "EMEA",
    subcategory: "e-Billing",
    originalDpm: "O2C_Billing_EMEA_eBilling_v3.pdf",
    latestDpm: "O2C_Billing_EMEA_eBilling_v3.pdf",
    updateStatus: "No",
    ingestionStatus: "Completed",
    lastUpdatedOn: "2026-03-18",
    lastUpdatedBy: "oliver.k",
    enabled: true,
    history: [
      {
        originalDpm: "O2C_Billing_EMEA_eBilling_v2.pdf",
        latestDpm: "O2C_Billing_EMEA_eBilling_v3.pdf",
        lastUpdatedOn: "2026-03-18",
        lastUpdatedBy: "oliver.k",
      },
    ],
  },
  {
    id: 3,
    tower: "R2R",
    category: "Close",
    region: "Global",
    subcategory: "",
    originalDpm: "R2R_Close_Global_v1.pdf",
    latestDpm: "R2R_Close_Global_v1.pdf",
    updateStatus: "No",
    ingestionStatus: "N/A",
    lastUpdatedOn: "2026-03-10",
    lastUpdatedBy: "maya.s",
    enabled: false,
    history: [
      {
        originalDpm: "R2R_Close_Global_v1.pdf",
        latestDpm: "R2R_Close_Global_v1.pdf",
        lastUpdatedOn: "2026-03-10",
        lastUpdatedBy: "maya.s",
      },
    ],
  },
];

const feedbackRows = [
  {
    date: "2026-03-25",
    tower: "P2P",
    category: "WIRE",
    region: "EMEA",
    subcategory: "German VAT",
    query: "Explain the tax review checkpoints for German VAT invoice exceptions.",
    status: "Awaiting feedback",
    owner: "smita.r",
  },
  {
    date: "2026-03-24",
    tower: "R2R",
    category: "Close",
    region: "Global",
    subcategory: "N/A",
    query: "Which close tasks stay outside the monthly journal workflow?",
    status: "Reviewed",
    owner: "maya.s",
  },
];

const sessionState = {
  invalidPromptUsed: false,
  lastRephrasedQuery: "",
  currentUploadRowId: null,
  historyRowId: null,
};

const els = {
  viewTitle: document.getElementById("view-title"),
  roleSelect: document.getElementById("role-select"),
  navLinks: [...document.querySelectorAll(".nav-link")],
  views: {
    chat: document.getElementById("view-chat"),
    dpm: document.getElementById("view-dpm"),
    feedback: document.getElementById("view-feedback"),
  },
  towerSelect: document.getElementById("tower-select"),
  categorySelect: document.getElementById("category-select"),
  regionSelect: document.getElementById("region-select"),
  subcategorySelect: document.getElementById("subcategory-select"),
  queryInput: document.getElementById("query-input"),
  askButton: document.getElementById("ask-button"),
  resetChatButton: document.getElementById("reset-chat-button"),
  chatBanner: document.getElementById("chat-banner"),
  chatResponse: document.getElementById("chat-response"),
  recommendations: document.getElementById("recommendations"),
  tableTowerFilter: document.getElementById("table-tower-filter"),
  dpmTableBody: document.getElementById("dpm-table-body"),
  feedbackTableBody: document.getElementById("feedback-table-body"),
  addDpmButton: document.getElementById("add-dpm-button"),
  addDpmModal: document.getElementById("add-dpm-modal"),
  modalTower: document.getElementById("modal-tower"),
  modalCategory: document.getElementById("modal-category"),
  modalRegion: document.getElementById("modal-region"),
  modalSubcategory: document.getElementById("modal-subcategory"),
  addDpmForm: document.getElementById("add-dpm-form"),
  uploadModal: document.getElementById("upload-modal"),
  uploadForm: document.getElementById("upload-form"),
  uploadSections: document.getElementById("upload-sections"),
  uploadSubsections: document.getElementById("upload-subsections"),
  uploadPage: document.getElementById("upload-page"),
  uploadFile: document.getElementById("upload-file"),
  historyModal: document.getElementById("history-modal"),
  historyTableBody: document.getElementById("history-table-body"),
};

function unique(items) {
  return [...new Set(items)];
}

function optionMarkup(value, label = value) {
  return `<option value="${value}">${label}</option>`;
}

function populateSelect(select, values, placeholder) {
  select.innerHTML = [
    optionMarkup("", placeholder),
    ...values.map((value) => optionMarkup(value)),
  ].join("");
}

function getTowers() {
  return Object.keys(knowledgeMap);
}

function getCategories(tower) {
  return tower ? Object.keys(knowledgeMap[tower] || {}) : [];
}

function getRegions(tower, category) {
  return tower && category ? Object.keys(knowledgeMap[tower]?.[category] || {}) : [];
}

function getSubcategories(tower, category, region) {
  return tower && category && region
    ? knowledgeMap[tower]?.[category]?.[region] || []
    : [];
}

function initializeHierarchy() {
  const towers = getTowers();
  populateSelect(els.towerSelect, towers, "Select tower");
  populateSelect(els.tableTowerFilter, ["All", ...towers], "Filter by tower");
  populateSelect(els.modalTower, towers, "Select tower");
  els.tableTowerFilter.value = "All";
}

function updatePrimaryFlow() {
  const tower = els.towerSelect.value;
  populateSelect(els.categorySelect, getCategories(tower), "Select category");
  populateSelect(els.regionSelect, [], "Select region");
  populateSelect(els.subcategorySelect, [], tower === "R2R" ? "Not required for R2R" : "Select sub-category");
}

function updateCategoryStep() {
  const tower = els.towerSelect.value;
  const category = els.categorySelect.value;
  populateSelect(els.regionSelect, getRegions(tower, category), "Select region");
  populateSelect(els.subcategorySelect, [], tower === "R2R" ? "Not required for R2R" : "Select sub-category");
}

function updateRegionStep() {
  const tower = els.towerSelect.value;
  const category = els.categorySelect.value;
  const region = els.regionSelect.value;
  const subcategories = getSubcategories(tower, category, region);
  populateSelect(
    els.subcategorySelect,
    subcategories,
    tower === "R2R" ? "Not required for R2R" : "Select sub-category"
  );
  els.subcategorySelect.disabled = tower === "R2R";
}

function updateModalFlow() {
  const tower = els.modalTower.value;
  populateSelect(els.modalCategory, getCategories(tower), "Select category");
  populateSelect(els.modalRegion, [], "Select region");
  populateSelect(els.modalSubcategory, [], tower === "R2R" ? "Disabled for R2R" : "Select sub-category");
  els.modalSubcategory.disabled = tower === "R2R";
}

function updateModalCategoryStep() {
  const tower = els.modalTower.value;
  const category = els.modalCategory.value;
  populateSelect(els.modalRegion, getRegions(tower, category), "Select region");
  populateSelect(els.modalSubcategory, [], tower === "R2R" ? "Disabled for R2R" : "Select sub-category");
  els.modalSubcategory.disabled = tower === "R2R";
}

function updateModalRegionStep() {
  const tower = els.modalTower.value;
  const category = els.modalCategory.value;
  const region = els.modalRegion.value;
  populateSelect(
    els.modalSubcategory,
    getSubcategories(tower, category, region),
    tower === "R2R" ? "Disabled for R2R" : "Select sub-category"
  );
  els.modalSubcategory.disabled = tower === "R2R";
}

function setActiveView(view) {
  els.navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.view === view));
  Object.entries(els.views).forEach(([key, node]) => {
    node.classList.toggle("is-active", key === view);
  });
  els.viewTitle.textContent =
    view === "chat" ? "Chat Portal" : view === "dpm" ? "DPM Management" : "SME Feedback";
}

function applyRolePermissions() {
  const role = els.roleSelect.value;
  const isAgent = role === "agent";
  els.navLinks.forEach((link) => {
    const restricted = isAgent && link.dataset.view !== "chat";
    link.disabled = restricted;
    link.title = restricted ? "Agents can only access the Chat Portal." : "";
  });
  if (isAgent && !els.views.chat.classList.contains("is-active")) {
    setActiveView("chat");
  }
}

function bannerForTopic() {
  const query = els.queryInput.value.toLowerCase();
  const row = dpmRows.find(
    (entry) =>
      entry.updateStatus === "In Progress" &&
      entry.enabled &&
      [entry.tower, entry.category, entry.region, entry.subcategory]
        .filter(Boolean)
        .some((value) => query.includes(value.toLowerCase()))
  );
  if (!row) {
    els.chatBanner.classList.add("hidden");
    els.chatBanner.textContent = "";
    return;
  }

  els.chatBanner.textContent =
    "There is a recent update in the process step, please refer to the DPM Update Log.";
  els.chatBanner.classList.remove("hidden");
}

function renderResponse(title, body) {
  els.chatResponse.innerHTML = `
    <h4 class="response-title">${title}</h4>
    <p class="response-body">${body}</p>
  `;
}

function clearRecommendations() {
  els.recommendations.innerHTML = "";
  els.recommendations.classList.add("hidden");
}

function renderRecommendations(config) {
  els.recommendations.classList.remove("hidden");
  els.recommendations.innerHTML = "";

  if (config.type === "invalid") {
    const card = document.createElement("div");
    card.className = "recommendation-card";
    card.innerHTML = `
      <h4>Valid combinations</h4>
      <div class="pill-row">
        ${config.options
          .map(
            (option) =>
              `<button class="option-pill" data-combo='${JSON.stringify(option)}'>${option.category} / ${option.region} / ${option.subcategory || "N/A"}</button>`
          )
          .join("")}
      </div>
    `;
    els.recommendations.appendChild(card);
  }

  if (config.type === "disambiguation") {
    const card = document.createElement("div");
    card.className = "recommendation-card";
    card.innerHTML = `
      <h4>Similar knowledge paths</h4>
      <div class="pill-row">
        ${config.layer1.map((item) => `<button class="option-pill">${item}</button>`).join("")}
        <button class="link-button" id="show-more-recommendations">More</button>
      </div>
    `;
    els.recommendations.appendChild(card);

    const moreButton = card.querySelector("#show-more-recommendations");
    moreButton.addEventListener("click", () => {
      moreButton.remove();
      const secondRow = document.createElement("div");
      secondRow.className = "pill-row";
      secondRow.innerHTML = config.layer2
        .map((item) => `<button class="option-pill">${item}</button>`)
        .join("");
      card.appendChild(secondRow);
    });
  }
}

function resolveAcronyms(query) {
  const expanded = Object.entries(acronymGlossary)
    .filter(([key]) => new RegExp(`\\b${key}\\b`, "i").test(query))
    .map(([key, value]) => `${key.toUpperCase()} = ${value}`);

  return expanded.length ? ` Glossary match: ${expanded.join(", ")}.` : "";
}

function isWeakQuery(query) {
  const trimmed = query.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  return wordCount <= 1 || trimmed.length < 12;
}

function isValidCombination(tower, category, region, subcategory) {
  const regions = knowledgeMap[tower]?.[category];
  if (!regions) return false;
  const subcategories = regions[region];
  if (!subcategories) return false;
  return tower === "R2R" ? true : subcategories.includes(subcategory);
}

function getValidSuggestions(tower) {
  return dpmRows
    .filter((row) => row.tower === tower && row.enabled)
    .slice(0, 4)
    .map((row) => ({
      category: row.category,
      region: row.region,
      subcategory: row.subcategory,
    }));
}

function submitQuery() {
  const tower = els.towerSelect.value;
  const category = els.categorySelect.value;
  const region = els.regionSelect.value;
  const subcategory = els.subcategorySelect.value;
  const query = els.queryInput.value.trim();

  bannerForTopic();
  clearRecommendations();

  if (!tower || !category || !region || (!subcategory && tower !== "R2R")) {
    renderResponse("Selection required", "Complete the full process path before submitting a query.");
    return;
  }

  if (isWeakQuery(query)) {
    renderResponse("Please rephrase the query.", "Use the active input field to add enough business context and submit again.");
    sessionState.lastRephrasedQuery = "";
    return;
  }

  if (!isValidCombination(tower, category, region, subcategory)) {
    if (sessionState.invalidPromptUsed) {
      renderResponse(
        "Standard error",
        'Not able to find an answer to your query. Kindly check with an SME for more information.'
      );
      return;
    }

    sessionState.invalidPromptUsed = true;
    renderResponse(
      "Selection mismatch detected",
      "The selected category, region, and sub-category do not align. Choose one of the valid combinations below."
    );
    renderRecommendations({ type: "invalid", options: getValidSuggestions(tower) });
    return;
  }

  sessionState.lastRephrasedQuery = query;

  if (/how|which|steps|process|exception|invoice|billing|refund|vat|ticket/i.test(query)) {
    renderResponse(
      "Answer preview",
      `Knowra would return the matched process guidance for ${tower} / ${category} / ${region}${subcategory ? ` / ${subcategory}` : ""}. The response emphasizes the latest enabled DPM content, flags ongoing document updates, and preserves SME escalation when confidence is low.${resolveAcronyms(query)}`
    );
  } else {
    renderResponse(
      "Related guidance",
      `The query appears broad, so the interface is surfacing the closest intent clusters for ${category}. Choose a recommendation to narrow the process path.${resolveAcronyms(query)}`
    );
    renderRecommendations({
      type: "disambiguation",
      layer1: [
        `${category} exception handling`,
        `${region} operating model`,
        `${subcategory || category} step ownership`,
      ],
      layer2: [
        `${tower} controls overview`,
        `${category} documentation updates`,
        `${region} escalation rules`,
      ],
    });
  }

  maybeRecordFeedback(tower, category, region, subcategory, query);
}

function maybeRecordFeedback(tower, category, region, subcategory, query) {
  const recordedQuery = sessionState.lastRephrasedQuery || query;
  feedbackRows.unshift({
    date: new Date().toISOString().slice(0, 10),
    tower,
    category,
    region,
    subcategory: tower === "R2R" ? "N/A" : subcategory,
    query: recordedQuery,
    status: "Awaiting feedback",
    owner: "queue.unassigned",
  });
  renderFeedbackTable();
}

function statusClass(status) {
  if (status === "Completed") return "status-completed";
  if (status === "In Progress") return "status-progress";
  if (status === "Exception") return "status-exception";
  return "status-na";
}

function renderDpmTable() {
  const filterValue = els.tableTowerFilter.value;
  const rows = dpmRows.filter((row) => filterValue === "All" || row.tower === filterValue);

  els.dpmTableBody.innerHTML = rows
    .map((row) => {
      const uploadEnabled = row.updateStatus === "In Progress" && row.enabled;
      return `
        <tr>
          <td>${row.tower}</td>
          <td>${row.originalDpm}</td>
          <td>${row.latestDpm}</td>
          <td>
            <select class="inline-select" data-update-id="${row.id}">
              ${["No", "In Progress"]
                .map(
                  (value) =>
                    `<option value="${value}" ${value === row.updateStatus ? "selected" : ""}>${value}</option>`
                )
                .join("")}
            </select>
          </td>
          <td>
            <button class="button button-secondary" data-upload-id="${row.id}" ${uploadEnabled ? "" : "disabled"}>
              Upload
            </button>
          </td>
          <td>
            <div class="support-row">
              <span class="status-badge ${statusClass(row.ingestionStatus)}">${row.ingestionStatus}</span>
              ${
                row.ingestionStatus === "Exception"
                  ? `<span class="support-copy">Manual refresh available for support.</span>
                     <div class="pill-row">
                       <button class="link-button" data-refresh-id="${row.id}">Refresh</button>
                       <button class="link-button" data-reingest-id="${row.id}">Re-ingest</button>
                     </div>`
                  : ""
              }
            </div>
          </td>
          <td>${row.lastUpdatedOn}</td>
          <td>${row.lastUpdatedBy}</td>
          <td><button class="link-button" data-history-id="${row.id}">View history</button></td>
          <td>
            <button class="toggle-button" data-enabled="${row.enabled}" data-toggle-id="${row.id}">
              ${row.enabled ? "Enabled" : "Disabled"}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderFeedbackTable() {
  els.feedbackTableBody.innerHTML = feedbackRows
    .map(
      (row) => `
        <tr>
          <td>${row.date}</td>
          <td>${row.tower}</td>
          <td>${row.category}</td>
          <td>${row.region}</td>
          <td>${row.subcategory}</td>
          <td>${row.query}</td>
          <td>${row.status}</td>
          <td>${row.owner}</td>
        </tr>
      `
    )
    .join("");
}

function openAddDpmModal() {
  els.addDpmForm.reset();
  updateModalFlow();
  els.addDpmModal.showModal();
}

function openUploadModal(rowId) {
  sessionState.currentUploadRowId = Number(rowId);
  els.uploadForm.reset();
  els.uploadModal.showModal();
}

function openHistoryModal(rowId) {
  const row = dpmRows.find((entry) => entry.id === Number(rowId));
  if (!row) return;
  els.historyTableBody.innerHTML = row.history
    .map(
      (entry) => `
        <tr>
          <td>${entry.originalDpm}</td>
          <td>${entry.latestDpm}</td>
          <td>${entry.lastUpdatedOn}</td>
          <td>${entry.lastUpdatedBy}</td>
        </tr>
      `
    )
    .join("");
  els.historyModal.showModal();
}

function handleAddDpm(event) {
  event.preventDefault();
  const tower = els.modalTower.value;
  const category = els.modalCategory.value;
  const region = els.modalRegion.value;
  const subcategory = els.modalSubcategory.value;

  if (!tower || !category || !region || (tower !== "R2R" && !subcategory)) {
    return;
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const newRow = {
    id: Date.now(),
    tower,
    category,
    region,
    subcategory,
    originalDpm: `${tower}_${category}_${region}_${subcategory || "base"}_v1.pdf`.replace(/\s+/g, ""),
    latestDpm: `${tower}_${category}_${region}_${subcategory || "base"}_v1.pdf`.replace(/\s+/g, ""),
    updateStatus: "No",
    ingestionStatus: "N/A",
    lastUpdatedOn: stamp,
    lastUpdatedBy: "current.sme",
    enabled: true,
    history: [],
  };
  dpmRows.unshift(newRow);
  renderDpmTable();
  els.addDpmModal.close();
}

function handleUpload(event) {
  event.preventDefault();
  if (!els.uploadSections.value || !els.uploadSubsections.value || !els.uploadPage.value || !els.uploadFile.files.length) {
    return;
  }

  const row = dpmRows.find((entry) => entry.id === sessionState.currentUploadRowId);
  if (!row) return;

  row.ingestionStatus = "In Progress";
  row.latestDpm = els.uploadFile.files[0].name;
  row.history.push({
    originalDpm: row.originalDpm,
    latestDpm: row.latestDpm,
    lastUpdatedOn: new Date().toISOString().slice(0, 10),
    lastUpdatedBy: "current.sme",
  });
  renderDpmTable();
  els.uploadModal.close();

  window.setTimeout(() => {
    row.ingestionStatus = row.subcategory === "German VAT" ? "Exception" : "Completed";
    if (row.ingestionStatus === "Completed") {
      row.updateStatus = "No";
      row.lastUpdatedOn = new Date().toISOString().slice(0, 10);
      row.lastUpdatedBy = "current.sme";
      row.originalDpm = row.latestDpm;
    }
    renderDpmTable();
  }, 1200);
}

function toggleRowEnabled(rowId) {
  const row = dpmRows.find((entry) => entry.id === Number(rowId));
  if (!row) return;
  row.enabled = !row.enabled;
  renderDpmTable();
}

function updateRowStatus(rowId, value) {
  const row = dpmRows.find((entry) => entry.id === Number(rowId));
  if (!row) return;
  row.updateStatus = value;
  if (value === "In Progress" && row.ingestionStatus === "N/A") {
    row.ingestionStatus = "In Progress";
  }
  renderDpmTable();
}

function refreshException(rowId) {
  const row = dpmRows.find((entry) => entry.id === Number(rowId));
  if (!row) return;
  row.ingestionStatus = "In Progress";
  renderDpmTable();
  window.setTimeout(() => {
    row.ingestionStatus = "Completed";
    row.updateStatus = "No";
    row.lastUpdatedOn = new Date().toISOString().slice(0, 10);
    row.lastUpdatedBy = "support.user";
    renderDpmTable();
  }, 1000);
}

function handleRecommendationClick(event) {
  const button = event.target.closest("[data-combo]");
  if (!button) return;
  const combo = JSON.parse(button.dataset.combo);
  els.categorySelect.value = combo.category;
  updateCategoryStep();
  els.regionSelect.value = combo.region;
  updateRegionStep();
  els.subcategorySelect.value = combo.subcategory || "";
  renderResponse("Combination updated", "A valid process path has been applied. Submit the query again.");
  clearRecommendations();
}

function bindEvents() {
  els.navLinks.forEach((link) =>
    link.addEventListener("click", () => {
      if (!link.disabled) setActiveView(link.dataset.view);
    })
  );

  els.roleSelect.addEventListener("change", applyRolePermissions);

  els.towerSelect.addEventListener("change", updatePrimaryFlow);
  els.categorySelect.addEventListener("change", updateCategoryStep);
  els.regionSelect.addEventListener("change", updateRegionStep);
  els.askButton.addEventListener("click", submitQuery);
  els.resetChatButton.addEventListener("click", () => {
    sessionState.invalidPromptUsed = false;
    sessionState.lastRephrasedQuery = "";
    els.queryInput.value = "";
    clearRecommendations();
    els.chatBanner.classList.add("hidden");
    renderResponse("Session reset", "The invalid-selection counter has been cleared for this session.");
  });
  els.queryInput.addEventListener("input", bannerForTopic);
  els.recommendations.addEventListener("click", handleRecommendationClick);

  els.tableTowerFilter.addEventListener("change", renderDpmTable);

  els.addDpmButton.addEventListener("click", openAddDpmModal);
  els.modalTower.addEventListener("change", updateModalFlow);
  els.modalCategory.addEventListener("change", updateModalCategoryStep);
  els.modalRegion.addEventListener("change", updateModalRegionStep);
  els.addDpmForm.addEventListener("submit", handleAddDpm);
  els.uploadForm.addEventListener("submit", handleUpload);

  els.dpmTableBody.addEventListener("click", (event) => {
    const uploadButton = event.target.closest("[data-upload-id]");
    const historyButton = event.target.closest("[data-history-id]");
    const toggleButton = event.target.closest("[data-toggle-id]");
    const refreshButton = event.target.closest("[data-refresh-id]");
    const reingestButton = event.target.closest("[data-reingest-id]");

    if (uploadButton) openUploadModal(uploadButton.dataset.uploadId);
    if (historyButton) openHistoryModal(historyButton.dataset.historyId);
    if (toggleButton) toggleRowEnabled(toggleButton.dataset.toggleId);
    if (refreshButton) refreshException(refreshButton.dataset.refreshId);
    if (reingestButton) refreshException(reingestButton.dataset.reingestId);
  });

  els.dpmTableBody.addEventListener("change", (event) => {
    const select = event.target.closest("[data-update-id]");
    if (select) updateRowStatus(select.dataset.updateId, select.value);
  });
}

function init() {
  initializeHierarchy();
  updatePrimaryFlow();
  updateModalFlow();
  applyRolePermissions();
  renderDpmTable();
  renderFeedbackTable();
  renderResponse("Ready for query", "Use the guided hierarchy, enter a contextual question, and the workspace will model the required response states.");
  bindEvents();
}

init();
