// The Qur'an Atlas — Full Dependency Tree Map & Submap Engine (Tree-Only Mode)

(function () {
  "use strict";

  const DATA = window.QURAN_ATLAS_DATA;
  if (!DATA) {
    console.error("QURAN_ATLAS_DATA not found.");
    return;
  }

  // =========================================================================
  // 1. Index Full Tree (Lookup, Parents, Global Depth, Descendant Counts)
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
  // 2. Persistent Local State (Default: Warm Parchment Light Mode)
  // =========================================================================
  const STORAGE_KEY = "quran_atlas_tree_v3";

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
      inspectorCollapsed: false,
    };
  }

  const persisted = loadState();
  const exploredSet = new Set(persisted.explored || ["root"]);
  const bookmarkSet = new Set(persisted.bookmarks || []);
  const notesStore = persisted.notes || {};
  let isInspectorCollapsed = Boolean(persisted.inspectorCollapsed);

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

  document.documentElement.setAttribute("data-theme", persisted.theme || "parchment");

  // =========================================================================
  // 3. Tree Map & Submap Runtime State
  // =========================================================================
  let submapRootId = "root"; // The currently displayed tree root ("root" = Master Atlas, or any branch ID = Submap!)
  let selectedId = "root";   // The node currently selected in the reading panel
  const collapsedNodes = new Set(); // Nodes whose children are currently folded in the tree

  // By default on the Master Atlas, keep depth >= 2 folded so the overview is super crisp,
  // and users can unfold any branch with '+' OR open any branch as a fully expanded Submap!
  function collapseToOverview() {
    collapsedNodes.clear();
    allNodes.forEach((n) => {
      const d = depthMap.get(n.id) || 0;
      if (d >= 2 && n.children && n.children.length > 0) {
        collapsedNodes.add(n.id);
      }
    });
  }
  collapseToOverview();

  function expandSubtree(nodeId) {
    const node = nodeMap.get(nodeId);
    if (!node) return;
    collapsedNodes.delete(node.id);
    if (node.children) {
      node.children.forEach((c) => expandSubtree(c.id));
    }
  }

  function ensureAncestorsExpanded(nodeId) {
    const path = getPathToNode(nodeId);
    path.forEach((n, idx) => {
      if (idx < path.length - 1) collapsedNodes.delete(n.id);
    });
  }

  // Camera state
  const camera = {
    x: 0,
    y: 0,
    scale: 0.78,
    minScale: 0.18,
    maxScale: 2.0,
  };

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let camStartX = 0;
  let camStartY = 0;

  let currentPositions = new Map();
  let layoutBounds = { minX: 0, maxX: 300, minY: 0, maxY: 200 };

  // =========================================================================
  // 4. DOM References
  // =========================================================================
  const workspaceEl = document.querySelector(".workspace");
  const canvasStage = document.getElementById("canvasStage");
  const world = document.getElementById("world");
  const connectionsSvg = document.getElementById("connectionsSvg");
  const nodesLayer = document.getElementById("nodesLayer");

  const btnHome = document.getElementById("btnHome");
  const btnExpandAll = document.getElementById("btnExpandAll");
  const btnCollapseAll = document.getElementById("btnCollapseAll");
  const btnExitSubmap = document.getElementById("btnExitSubmap");
  const exitSubmapLabel = document.getElementById("exitSubmapLabel");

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

  const btnCollapseInspector = document.getElementById("btnCollapseInspector");
  const btnExpandInspector = document.getElementById("btnExpandInspector");
  const btnOpenSubmapFromPanel = document.getElementById("btnOpenSubmapFromPanel");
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
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
  }

  // =========================================================================
  // 5. Camera & Viewport Math
  // =========================================================================
  function applyCamera(animate = false) {
    world.classList.toggle("animating", animate);
    world.style.transform = `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`;
    zoomLevelLabel.textContent = `${Math.round(camera.scale * 100)}%`;
  }

  function centerCameraOn(worldX, worldY, targetScale = camera.scale, animate = true) {
    const rect = canvasStage.getBoundingClientRect();
    camera.scale = Math.max(camera.minScale, Math.min(camera.maxScale, targetScale));
    camera.x = rect.width / 2 - worldX * camera.scale;
    camera.y = rect.height / 2 - worldY * camera.scale;
    applyCamera(animate);
  }

  function fitCurrentTreeToViewport(animate = true) {
    const rect = canvasStage.getBoundingClientRect();
    const padX = 56;
    const padY = 74;
    const treeW = Math.max(300, layoutBounds.maxX - layoutBounds.minX);
    const treeH = Math.max(200, layoutBounds.maxY - layoutBounds.minY);
    const availW = Math.max(260, rect.width - padX * 2);
    const availH = Math.max(220, rect.height - padY * 2);
    const idealScale = Math.min(0.95, Math.max(camera.minScale, Math.min(availW / treeW, availH / treeH)));
    const midX = (layoutBounds.minX + layoutBounds.maxX) / 2;
    const midY = (layoutBounds.minY + layoutBounds.maxY) / 2;
    centerCameraOn(midX, midY, idealScale, animate);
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
  // 6. Render Interactive Dependency Tree (Master Atlas or Dedicated Submap)
  // =========================================================================
  const CARD_W = 268;
  const COL_GAP = 350;
  const LEAF_GAP = 172;

  function renderTree() {
    connectionsSvg.innerHTML = "";
    nodesLayer.innerHTML = "";
    currentPositions.clear();

    const rootNode = nodeMap.get(submapRootId) || DATA;
    const visibleNodes = [];
    let nextLeafY = 0;

    function layout(node, col = 0) {
      visibleNodes.push(node);
      const x = col * COL_GAP;
      const hasChildren = node.children && node.children.length > 0;
      const isFolded = collapsedNodes.has(node.id);

      if (!hasChildren || isFolded) {
        const y = nextLeafY;
        nextLeafY += LEAF_GAP;
        currentPositions.set(node.id, { x, y, col });
        return y;
      }

      const childYs = node.children.map((c) => layout(c, col + 1));
      const y = (childYs[0] + childYs[childYs.length - 1]) / 2;
      currentPositions.set(node.id, { x, y, col });
      return y;
    }

    layout(rootNode, 0);

    // Compute layout bounding box for Fit-to-Screen
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    currentPositions.forEach((pos) => {
      if (pos.x < minX) minX = pos.x;
      if (pos.x + CARD_W > maxX) maxX = pos.x + CARD_W;
      if (pos.y - 88 < minY) minY = pos.y - 88;
      if (pos.y + 88 > maxY) maxY = pos.y + 88;
    });
    layoutBounds = { minX, maxX, minY, maxY };

    // Active lineage highlight (ancestors + selected + direct children)
    const activeLineage = new Set(getPathToNode(selectedId).map((n) => n.id));
    const selectedNodeObj = nodeMap.get(selectedId);
    const directChildIds = new Set(
      selectedNodeObj && selectedNodeObj.children ? selectedNodeObj.children.map((c) => c.id) : []
    );

    // SVG Arrowhead Defs
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `
      <marker id="depArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="context-stroke" />
      </marker>
    `;
    connectionsSvg.appendChild(defs);

    // Draw curved directional dependency connectors
    visibleNodes.forEach((node) => {
      if (!node.children || collapsedNodes.has(node.id)) return;
      const pPos = currentPositions.get(node.id);
      node.children.forEach((child) => {
        const cPos = currentPositions.get(child.id);
        if (!cPos) return;

        const startX = pPos.x + CARD_W;
        const startY = pPos.y;
        const endX = cPos.x - 4;
        const endY = cPos.y;
        const midX = (startX + endX) / 2;
        const d = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

        const onPath =
          (activeLineage.has(node.id) && activeLineage.has(child.id)) ||
          (node.id === selectedId && directChildIds.has(child.id));

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", d);
        path.setAttribute("class", "conn-line");
        path.setAttribute("stroke", child.color || "#9a6e24");
        path.setAttribute("stroke-width", onPath ? "2.8" : "1.6");
        path.setAttribute("stroke-opacity", onPath ? "0.95" : "0.32");
        path.setAttribute("marker-end", "url(#depArrow)");
        connectionsSvg.appendChild(path);
      });
    });

    // Draw interactive tree node cards
    visibleNodes.forEach((node) => {
      const pos = currentPositions.get(node.id);
      const isSelected = node.id === selectedId;
      const isRoot = node.id === submapRootId;
      const onPath = activeLineage.has(node.id);
      const isExplored = exploredSet.has(node.id);
      const isSaved = bookmarkSet.has(node.id);
      const hasChildren = node.children && node.children.length > 0;
      const isFolded = collapsedNodes.has(node.id);
      const descCount = countDescendants(node);

      const card = document.createElement("div");
      card.className = `tree-node${isSelected ? " selected" : ""}${isRoot ? " is-root" : ""}${onPath ? " on-path" : ""}`;
      card.style.left = `${pos.x}px`;
      card.style.top = `${pos.y}px`;
      card.style.setProperty("--node-color", node.color || "#9a6e24");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <div class="tree-node-top">
          <span class="tree-node-badge">${escapeHtml(node.badge || "Concept")}</span>
          <span class="tree-node-status">
            ${isSaved ? '<span title="Bookmarked">★</span>' : ""}
            ${isExplored ? '<span title="Explored">✓</span>' : ""}
          </span>
        </div>
        <div class="tree-node-title">${escapeHtml(node.title)}</div>
        <div class="tree-node-q">“${escapeHtml(node.question)}”</div>
        ${
          hasChildren
            ? `<div class="tree-node-footer">
                 <span class="node-depth-tag">${node.children.length} branch${node.children.length > 1 ? "es" : ""} · ${descCount} inside</span>
                 ${!isRoot ? `<button type="button" class="node-submap-btn" title="Open this branch as its own dedicated Submap">Submap ↗</button>` : `<span class="node-depth-tag">Active Root</span>`}
               </div>`
            : `<div class="tree-node-footer">
                 <span class="node-depth-tag">Deepest layer ✦</span>
                 <span class="node-depth-tag">Click to read</span>
               </div>`
        }
      `;

      // Click card to select & inspect
      card.addEventListener("click", (e) => {
        if (e.target.closest(".node-toggle-btn") || e.target.closest(".node-submap-btn")) return;
        e.stopPropagation();
        selectNode(node.id, false);
      });

      // Double-click any parent card to open it as a dedicated Submap
      card.addEventListener("dblclick", (e) => {
        if (!hasChildren) return;
        e.stopPropagation();
        openSubmap(node.id);
      });

      // Dedicated Submap button inside card footer
      const subBtn = card.querySelector(".node-submap-btn");
      if (subBtn) {
        subBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openSubmap(node.id);
        });
      }

      // Expand / Collapse toggle pill on right edge
      if (hasChildren) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "node-toggle-btn";
        toggleBtn.textContent = isFolded ? `+${node.children.length}` : "−";
        toggleBtn.title = isFolded
          ? `Unfold ${node.children.length} dependent subtopics`
          : "Collapse subtopics";

        toggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (collapsedNodes.has(node.id)) {
            collapsedNodes.delete(node.id);
          } else {
            collapsedNodes.add(node.id);
          }
          renderTree();
          const newPos = currentPositions.get(node.id);
          if (newPos) centerCameraOn(newPos.x + CARD_W / 2, newPos.y, camera.scale, true);
        });

        card.appendChild(toggleBtn);
      }

      nodesLayer.appendChild(card);
    });
  }

  // =========================================================================
  // 7. Submap Navigation & Node Selection
  // =========================================================================
  function openSubmap(nodeId) {
    const target = nodeMap.get(nodeId);
    if (!target || !target.children || target.children.length === 0) return;
    submapRootId = nodeId;
    selectedId = nodeId;
    exploredSet.add(nodeId);
    // Automatically unfold the entire submap so you see all its dependent layers clearly!
    expandSubtree(nodeId);
    saveState();
    updateUI();
    renderTree();
    fitCurrentTreeToViewport(true);
    showToast(`Submap: ${target.title}`);
  }

  function returnToMasterAtlas(focusNodeId = "root") {
    submapRootId = "root";
    selectedId = focusNodeId;
    ensureAncestorsExpanded(focusNodeId);
    updateUI();
    renderTree();
    if (focusNodeId === "root") {
      fitCurrentTreeToViewport(true);
    } else {
      const pos = currentPositions.get(focusNodeId);
      if (pos) centerCameraOn(pos.x + CARD_W / 2, pos.y, Math.max(camera.scale, 0.72), true);
    }
  }

  function selectNode(nodeId, panToNode = true) {
    const node = nodeMap.get(nodeId);
    if (!node) return;

    // If selected node isn't inside current submap, jump back to Master Atlas so it's visible
    const pathIds = getPathToNode(nodeId).map((n) => n.id);
    if (!pathIds.includes(submapRootId)) {
      submapRootId = "root";
    }

    ensureAncestorsExpanded(nodeId);
    selectedId = nodeId;
    exploredSet.add(nodeId);
    saveState();

    updateUI();
    renderTree();

    if (panToNode) {
      const pos = currentPositions.get(nodeId);
      if (pos) centerCameraOn(pos.x + CARD_W / 2, pos.y, Math.max(camera.scale, 0.72), true);
    }
  }

  function updateUI() {
    const node = nodeMap.get(selectedId) || DATA;
    const subRoot = nodeMap.get(submapRootId) || DATA;

    // Progress counter
    progressText.textContent = `${exploredSet.size} / ${allNodes.length} Explored`;

    // Breadcrumbs (click any ancestor to focus it, or click Master Atlas to exit submap)
    const path = getPathToNode(selectedId);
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
      const isSubRoot = pNode.id === submapRootId && submapRootId !== "root";
      const isCurr = idx === path.length - 1;
      btn.className = `crumb-btn${isSubRoot ? " submap-root" : ""}${isCurr ? " current" : ""}`;
      btn.textContent = pNode.id === "root" ? "Master Atlas" : pNode.title;
      btn.addEventListener("click", () => {
        if (pNode.id === "root") {
          returnToMasterAtlas("root");
        } else if (pNode.children && pNode.children.length > 0 && pNode.id !== submapRootId) {
          selectNode(pNode.id, true);
        } else {
          selectNode(pNode.id, true);
        }
      });
      breadcrumbTrail.appendChild(btn);
    });
    breadcrumbTrail.scrollLeft = breadcrumbTrail.scrollWidth;

    const depth = depthMap.get(selectedId) || 0;
    const scopeLabel = submapRootId === "root" ? "Master Atlas" : `Submap: ${subRoot.title}`;
    depthBadge.textContent = `${scopeLabel} · Layer ${depth}`;

    // Exit Submap floating button
    if (submapRootId !== "root") {
      const parentOfSub = parentMap.get(submapRootId);
      btnExitSubmap.classList.remove("hidden");
      exitSubmapLabel.textContent = parentOfSub && parentOfSub.id !== "root" ? parentOfSub.title : "Master Atlas";
    } else {
      btnExitSubmap.classList.add("hidden");
    }

    updateInspector(node);
  }

  function updateInspector(node) {
    const color = node.color || "#9a6e24";

    insBadge.textContent = node.badge || "Concept";
    insBadge.style.color = color;
    insBadge.style.borderColor = color;

    // Show "Open Submap ↗" button inside reading panel if node has children and isn't already the active submap root
    const canOpenSubmap = node.children && node.children.length > 0 && node.id !== submapRootId;
    btnOpenSubmapFromPanel.classList.toggle("hidden", !canOpenSubmap);

    insArabic.textContent = node.arabic || "";
    insArabic.classList.toggle("hidden", !node.arabic);

    insTitle.textContent = node.title;
    insSubtitle.textContent = node.subtitle || "";
    insQuestion.textContent = node.question || "";
    insSummary.textContent = node.summary || "";
    insTakeaway.textContent = node.keyTakeaway || "";

    const isSaved = bookmarkSet.has(node.id);
    btnBookmark.classList.toggle("saved", isSaved);
    bookmarkLabel.textContent = isSaved ? "Saved" : "Save";

    const children = node.children || [];
    deeperCount.textContent = children.length;
    deeperList.innerHTML = "";
    deeperSection.classList.toggle("hidden", children.length === 0);

    children.forEach((child) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deeper-btn";
      btn.style.setProperty("--btn-color", child.color || color);
      btn.innerHTML = `
        <div class="deeper-btn-top">
          <span class="deeper-btn-title">${escapeHtml(child.title)}</span>
          <span class="deeper-btn-arrow">Focus →</span>
        </div>
        <div class="deeper-btn-q">${escapeHtml(child.question)}</div>
      `;
      btn.addEventListener("click", () => {
        collapsedNodes.delete(node.id);
        selectNode(child.id, true);
      });
      deeperList.appendChild(btn);
    });

    insRefs.innerHTML = "";
    (node.references || []).forEach((ref) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ref-chip";
      chip.textContent = ref;
      chip.title = "Click to copy search term / reference";
      chip.addEventListener("click", () => {
        copyText(ref);
        showToast(`Copied “${ref}”`);
      });
      insRefs.appendChild(chip);
    });

    studyNotes.value = notesStore[node.id] || "";
    notesStatus.textContent = notesStore[node.id] ? "Saved locally" : "Add a note";
    inspectorScroll.scrollTop = 0;
  }

  // =========================================================================
  // 8. Event Handlers (Pan, Zoom, Submaps, Expand/Collapse, Search, Notes)
  // =========================================================================
  canvasStage.addEventListener("mousedown", (e) => {
    if (e.target.closest("button") || e.target.closest(".tree-node")) return;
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

  canvasStage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.91;
      zoomAtPoint(factor, e.clientX, e.clientY);
    },
    { passive: false }
  );

  btnZoomIn.addEventListener("click", () => {
    const rect = canvasStage.getBoundingClientRect();
    zoomAtPoint(1.2, rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  btnZoomOut.addEventListener("click", () => {
    const rect = canvasStage.getBoundingClientRect();
    zoomAtPoint(0.83, rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  btnZoomReset.addEventListener("click", () => fitCurrentTreeToViewport(true));

  btnHome.addEventListener("click", () => {
    collapseToOverview();
    returnToMasterAtlas("root");
  });

  btnExpandAll.addEventListener("click", () => {
    expandSubtree(submapRootId);
    renderTree();
    fitCurrentTreeToViewport(true);
    showToast("Expanded all layers");
  });

  btnCollapseAll.addEventListener("click", () => {
    const rootDepth = depthMap.get(submapRootId) || 0;
    collapsedNodes.clear();
    allNodes.forEach((n) => {
      const d = depthMap.get(n.id) || 0;
      if (d >= rootDepth + 2 && n.children && n.children.length > 0) {
        collapsedNodes.add(n.id);
      }
    });
    renderTree();
    fitCurrentTreeToViewport(true);
    showToast("Compacted deep branches");
  });

  btnExitSubmap.addEventListener("click", () => {
    const parent = parentMap.get(submapRootId);
    if (parent && parent.id !== "root") {
      openSubmap(parent.id);
    } else {
      returnToMasterAtlas(submapRootId);
    }
  });

  btnOpenSubmapFromPanel.addEventListener("click", () => openSubmap(selectedId));

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput || document.activeElement === studyNotes) return;
    if (e.key === "Escape" && submapRootId !== "root") {
      btnExitSubmap.click();
    } else if (e.key === "+" || e.key === "=") {
      btnZoomIn.click();
    } else if (e.key === "-") {
      btnZoomOut.click();
    }
  });

  // Collapsible Reading Panel
  function applyInspectorState(recenter = false) {
    workspaceEl.classList.toggle("inspector-collapsed", isInspectorCollapsed);
    btnExpandInspector.classList.toggle("hidden", !isInspectorCollapsed);
    if (recenter) {
      setTimeout(() => fitCurrentTreeToViewport(true), 320);
    }
  }

  btnCollapseInspector.addEventListener("click", () => {
    isInspectorCollapsed = true;
    saveState();
    applyInspectorState(true);
  });

  btnExpandInspector.addEventListener("click", () => {
    isInspectorCollapsed = false;
    saveState();
    applyInspectorState(true);
  });

  // Bookmark & Notes
  btnBookmark.addEventListener("click", () => {
    if (bookmarkSet.has(selectedId)) {
      bookmarkSet.delete(selectedId);
      showToast("Removed from bookmarks");
    } else {
      bookmarkSet.add(selectedId);
      showToast("Concept bookmarked");
    }
    saveState();
    updateUI();
    renderTree();
  });

  studyNotes.addEventListener("input", () => {
    notesStore[selectedId] = studyNotes.value;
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
      const hay = [n.title, n.subtitle, n.arabic, n.question, n.summary, ...(n.references || [])]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    searchResults.innerHTML = "";
    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-empty">No matching concepts for “${escapeHtml(q)}”</div>`;
    } else {
      matches.slice(0, 12).forEach((m) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "search-item";
        item.innerHTML = `
          <span class="search-item-title">
            <span class="search-item-dot" style="background:${m.color || "#9a6e24"}"></span>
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

  // Initial Launch (Full Atlas Tree Map Only!)
  applyInspectorState(false);
  updateUI();
  renderTree();
  fitCurrentTreeToViewport(false);
})();
