/* ==========================================================================
   DELEGATE CHALLENGE – Ambasciatori Next Generation Italia
   Logica interattiva della sfida, calcolo profili e schermate
   ========================================================================== */

(function () {
  const cfg = window.DC_CONFIG;
  const analytics = window.DCAnalytics;
  const cardGen = window.DCCardGenerator;

  const state = {
    screen: "home", // home | mission | result | final
    missionIdx: 0,
    answers: [], // [{ missionId, optionKey, strength, scores }]
    selectedKey: null,
    result: null
  };

  const ICONS = {
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.7 2.8 4.1 6 4.1 9.5s-1.4 6.7-4.1 9.5c-2.7-2.8-4.1-6-4.1-9.5s1.4-6.7 4.1-9.5z"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><polygon points="15.8,8.2 13.5,13.5 8.2,15.8 10.5,10.5"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 20v-1.8a3.7 3.7 0 0 0-3.7-3.7H6.7A3.7 3.7 0 0 0 3 18.2V20"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M21 20v-1.8a3.7 3.7 0 0 0-2.6-3.5M15.8 4.2a3.5 3.5 0 0 1 0 6.6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.2 1.6 6L0 24l6.2-1.6a12 12 0 0 0 5.8 1.5h.1c6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.6-8.4zM12 21.8c-1.8 0-3.5-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c.1 5.4-4.3 9.8-9.7 9.8zm5.4-7.4c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2.5"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };

  function $(id) {
    return document.getElementById(id);
  }

  function getShareUrl() {
    if (window.location && window.location.protocol === "https:") {
      return window.location.origin + window.location.pathname;
    }
    return cfg.brand.publicUrl;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function computeProfile(answers) {
    const totals = {
      diplomatico: 0,
      oratore: 0,
      stratega: 0,
      internazionale: 0
    };
    const primaryHits = {
      diplomatico: 0,
      oratore: 0,
      stratega: 0,
      internazionale: 0
    };

    answers.forEach((a) => {
      Object.keys(a.scores || {}).forEach((k) => {
        const pts = Number(a.scores[k]) || 0;
        if (totals[k] !== undefined) {
          totals[k] += pts;
          if (pts >= 3) primaryHits[k] += 1;
        }
      });
    });

    const sumAll = Object.values(totals).reduce((acc, v) => acc + v, 0) || 1;
    const percentages = {};
    Object.keys(totals).forEach((k) => {
      percentages[k] = Math.round((totals[k] / sumAll) * 100);
    });

    // Spareggio deterministico: punteggio totale → numero di scelte primarie → ultima missione
    const order = ["diplomatico", "oratore", "stratega", "internazionale"];
    let winner = order[0];
    for (const k of order.slice(1)) {
      if (totals[k] > totals[winner]) {
        winner = k;
      } else if (totals[k] === totals[winner]) {
        if (primaryHits[k] > primaryHits[winner]) {
          winner = k;
        } else if (primaryHits[k] === primaryHits[winner]) {
          const lastScores = (answers[answers.length - 1] && answers[answers.length - 1].scores) || {};
          if ((lastScores[k] || 0) > (lastScores[winner] || 0)) {
            winner = k;
          }
        }
      }
    }

    return {
      profileId: winner,
      profile: cfg.profiles[winner],
      totals,
      percentages,
      strengths: answers.map((a) => a.strength)
    };
  }

  /* Esportato per i test automatici su tutte le 243 combinazioni */
  window.DCComputeProfile = computeProfile;

  function renderHeaderLogo() {
    const html = `
      <a href="#home" class="brand-lockup" id="brandHomeLink" aria-label="${esc(cfg.brand.fullTitle)}">
        <img src="${esc(cfg.brand.logoTransparent)}" alt="Logo ${esc(cfg.brand.associationName)}" class="brand-logo-img">
        <span class="brand-divider" aria-hidden="true"></span>
        <span class="brand-text">
          <strong>${esc(cfg.brand.gameName)}</strong>
          <span>${esc(cfg.brand.associationName)}</span>
        </span>
      </a>
    `;
    const slot = $("siteHeaderInner");
    if (slot) slot.innerHTML = html;
    $("brandHomeLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      state.screen = "home";
      render();
    });
  }

  function renderHome() {
    const metaHtml = cfg.hero.metaItems
      .map((item) => `<span class="meta-pill">${esc(item)}</span>`)
      .join('<span class="meta-dot" aria-hidden="true">·</span>');

    return `
      <section class="hero-screen">
        <div class="hero-bg" style="background-image:url('${esc(cfg.brand.heroImage)}')" role="img" aria-label="Palazzo di Vetro delle Nazioni Unite a New York"></div>
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="hero-association">
            <img src="${esc(cfg.brand.logoTransparent)}" alt="${esc(cfg.brand.associationName)}" class="hero-logo">
            <div class="hero-eyebrow">UN PROGETTO DI ${esc(cfg.brand.associationName).toUpperCase()}</div>
          </div>

          <h1 class="hero-title">${esc(cfg.hero.title)}</h1>
          <p class="hero-subtitle">“${esc(cfg.hero.subtitle)}”</p>
          <p class="hero-intro">${esc(cfg.hero.intro)}</p>

          <div class="hero-meta">${metaHtml}</div>

          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-lg" id="startChallengeBtn">
              ${esc(cfg.hero.ctaLabel)} ${ICONS.arrowRight}
            </button>
          </div>

          <p class="hero-payoff">${esc(cfg.brand.payoff)} · <strong>${esc(cfg.brand.programName)}</strong></p>
        </div>
      </section>

      <section class="highlights-strip">
        <div class="container highlights-grid">
          <div class="highlight-item">
            <div class="highlight-icon">${ICONS.globe}</div>
            <div>
              <strong>Scenari realistici ONU</strong>
              <span>Diplomazia, negoziazione e collaborazione internazionale in situazioni ispirate al lavoro reale dei delegati.</span>
            </div>
          </div>
          <div class="highlight-item">
            <div class="highlight-icon">${ICONS.users}</div>
            <div>
              <strong>Nessuna risposta sbagliata</strong>
              <span>Non è un test scolastico: ogni scelta valorizza una competenza utile durante una simulazione diplomatica.</span>
            </div>
          </div>
          <div class="highlight-item">
            <div class="highlight-icon">${ICONS.calendar}</div>
            <div>
              <strong>Verso NMUN New York 2027</strong>
              <span>Scopri il tuo profilo, condividi la card con gli amici e chiedi informazioni sulle prossime conferenze.</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderMission() {
    const m = cfg.missions[state.missionIdx];
    const total = cfg.missions.length;
    const progressPct = Math.round(((state.missionIdx + (state.selectedKey ? 1 : 0)) / total) * 100);
    const selectedOpt = state.selectedKey ? m.options.find((o) => o.key === state.selectedKey) : null;

    const optionsHtml = m.options.map((opt) => {
      const isSelected = state.selectedKey === opt.key;
      const isDimmed = state.selectedKey && !isSelected;
      return `
        <button
          type="button"
          class="option-card ${isSelected ? "selected" : ""} ${isDimmed ? "dimmed" : ""}"
          data-key="${esc(opt.key)}"
          aria-pressed="${isSelected ? "true" : "false"}"
        >
          <span class="option-letter">${esc(opt.key)}</span>
          <span class="option-body">
            <span class="option-label">${esc(opt.label)}</span>
          </span>
          ${isSelected ? `<span class="option-check">${ICONS.check}</span>` : ""}
        </button>
      `;
    }).join("");

    const feedbackHtml = selectedOpt
      ? `
        <div class="feedback-box" role="status" aria-live="polite">
          <div class="feedback-top">
            <span class="feedback-badge">Capacità attivata: ${esc(selectedOpt.strength)}</span>
          </div>
          <p class="feedback-text">${esc(selectedOpt.feedback)}</p>
          <div class="feedback-actions">
            <button type="button" class="btn btn-primary" id="nextMissionBtn">
              ${state.missionIdx < total - 1 ? "PROSSIMA MISSIONE" : "SCOPRI IL TUO PROFILO"} ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      `
      : `<p class="mission-hint">Seleziona la risposta che ti rispecchia di più per leggere cosa significa alle Nazioni Unite.</p>`;

    return `
      <section class="mission-section">
        <div class="container mission-wrap">
          <div class="progress-header">
            <span class="progress-step">${esc(m.code)} DI ${total}</span>
            <span class="progress-topic">${esc(m.topic)}</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:${progressPct}%"></div>
          </div>

          <article class="mission-card">
            <div class="mission-media">
              <img src="${esc(m.image)}" alt="${esc(m.imageAlt)}" class="mission-img">
              <div class="mission-media-overlay">
                <span class="mission-chip">${esc(m.code)} – ${esc(m.topic)}</span>
              </div>
            </div>

            <div class="mission-content">
              <h2 class="mission-question">“${esc(m.question)}”</h2>
              <div class="options-list">${optionsHtml}</div>
              ${feedbackHtml}
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function renderResult() {
    const res = state.result;
    const p = res.profile;
    const shareUrl = getShareUrl();
    const waText = `${cfg.share.suggestedText}\nIl mio profilo è: ${p.name}!\n${shareUrl}`;
    const waHref = `https://wa.me/?text=${encodeURIComponent(waText)}`;

    const profileRows = [
      ["diplomatico", "IL DIPLOMATICO"],
      ["oratore", "L’ORATORE"],
      ["stratega", "LO STRATEGA"],
      ["internazionale", "LA MENTE INTERNAZIONALE"]
    ].map(([id, label]) => {
      const pct = res.percentages[id] || 0;
      const isWin = id === res.profileId;
      return `
        <div class="score-row ${isWin ? "winner" : ""}">
          <div class="score-row-top">
            <span>${esc(label)}</span>
            <strong>${pct}%</strong>
          </div>
          <div class="score-bar-track">
            <div class="score-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    const strengthsHtml = res.strengths
      .map((s, idx) => `<span class="strength-chip"><strong>M${idx + 1}</strong> ${esc(s)}</span>`)
      .join("");

    return `
      <section class="result-section">
        <div class="container result-wrap">
          <div class="result-hero" style="--profile-surface:${esc(p.surface)}; --profile-accent:${esc(p.accent)}">
            <img src="${esc(cfg.brand.logoTransparent)}" alt="${esc(cfg.brand.associationName)}" class="result-assoc-logo">
            <div class="result-eyebrow">${esc(cfg.brand.gameName)} · ${esc(cfg.brand.associationName)}</div>
            <div class="result-icon-circle">${ICONS[p.icon] || ICONS.globe}</div>
            <p class="result-kicker">Il tuo profilo da delegato ONU è</p>
            <h1 class="result-title">${esc(p.name)}</h1>
            <span class="result-tag">${esc(p.shortTag)}</span>
            <p class="result-desc">“${esc(p.description)}”</p>
            <p class="result-extended">${esc(p.extendedText)}</p>
            <div class="result-role-box">
              <span>Ruolo ideale in commissione ONU</span>
              <strong>${esc(p.onuRole)}</strong>
            </div>
          </div>

          <div class="result-grid">
            <div class="panel-card">
              <h3 class="panel-title">I tuoi punti di forza emersi</h3>
              <p class="panel-sub">Ogni risposta ha contribuito a costruire il tuo profilo diplomatico:</p>
              <div class="strengths-grid">${strengthsHtml}</div>

              <h3 class="panel-title" style="margin-top:24px">Il tuo equilibrio da delegato</h3>
              <div class="scores-list">${profileRows}</div>
            </div>

            <div class="panel-card card-preview-panel">
              <h3 class="panel-title">La tua card grafica condivisibile</h3>
              <p class="panel-sub">Scaricala o inviala agli amici su WhatsApp e Instagram Stories.</p>
              <div class="canvas-frame">
                <canvas id="resultCardCanvas" width="1080" height="1350" aria-label="Anteprima card risultato ${esc(p.name)}"></canvas>
              </div>
              <div class="share-buttons">
                <button type="button" class="btn btn-primary" id="downloadCardBtn">${ICONS.download} Scarica Card PNG</button>
                <a class="btn btn-whatsapp" href="${waHref}" target="_blank" rel="noopener" id="shareWaBtn">${ICONS.whatsapp} Condividi su WhatsApp</a>
                <button type="button" class="btn btn-secondary" id="copyLinkBtn">${ICONS.copy} Copia link del gioco</button>
                <button type="button" class="btn btn-secondary" id="inviteFriendsBtn">${ICONS.share} Invita gli amici</button>
              </div>
            </div>
          </div>

          <div class="next-step-banner">
            <div>
              <span class="next-step-eyebrow">${esc(cfg.brand.programName)} · ${esc(cfg.brand.payoff)}</span>
              <h3>Vuoi scoprire come portare queste capacità a New York?</h3>
              <p>Date conferenze 2027, proroga iscrizioni e contatti ufficiali di Ambasciatori Next Generation Italia.</p>
            </div>
            <button type="button" class="btn btn-primary btn-lg" id="goFinalBtn">
              SCOPRI NMUN NEW YORK 2027 ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </section>
    `;
  }

  function renderFinal() {
    const n = cfg.nmun;
    const confsHtml = n.conferences.map((c) => `
      <div class="conf-card">
        <span class="conf-label">${esc(c.label)}</span>
        <strong class="conf-dates">${esc(c.dates)}</strong>
      </div>
    `).join("");

    const contactsHtml = n.contacts.map((c) => {
      const waMsg = `Ciao ${c.name}, ho completato DELEGATE CHALLENGE e vorrei maggiori informazioni su NMUN New York 2027!`;
      return `
        <div class="contact-card">
          <div class="contact-head">
            <span class="contact-avatar" aria-hidden="true">${esc(c.name.charAt(0))}</span>
            <div>
              <strong>${esc(c.name)}</strong>
              <span>${esc(c.role)}</span>
            </div>
          </div>
          <div class="contact-phone">${esc(c.phoneDisplay)}</div>
          <div class="contact-actions">
            <a href="https://wa.me/${esc(c.whatsappDigits)}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" data-contact="${esc(c.name.toLowerCase())}">
              ${ICONS.whatsapp} WhatsApp
            </a>
            <a href="tel:${esc(c.phoneHref)}" class="btn btn-secondary btn-sm" data-contact="${esc(c.name.toLowerCase())}">
              ${ICONS.phone} Chiama
            </a>
          </div>
        </div>
      `;
    }).join("");

    const inviteWa = `https://wa.me/?text=${encodeURIComponent(`${cfg.share.inviteText}\n${getShareUrl()}`)}`;

    return `
      <section class="final-screen">
        <div class="final-bg" style="background-image:url('${esc(cfg.brand.finalImage)}')" role="img" aria-label="Skyline di New York al crepuscolo"></div>
        <div class="final-overlay"></div>
        <div class="container final-content">
          <img src="${esc(cfg.brand.logoTransparent)}" alt="${esc(cfg.brand.associationName)}" class="final-logo">
          <span class="final-badge">${esc(n.badge)} · ${esc(cfg.brand.associationName)}</span>
          <h1 class="final-title">${esc(n.title)}</h1>
          <p class="final-text">${esc(n.text)}</p>

          <div class="nmun-panel">
            <h2 class="nmun-heading">${esc(n.programHeading)}</h2>
            <div class="confs-grid">${confsHtml}</div>
            <div class="deadline-pill">
              ${ICONS.calendar} <span><strong>${esc(n.deadlineNotice)}</strong></span>
            </div>

            <div class="final-cta-wrap">
              <a href="${esc(n.ctaUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-lg" id="becomeDelegateBtn">
                ${esc(n.ctaLabel)} ${ICONS.arrowRight}
              </a>
              <span class="final-site-note">Sito ufficiale: <a href="${esc(n.ctaUrl)}" target="_blank" rel="noopener">${esc(n.ctaUrl.replace(/^https?:\/\//, ""))}</a></span>
            </div>

            <div class="contacts-section">
              <p class="contacts-intro">${esc(n.contactsIntro)}</p>
              <div class="contacts-grid">${contactsHtml}</div>
            </div>
          </div>

          <div class="final-secondary-actions">
            <a href="${inviteWa}" target="_blank" rel="noopener" class="btn btn-outline-light" id="finalInviteBtn">
              ${ICONS.whatsapp} Invita un amico alla sfida
            </a>
            <button type="button" class="btn btn-outline-light" id="backToResultBtn">Rivedi il tuo profilo</button>
            <button type="button" class="btn btn-outline-light" id="restartBtn">Rifai la sfida</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderStatsModal() {
    const s = analytics.getStats();
    const totalProfiles = Object.values(s.profiles).reduce((a, b) => a + b, 0) || 1;
    const html = `
      <div class="modal-backdrop" id="statsModal" role="dialog" aria-modal="true" aria-label="Statistiche Anonime Locali">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <h3>Statistiche Anonime Locali</h3>
              <p>Conteggi aggregati salvati su questo browser (zero dati personali raccolti).</p>
            </div>
            <button type="button" class="icon-close" id="closeStatsBtn" aria-label="Chiudi">✕</button>
          </div>
          <div class="stats-grid">
            <div class="stat-box"><span>Visite</span><strong>${s.visits}</strong></div>
            <div class="stat-box"><span>Sfide iniziate</span><strong>${s.starts}</strong></div>
            <div class="stat-box"><span>Sfide completate</span><strong>${s.completions}</strong></div>
            <div class="stat-box"><span>Clic info / CTA</span><strong>${s.cta_clicks}</strong></div>
            <div class="stat-box"><span>Contatto Sabrina</span><strong>${s.contact_sabrina}</strong></div>
            <div class="stat-box"><span>Contatto Annachiara</span><strong>${s.contact_annachiara}</strong></div>
            <div class="stat-box"><span>Condivisioni WA</span><strong>${s.whatsapp_shares}</strong></div>
            <div class="stat-box"><span>Card scaricate</span><strong>${s.card_downloads}</strong></div>
          </div>
          <h4 class="stats-sub">Distribuzione profili</h4>
          <ul class="stats-list">
            <li><span>IL DIPLOMATICO</span><strong>${s.profiles.diplomatico} (${Math.round((s.profiles.diplomatico / totalProfiles) * 100)}%)</strong></li>
            <li><span>L’ORATORE</span><strong>${s.profiles.oratore} (${Math.round((s.profiles.oratore / totalProfiles) * 100)}%)</strong></li>
            <li><span>LO STRATEGA</span><strong>${s.profiles.stratega} (${Math.round((s.profiles.stratega / totalProfiles) * 100)}%)</strong></li>
            <li><span>LA MENTE INTERNAZIONALE</span><strong>${s.profiles.internazionale} (${Math.round((s.profiles.internazionale / totalProfiles) * 100)}%)</strong></li>
          </ul>
          <p class="stats-note">Per raccogliere statistiche globali centralizzate (sempre anonime e GDPR), configura <code>analytics.endpoint</code> in <code>js/config.js</code>.</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary btn-sm" id="exportStatsCsvBtn">Esporta CSV</button>
            <button type="button" class="btn btn-secondary btn-sm" id="resetStatsBtn">Azzera dati locali</button>
          </div>
        </div>
      </div>
    `;
    const wrap = document.createElement("div");
    wrap.innerHTML = html;
    document.body.appendChild(wrap.firstElementChild);

    $("closeStatsBtn")?.addEventListener("click", () => $("statsModal")?.remove());
    $("statsModal")?.addEventListener("click", (e) => {
      if (e.target.id === "statsModal") $("statsModal")?.remove();
    });
    $("exportStatsCsvBtn")?.addEventListener("click", () => {
      const blob = new Blob([analytics.toCsv()], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "delegate-challenge-statistiche.csv";
      a.click();
    });
    $("resetStatsBtn")?.addEventListener("click", () => {
      if (!confirm("Azzerare le statistiche anonime salvate in questo browser?")) return;
      analytics.reset();
      $("statsModal")?.remove();
      renderStatsModal();
    });
  }

  function bindScreenEvents() {
    if (state.screen === "home") {
      $("startChallengeBtn")?.addEventListener("click", () => {
        state.missionIdx = 0;
        state.answers = [];
        state.selectedKey = null;
        state.result = null;
        state.screen = "mission";
        analytics.track("starts");
        render();
      });
    }

    if (state.screen === "mission") {
      const m = cfg.missions[state.missionIdx];
      document.querySelectorAll(".option-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedKey = btn.dataset.key;
          render();
          document.querySelector(".feedback-box")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });

      $("nextMissionBtn")?.addEventListener("click", () => {
        const chosen = m.options.find((o) => o.key === state.selectedKey);
        if (!chosen) return;
        state.answers.push({
          missionId: m.id,
          optionKey: chosen.key,
          strength: chosen.strength,
          scores: chosen.scores
        });
        state.selectedKey = null;

        if (state.missionIdx < cfg.missions.length - 1) {
          state.missionIdx += 1;
          render();
        } else {
          state.result = computeProfile(state.answers);
          state.screen = "result";
          analytics.track("completions");
          analytics.track("profile_result", state.result.profileId);
          render();
        }
      });
    }

    if (state.screen === "result") {
      const canvas = $("resultCardCanvas");
      if (canvas && state.result) {
        cardGen.renderResultCard(canvas, state.result.profile, state.result.strengths, state.result.percentages);
      }

      $("downloadCardBtn")?.addEventListener("click", async () => {
        if (!canvas) return;
        const shared = await cardGen.shareCardIfSupported(canvas, cfg.share.suggestedText, getShareUrl());
        if (!shared) {
          await cardGen.downloadCard(canvas, `delegate-challenge-${state.result.profileId}.png`);
          showToast("Card grafica salvata in PNG!");
        }
        analytics.track("card_downloads");
      });

      $("shareWaBtn")?.addEventListener("click", () => analytics.track("whatsapp_shares"));

      const copyUrl = async (msg) => {
        try {
          await navigator.clipboard.writeText(msg);
          showToast("Link copiato negli appunti!");
        } catch (_e) {
          prompt("Copia questo link:", getShareUrl());
        }
        analytics.track("link_copies");
      };

      $("copyLinkBtn")?.addEventListener("click", () => copyUrl(getShareUrl()));

      $("inviteFriendsBtn")?.addEventListener("click", async () => {
        const inviteTxt = `${cfg.share.inviteText} ${getShareUrl()}`;
        if (navigator.share) {
          try {
            await navigator.share({
              title: cfg.brand.fullTitle,
              text: cfg.share.inviteText,
              url: getShareUrl()
            });
            analytics.track("whatsapp_shares");
            return;
          } catch (_e) { /* annullato dall'utente */ }
        }
        await copyUrl(inviteTxt);
      });

      $("goFinalBtn")?.addEventListener("click", () => {
        state.screen = "final";
        render();
      });
    }

    if (state.screen === "final") {
      $("becomeDelegateBtn")?.addEventListener("click", () => analytics.track("cta_clicks"));
      $("finalInviteBtn")?.addEventListener("click", () => analytics.track("whatsapp_shares"));
      document.querySelectorAll("[data-contact]").forEach((el) => {
        el.addEventListener("click", () => {
          const who = el.dataset.contact;
          if (who === "sabrina") analytics.track("contact_sabrina");
          if (who === "annachiara") analytics.track("contact_annachiara");
        });
      });
      $("backToResultBtn")?.addEventListener("click", () => {
        state.screen = "result";
        render();
      });
      $("restartBtn")?.addEventListener("click", () => {
        state.missionIdx = 0;
        state.answers = [];
        state.selectedKey = null;
        state.screen = "home";
        render();
      });
    }
  }

  function render() {
    const app = $("app");
    if (!app) return;
    if (state.screen === "home") app.innerHTML = renderHome();
    else if (state.screen === "mission") app.innerHTML = renderMission();
    else if (state.screen === "result") app.innerHTML = renderResult();
    else if (state.screen === "final") app.innerHTML = renderFinal();

    bindScreenEvents();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    renderHeaderLogo();
    analytics.track("visits");
    render();

    // Privacy modal
    $("openPrivacyBtn")?.addEventListener("click", () => $("privacyModal")?.classList.remove("hidden"));
    $("closePrivacyBtn")?.addEventListener("click", () => $("privacyModal")?.classList.add("hidden"));
    $("privacyModal")?.addEventListener("click", (e) => {
      if (e.target.id === "privacyModal") $("privacyModal")?.classList.add("hidden");
    });

    // Organizers stats panel via ?stats=1
    const params = new URLSearchParams(window.location.search);
    if (params.get("stats") === "1") {
      renderStatsModal();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
