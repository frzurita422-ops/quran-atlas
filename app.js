// The Qur'an Atlas — Interactive Zoomable Constellation & Full-Tree Engine

(function () {
  "use strict";

  const DATA = window.QURAN_ATLAS_DATA;
  if (!DATA) {
    console.error("QURAN_ATLAS_DATA not found.");
    return;
  }

  // =========================================================================
  // 1. Index the Tree for Fast Lookup, Parent Pointers & Depth
  // =========================================================================
  const nodeMap = new Map();
  const parentMap = new Map();
  const depthMap = new Map();
  const allNodes = [];

  function indexTree(node, parent = null, depth = 0) {
    nodeMap.set(node.id, node);
    if (parent) parentMap.set(node.id, parent);
    depthMap.set(node.id, depth);
    allNodes.push(node);
    if (Array.isArray(node.children)) {
      node.children.forEach((child) => indexTree(child, node, depth + 1));
    }
  }
  indexTree(DATA);

  function countDescendants(node) {
    if (!node.children || !node.children.length) return 0;
    return node.children.reduce((acc, c) => acc + 1 + countDescendants(c), 0);
  }

  function getPathToNode(nodeId) {
    const path = [];
    let curr = nodeMap.get(nodeId);
    while (curr) {
      path.unshift(curr);
      curr = parentMap.get(curr.id) || null;
    }
    return path;
  }

  // =========================================================================
  // 2. Persistent Local State (Explored, Bookmarks, Notes, Theme)
  // =========================================================================
  const STORAGE_KEY = "quran_atlas_state_v2";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      explored: ["root"],
      bookmarks: [],
      notes: {},
      theme: "parchment",
    };
  }

  const persisted = loadState();
  const exploredSet = new Set(persisted.explored || ["root"]);
  const bookmarkSet = new Set(persisted.bookmarks || []);
  const notesStore = persisted.notes || {};

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          explored: Array.from(exploredSet),
          bookmarks: Array.from(bookmarkSet),
          notes: notesStore,
          theme: document.documentElement.getAttribute("data-theme") || "parchment",
          inspectorCollapsed: isInspectorCollapsed,
        })
      );
    } catch (_) {}
  }

  // Apply saved theme
  document.documentElement.setAttribute("data-theme", persisted.theme || "parchment");

  // =========================================================================
  // 3. App Runtime State & Camera Transform
  // =========================================================================
  let currentId = "root";
  let viewMode = "constellation"; // "constellation" | "tree"
  let isTransitioning = false;

  const camera = {
    x: 0,
    y: 0,
    scale: 1,
    minScale: 0.25,
    maxScale: 2.2,
  };

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let camStartX = 0;
  let camStartY = 0;

  // Store node coordinates for current layout
  let currentPositions = new Map();

  // =========================================================================
  // 4. DOM Elements
  // =========================================================================
  const workspaceEl = document.querySelector(".workspace");
  const btnCollapseInspector = document.getElementById("btnCollapseInspector");
  const btnExpandInspector = document.getElementById("btnExpandInspector");
  const canvasStage = document.getElementById("canvasStage");
  const world = document.getElementById("world");
  const connectionsSvg = document.getElementById("connectionsSvg");
  const nodesLayer = document.getElementById("nodesLayer");

  const btnHome = document.getElementById("btnHome");
  const btnModeConstellation = document.getElementById("btnModeConstellation");
  const btnModeTree = document.getElementById("btnModeTree");
  const btnStepBack = document.getElementById("btnStepBack");
  const parentNameLabel = document.getElementById("parentNameLabel");
  const canvasHint = document.getElementById("canvasHint");

  const btnZoomIn = document.getElementById("btnZoomIn");
  const btnZoomOut = document.getElementById("btnZoomOut");
  const btnZoomReset = document.getElementById("btnZoomReset");
  const zoomLevelLabel = document.getElementById("zoomLevelLabel");

  const breadcrumbTrail = document.getElementById("breadcrumbTrail");
  const depthBadge = document.getElementById("depthBadge");
  const progressText = document.getElementById("progressText");
  const btnTheme = document.getElementById("btnTheme");

  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  // Inspector elements
  const inspectorScroll = document.getElementById("inspectorScroll");
  const insBadge = document.getElementById("insBadge");
  const insArabic = document.getElementById("insArabic");
  const insTitle = document.getElementById("insTitle");
  const insSubtitle = document.getElementById("insSubtitle");
  const insQuestion = document.getElementById("insQuestion");
  const insSummary = document.getElementById("insSummary");
  const insTakeaway = document.getElementById("insTakeaway");
  const deeperSection = document.getElementById("deeperSection");
  const deeperCount = document.getElementById("deeperCount");
  const deeperList = document.getElementById("deeperList");
  const insRefs = document.getElementById("insRefs");
  const studyNotes = document.getElementById("studyNotes");
  const notesStatus = document.getElementById("notesStatus");
  const btnBookmark = document.getElementById("btnBookmark");
  const bookmarkLabel = document.getElementById("bookmarkLabel");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2200);
  }

  // =========================================================================
  // 5. Camera Controls
  // =========================================================================
  function applyCamera(animate = false) {
    if (animate) {
      world.classList.add("animating");
    } else {
      world.classList.remove("animating");
    }
    world.style.transform = `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`;
    zoomLevelLabel.textContent = `${Math.round(camera.scale * 100)}%`;
  }

  function centerCameraOn(worldX, worldY, targetScale = 1, animate = true) {
    const rect = canvasStage.getBoundingClientRect();
    camera.scale = Math.max(camera.minScale, Math.min(camera.maxScale, targetScale));
    camera.x = rect.width / 2 - worldX * camera.scale;
    camera.y = rect.height / 2 - worldY * camera.scale;
    applyCamera(animate);
  }

  function zoomAtPoint(factor, clientX, clientY) {
    const rect = canvasStage.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const prevScale = camera.scale;
    const nextScale = Math.max(camera.minScale, Math.min(camera.maxScale, prevScale * factor));
    if (nextScale === prevScale) return;

    const worldX = (px - camera.x) / prevScale;
    const worldY = (py - camera.y) / prevScale;

    camera.scale = nextScale;
    camera.x = px - worldX * nextScale;
    camera.y = py - worldY * nextScale;
    applyCamera(false);
  }

  // =========================================================================
  // 6. Render Constellation (Dive-In View)
  // =========================================================================
  function renderConstellation(node) {
    connectionsSvg.innerHTML = "";
    nodesLayer.innerHTML = "";
    currentPositions.clear();

    const color = node.color || "#d4af63";
    const children = node.children || [];
    const count = children.length;

    // Halo ring around center
    const halo = document.createElement("div");
    halo.className = "center-halo";
    halo.style.left = "0px";
    halo.style.top = "0px";
    halo.style.borderColor = color;
    nodesLayer.appendChild(halo);

    // Center Node
    const centerEl = document.createElement("div");
    centerEl.className = "node-center";
    centerEl.style.left = "0px";
    centerEl.style.top = "0px";
    centerEl.style.setProperty("--node-color", color);
    centerEl.innerHTML = `
      <span class="node-center-badge">${escapeHtml(node.badge || "Concept")}</span>
      ${node.arabic ? `<div class="node-center-arabic">${escapeHtml(node.arabic)}</div>` : ""}
      <h2 class="node-center-title">${escapeHtml(node.title)}</h2>
      <p class="node-center-sub">${escapeHtml(node.subtitle || "")}</p>
    `;
    nodesLayer.appendChild(centerEl);
    currentPositions.set(node.id, { x: 0, y: 0 });

    if (count === 0) {
      // Deepest layer message orbiting beneath
      const leafNote = document.createElement("div");
      leafNote.className = "leaf-orbit-note";
      leafNote.style.left = "0px";
      leafNote.style.top = "215px";
      leafNote.innerHTML = `
        <strong>✦ Deepest Layer Reached</strong>
        Use the <em>Investigate Further</em> chips on the right to research this concept on your own, or zoom back out to explore another branch.
      `;
      nodesLayer.appendChild(leafNote);
      fitConstellationToStage(260, 260);
      return;
    }

    // Calculate balanced elliptical orbit radii so cards never overlap
    let rx = 340;
    let ry = 235;
    if (count === 1) {
      rx = 320;
      ry = 0;
    } else if (count === 2) {
      rx = 330;
      ry = 110;
    } else if (count === 3) {
      rx = 330;
      ry = 225;
    } else if (count === 4) {
      rx = 355;
      ry = 240;
    } else if (count >= 5) {
      rx = 395;
      ry = 278;
    }

    const startAngle = count === 2 ? -Math.PI : -Math.PI / 2;

    children.forEach((child, idx) => {
      const angle =
        count === 1
          ? 0
          : count === 2
          ? idx === 0
            ? Math.PI
            : 0
          : startAngle + (idx * 2 * Math.PI) / count;

      const cx = Math.cos(angle) * rx;
      const cy = Math.sin(angle) * ry;
      currentPositions.set(child.id, { x: cx, y: cy });

      const childColor = child.color || color;

      // Curved SVG path from center (0,0) to child (cx, cy)
      const midX = cx * 0.5 - cy * 0.1;
      const midY = cy * 0.5 + cx * 0.1;
      const d = `M 0 0 Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)}`;

      const basePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      basePath.setAttribute("d", d);
      basePath.setAttribute("class", "conn-line");
      basePath.setAttribute("stroke", childColor);
      basePath.setAttribute("stroke-width", "2");
      basePath.setAttribute("stroke-opacity", "0.35");
      connectionsSvg.appendChild(basePath);

      const flowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      flowPath.setAttribute("d", d);
      flowPath.setAttribute("class", "conn-flow");
      flowPath.setAttribute("stroke", childColor);
      flowPath.setAttribute("stroke-width", "2.2");
      connectionsSvg.appendChild(flowPath);

      // Orbiting child card
      const deeperTotal = countDescendants(child);
      const isExplored = exploredSet.has(child.id);
      const isSaved = bookmarkSet.has(child.id);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "node-orbit";
      card.style.left = `${cx}px`;
      card.style.top = `${cy}px`;
      card.style.animationDelay = `${idx * 45}ms`;
      card.style.setProperty("--node-color", childColor);

      const footerLeft =
        child.children && child.children.length > 0
          ? `${child.children.length} sub-branch${child.children.length > 1 ? "es" : ""} (${deeperTotal} inside)`
          : "Deepest insight ✦";

      card.innerHTML = `
        <div class="node-orbit-top">
          <span class="node-orbit-badge">${escapeHtml(child.badge || "Explore")}</span>
          <span class="node-status-icons">
            ${isSaved ? '<span title="Bookmarked">★</span>' : ""}
            ${isExplored ? '<span class="explored-check" title="Explored">✓</span>' : ""}
          </span>
        </div>
        <div class="node-orbit-title">${escapeHtml(child.title)}</div>
        <div class="node-orbit-question">“${escapeHtml(child.question)}”</div>
        <div class="node-orbit-footer">
          <span>${footerLeft}</span>
          <span>Dive in →</span>
        </div>
      `;

      card.addEventListener("click", (e) => {
        e.stopPropagation();
        diveIntoNode(child.id, cx, cy);
      });

      nodesLayer.appendChild(card);
    });

    fitConstellationToStage(rx + 150, ry + 135);
  }

  function fitConstellationToStage(halfW, halfH) {
    const rect = canvasStage.getBoundingClientRect();
    const padX = 56;
    const padY = 82;
    const availW = Math.max(320, rect.width - padX * 2);
    const availH = Math.max(280, rect.height - padY * 2);
    const scaleX = availW / (halfW * 2);
    const scaleY = availH / (halfH * 2);
    const idealScale = Math.min(1.02, Math.max(0.55, Math.min(scaleX, scaleY)));
    centerCameraOn(0, 10, idealScale, true);
  }

  // Smooth zoom-in dive transition
  function diveIntoNode(targetId, fromX, fromY) {
    if (isTransitioning) return;
    isTransitioning = true;

    // Zoom camera smoothly toward the clicked child first
    centerCameraOn(fromX, fromY, Math.min(camera.scale * 1.45, 1.8), true);

    setTimeout(() => {
      isTransitioning = false;
      selectNode(targetId, true);
    }, 240);
  }

  // =========================================================================
  // 7. Render Full Atlas Tree (Bird's-Eye Interactive Map)
  // =========================================================================
  function renderFullTree() {
    connectionsSvg.innerHTML = "";
    nodesLayer.innerHTML = "";
    currentPositions.clear();

    const COL_WIDTH = 310;
    const LEAF_GAP = 118;
    let nextLeafY = 0;

    function layoutTree(node, depth = 0) {
      const x = depth * COL_WIDTH;
      if (!node.children || node.children.length === 0) {
        const y = nextLeafY;
        nextLeafY += LEAF_GAP;
        currentPositions.set(node.id, { x, y });
        return y;
      }
      const childYs = node.children.map((c) => layoutTree(c, depth + 1));
      const y = (childYs[0] + childYs[childYs.length - 1]) / 2;
      currentPositions.set(node.id, { x, y });
      return y;
    }

    layoutTree(DATA, 0);

    const activePathIds = new Set(getPathToNode(currentId).map((n) => n.id));

    // Draw edges first
    allNodes.forEach((node) => {
      if (!node.children) return;
      const pPos = currentPositions.get(node.id);
      node.children.forEach((child) => {
        const cPos = currentPositions.get(child.id);
        const startX = pPos.x + 248;
        const startY = pPos.y;
        const endX = cPos.x;
        const endY = cPos.y;
        const midX = (startX + endX) / 2;
        const d = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

        const onPath = activePathIds.has(node.id) && activePathIds.has(child.id);
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("class", "conn-line");
        path.setAttribute("stroke", child.color || "#d4af63");
        path.setAttribute("stroke-width", onPath ? "2.8" : "1.5");
        path.setAttribute("stroke-opacity", onPath ? "0.95" : "0.28");
        connectionsSvg.appendChild(path);
      });
    });

    // Draw node cards
    allNodes.forEach((node) => {
      const pos = currentPositions.get(node.id);
      const isSelected = node.id === currentId;
      const onPath = activePathIds.has(node.id);
      const isExplored = exploredSet.has(node.id);

      const el = document.createElement("button");
      el.type = "button";
      el.className = `tree-node${isSelected ? " selected" : ""}${onPath ? " on-path" : ""}`;
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      el.style.setProperty("--node-color", node.color || "#d4af63");

      el.innerHTML = `
        <div class="tree-node-top">
          <span>${escapeHtml(node.badge || "")}</span>
          <span>${isExplored ? "✓" : ""}</span>
        </div>
        <div class="tree-node-title">${escapeHtml(node.title)}</div>
        <div class="tree-node-sub">${escapeHtml(node.subtitle || "")}</div>
      `;

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        selectNode(node.id, false);
        centerCameraOn(pos.x + 124, pos.y, Math.max(camera.scale, 0.72), true);
      });

      el.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        viewMode = "constellation";
        updateModeButtons();
        selectNode(node.id, true);
      });

      nodesLayer.appendChild(el);
    });
  }

  function focusCurrentTreeNode(animate = true) {
    const pos = currentPositions.get(currentId);
    if (pos) {
      centerCameraOn(pos.x + 124, pos.y, 0.68, animate);
    }
  }

  // =========================================================================
  // 8. Select Node & Update Inspector + Breadcrumbs
  // =========================================================================
  function selectNode(nodeId, recenter = true) {
    const node = nodeMap.get(nodeId);
    if (!node) return;

    currentId = nodeId;
    exploredSet.add(nodeId);
    saveState();

    // Update progress counter
    progressText.textContent = `${exploredSet.size} / ${allNodes.length} Explored`;

    // Update Breadcrumbs & Depth
    const path = getPathToNode(nodeId);
    breadcrumbTrail.innerHTML = "";
    path.forEach((pNode, idx) => {
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "crumb-sep";
        sep.textContent = "›";
        breadcrumbTrail.appendChild(sep);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `crumb-btn${idx === path.length - 1 ? " current" : ""}`;
      btn.textContent = pNode.title;
      btn.addEventListener("click", () => selectNode(pNode.id, true));
      breadcrumbTrail.appendChild(btn);
    });
    breadcrumbTrail.scrollLeft = breadcrumbTrail.scrollWidth;

    const depth = depthMap.get(nodeId) || 0;
    const depthNames = [
      "Overview",
      "Major Branch",
      "Sub-Concept",
      "Deep Dive",
      "Granular Study",
      "Core Essence",
      "Micro-Detail",
    ];
    depthBadge.textContent = `Layer ${depth} · ${depthNames[depth] || "Deep Layer"}`;

    // Step-back button
    const parent = parentMap.get(nodeId);
    if (parent && viewMode === "constellation") {
      btnStepBack.classList.remove("hidden");
      parentNameLabel.textContent = parent.title;
    } else {
      btnStepBack.classList.add("hidden");
    }

    // Update Inspector Panel
    updateInspector(node);

    // Render Active View
    if (viewMode === "constellation") {
      canvasHint.textContent = "Scroll to zoom · Drag to pan · Click any orbiting question to dive inside";
      renderConstellation(node);
    } else {
      canvasHint.textContent = "Scroll to zoom · Drag to pan · Click to inspect · Double-click to dive inside";
      renderFullTree();
      if (recenter) focusCurrentTreeNode(true);
    }
  }

  function updateInspector(node) {
    const color = node.color || "#d4af63";

    insBadge.textContent = node.badge || "Concept";
    insBadge.style.color = color;
    insBadge.style.borderColor = color;

    insArabic.textContent = node.arabic || "";
    insArabic.classList.toggle("hidden", !node.arabic);

    insTitle.textContent = node.title;
    insSubtitle.textContent = node.subtitle || "";
    insQuestion.textContent = node.question || "";
    insSummary.textContent = node.summary || "";
    insTakeaway.textContent = node.keyTakeaway || "";

    // Bookmark button state
    const isSaved = bookmarkSet.has(node.id);
    btnBookmark.classList.toggle("saved", isSaved);
    bookmarkLabel.textContent = isSaved ? "Saved" : "Save";

    // Deeper Children Buttons
    const children = node.children || [];
    deeperCount.textContent = children.length;
    deeperList.innerHTML = "";

    if (children.length === 0) {
      deeperSection.classList.add("hidden");
    } else {
      deeperSection.classList.remove("hidden");
      children.forEach((child) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "deeper-btn";
        btn.style.setProperty("--btn-color", child.color || color);
        btn.innerHTML = `
          <div class="deeper-btn-top">
            <span class="deeper-btn-title">${escapeHtml(child.title)}</span>
            <span class="deeper-btn-arrow">Dive in →</span>
          </div>
          <div class="deeper-btn-q">${escapeHtml(child.question)}</div>
        `;
        btn.addEventListener("click", () => {
          const pos = currentPositions.get(child.id);
          if (viewMode === "constellation" && pos) {
            diveIntoNode(child.id, pos.x, pos.y);
          } else {
            selectNode(child.id, true);
          }
        });
        deeperList.appendChild(btn);
      });
    }

    // Investigation Reference Chips
    insRefs.innerHTML = "";
    (node.references || []).forEach((ref) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ref-chip";
      chip.textContent = ref;
      chip.title = "Click to copy search term / reference";
      chip.addEventListener("click", () => {
        copyText(ref);
        showToast(`Copied “${ref}” for your own research`);
      });
      insRefs.appendChild(chip);
    });

    // Personal Study Notes
    studyNotes.value = notesStore[node.id] || "";
    notesStatus.textContent = notesStore[node.id] ? "Saved locally" : "Add a note";
    inspectorScroll.scrollTop = 0;
  }

  // =========================================================================
  // 9. Interactions: Pan, Wheel Zoom, Buttons, Search, Notes, Theme
  // =========================================================================
  canvasStage.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    camStartX = camera.x;
    camStartY = camera.y;
    canvasStage.classList.add("dragging");
    world.classList.remove("animating");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    camera.x = camStartX + (e.clientX - dragStartX);
    camera.y = camStartY + (e.clientY - dragStartY);
    applyCamera(false);
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    canvasStage.classList.remove("dragging");
  });

  // Mouse wheel zoom
  canvasStage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      zoomAtPoint(factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  // Zoom control buttons
  btnZoomIn.addEventListener("click", () => {
    const rect = canvasStage.getBoundingClientRect();
    zoomAtPoint(1.2, rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  btnZoomOut.addEventListener("click", () => {
    const rect = canvasStage.getBoundingClientRect();
    zoomAtPoint(0.83, rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  btnZoomReset.addEventListener("click", () => {
    if (viewMode === "constellation") {
      renderConstellation(nodeMap.get(currentId));
    } else {
      focusCurrentTreeNode(true);
    }
  });

  // Mode Switcher
  function updateModeButtons() {
    const isConst = viewMode === "constellation";
    btnModeConstellation.classList.toggle("active", isConst);
    btnModeConstellation.setAttribute("aria-selected", String(isConst));
    btnModeTree.classList.toggle("active", !isConst);
    btnModeTree.setAttribute("aria-selected", String(!isConst));
  }

  btnModeConstellation.addEventListener("click", () => {
    if (viewMode === "constellation") return;
    viewMode = "constellation";
    updateModeButtons();
    selectNode(currentId, true);
  });

  btnModeTree.addEventListener("click", () => {
    if (viewMode === "tree") return;
    viewMode = "tree";
    updateModeButtons();
    selectNode(currentId, true);
  });

  // Home & Step Back
  btnHome.addEventListener("click", () => selectNode("root", true));

  btnStepBack.addEventListener("click", () => {
    const parent = parentMap.get(currentId);
    if (parent) selectNode(parent.id, true);
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput || document.activeElement === studyNotes) return;
    if (e.key === "Escape") {
      const parent = parentMap.get(currentId);
      if (parent) selectNode(parent.id, true);
    } else if (e.key === "+" || e.key === "=") {
      btnZoomIn.click();
    } else if (e.key === "-") {
      btnZoomOut.click();
    }
  });

  // Bookmark toggle
  btnBookmark.addEventListener("click", () => {
    if (bookmarkSet.has(currentId)) {
      bookmarkSet.delete(currentId);
      showToast("Removed from bookmarks");
    } else {
      bookmarkSet.add(currentId);
      showToast("Concept bookmarked");
    }
    saveState();
    updateInspector(nodeMap.get(currentId));
    if (viewMode === "constellation") renderConstellation(nodeMap.get(currentId));
  });

  // Study Notes auto-save
  studyNotes.addEventListener("input", () => {
    notesStore[currentId] = studyNotes.value;
    notesStatus.textContent = "Saved locally ✓";
    saveState();
  });

  // Theme Toggle
  btnTheme.addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme") || "parchment";
    const next = curr === "parchment" ? "lapis" : "parchment";
    document.documentElement.setAttribute("data-theme", next);
    saveState();
    showToast(next === "parchment" ? "Warm Parchment (Light)" : "Midnight Lapis (Dark)");
  });

  // Search
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add("hidden");
      return;
    }

    const matches = allNodes.filter((n) => {
      const hay = [
        n.title,
        n.subtitle,
        n.arabic,
        n.question,
        n.summary,
        ...(n.references || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    searchResults.innerHTML = "";
    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-empty">No matching concepts for “${escapeHtml(q)}”</div>`;
    } else {
      matches.slice(0, 10).forEach((m) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "search-item";
        item.innerHTML = `
          <span class="search-item-title">
            <span class="search-item-dot" style="background:${m.color || "#d4af63"}"></span>
            ${escapeHtml(m.title)}
          </span>
          <span class="search-item-q">${escapeHtml(m.question)}</span>
        `;
        item.addEventListener("click", () => {
          searchResults.classList.add("hidden");
          searchInput.value = "";
          selectNode(m.id, true);
        });
        searchResults.appendChild(item);
      });
    }
    searchResults.classList.remove("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      searchResults.classList.add("hidden");
    }
  });

  // Resize handler
  window.addEventListener("resize", () => {
    if (viewMode === "constellation") {
      renderConstellation(nodeMap.get(currentId));
    }
  });

  // Helpers
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  // Collapsible Reading Panel (Map-Only Mode)
  let isInspectorCollapsed = Boolean(persisted.inspectorCollapsed);

  function applyInspectorState(recenter = false) {
    workspaceEl.classList.toggle("inspector-collapsed", isInspectorCollapsed);
    btnExpandInspector.classList.toggle("hidden", !isInspectorCollapsed);
    if (recenter) {
      setTimeout(() => {
        if (viewMode === "constellation") {
          renderConstellation(nodeMap.get(currentId));
        } else {
          focusCurrentTreeNode(true);
        }
      }, 320);
    }
  }

  btnCollapseInspector.addEventListener("click", () => {
    isInspectorCollapsed = true;
    persisted.inspectorCollapsed = true;
    saveState();
    applyInspectorState(true);
  });

  btnExpandInspector.addEventListener("click", () => {
    isInspectorCollapsed = false;
    persisted.inspectorCollapsed = false;
    saveState();
    applyInspectorState(true);
  });

  // Initial Launch
  applyInspectorState(false);
  selectNode("root", true);
})();
