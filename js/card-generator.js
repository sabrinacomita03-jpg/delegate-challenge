/* ==========================================================================
   DELEGATE CHALLENGE – Generatore Card Grafica Condivisibile (1080×1350)
   ========================================================================== */

(function () {
  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(" ");
    let line = "";
    let lines = [];
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "…";
    }
    lines.forEach((l, idx) => ctx.fillText(l, x, y + idx * lineHeight));
    return y + lines.length * lineHeight;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function renderResultCard(canvas, profile, strengths, percentages) {
    const cfg = window.DC_CONFIG;
    const W = 1080;
    const H = 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Sfondo blu notte istituzionale
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0A192F");
    grad.addColorStop(0.52, "#15365C");
    grad.addColorStop(1, "#0B1E38");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Foto New York sfumata in alto
    const bgImg = await loadImage(cfg.brand.finalImage);
    if (bgImg) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      const ratio = Math.max(W / bgImg.width, 520 / bgImg.height);
      const dw = bgImg.width * ratio;
      const dh = bgImg.height * ratio;
      ctx.drawImage(bgImg, (W - dw) / 2, 0, dw, dh);
      ctx.restore();

      const fade = ctx.createLinearGradient(0, 0, 0, 520);
      fade.addColorStop(0, "rgba(10, 25, 47, 0.35)");
      fade.addColorStop(1, "rgba(21, 54, 92, 1)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, W, 520);
    }

    // Cornice sottile istituzionale
    ctx.strokeStyle = "rgba(125, 211, 252, 0.26)";
    ctx.lineWidth = 3;
    roundRect(ctx, 42, 42, W - 84, H - 84, 34);
    ctx.stroke();

    // Logo ufficiale Ambasciatori Next Generation Italia
    const logoImg = await loadImage(cfg.brand.logoTransparent);
    if (logoImg) {
      const maxLw = 380;
      const maxLh = 175;
      const lr = Math.min(maxLw / logoImg.width, maxLh / logoImg.height);
      const lw = logoImg.width * lr;
      const lh = logoImg.height * lr;
      ctx.drawImage(logoImg, (W - lw) / 2, 76, lw, lh);
    }

    // Badge DELEGATE CHALLENGE
    ctx.textAlign = "center";
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#7DD3FC";
    ctx.fillText("DELEGATE CHALLENGE  ·  NMUN NEW YORK 2027", W / 2, 296);

    // Etichetta profilo
    roundRect(ctx, W / 2 - 190, 326, 380, 48, 24);
    ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(125, 211, 252, 0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.font = "700 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#E0F2FE";
    ctx.fillText("IL MIO PROFILO DA DELEGATO ONU", W / 2, 357);

    // Nome profilo grande
    ctx.font = "800 64px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    const nameY = wrapText(ctx, profile.name, W / 2, 466, W - 160, 74, 2);

    // Tag
    ctx.font = "600 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = profile.accent || "#38BDF8";
    ctx.fillText(profile.shortTag.toUpperCase(), W / 2, nameY + 4);

    // Card centrale descrizione + punti di forza
    const boxTop = nameY + 42;
    const boxH = 510;
    roundRect(ctx, 84, boxTop, W - 168, boxH, 26);
    ctx.fillStyle = "rgba(255, 255, 255, 0.97)";
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "#0F233D";
    ctx.font = "600 30px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    let curY = wrapText(ctx, `“${profile.description}”`, 132, boxTop + 72, W - 264, 42, 3);

    // Divisore
    curY += 16;
    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(132, curY, W - 264, 2);
    curY += 42;

    // Punti di forza
    ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#1F4979";
    ctx.fillText("PUNTI DI FORZA EMERSI", 132, curY);
    curY += 36;

    const topStrengths = (strengths || []).slice(0, 3);
    ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    topStrengths.forEach((st) => {
      ctx.fillStyle = "#1F4979";
      ctx.beginPath();
      ctx.arc(142, curY - 8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1E293B";
      ctx.fillText(st, 162, curY);
      curY += 40;
    });

    // Barre affinità compatte in basso nella card bianca
    curY += 16;
    const labels = [
      ["diplomatico", "Diplomatico"],
      ["oratore", "Oratore"],
      ["stratega", "Stratega"],
      ["internazionale", "Internazionale"]
    ];
    const barStartX = 132;
    const barMaxW = W - 264;
    labels.forEach(([key, label]) => {
      const pct = Math.max(0, Math.min(100, (percentages && percentages[key]) || 0));
      ctx.font = "600 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillStyle = "#475569";
      ctx.textAlign = "left";
      ctx.fillText(label, barStartX, curY);
      ctx.textAlign = "right";
      ctx.fillStyle = "#0F233D";
      ctx.fillText(`${pct}%`, barStartX + barMaxW, curY);
      curY += 12;
      roundRect(ctx, barStartX, curY, barMaxW, 14, 7);
      ctx.fillStyle = "#E2E8F0";
      ctx.fill();
      const fw = Math.max(14, Math.round((barMaxW * pct) / 100));
      roundRect(ctx, barStartX, curY, fw, 14, 7);
      ctx.fillStyle = key === profile.id ? "#1F4979" : "#7CB2E0";
      ctx.fill();
      curY += 36;
    });

    // Footer payoff + nome associazione + URL
    ctx.textAlign = "center";
    ctx.font = "italic 600 30px Georgia, serif";
    ctx.fillStyle = "#E0F2FE";
    ctx.fillText(cfg.brand.payoff, W / 2, H - 150);

    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(cfg.brand.associationName, W / 2, H - 106);

    ctx.font = "500 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#7DD3FC";
    ctx.fillText(cfg.brand.officialSiteUrl.replace(/^https?:\/\//, ""), W / 2, H - 72);

    return canvas;
  }

  window.DCCardGenerator = {
    renderResultCard,
    async downloadCard(canvas, filename) {
      const link = document.createElement("a");
      link.download = filename || "delegate-challenge-risultato.png";
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      link.remove();
    },
    async shareCardIfSupported(canvas, text, url) {
      if (!navigator.share || !navigator.canShare) return false;
      try {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) return false;
        const file = new File([blob], "delegate-challenge-profilo.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "DELEGATE CHALLENGE", text: `${text} ${url}` });
          return true;
        }
      } catch (_e) {
        return false;
      }
      return false;
    }
  };
})();
