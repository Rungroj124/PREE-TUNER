(function () {
  const CANDIDATE_URLS = ["http://localhost:48920", "http://127.0.0.1:48920"];
  let activeBridgeUrl = CANDIDATE_URLS[0];
  let bridgeOnline = false;
  let liveVerifyMap = {};
  let modalFilter = "ALL";
  let modalSearch = "";
  let firstConnected = false;
  let isScanning = false;
  let hasCompletedMachineScan = false;

  async function bridgeFetch(path, options = {}) {
    if (window.location.port === "48920") {
      try {
        const sameRes = await fetch(path, options);
        if (sameRes.ok) return sameRes;
      } catch {}
    }
    let lastErr;
    const urls = [activeBridgeUrl, ...CANDATE_URLS.filter((u) => u !== activeBridgeUrl)];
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

  function ensureToastStack() {
    let stack = document.getElementById("ptToastStack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "ptToastStack";
      stack.style.cssText =
        "position:fixed;bottom:18px;right:18px;z-index:10060;display:flex;flex-direction:column;gap:8px;max-width:360px;";
      document.body.appendChild(stack);
    }
    return stack;
  }

  function notifyToast(text, code = "", isError = false) {
    const stack = ensureToastStack();
    const toast = document.createElement("div");
    toast.className = `pt-toast ${isError ? "toast-undo" : "toast-ok"}`;
    if (!toast.style.background) {
      toast.style.cssText = `padding:10px 14px;border-radius:8px;font-size:13px;box-shadow:0 6px 18px rgba(0,0,0,0.14);border:1px solid ${
        isError ? "#fca5a5" : "#86efac"
      };background:${isError ? "#fef2f2" : "#f0fdf4"};color:${isError ? "#991b1b" : "#166534"};`;
    }
    toast.innerHTML = `${code ? `<strong class="pt-toast-code">[${code}]</strong> ` : ""}<span>${text}</span>`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 4000);
  }

  function resetStateBeforeScan() {
    hasCompletedMachineScan = false;
    try {
      localStorage.removeItem("pree_tuner_state_v1");
    } catch {}
    if (typeof OPTIMIZATION_ITEMS !== "undefined") {
      OPTIMIZATION_ITEMS.forEach((item) => {
        item.audited = false;
        item.approved = false;
      });
    }
    if (typeof updateStats === "function") updateStats();
    if (typeof renderSections === "function") renderSections();
    if (typeof renderBottomRightNotifier === "function") renderBottomRightNotifier();
  }

  function injectCenterAlertModal() {
    if (document.getElementById("ptCenterScanAlertModal")) return;
    const modal = document.createElement("div");
    modal.id = "ptCenterScanAlertModal";
    modal.className = "modal-backdrop hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.style.zIndex = "10050";
    modal.innerHTML = `
      <div class="modal-card" style="max-width:460px;text-align:center;padding:24px 22px;">
        <div style="width:54px;height:54px;margin:0 auto 14px auto;border-radius:50%;background:#fef3c7;border:2px solid #f59e0b;display:flex;align-items:center;justify-content:center;font-size:26px;">
          ⏳
        </div>
        <h3 id="ptCenterAlertTitle" style="margin:0 0 8px 0;font-size:18px;color:#18181b;">
          ต้องรอสแกนเครื่องเสร็จก่อน
        </h3>
        <p id="ptCenterAlertDesc" style="margin:0 0 20px 0;font-size:13.5px;color:#52525b;line-height:1.6;">
          กรุณากดสแกนตรวจสอบค่าจริงในเครื่องทั้ง 200 รายการให้เสร็จก่อน เพื่อให้ระบบแยกหัวข้อที่เครื่องปรับไว้แล้วกับหัวข้อที่ยังไม่ปรับ
        </p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button type="button" id="btnCenterStartScanNow" class="btn btn-primary" style="background:#166534;">
            🔍 เริ่มสแกนเครื่องตอนนี้เลย
          </button>
          <button type="button" id="btnCenterCloseAlert" class="btn btn-secondary">
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("btnCenterCloseAlert").addEventListener("click", () => {
      modal.classList.add("hidden");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
    document.getElementById("btnCenterStartScanNow").addEventListener("click", () => {
      modal.classList.add("hidden");
      runLiveSystemCheck(true);
    });
  }

  function showCenterScanAlert(scanningInProgress = false) {
    injectCenterAlertModal();
    const modal = document.getElementById("ptCenterScanAlertModal");
    const titleEl = document.getElementById("ptCenterAlertTitle");
    const descEl = document.getElementById("ptCenterAlertDesc");
    const scanNowBtn = document.getElementById("btnCenterStartScanNow");

    if (scanningInProgress) {
      titleEl.textContent = "กำลังสแกนเครื่องอยู่ กรุณารอสักครู่...";
      descEl.textContent =
        "ระบบกำลังอ่านค่าจริงทั้ง 200 รายการจาก Windows กรุณารอให้สแกนเสร็จก่อนจึงจะกดตรวจค่าเดิมหรือยืนยันปรับค่าได้";
      scanNowBtn.style.display = "none";
    } else {
      titleEl.textContent = "ต้องรอสแกนเครื่องเสร็จก่อน";
      descEl.textContent =
        "กรุณากดสแกนตรวจสอบเครื่องให้เสร็จก่อน หากค่าไหนเครื่องปรับไว้อยู่แล้วระบบจะขึ้นอนุมัติให้อัตโนมัติ ส่วนค่าที่ยังไม่ปรับคุณสามารถกดเลือกปรับเองได้";
      scanNowBtn.style.display = "inline-flex";
    }

    modal.classList.remove("hidden");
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
    verifyBtn.textContent = "🔍 สแกนตรวจสอบเครื่อง (200 รายการ)";
    verifyBtn.addEventListener("click", () => runLiveSystemCheck(true));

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
            <p id="lvSubtitle">รายการที่เครื่องปรับไว้แล้วจะขึ้น "อนุมัติแล้ว" บนการ์ดอัตโนมัติ ส่วนที่ยังไม่ปรับคุณสามารถเลือกปรับเองได้</p>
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
              <input type="search" id="lvSearchInput" placeholder="ค้นหารหัสหรือชื่อ เช่น NET-C.4, DNS..." style="padding:6px 10px;border:1px solid var(--border-subtle);border-radius:6px;font-size:12.5px;" />
              <button type="button" id="btnRescanLiveModal" class="btn btn-sm btn-secondary">🔄 สแกนใหม่</button>
              <button type="button" id="btnCreateRestoreLive" class="btn btn-sm btn-secondary">💾 สร้างจุดกู้คืน</button>
              <button type="button" id="btnAutoFixAllUnapplied" class="btn btn-sm btn-primary">⚡ ปรับข้อที่ยังไม่ติดทั้งหมด</button>
            </div>
          </div>
          <div id="lvSummaryBanner" class="proof-result-box">กำลังอ่านค่าทั้ง 200 รายการจากเครื่อง...</div>
          <div id="lvResultsList" style="display:flex;flex-direction:column;gap:14px;max-height:56vh;overflow-y:auto;padding-right:6px;"></div>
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

    document.getElementById("btnRescanLiveModal").addEventListener("click", () => runLiveSystemCheck(true));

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
              .map((r) => {
                let actionHtml = `<span style="font-size:12px;font-weight:700;color:var(--status-ok-text);white-space:nowrap;">✓ ตรงเกณฑ์</span>`;
                if (!isAppliedGroup) {
                  actionHtml = r.proofLocked
                    ? `<button type="button" class="btn btn-sm btn-warning" data-lv-open-proof="${r.code}">🔒 ปลดล็อก Proof-Gate</button>`
                    : `<button type="button" class="btn btn-sm btn-primary" data-lv-fix="${r.code}">ปรับค่านี้ทันที</button>`;
                }
                return `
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
                    ${actionHtml}
                  </div>
                `;
              })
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
    const prevScroll = container.scrollTop;

    let all = getMerged200Items();
    if (modalSearch) {
      all = all.filter((r) =>
        `${r.code} ${r.name} ${r.current} ${r.target} ${r.secTitle}`.toLowerCase().includes(modalSearch)
      );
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
    container.scrollTop = prevScroll;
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

  async function checkBridgeConnection() {
    const badge = document.getElementById("ptBridgeBadge");
    try {
      const res = await bridgeFetch(`/api/ping`);
      const data = await res.json();
      if (data && data.ok) {
        bridgeOnline = true;
        if (badge) {
          badge.className = "pill pill-ok";
          badge.textContent = `🟢 เชื่อมต่อ Windows Live Bridge แล้ว (${data.computer})`;
        }
        if (!firstConnected) {
          firstConnected = true;
          await runLiveSystemCheck(false);
        }
        return true;
      }
    } catch {
      bridgeOnline = false;
      firstConnected = false;
      if (badge) {
        badge.className = "pill pill-warn";
        badge.textContent = "🟡 ยังไม่เชื่อมต่อ Live Bridge (กรุณาเปิด Start_Pree_Tuner_Live.bat)";
      }
    }
    return false;
  }

  async function applySingleItemLive(item, btnEl, keepModalOpen = false) {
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
        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
        notifyToast(`ปรับลง Windows สำเร็จ: ${item.name}`, item.id, false);
        await runLiveSystemCheck(keepModalOpen);
        return true;
      } else {
        notifyToast(`ปรับไม่สำเร็จ (${data.error || "ไม่รองรับบนเครื่องนี้"})`, item.id, true);
        return false;
      }
    } catch {
      notifyToast("ขาดการเชื่อมต่อกับ Live Bridge", item.id, true);
      return false;
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  async function runLiveSystemCheck(openModal = true) {
    if (isScanning) {
      if (openModal) showCenterScanAlert(true);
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
    resetStateBeforeScan();

    const checkBtn = document.getElementById("btnLiveSystemCheck");
    const rescanBtn = document.getElementById("btnRescanLiveModal");
    if (checkBtn) {
      checkBtn.disabled = true;
      checkBtn.textContent = "⏳ กำลังสแกนค่าจริงทั้ง 200 รายการ...";
    }
    if (rescanBtn) rescanBtn.disabled = true;

    try {
      const res = await bridgeFetch(`/api/verify`);
      const data = await res.json();
      if (data && data.ok && data.itemsMap) {
        liveVerifyMap = data.itemsMap;
        hasCompletedMachineScan = true;

        if (typeof OPTIMIZATION_ITEMS !== "undefined") {
          OPTIMIZATION_ITEMS.forEach((item) => {
            const info = liveVerifyMap[item.id];
            if (info) {
              item.audited = true;
              item.approved = !!info.applied;
            }
          });
        }
        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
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

        if (openModal) {
          document.getElementById("liveVerifyModal").classList.remove("hidden");
        }
      }
    } catch (err) {
      notifyToast(`เกิดข้อผิดพลาดระหว่างอ่านค่าจริงจากเครื่อง (${err.message || ""})`, "", true);
    } finally {
      isScanning = false;
      if (checkBtn) {
        checkBtn.disabled = false;
        checkBtn.textContent = "🔍 สแกนตรวจสอบเครื่อง (200 รายการ)";
      }
      if (rescanBtn) rescanBtn.disabled = false;
    }
  }

  async function autoFixAllUnapplied() {
    if (isScanning) {
      showCenterScanAlert(true);
      return;
    }
    if (!hasCompletedMachineScan) {
      showCenterScanAlert(false);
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
    try {
      for (const row of unapplied) {
        await bridgeFetch(`/api/apply`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: row.code, name: row.name, command: row.fixCmd })
        });
      }
      notifyToast(`สั่งปรับค่าที่เหลือ ${unapplied.length} รายการลง Windows เรียบร้อย!`);
      await runLiveSystemCheck(true);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "⚡ ปรับข้อที่ยังไม่ติดทั้งหมด";
      }
    }
  }

  document.addEventListener(
    "click",
    async (e) => {
      const guardedAction = e.target.closest(
        '[data-action="audit"], [data-action="approve"], #btnRunFullAudit'
      );
      if (guardedAction && bridgeOnline && (isScanning || !hasCompletedMachineScan)) {
        e.stopImmediatePropagation();
        e.preventDefault();
        showCenterScanAlert(isScanning);
        return;
      }

      const approveBtn = e.target.closest('[data-action="approve"]');
        const id = approveBtn.getAttribute("data-id");
        const item = OPTIMIZATION_ITEMS.find((x) => x.id === id);
        if (item && !item.approved && !item.proofLocked) {
          e.stopImmediatePropagation();
          e.preventDefault();
          await applySingleItemLive(item, approveBtn, false);
          return;
        }
      }

      const lvFixBtn = e.target.closest("[data-lv-fix]");
      if (lvFixBtn) {
        const code = lvFixBtn.getAttribute("data-lv-fix");
        const row = getMerged200Items().find((x) => x.code === code);
        if (row) {
          await applySingleItemLive({ id: row.code, name: row.name, command: row.fixCmd }, lvFixBtn, true);
        }
        return;
      }

      const lvProofBtn = e.target.closest("[data-lv-open-proof]");
      if (lvProofBtn) {
        const lvModal = document.getElementById("liveVerifyModal");
        const proofModal = document.getElementById("proofModal");
        if (lvModal) lvModal.classList.add("hidden");
        if (proofModal) proofModal.classList.remove("hidden");
      }
    },
    true
  );

  const observer = new MutationObserver(() => decorateCardsWithLiveStatus());

  window.addEventListener("DOMContentLoaded", () => {
    injectTopbarControls();
    injectVerifyModal();
    const container = document.getElementById("sectionsContainer");
    if (container) observer.observe(container, { childList: true, subtree: true });
    checkBridgeConnection();
    setInterval(checkBridgeConnection, 3000);
  });
})();