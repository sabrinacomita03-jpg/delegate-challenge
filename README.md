# DELEGATE CHALLENGE – Ambasciatori Next Generation Italia

> *Scopri il delegato che c’è in te.*

Web app interattiva in **lingua italiana** progettata per **Ambasciatori Next Generation Italia** a supporto della promozione di **NMUN New York 2027**.

- **Link pubblico HTTPS (Render Static Site):** https://delegate-challenge.onrender.com/
- **Repository GitHub:** https://github.com/sabrinacomita03-jpg/delegate-challenge
- **Hosting:** Render Static Site (gratuito **€0**, CDN globale, **nessuno standby**, HTTPS permanente, auto-deploy da GitHub ad ogni aggiornamento). *(In alternativa predisposto anche per GitHub Pages tramite `.nojekyll`.)*
- **Privacy:** nessun dato personale richiesto, zero login, zero cookie di terze parti.

---

## 1. Struttura del progetto

- `index.html` — Pagina principale e meta tag OpenGraph/WhatsApp (`og:image`, `og:title`, ecc.).
- `css/styles.css` — Palette istituzionale (blu notte, blu istituzionale `#1F4979`, bianco, azzurro) ottimizzata per smartphone.
- `js/config.js` — **File unico per modificare testi, date, contatti, missioni e profili.**
- `js/app.js` — Motore interattivo della sfida e algoritmo di punteggio dei 4 profili.
- `js/card-generator.js` — Generatore della card grafica condivisibile (`1080×1350` PNG).
- `js/analytics.js` — Statistiche anonime locali (`?stats=1`) + predisposizione endpoint centrale GDPR.
- `assets/` — Logo ufficiale, favicon e `og-preview.jpg` (`1200×630`).
- `assets/images/` — Fotografie editoriali realistiche (Palazzo di Vetro, Assemblea Generale, Public Speaking, Lavoro di squadra, Skyline New York).

---

## 2. Come modificare testi, date, logo e contatti

### Testi, missioni, date e contatti
Apri **`js/config.js`** e modifica i campi desiderati:
- **Date conferenze e proroga iscrizioni:** sezione `nmun.conferences` e `nmun.deadlineNotice`.
- **Contatti telefonici / WhatsApp (Sabrina, Annachiara o nuovi referenti):** sezione `nmun.contacts`.
- **Sito ufficiale:** `brand.officialSiteUrl` e `nmun.ctaUrl`.
- **Missioni, risposte, spiegazioni educative:** array `missions`.
- **Profili finali:** oggetto `profiles`.

### Logo ufficiale
Sostituisci i file nella cartella `assets/` mantenendo lo stesso nome:
- `assets/logo-ambasciatori-transparent.png` (sfondo trasparente, usato in header, home, card risultato e schermata finale)
- `assets/logo-ambasciatori.png` (sfondo blu istituzionale)
- `assets/og-preview.jpg` (anteprima `1200×630` quando si condivide il link su WhatsApp e social)

---

## 3. Statistiche anonime per gli organizzatori

Aggiungi **`?stats=1`** alla fine dell’URL:
`https://delegate-challenge.onrender.com/?stats=1`

Si apre un pannello riepilogativo con:
- visite, sfide iniziate, sfide completate,
- distribuzione dei 4 profili,
- clic su *Voglio diventare un delegato*, contatti Sabrina & Annachiara, condivisioni WhatsApp e download card,
- pulsante **Esporta CSV**.

*(Nota: di default le statistiche sono salvate in locale nel browser per pieno rispetto GDPR. Per raccogliere dati globali aggregati da tutti i dispositivi, inserisci un endpoint HTTPS anonimo in `analytics.endpoint` dentro `js/config.js`.)*

---

## 4. Come pubblicare e aggiornare il sito (Render Static Site)

### Prima pubblicazione (1 clic, gratuita €0, zero standby)
1. Apri il link di deploy diretto:
   `https://render.com/deploy?repo=https://github.com/sabrinacomita03-jpg/delegate-challenge`
2. Accedi con l’account Render collegato a GitHub (la configurazione è già pronta in `render.yaml` con `runtime: static`, quindi nessun server in standby e nessun costo).
3. Clicca **Apply**: in circa 15–30 secondi la web app sarà attiva su HTTPS permanente.

### Aggiornamenti successivi
Ogni modifica caricata sul ramo `main` del repository GitHub viene pubblicata automaticamente da Render in pochi secondi:

1. Da **GitHub.com**: apri il file (es. `js/config.js`), clicca l’icona matita (*Edit*), salva e fai **Commit changes**.
2. Oppure da Terminale:
   ```bash
   git add .
   git commit -m "Aggiornamento contenuti DELEGATE CHALLENGE"
   git push origin main
   ```

*(Nota: nella root è presente anche `.nojekyll` per eventuale uso su GitHub Pages, qualora attivo sull’account.)*

Non sono necessari server a pagamento, riavvii o manutenzioni tecniche.
