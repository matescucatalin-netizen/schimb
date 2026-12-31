// Butonul /refresh din tabul Bot cere cursurile direct de la Worker
(function () {
  const WORKER = "https://bot-valutar.smartdeal-buyonline.workers.dev";
  const copiaza = window.copyCmd;
  window.copyCmd = async function (cmd) {
    if (cmd !== "/refresh") return copiaza(cmd);
    const info = document.getElementById("botSyncMeta");
    info.textContent = "Se verifică cursurile...";
    try {
      const r = await (await fetch(WORKER + "/app-refresh", { method: "POST" })).json();
      await window.syncBotFromFirebase();
      info.textContent = r.mesaj;
    } catch (e) {
      info.textContent = "Nu am putut contacta botul.";
    }
  };
})();

// Antet: logo, ora fără secunde și buton de refresh lângă lacăt
(function () {
  const icon = document.createElement("link");
  icon.rel = "apple-touch-icon";
  icon.href = "logo.png";
  document.head.appendChild(icon);

  const logo = document.createElement("img");
  logo.src = "logo.png";
  logo.alt = "Exchange Pro";
  logo.style.cssText = "width:32px;height:32px;border-radius:8px";

  // ceasul vechi rămâne ascuns, ca restul aplicației să meargă la fel
  const vechi = document.getElementById("liveClock");
  vechi.style.display = "none";
  const ceas = document.createElement("div");
  ceas.className = "hdr-clock";
  const arata = () => ceas.textContent =
    new Date().toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
  arata();
  setInterval(arata, 1000);
  vechi.parentNode.prepend(logo, ceas);

  const refresh = document.createElement("button");
  refresh.className = "btn-lock";
  refresh.textContent = "🔄";
  refresh.setAttribute("aria-label", "Reîncarcă aplicația");
  refresh.onclick = () => {
    refresh.disabled = true;
    // așteaptă să se termine salvarea, ca să nu se piardă ce ați scris
    (function incearca() {
      const s = document.getElementById("autosave-indicator").textContent;
      const t = document.getElementById("firebase-task-status").textContent;
      if ((s + t).includes("Se salvează")) return setTimeout(incearca, 500);
      location.reload();
    })();
  };
  const lacat = document.querySelector(".hdr-right .btn-lock");
  lacat.before(refresh);
})();
