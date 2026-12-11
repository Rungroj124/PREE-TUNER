(function () {
  const CANDIDATE_URLS = ["http://localhost:48920", "http://127.0.0.1:48920"];
  let activeBridgeUrl = CANDIDATE_URLS[0];
  let bridgeOnline = false;
  let liveVerifyMap = {};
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

  function ensureBridgeStyles() {
    if (document.getElementById("ptLiveBridgeInlineStyles")) return;
    const style = document.createElement("style");
    style.id = "ptLiveBridgeInlineStyles";
    style.textContent = `
      @keyframes ptSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes ptPulseBar {
        0% { width: 18%; margin-left: 0%; }
        50% { width: 55%; margin-left: 25%; }
        100% { width: 18%; margin-left: 82%; }
      }
      .pt-spinner {
        width: 28px;
        height: 28px;
        border: 3.5px solid #fde68a;
        border-top-color: #d97706;
        border-radius: 50%;
        animation: ptSpin 0.85s linear infinite;
      }
      .pt-progress-track {
        width: 100%;
        height: 8px;
        background: #f4f4f5;
        border-radius: 999px;
        overflow: hidden;
        margin: 14px 0 6px 0;
        border: 1px solid #e4e4e7;
      }
      .pt-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #f59e0b, #16a34a);
        border-radius: 999px;
        animation: ptPulseBar 1.4s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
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
    toast.style.cssText = `padding:10px 14px;border-radius:8px;font-size:13px;box-shadow:0 6px 18px rgba(0,0,0,0.14);border:1px solid ${
      isError ? "#fca5a5" : "#86efac"
    };background:${isError ? "#fef2f2" : "#f0fdf4"};color:${isError ? "#991b1b" : "#166534"};`;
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
    ensureBridgeStyles();
    if (document.getElementById("ptCenterScanAlertModal")) return;
    const modal = document.createElement("div");
    modal.id = "ptCenterScanAlertModal";
    modal.className = "modal-backdrop hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.style.zIndex = "10080";
    modal.innerHTML = `
      <div class="modal-card" style="max-width:480px;text-align:center;padding:28px 24px;box-shadow:0 20px 45px rgba(0,0,0,0.22);">
        <div id="ptCenterIconWrap" style="width:60px;height:60px;margin:0 auto 14px auto;border-radius:50%;background:#fef3c7;border:2px solid #f59e0b;display:flex;align-items:center;justify-content:center;font-size:28px;">
          <div class="pt-spinner"></div>
        </div>
        <h3 id="ptCenterAlertTitle" style="margin:0 0 8px 0;font-size:19px;font-weight:700;color:#18181b;">
          กำลังสแกนเครื่อง...
        </h3>
        <p id="ptCenterAlertDesc" style="margin:0 0 14px 0;font-size:14px;color:#52525b;line-height:1.65;">
          ระบบกำลังตรวจสอบค่าจริงทั้ง 200 รายการใน Windows กรุณารอให้สแกนเสร็จก่อนจึงจะสามารถปรับค่าได้
        </p>
        <div id="ptCenterProgressWrap" class="pt-progress-track">
          <div class="pt-progress-fill"></div>
        </div>
        <div id="ptCenterSummaryPill" style="display:none;margin:14px 0 18px 0;padding:10px 14px;border-radius:8px;background:#f0fdf4;border:1px solid #86efac;color:#166534;font-size:13.5px;font-weight:600;"></div>
        <div id="ptCenterActions" style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <button type="button" id="btnCenterDownloadBat" class="btn btn-primary" style="background:#166534;display:none;">
            🔌 ดาวน์โหลดไฟล์ .bat เพื่อเชื่อมต่อ
          </button>
          <button type="button" id="btnCenterCloseAlert" class="btn btn-primary" style="display:none;">
            ตกลง / เริ่มปรับแต่งเลย
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("btnCenterCloseAlert").addEventListener("click", () => {
      if (isScanning) return;
      modal.classList.add("hidden");
    });

    document.getElementById("btnCenterDownloadBat").addEventListener("click", () => {
      downloadBridgeLauncher();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal && !isScanning) {
        modal.classList.add("hidden");
      }
    });
  }

  function showCenterScanAlert(mode = "SCANNING", summaryData = null) {
    injectCenterAlertModal();
    const modal = document.getElementById("ptCenterScanAlertModal");
    const iconWrap = document.getElementById("ptCenterIconWrap");
    const titleEl = document.getElementById("ptCenterAlertTitle");
    const descEl = document.getElementById("ptCenterAlertDesc");
    const progressWrap = document.getElementById("ptCenterProgressWrap");
    const summaryPill = document.getElementById("ptCenterSummaryPill");
    const dlBtn = document.getElementById("btnCenterDownloadBat");
    const closeBtn = document.getElementById("btnCenterCloseAlert");

    if (mode === "SCANNING") {
      iconWrap.style.background = "#fef3c7";
      iconWrap.style.borderColor = "#f59e0b";
      iconWrap.innerHTML = `<div class="pt-spinner"></div>`;
      titleEl.textContent = "⏳ กำลังสแกนเครื่อง...";
      descEl.textContent =
        "ระบบกำลังตรวจสอบค่าจริงทั้ง 200 รายการใน Windows ของคุณ กรุณารอสักครู่ (ยังไม่สามารถปรับค่าได้จนกว่าจะสแกนเสร็จ)";
      progressWrap.style.display = "block";
      summaryPill.style.display = "none";
      dlBtn.style.display = "none";
      closeBtn.style.display = "none";
    } else if (mode === "DONE") {
      iconWrap.style.background = "#dcfce7";
      iconWrap.style.borderColor = "#22c55e";
      iconWrap.innerHTML = "✅";
      titleEl.textContent = "สแกนเครื่องเสร็จเรียบร้อยแล้ว!";
      descEl.textContent =
        "ระบบได้แยกหัวข้อที่ปรับไว้แล้วและยังไม่ปรับให้เรียบร้อย ตอนนี้คุณสามารถเลือกปรับแต่งค่าต่างๆ บนหน้าเว็บได้แล้ว";
      progressWrap.style.display = "none";
      if (summaryData) {
        summaryPill.style.display = "block";
        summaryPill.innerHTML = `🟢 ปรับแล้ว ${summaryData.applied} รายการ &nbsp;|&nbsp; 🟡 ยังไม่ปรับ ${summaryData.unapplied} รายการ (ทั้งหมด 200 รายการ)`;
      } else {
        summaryPill.style.display = "none";
      }
      dlBtn.style.display = "none";
      closeBtn.style.display = "inline-flex";
      closeBtn.textContent = "ตกลง / เริ่มปรับแต่งเลย";
    } else {
      iconWrap.style.background = "#fef3c7";
      iconWrap.style.borderColor = "#f59e0b";
      iconWrap.innerHTML = "🔌";
      titleEl.textContent = "กรุณาเชื่อมต่อไฟล์ .bat และรอสแกนเครื่องก่อน";
      descEl.textContent =
        "กรุณากดปุ่ม 'เชื่อมต่อ Windows' เพื่อดาวน์โหลดและเปิดไฟล์ Start_Pree_Tuner_Live.bat เมื่อระบบสแกนเครื่องเสร็จแล้วจึงจะสามารถปรับค่าได้";
      progressWrap.style.display = "none";
      summaryPill.style.display = "none";
      dlBtn.style.display = "inline-flex";
      closeBtn.style.display = "inline-flex";
      closeBtn.textContent = "ปิดหน้าต่าง";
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
      notifyToast("ดาวน์โหลด Start_Pree_Tuner_Live.bat เรียบร้อย! ดับเบิลคลิกเปิดไฟล์ได้เลย");
    } catch {
      notifyToast("ไม่พบไฟล์ Start_Pree_Tuner_Live.bat ในโฮสต์ กรุณาอัปโหลดไฟล์ทั้งหมดลง GitHub", fname, true);
    }
  }

  function setupTopbarControls() {
    const bar = document.querySelector(".topbar-actions");
    if (!bar) return;

    const oldVerifyBtn = document.getElementById("btnLiveSystemCheck");
    if (oldVerifyBtn) oldVerifyBtn.remove();

    let statusPill = document.getElementById("ptBridgeBadge");
    if (!statusPill) {
      statusPill = document.createElement("span");
      statusPill.id = "ptBridgeBadge";
      statusPill.className = "pill pill-warn";
      statusPill.style.display = "inline-flex";
      statusPill.style.alignItems = "center";
      statusPill.textContent = "🟡 ยังไม่เชื่อมต่อ Windows";
      bar.prepend(statusPill);
    }

    let dlBridgeBtn = document.getElementById("btnDownloadBridgeFiles");
    if (!dlBridgeBtn) {
      dlBridgeBtn = document.createElement("button");
      dlBridgeBtn.id = "btnDownloadBridgeFiles";
      dlBridgeBtn.type = "button";
      dlBridgeBtn.className = "btn btn-primary";
      dlBridgeBtn.style.background = "#166534";
      dlBridgeBtn.textContent = "🔌 เชื่อมต่อ Windows (ดาวน์โหลด .bat)";
      bar.insertBefore(dlBridgeBtn, statusPill.nextSibling);
    }

    if (!dlBridgeBtn.dataset.bound) {
      dlBridgeBtn.dataset.bound = "1";
      dlBridgeBtn.addEventListener("click", downloadBridgeLauncher);
    }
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
    const dlBtn = document.getElementById("btnDownloadBridgeFiles");
    try {
      const res = await bridgeFetch(`/api/ping`);
      const data = await res.json();
      if (data && data.ok) {
        bridgeOnline = true;
        if (badge) {
          badge.className = "pill pill-ok";
          badge.textContent = `🟢 เชื่อมต่อ Windows แล้ว (${data.computer})`;
        }
        if (dlBtn) {
          dlBtn.textContent = "🟢 เชื่อมต่อแล้ว (โหลด .bat อีกครั้ง)";
        }
        if (!firstConnected) {
          firstConnected = true;
          await runAutoMachineScan();
        }
        return true;
      }
    } catch {
      bridgeOnline = false;
      firstConnected = false;
      hasCompletedMachineScan = false;
      if (badge) {
        badge.className = "pill pill-warn";
        badge.textContent = "🟡 ยังไม่เชื่อมต่อ Windows";
      }
      if (dlBtn) {
        dlBtn.textContent = "🔌 เชื่อมต่อ Windows (ดาวน์โหลด .bat)";
      }
    }
    return false;
  }

  async function runAutoMachineScan() {
    if (isScanning) {
      showCenterScanAlert("SCANNING");
      return;
    }

    isScanning = true;
    resetStateBeforeScan();
    showCenterScanAlert("SCANNING");

    try {
      const res = await bridgeFetch(`/api/verify`);
      const data = await res.json();
      if (data && data.ok && data.itemsMap) {
        liveVerifyMap = data.itemsMap;
        hasCompletedMachineScan = true;

        let appliedCount = 0;
        let totalCount = 200;
        if (typeof OPTIMIZATION_ITEMS !== "undefined") {
          totalCount = OPTIMIZATION_ITEMS.length;
          OPTIMIZATION_ITEMS.forEach((item) => {
            const info = liveVerifyMap[item.id];
            if (info) {
              item.audited = true;
              item.approved = !!info.applied;
              if (info.applied) appliedCount++;
            }
          });
        }

        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
        decorateCardsWithLiveStatus();

        isScanning = false;
        showCenterScanAlert("DONE", {
          applied: appliedCount,
          unapplied: Math.max(0, totalCount - appliedCount)
        });
        return;
      }
      throw new Error("Invalid verify payload");
    } catch (err) {
      isScanning = false;
      hasCompletedMachineScan = false;
      const modal = document.getElementById("ptCenterScanAlertModal");
      if (modal) modal.classList.add("hidden");
      notifyToast(`เกิดข้อผิดพลาดระหว่างสแกนเครื่อง (${err.message || ""})`, "", true);
    }
  }

  async function applySingleItemLive(item, btnEl) {
    if (!bridgeOnline || isScanning || !hasCompletedMachineScan) {
      showCenterScanAlert(isScanning ? "SCANNING" : "NEED_CONNECT");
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
        liveVerifyMap[item.id] = {
          ...(liveVerifyMap[item.id] || {}),
          applied: true,
          current: item.targetVal
        };
        if (typeof updateStats === "function") updateStats();
        if (typeof renderSections === "function") renderSections();
        decorateCardsWithLiveStatus();
        notifyToast(`ปรับลง Windows สำเร็จ: ${item.name}`, item.id, false);
        return true;
      } else {
        notifyToast(`ปรับไม่สำเร็จ (${data.error || "ไม่รองรับบนเครื่องนี้"})`, item.id, true);
        return false;
      }
    } catch {
      notifyToast("ขาดการเชื่อมต่อกับ Windows Bridge", item.id, true);
      return false;
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  document.addEventListener(
    "click",
    async (e) => {
      const guardedAction = e.target.closest(
        '[data-action="toggle-audit"], [data-action="toggle-approve"], #btnRunFullAudit'
      );
      if (guardedAction && (!bridgeOnline || isScanning || !hasCompletedMachineScan)) {
        e.stopImmediatePropagation();
        e.preventDefault();
        showCenterScanAlert(isScanning ? "SCANNING" : "NEED_CONNECT");
        return;
      }

      const approveBtn = e.target.closest('[data-action="toggle-approve"]');
      if (approveBtn && typeof OPTIMIZATION_ITEMS !== "undefined") {
        const id = approveBtn.getAttribute("data-id");
        const item = OPTIMIZATION_ITEMS.find((x) => x.id === id);
        if (item && !item.approved && !item.proofLocked) {
          e.stopImmediatePropagation();
          e.preventDefault();
          await applySingleItemLive(item, approveBtn);
        }
      }
    },
    true
  );

  const observer = new MutationObserver(() => decorateCardsWithLiveStatus());

  window.addEventListener("DOMContentLoaded", () => {
    setupTopbarControls();
    injectCenterAlertModal();
    const container = document.getElementById("sectionsContainer");
    if (container) observer.observe(container, { childList: true, subtree: true });
    checkBridgeConnection();
    setInterval(checkBridgeConnection, 2000);
  });
})();