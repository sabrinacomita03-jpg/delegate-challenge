/* ==========================================================================
   DELEGATE CHALLENGE – Statistiche anonime GDPR-friendly
   --------------------------------------------------------------------------
   - Non raccoglie nome, cognome, email, telefono o dati identificativi.
   - Non usa cookie di terze parti né tracker pubblicitari.
   - I contatori aggregati restano salvati in locale nel browser.
   - Se vuoi centralizzarli, puoi impostare DC_CONFIG.analytics.endpoint.
   - Per consultare i dati locali: aggiungi ?stats=1 all'URL del gioco.
   ========================================================================== */

(function () {
  const STORAGE_KEY = "delegate_challenge_stats_v1";

  function defaultData() {
    return {
      visits: 0,
      starts: 0,
      completions: 0,
      cta_clicks: 0,
      contact_sabrina: 0,
      contact_annachiara: 0,
      whatsapp_shares: 0,
      link_copies: 0,
      card_downloads: 0,
      profiles: {
        diplomatico: 0,
        oratore: 0,
        stratega: 0,
        internazionale: 0
      },
      updatedAt: new Date().toISOString()
    };
  }

  function readStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultData(), parsed, {
        profiles: Object.assign(defaultData().profiles, parsed.profiles || {})
      });
    } catch (_e) {
      return defaultData();
    }
  }

  function writeStats(data) {
    data.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_e) {
      /* localStorage non disponibile (modalità privata restrittiva): ignora silenziosamente */
    }
  }

  function sendRemote(eventName, detail) {
    const cfg = (window.DC_CONFIG && window.DC_CONFIG.analytics) || {};
    if (!cfg.enabled || !cfg.endpoint) return;
    try {
      const payload = JSON.stringify({
        event: eventName,
        detail: detail || null,
        ts: new Date().toISOString()
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(cfg.endpoint, new Blob([payload], { type: "application/json" }));
      } else {
        fetch(cfg.endpoint, { method: "POST", body: payload, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
      }
    } catch (_e) {
      /* mai bloccare l'esperienza utente */
    }
  }

  window.DCAnalytics = {
    track(eventName, profileId) {
      const cfg = (window.DC_CONFIG && window.DC_CONFIG.analytics) || {};
      if (cfg.enabled === false) return;
      const stats = readStats();
      if (eventName === "profile_result" && profileId && stats.profiles[profileId] !== undefined) {
        stats.profiles[profileId] += 1;
      } else if (typeof stats[eventName] === "number") {
        stats[eventName] += 1;
      }
      writeStats(stats);
      sendRemote(eventName, profileId || null);
    },

    getStats() {
      return readStats();
    },

    reset() {
      writeStats(defaultData());
    },

    toCsv() {
      const s = readStats();
      const rows = [
        ["Metrica", "Valore"],
        ["Visite", s.visits],
        ["Sfide iniziate", s.starts],
        ["Sfide completate", s.completions],
        ["Profilo - IL DIPLOMATICO", s.profiles.diplomatico],
        ["Profilo - L'ORATORE", s.profiles.oratore],
        ["Profilo - LO STRATEGA", s.profiles.stratega],
        ["Profilo - LA MENTE INTERNAZIONALE", s.profiles.internazionale],
        ["Clic Voglio diventare un delegato", s.cta_clicks],
        ["Clic contatto Sabrina", s.contact_sabrina],
        ["Clic contatto Annachiara", s.contact_annachiara],
        ["Condivisioni WhatsApp", s.whatsapp_shares],
        ["Copie link", s.link_copies],
        ["Download card grafica", s.card_downloads],
        ["Ultimo aggiornamento", s.updatedAt]
      ];
      return rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
    }
  };
})();
