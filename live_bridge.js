(function () {
  const CANDIDATE_URLS = ["http://localhost:48920", "http://127.0.0.1:48920"];
  let activeBridgeUrl = CANDIDATE_URLS[0];
  let bridgeOnline = false;
  let initialCheckDone = false;
  let hasCompletedInitialScan = false;
  let isScanning = false;
  let liveVerifyMap = {};
  let modalFilter = "ALL";
  let modalSearch = "";

  async function bridgeFetch(path, options = {}) {
    let lastErr;
    const urls = [activeBridgeUrl, ...CANDIDATE_URLS.filter((u) => u !== activeBridgeUrl)];
    for (const base of urls) {
      try {
        const res = await fetch(`${base}${path}`, { ...options, targetAddressSpace: "loopback" });
        activeBridgeUrl = base;
        return res;
      } catch (err1) {
        try {
          const res2 = await fetch(`${base}${path}`, options);
          activeBridgeUrl = base;
          return res2;
        } catch (err2) {
          lastErr = err2;
        }
      }
    }
    throw lastErr || new Error("Bridge unreachable");
  }

  function notifyToast(text, code = "", isError = false) {
    const stack = document.getElementById("ptToastStack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = `pt-toast ${isError ? "toast-undo" : "toast-ok"}`;
    toast.innerHTML = `${code ? `<span class="pt-toast-code">${code}</span>` : ""}<span>${text}</span>`;
    stack.appendChild(toast);
    while (stack.children.length > 3) {
      stack.removeChild(stack.firstChild);
    }
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 4000);
  }

  function injectScanWaitStyles() {
    if (document.getElementById("pt-scan-wait-css")) return;
    const style = document.createElement("style");
    style.id = "pt-scan-wait-css";
    style.textContent = `
      .pt-wait-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(15, 23, 42, 0.68);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        animation: ptFadeIn 0.18s ease-out;
      }
      .pt-wait-backdrop.hidden {
        display: none !important;
      }
      .pt-wait-card {
        background: #ffffff;
        color: #18181b;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        max-width: 450px;
        width: 100%;
        padding: 28px 24px;
        text-align: center;
        box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .pt-wait-spinner {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        border: 4px solid #e2e8f0;
        border-top-color: #16a34a;
        animation: ptSpin 0.85s linear infinite;
      }
      .pt-wait-spinner.done {
        border-color: #16a34a;
        animation: none;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #dcfce7;
        color: #166534;
        font-size: 22px;
        font-weight: 700;
      }
      .pt-wait-title {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        color: #0f172a;
      }
      .pt-wait-desc {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.55;
        color: #475569;
      }
      .pt-wait-bar-track {
        width: 100%;
        height: 7px;
        background: #e2e8f0;
        border-radius: 999px;
        overflow: hidden;
      }
      .pt-wait-bar-fill {
        width: 45%;
        height: 100%;
        background: linear-gradient(90deg, #16a34a, #22c55e);
        border-radius: 999px;
        animation: ptIndeterminate 1.2s ease-in-out infinite;
      }
      .pt-wait-bar-fill.done {
        width: 100%;
        animation: none;
      }
      @keyframes ptSpin {
        to { transform: rotate(360deg); }
      }
      @keyframes ptFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes ptIndeterminate {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(240%); }
      }
    `;
    document.head.appendChild(style);
  }

  function injectScanWaitModal() {
    injectScanWaitStyles();
    if (document.getElementById("ptScanWaitModal")) return;
    const modal = document.createElement("div");
    modal.id = "ptScanWaitModal";
    modal.className = "pt-wait-backdrop hidden";
    modal.setAttribute("role", "alertdialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "ptWaitTitle");
    modal.innerHTML = `
      <div class="pt-wait-card">
        <div id="ptWaitSpinner" class="pt-wait-spinner"></div>
        <h3 id="ptWaitTitle" class="pt-wait-title">⏳ ต้องรอให้สแกนเครื่องเสร็จก่อน</h3>
        <p id="ptWaitDesc" class="pt-wait-desc">
          ระบบกำลังสแกนตรวจเช็กค่าจริงในเครื่องของคุณทั้งหมด <strong>200 รายการ</strong> เพื่อแยกค่าที่ <strong>"ปรับแล้ว"</strong> และ <strong>"ยังไม่ปรับ"</strong> ให้อัตโนมัติ กรุณารอสักครู่...
        </p>
        <div class="pt-wait-bar-track">
          <div id="ptWaitBarFill" class="pt-wait-bar-fill"></div>
        </div>
        <button id="btnDismissScanWait" type="button" class="btn btn-secondary" style="margin-top:4px;">
          รับทราบ (รอสแกนให้เสร็จ)
        </button>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("btnDismissScanWait").addEventListener("click", () => {
      modal.classList.add("hidden");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  function showScanWaitAlert() {
    const modal = document.getElementById("ptScanWaitModal");
    if (!modal) return;
    const spinner = document.getElementById("ptWaitSpinner");
    const title = document.getElementById("ptWaitTitle");
    const desc = document.getElementById("ptWaitDesc");
    const bar = document.getElementById("ptWaitBarFill");

    if (spinner) {
      spinner.className = "pt-wait-spinner";
      spinner.textContent = "";
    }
    if (title) title.textContent = "⏳ ต้องรอให้สแกนเครื่องเสร็จก่อน";
    if (desc) {
      desc.innerHTML =
        'ระบบกำลังสแกนตรวจเช็กค่าจริงในเครื่องของคุณทั้งหมด <strong>200 รายการ</strong> เพื่อแยกค่าที่ <strong>"ปรับแล้ว"</strong> และ <strong>"ยังไม่ปรับ"</strong> ให้อัตโนมัติ กรุณารอสักครู่...';
    }
    if (bar) bar.className = "pt-wait-bar-fill";

    modal.classList.remove("hidden");
  }

  function finishScanWaitAlert(appliedCount, unappliedCount) {
    const modal = document.getElementById("ptScanWaitModal");
    if (!modal || modal.classList.contains("hidden")) return;

    const spinner = document.getElementById("ptWaitSpinner");
    const title = document.getElementById("ptWaitTitle");
    const desc = document.getElementById("ptWaitDesc");
    const bar = document.getElementById("ptWaitBarFill");

    if (spinner) {
      spinner.className = "pt-wait-spinner done";
      spinner.textContent = "✓";
    }
    if (title) title.textContent = "✅ สแกนเครื่องเสร็จสมบูรณ์แล้ว!";
    if (desc) {
      desc.innerHTML = `พบรายการที่ปรับไว้อยู่แล้ว <strong>${appliedCount} รายการ</strong> (อนุมัติให้อัตโนมัติ) และรายการที่ยังไม่ปรับ <strong>${unappliedCount} รายการ</strong> (คุณสามารถกดยืนยันปรับค่าได้ทันที)`;
    }
    if (bar) bar.className = "pt-wait-bar-fill done";

    setTimeout(() => {
      modal.classList.add("hidden");
    }, 1100);
  }

  function shouldBlockForPendingScan() {
    if (isScanning) return true;
    if (!initialCheckDone) return true;
    if (bridgeOnline && !hasCompletedInitialScan) return true;
    return false;
  }

  async function downloadBridgeLauncher() {
    const fname = "Start_Pree_Tuner_Live.bat";
    try {
      const res = await fetch(fname, { cache: "no-store" });
      if (!res.ok) throw new Error("Not found");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notifyToast("ดาวน์โหลด Start_Pree_Tuner_Live.bat เรียบร้อย! ดับเบิลคลิกเปิดได้เลย");
    } catch {
      notifyToast("ไม่พบไฟล์ Start_Pree_Tuner_Live.bat ในโฮสต์ กรุณาอัปโหลดไฟล์ทั้งหมดลง GitHub", fname, true);
    }
  }

  function injectTopbarControls() {
    const bar = document.querySelector(".topbar-actions");
    if (!bar || document.getElementById("btnLiveSystemCheck")) return;

    const statusPill = document.createElement("span");
    statusPill.id = "ptBridgeBadge";
    statusPill.className = "pill pill-warn";
    statusPill.style.display = "inline-flex";
    statusPill.style.alignItems = "center";
    statusPill.textContent = "🟡 กำลังตรวจสอบ Live Bridge...";

    const dlBridgeBtn = document.createElement("button");
    dlBridgeBtn.id = "btnDownloadBridgeFiles";
    dlBridgeBtn.type = "button";
    dlBridgeBtn.className = "btn btn-secondary";
    dlBridgeBtn.textContent = "⬇️ ดาวน์โหลดตัวเชื่อม Windows";
    dlBridgeBtn.addEventListener("click", downloadBridgeLauncher);

    const verifyBtn = document.createElement("button");
    verifyBtn.id = "btnLiveSystemCheck";
    verifyBtn.type = "button";
    verifyBtn.className = "btn btn-primary";
    verifyBtn.style.background = "#166534";
    verifyBtn.textContent = "🔍 เช็คค่าจริงทั้ง 200 รายการ (แยกปรับแล้ว/ยังไม่ปรับ)";
    verifyBtn.addEventListener("click", () => {
      if (isScanning) {
        showScanWaitAlert();
        return;
      }
      runLiveSystemCheck(true);
    });

    bar.prepend(verifyBtn);
    bar.prepend(dlBridgeBtn);
    bar.prepend(statusPill);
  }

  function injectVerifyModal() {
    if (document.getElementById("liveVerifyModal")) return;
    const modal = document.createElement("div");
    modal.id = "liveVerifyModal";
    modal.className = "modal-backdrop hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-card modal-lg" style="max-width:980px;max-height:90vh;display:flex;flex-direction:column;">
        <div class="modal-head">
          <div>
            <h3 id="lvTitle">ผลตรวจค่าจริงในเครื่องทั้งหมด 200 รายการ (แยกหัวข้อปรับแล้ว / ยังไม่ปรับ)</h3>
            <p id="lvSubtitle">เทียบค่าจริงจาก Windows Registry, netsh, Power Plan, GPU และ FiveM ครบทั้ง 200 หัวข้อ</p>
          </div>
          <button id="btnCloseLvModal" class="btn-icon" type="button" aria-label="ปิด">&times;</button>
        </div>
        <div class="modal-body" style="overflow:hidden;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;" id="lvFilterTabs">
              <button type="button" class="s-tab active" data-lv-filter="ALL">ทั้งหมด (200)</button>
              <button type="button" class="s-tab" data-lv-filter="UNAPPLIED" id="tabLvUnapplied">🟡 ยังไม่ปรับ</button>
              <button type="button" class="s-tab" data-lv-filter="APPLIED" id="tabLvApplied">🟢 ปรับแล้ว</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input type="search" id="lvSearchInput" placeholder="ค้นหารหัสหรือชื่อ เช่น FPS-A.6, DNS..." style="padding:6px 10px;border:1px solid var(--border-subtle);border-radius:6px;font-size:12.5px;" />
              <button type="button" id="btnRescanLiveModal" class="btn btn-sm btn-secondary">🔄 สแกนใหม่</button>
              <button type="button" id="btnCreateRestoreLive" class="btn btn-sm btn-secondary">💾 สร้างจุดกู้คืน</button>
              <button type="button" id="btnAutoFixAllUnapplied" class="btn btn-sm btn-primary">⚡ ปรับข้อที่ยังไม่ติดทั้งหมด</button>
            </div>
          </div>
          <div id="lvSummaryBanner" class="proof-result-box">กำลังอ่านค่าทั้ง 200 รายการจากเครื่อง...</div>
          <div id="lvResultsList" style="display:flex;flex-direction:column;gap:14px;max-height:58vh;overflow-y:auto;padding-right:6px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("btnCloseLvModal").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    document.getElementById("lvFilterTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lv-filter]");
      if (!btn) return;
      modalFilter = btn.getAttribute("data-lv-filter");
      document.querySelectorAll("#lvFilterTabs .s-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderVerifyModalList();
    });

    document.getElementById("lvSearchInput").addEventListener("input", (e) => {
      modalSearch = e.target.value.trim().toLowerCase();
      renderVerifyModalList();
    });

    document.getElementById("btnRescanLiveModal").addEventListener("click", () => {
      runLiveSystemCheck(true);
    });

    document.getElementById("btnCreateRestoreLive").addEventListener("click", async () => {
      try {
        const res = await bridgeFetch(`/api/restore-point`, { method: "POST" });
        const data = await res.json();
        notifyToast(data.message || "สร้างจุดกู้คืนระบบเรียบร้อย");
      } catch {
        notifyToast("ไม่สามารถเชื่อมต่อ Live Bridge ได้", "", true);
      }
    });

    document.getElementById("btnAutoFixAllUnapplied").addEventListener("click", autoFixAllUnapplied);
  }

  function getMerged200Items() {
    if (typeof OPTIMIZATION_ITEMS === "undefined") return Object.values(liveVerifyMap);
    return OPTIMIZATION_ITEMS.map((item) => {
      const live = liveVerifyMap[item.id];
      return {
        code: item.id,
        domain: item.domain,
        secCode: item.secCode,
        secTitle: item.secTitle,
        name: item.name,
        target: item.targetVal,
        fixCmd: item.command,
        proofLocked: !!item.proofLocked,
        current: live ? live.current : item.originalVal,
        applied: live ? !!live.applied : !!item.approved
      };
    });
  }

  function buildGroupedSectionHtml(list, isAppliedGroup) {
    if (!list.length) return `<p class="pt-empty-note">ไม่มีรายการในหมวดนี้</p>`;
    const bySec = new Map();
    list.forEach((r) => {
      const key = `${r.domain} — ${r.secTitle}`;
      if (!bySec.has(key)) bySec.set(key, []);
      bySec.get(key).push(r);
    });

    let html = "";
    bySec.forEach((rows, secHeader) => {
      html += `
        <div style="border:1px solid var(--border-subtle);border-radius:8px;overflow:hidden;margin-bottom:8px;">
          <div style="background:var(--surface-muted);padding:7px 12px;font-size:12px;font-weight:700;color:var(--text-primary);border-bottom:1px solid var(--border-subtle);">
            ${secHeader} (${rows.length} รายการ)
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;padding:8px;">
            ${rows
              .map(
                (r) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px;border-radius:6px;border:1px solid ${
                isAppliedGroup ? "var(--status-ok-border)" : "var(--status-warn-border)"
              };background:${isAppliedGroup ? "var(--status-ok-bg)" : "var(--status-warn-bg)"};">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="param-code">${r.code}</span>
                    <strong style="font-size:13px;">${r.name}</strong>
                    <span class="pill ${isAppliedGroup ? "pill-ok" : "pill-warn"}">${
                  isAppliedGroup ? "🟢 ปรับแล้ว" : "🟡 ยังไม่ปรับ"
                }</span>
                  </div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;font-family:var(--font-mono);">
                    ค่าจริงในเครื่อง: <strong>${r.current}</strong> &nbsp;|&nbsp; ค่าเป้าหมาย: <strong>${r.target}</strong>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${
                    isAppliedGroup
                      ? `<span style="font-size:12px;font-weight:700;color:var(--status-ok-text);white-space:nowrap;">✓ ตรงเกณฑ์</span>`
                      : `<button type="button" class="btn btn-sm btn-primary" data-lv-fix="${r.code}">ปรับค่านี้ทันที</button>`
                  }
                  <button type="button" class="btn btn-sm btn-secondary" data-lv-jump="${r.code}">ดูการ์ด</button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    });
    return html;
  }

  function renderVerifyModalList() {
    const container = document.getElementById("lvResultsList");
    if (!container) return;
    let all = getMerged200Items();
    if (modalSearch) {
      all = all.filter((r) => `${r.code} ${r.name} ${r.current} ${r.target} ${r.secTitle}`.toLowerCase().includes(modalSearch));
    }
    const unappliedList = all.filter((r) => !r.applied);
    const appliedList = all.filter((r) => r.applied);

    let out = "";
    if (modalFilter === "ALL" || modalFilter === "UNAPPLIED") {
      out += `
        <div>
          <h4 style="margin:0 0 8px 0;padding:8px 12px;border-radius:8px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;font-size:14px;">
            🟡 หัวข้อที่ 1: รายการที่ยังไม่ปรับ / ค่าเดิมในเครื่อง (${unappliedList.length} รายการ)
          </h4>
          ${buildGroupedSectionHtml(unappliedList, false)}
        </div>
      `;
    }
    if (modalFilter === "ALL" || modalFilter === "APPLIED") {
      out += `
        <div>
          <h4 style="margin:0 0 8px 0;padding:8px 12px;border-radius:8px;background:#dcfce7;color:#166534;border:1px solid #86efac;font-size:14px;">
            🟢 หัวข้อที่ 2: รายการที่ปรับแล้ว / ค่าตรงเกณฑ์ (${appliedList.length} รายการ)
          </h4>
          ${buildGroupedSectionHtml(appliedList, true)}
        </div>
      `;
    }
    container.innerHTML = out;
  }

  function decorateCardsWithLiveStatus() {
    document.querySelectorAll(".param-item").forEach((card) => {
      const codeEl = card.querySelector(".param-code");
      if (!codeEl) return;
      const code = codeEl.textContent.trim();
      const info = liveVerifyMap[code];
      if (!info) return;

      let badge = card.querySelector(".pt-live-machine-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "pt-live-machine-badge pill";
        const titleGroup = card.querySelector(".param-title-group");
        if (titleGroup) titleGroup.appendChild(badge);
      }
      badge.className = `pt-live-machine-badge pill ${info.applied ? "pill-ok" : "pill-warn"}`;
      badge.textContent = info.applied
        ? `🟢 ปรับแล้ว (${info.current})`
        : `🟡 ยังไม่ปรับ (ค่าจริง: ${info.current})`;
    });
  }

  let lastComputerName = "";

  async function checkBridgeConnection() {
    const badge = document.getElementById("ptBridgeBadge");
    try {
      const res = await bridgeFetch(`/api/ping`);
      const data = await res.json();
      if (data && data.ok) {
        const wasOffline = !bridgeOnline;
        bridgeOnline = true;
        initialCheckDone = true;
        lastComputerName = data.computer || "";

        if (badge) {
          badge.className = "pill pill-ok";
          if (isScanning) {
            badge.textContent = `⏳ เชื่อมต่อ Windows Live Bridge แล้ว — กำลังสแกน 200 รายการ...`;
          } else {
            badge.textContent = `🟢 เชื่อมต่อ Windows Live Bridge แล้ว (${lastComputerName})`;
          }
        }

        // สแกนค่าจริงทั้ง 200 รายการให้อัตโนมัติทันทีที่เชื่อมต่อ Bridge สำเร็จครั้งแรก
        if ((wasOffline || !hasCompletedInitialScan) && !hasCompletedInitialScan && !isScanning) {
          runLiveSystemCheck(false);
        }
        return true;
      }
    } catch {
      bridgeOnline = false;
      initialCheckDone = true;
      if (badge) {
        badge.className = "pill pill-warn";
        badge.textContent = "🟡 ยังไม่เชื่อมต่อ Live Bridge (กรุณาเปิด Start_Pree_Tuner_Live.bat)";
      }
    }
    return false;
  }

  async function applySingleItemLive(item, btnEl, refreshModal = false) {
    if (!bridgeOnline) {
      notifyToast("กรุณาเปิดไฟล์ Start_Pree_Tuner_Live.bat ก่อนสั่งปรับค่า", item.id, true);
      return false;
    }
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "⏳ กำลังปรับลงเครื่อง...";
    }
    try {
      const res = await bridgeFetch(`/api/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, name: item.name, command: item.command })
      });
      const data = await res.json();
      if (data && data.ok) {
        item.audited = true;
        item.approved = true;
        if (liveVerifyMap[item.id]) {
          liveVerifyMap[item.id].applied = true;
        }
        if (typeof saveState === "function") saveState();
        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
        if (typeof renderBottomRightNotifier === "function") renderBottomRightNotifier();
        decorateCardsWithLiveStatus();
        notifyToast(`ปรับลง Windows สำเร็จ: ${item.name}`, item.id, false);
        if (refreshModal) {
          await runLiveSystemCheck(true);
        }
        return true;
      } else {
        notifyToast(`ปรับไม่สำเร็จ (${data.error || "ไม่รองรับบนเครื่องนี้"})`, item.id, true);
        if (btnEl) btnEl.textContent = "ยืนยันปรับค่า";
        return false;
      }
    } catch {
      notifyToast("ขาดการเชื่อมต่อกับ Live Bridge", item.id, true);
      if (btnEl) btnEl.textContent = "ยืนยันปรับค่า";
      return false;
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  async function runLiveSystemCheck(openModal = true) {
    if (isScanning) {
      showScanWaitAlert();
      return;
    }

    if (!bridgeOnline) {
      const ok = await checkBridgeConnection();
      if (!ok) {
        if (openModal) notifyToast("กรุณาเปิดไฟล์ Start_Pree_Tuner_Live.bat แล้วลองใหม่อีกครั้ง", "", true);
        return;
      }
    }

    isScanning = true;
    const badge = document.getElementById("ptBridgeBadge");
    const checkBtn = document.getElementById("btnLiveSystemCheck");
    const rescanBtn = document.getElementById("btnRescanLiveModal");
    if (badge) {
      badge.className = "pill pill-ok";
      badge.textContent = "⏳ เชื่อมต่อ Windows Live Bridge แล้ว — กำลังสแกน 200 รายการ...";
    }
    if (checkBtn) {
      checkBtn.disabled = true;
      checkBtn.textContent = "⏳ กำลังสแกนค่าจริงทั้ง 200 รายการ...";
    }
    if (rescanBtn) {
      rescanBtn.disabled = true;
      rescanBtn.textContent = "⏳ กำลังสแกน...";
    }

    try {
      const res = await bridgeFetch(`/api/verify`);
      const data = await res.json();
      if (data && data.ok && data.itemsMap) {
        liveVerifyMap = data.itemsMap;
        hasCompletedInitialScan = true;

        // แยกสถานะตามค่าจริงในเครื่องผู้ใช้:
        // - ถ้าปรับไว้อยู่แล้ว (info.applied === true) -> ขึ้นว่าอนุมัติ/ปรับแล้ว
        // - ถ้ายังไม่ปรับ (info.applied === false) -> คง approved = false ปล่อยไว้ให้ผู้ใช้กดปรับเอง
        if (typeof OPTIMIZATION_ITEMS !== "undefined") {
          OPTIMIZATION_ITEMS.forEach((item) => {
            const info = liveVerifyMap[item.id];
            if (info) {
              item.audited = true;
              item.approved = Boolean(info.applied);
            }
          });
        }

        if (typeof saveState === "function") saveState();
        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
        if (typeof renderBottomRightNotifier === "function") renderBottomRightNotifier();
        decorateCardsWithLiveStatus();

        const all = getMerged200Items();
        const appliedCount = all.filter((r) => r.applied).length;
        const unappliedCount = all.length - appliedCount;

        const tabUn = document.getElementById("tabLvUnapplied");
        const tabAp = document.getElementById("tabLvApplied");
        if (tabUn) tabUn.textContent = `🟡 ยังไม่ปรับ (${unappliedCount})`;
        if (tabAp) tabAp.textContent = `🟢 ปรับแล้ว (${appliedCount})`;

        const summary = document.getElementById("lvSummaryBanner");
        if (summary) {
          summary.innerHTML = `<strong>ผลตรวจค่าจริงในเครื่องครบทั้ง 200 รายการ (เวลา ${data.timestamp}):</strong> 🟢 ปรับแล้ว <strong style="color:var(--status-ok-text);">${appliedCount} รายการ</strong> &nbsp;|&nbsp; 🟡 ยังไม่ปรับ <strong style="color:#b45309;">${unappliedCount} รายการ</strong>`;
        }
        renderVerifyModalList();
        finishScanWaitAlert(appliedCount, unappliedCount);

        if (openModal) {
          document.getElementById("liveVerifyModal").classList.remove("hidden");
        }
      }
    } catch (err) {
      hasCompletedInitialScan = true;
      const waitModal = document.getElementById("ptScanWaitModal");
      if (waitModal) waitModal.classList.add("hidden");
      notifyToast(`เกิดข้อผิดพลาดระหว่างอ่านค่าจริงจากเครื่อง (${err.message || ""})`, "", true);
    } finally {
      isScanning = false;
      if (badge && bridgeOnline) {
        badge.className = "pill pill-ok";
        badge.textContent = `🟢 เชื่อมต่อ Windows Live Bridge แล้ว (${lastComputerName})`;
      }
      if (checkBtn) {
        checkBtn.disabled = false;
        checkBtn.textContent = "🔍 เช็คค่าจริงทั้ง 200 รายการ (แยกปรับแล้ว/ยังไม่ปรับ)";
      }
      if (rescanBtn) {
        rescanBtn.disabled = false;
        rescanBtn.textContent = "🔄 สแกนใหม่";
      }
    }
  }

  async function autoFixAllUnapplied() {
    if (shouldBlockForPendingScan()) {
      showScanWaitAlert();
      return;
    }
    const unapplied = getMerged200Items().filter((r) => !r.applied && !r.proofLocked);
    if (!unapplied.length) {
      notifyToast("รายการทั่วไปปรับติดครบหมดแล้ว!");
      return;
    }
    const btn = document.getElementById("btnAutoFixAllUnapplied");
    if (btn) {
      btn.disabled = true;
      btn.textContent = `⏳ กำลังปรับ ${unapplied.length} รายการ...`;
    }
    for (const row of unapplied) {
      await bridgeFetch(`/api/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: row.code, name: row.name, command: row.fixCmd })
      });
    }
    if (btn) {
      btn.disabled = false;
      btn.textContent = "⚡ ปรับข้อที่ยังไม่ติดทั้งหมด";
    }
    notifyToast(`สั่งปรับค่าที่เหลือ ${unapplied.length} รายการลง Windows เรียบร้อย!`);
    await runLiveSystemCheck(true);
  }

  function jumpToCardByCode(code) {
    const modal = document.getElementById("liveVerifyModal");
    if (modal) modal.classList.add("hidden");

    const cards = Array.from(document.querySelectorAll(".param-item"));
    const targetCard = cards.find((card) => {
      const codeEl = card.querySelector(".param-code");
      return codeEl && codeEl.textContent.trim() === code;
    });

    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      const prevShadow = targetCard.style.boxShadow;
      targetCard.style.boxShadow = "0 0 0 3px #f59e0b";
      setTimeout(() => {
        targetCard.style.boxShadow = prevShadow;
      }, 2200);
    } else {
      notifyToast(`ไม่พบการ์ด ${code} ในตัวกรองปัจจุบัน (ลองเปลี่ยนตัวกรองด้านบนเป็น "ทั้งหมด")`, code, true);
    }
  }

  // ดักจับการคลิกปุ่ม "ยืนยันปรับค่า" และ "ตรวจค่าเดิม" (Capture Phase)
  document.addEventListener(
    "click",
    async (e) => {
      const approveBtn = e.target.closest('[data-action="approve"], [data-action="toggle-approve"]');
      const auditBtn = e.target.closest('[data-action="audit"]');
      const fullAuditBtn = e.target.closest("#btnRunFullAudit");

      // 1. หากระบบกำลังสแกนเครื่องอยู่ (หรือเพิ่งเข้าหน้าเว็บและกำลังเริ่มสแกนอัตโนมัติ)
      // ให้ขึ้นแจ้งเตือนกลางจอว่าต้องรอสแกนเครื่องเสร็จก่อน
      if ((approveBtn || auditBtn || fullAuditBtn) && shouldBlockForPendingScan()) {
        e.stopImmediatePropagation();
        e.preventDefault();
        showScanWaitAlert();
        return;
      }

      // 2. เมื่อสแกนเสร็จแล้ว และผู้ใช้กดปุ่ม "ยืนยันปรับค่า"
      if (approveBtn && typeof OPTIMIZATION_ITEMS !== "undefined") {
        const id = approveBtn.getAttribute("data-id");
        const item = OPTIMIZATION_ITEMS.find((x) => x.id === id);
        if (item && bridgeOnline && !item.proofLocked) {
          e.stopImmediatePropagation();
          e.preventDefault();
          if (item.approved && liveVerifyMap[item.id] && liveVerifyMap[item.id].applied) {
            notifyToast(`รายการนี้ปรับค่าใน Windows เรียบร้อยแล้ว (${item.name})`, item.id, false);
            return;
          }
          await applySingleItemLive(item, approveBtn, false);
        }
      }

      // 3. ปุ่มปรับค่าทันทีภายในหน้าต่าง Modal ผลตรวจ 200 รายการ
      const lvFixBtn = e.target.closest("[data-lv-fix]");
      if (lvFixBtn) {
        if (shouldBlockForPendingScan()) {
          showScanWaitAlert();
          return;
        }
        const code = lvFixBtn.getAttribute("data-lv-fix");
        const row = getMerged200Items().find((x) => x.code === code);
        if (row) {
          await applySingleItemLive({ id: row.code, name: row.name, command: row.fixCmd }, lvFixBtn, true);
        }
      }

      // 4. ปุ่มเลื่อนไปยังการ์ดรายการนั้น
      const lvJumpBtn = e.target.closest("[data-lv-jump]");
      if (lvJumpBtn) {
        const code = lvJumpBtn.getAttribute("data-lv-jump");
        if (code) jumpToCardByCode(code);
      }
    },
    true
  );

  const observer = new MutationObserver(() => decorateCardsWithLiveStatus());

  window.addEventListener("DOMContentLoaded", () => {
    injectTopbarControls();
    injectVerifyModal();
    injectScanWaitModal();
    const container = document.getElementById("sectionsContainer");
    if (container) observer.observe(container, { childList: true, subtree: true });
    checkBridgeConnection();
    setInterval(checkBridgeConnection, 3000);
  });
})();