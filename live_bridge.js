(function () {
  const CANDIDATE_URLS = ["http://localhost:48920", "http://127.0.0.1:48920"];
  let activeBridgeUrl = CANDIDATE_URLS[0];
  let bridgeOnline = false;
  let liveVerifyMap = {};
  let modalFilter = "ALL";
  let modalSearch = "";
  let isScanning = false;
  let hasCompletedMachineScan = false;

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
      descEl.textContent = "ระบบกำลังอ่านค่าจริงทั้ง 200 รายการจาก Windows กรุณารอให้สแกนเสร็จก่อนจึงจะกดตรวจค่าเดิมหรือยืนยันปรับค่าได้";
      scanNowBtn.style.display = "none";
    } else {
      titleEl.textContent = "ต้องรอสแกนเครื่องเสร็จก่อน";
      descEl.textContent = "กรุณากดสแกนตรวจสอบเครื่องให้เสร็จก่อน หากค่าไหนเครื่องปรับไว้อยู่แล้วระบบจะขึ้นอนุมัติให้อัตโนมัติ ส่วนค่าที่ยังไม่ปรับคุณสามารถกดเลือกปรับเองได้";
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
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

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
    if (typeof OPTIMIZATION_ITEMS === "undefined") return Object.values(liveVerify