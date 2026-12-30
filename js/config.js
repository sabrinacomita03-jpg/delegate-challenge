/* ==========================================================================
   DELEGATE CHALLENGE – Ambasciatori Next Generation Italia
   FILE DI CONFIGURAZIONE UNICO
   --------------------------------------------------------------------------
   Puoi modificare testi, date, contatti, logo, missioni e profili da qui
   senza toccare il resto del codice.
   ========================================================================== */

window.DC_CONFIG = {
  brand: {
    gameName: "DELEGATE CHALLENGE",
    associationName: "Ambasciatori Next Generation Italia",
    fullTitle: "DELEGATE CHALLENGE – Ambasciatori Next Generation Italia",
    payoff: "Scopri il delegato che c’è in te.",
    programName: "NMUN New York 2027",
    publicUrl: "https://sabrinacomita03-jpg.github.io/delegate-challenge/",
    officialSiteUrl: "https://www.ambasciatorinextgen.it",
    logoTransparent: "assets/logo-ambasciatori-transparent.png",
    logoSolid: "assets/logo-ambasciatori.png",
    heroImage: "assets/images/hero-un-hq.jpg",
    finalImage: "assets/images/final-nyc.jpg",
    ogImage: "https://sabrinacomita03-jpg.github.io/delegate-challenge/assets/og-preview.jpg",
    brandBlueHex: "#1F4979"
  },

  hero: {
    title: "DELEGATE CHALLENGE",
    subtitle: "Scopri che tipo di delegato ONU potresti essere!",
    intro: "Hai mai immaginato di rappresentare un Paese alle Nazioni Unite? Affronta 5 missioni, prendi decisioni e scopri quali capacità potresti mettere in gioco.",
    metaItems: ["5 missioni", "3 minuti", "Il tuo profilo da delegato"],
    ctaLabel: "INIZIA LA SFIDA"
  },

  /* Date ufficiali e contatti NMUN New York 2027 */
  nmun: {
    badge: "PROSSIMO PASSO",
    title: "HAI SCOPERTO IL TUO POTENZIALE. ORA METTILO ALLA PROVA.",
    text: "Il prossimo passo potrebbe portarti a New York, dove potrai rappresentare un Paese, confrontarti con studenti internazionali e vivere un’esperienza da delegato delle Nazioni Unite.",
    programHeading: "NMUN NEW YORK 2027",
    conferences: [
      { id: "A", label: "CONFERENZA A", dates: "19–27 marzo 2027" },
      { id: "B", label: "CONFERENZA B", dates: "27 marzo – 4 aprile 2027" }
    ],
    deadlineNotice: "Iscrizioni prorogate fino al 31 gennaio 2027.",
    ctaLabel: "VOGLIO DIVENTARE UN DELEGATO",
    ctaUrl: "https://www.ambasciatorinextgen.it",
    contactsIntro: "Vuoi fare domande o ricevere maggiori informazioni? Scrivici o chiamaci direttamente:",
    contacts: [
      {
        name: "Sabrina",
        role: "Referente informazioni NMUN 2027",
        phoneDisplay: "327 138 2631",
        phoneHref: "+393271382631",
        whatsappDigits: "393271382631"
      },
      {
        name: "Annachiara",
        role: "Referente informazioni NMUN 2027",
        phoneDisplay: "345 856 4873",
        phoneHref: "+393458564873",
        whatsappDigits: "393458564873"
      }
    ]
  },

  share: {
    suggestedText: "Ho scoperto che tipo di delegato ONU potrei essere! E tu? Mettiti alla prova con DELEGATE CHALLENGE.",
    inviteText: "Ho provato DELEGATE CHALLENGE di Ambasciatori Next Generation Italia: 5 missioni per scoprire che tipo di delegato ONU saresti! Provalo anche tu:"
  },

  /* Statistiche anonime: di default restano solo aggregate in locale (zero PII, zero cookie di terze parti).
     Se in futuro vuoi raccogliere totali anonimi centralizzati, inserisci un endpoint HTTPS conforme GDPR. */
  analytics: {
    enabled: true,
    endpoint: ""
  },

  /* I 4 profili finali — nessun risultato negativo */
  profiles: {
    diplomatico: {
      id: "diplomatico",
      name: "IL DIPLOMATICO",
      shortTag: "Costruttore di consenso",
      description: "Sei una persona che cerca il dialogo, ascolta gli altri e prova a trovare soluzioni condivise.",
      extendedText: "Nelle simulazioni ONU il tuo talento è trasformare le tensioni in confronto costruttivo. Riesci a far sentire rappresentati tutti gli interlocutori senza perdere di vista l’equilibrio della commissione.",
      onuRole: "Mediatore di risoluzioni e facilitatore di compromessi in Assemblea Generale.",
      accent: "#38BDF8",
      surface: "#1B4774",
      icon: "globe"
    },
    oratore: {
      id: "oratore",
      name: "L’ORATORE",
      shortTag: "Voce autorevole",
      description: "Ti piace comunicare, esprimere le tue idee e confrontarti davanti agli altri.",
      extendedText: "Sai dare forza e chiarezza alle proposte del tuo Paese. Quando prendi la parola davanti ai delegati riesci a catturare l’attenzione e a rendere comprensibili anche i temi internazionali più complessi.",
      onuRole: "Portavoce del gruppo di lavoro e relatore ufficiale degli interventi in plenaria.",
      accent: "#60A5FA",
      surface: "#163A63",
      icon: "mic"
    },
    stratega: {
      id: "stratega",
      name: "LO STRATEGA",
      shortTag: "Visione e metodo",
      description: "Analizzi le situazioni, valuti le alternative e cerchi soluzioni efficaci.",
      extendedText: "Sai leggere gli equilibri tra Paesi, anticipare gli ostacoli e costruire piani concreti. Le tue proposte uniscono logica, realismo e capacità di ottenere il consenso necessario.",
      onuRole: "Coordinatore della strategia diplomatica e architetto degli emendamenti chiave.",
      accent: "#7DD3FC",
      surface: "#123254",
      icon: "compass"
    },
    internazionale: {
      id: "internazionale",
      name: "LA MENTE INTERNAZIONALE",
      shortTag: "Ponte tra culture",
      description: "Sei curioso, aperto a nuove culture e interessato a collaborare con persone diverse da te.",
      extendedText: "Riesci a guardare i problemi globali da prospettive diverse. In un contesto multiculturale come New York il tuo approccio valorizza le differenze e crea collaborazione autentica tra delegazioni.",
      onuRole: "Ambasciatore del dialogo interculturale e collegamento tra delegazioni di aree diverse.",
      accent: "#93C5FD",
      surface: "#1D4F82",
      icon: "users"
    }
  },

  /* Le 5 missioni ufficiali */
  missions: [
    {
      id: 1,
      code: "MISSIONE 1",
      topic: "DIPLOMAZIA",
      image: "assets/images/mission-diplomacy.jpg",
      imageAlt: "Sala dell’Assemblea Generale delle Nazioni Unite",
      question: "Due Paesi hanno opinioni completamente diverse su un importante problema internazionale. Tu rappresenti uno dei due. Come ti comporti?",
      options: [
        {
          key: "A",
          label: "Ascolto entrambe le posizioni e cerco un punto d’incontro.",
          strength: "Ascolto attivo e mediazione",
          feedback: "Alle Nazioni Unite l’ascolto reciproco è il primo passo per disinnescare uno stallo: comprendere davvero le ragioni dell’altra delegazione permette di costruire accordi duraturi.",
          scores: { diplomatico: 3, internazionale: 1 }
        },
        {
          key: "B",
          label: "Difendo con decisione la posizione del mio Paese.",
          strength: "Chiarezza nella rappresentanza",
          feedback: "Ogni delegato ha il mandato di rappresentare con autorevolezza e coerenza gli interessi del proprio Stato, spiegando in modo chiaro le proprie priorità in aula.",
          scores: { oratore: 3, stratega: 1 }
        },
        {
          key: "C",
          label: "Cerco una soluzione alternativa che possa soddisfare entrambe le parti.",
          strength: "Pensiero risolutivo e compromesso",
          feedback: "Quando le posizioni sembrano opposte, la creatività negoziale aiuta a progettare soluzioni nuove che vadano oltre il semplice ‘o io o tu’.",
          scores: { stratega: 3, diplomatico: 1 }
        }
      ]
    },
    {
      id: 2,
      code: "MISSIONE 2",
      topic: "PUBLIC SPEAKING",
      image: "assets/images/mission-speaking.jpg",
      imageAlt: "Giovane delegato che interviene al microfono durante una simulazione ONU",
      question: "Devi presentare la posizione del tuo Paese davanti a una commissione internazionale. Come affronti la situazione?",
      options: [
        {
          key: "A",
          label: "Preparo un discorso chiaro e organizzato.",
          strength: "Struttura logica e preparazione",
          feedback: "In una commissione ONU i tempi di intervento sono brevi: un discorso essenziale e ben strutturato trasmette credibilità e rende subito chiara la tua proposta.",
          scores: { stratega: 3, oratore: 1 }
        },
        {
          key: "B",
          label: "Cerco di parlare con sicurezza e coinvolgere gli altri.",
          strength: "Comunicazione persuasiva",
          feedback: "L’energia e la padronanza della voce trasformano un’idea scritta in una proposta capace di mobilitare altre delegazioni verso un obiettivo comune.",
          scores: { oratore: 3, diplomatico: 1 }
        },
        {
          key: "C",
          label: "Preferisco ascoltare prima gli interventi degli altri delegati e poi prendere la parola.",
          strength: "Osservazione e intervento mirato",
          feedback: "Capire il clima dell’aula prima di parlare consente di calibrare il proprio messaggio, rispondere alle obiezioni e collegarsi agli interventi già svolti.",
          scores: { diplomatico: 3, internazionale: 1 }
        }
      ]
    },
    {
      id: 3,
      code: "MISSIONE 3",
      topic: "NEGOZIAZIONE",
      image: "assets/images/mission-teamwork.jpg",
      imageAlt: "Studenti internazionali che discutono attorno a un tavolo diplomatico",
      question: "La tua proposta non sta ottenendo abbastanza consensi. Come reagisci?",
      options: [
        {
          key: "A",
          label: "Parlo con gli altri delegati per capire le loro obiezioni.",
          strength: "Empatia negoziale",
          feedback: "Una risoluzione raramente nasce perfetta al primo tentativo: confrontarsi direttamente con chi esprime dubbi è la chiave per trasformare le criticità in sostegno.",
          scores: { diplomatico: 3, internazionale: 1 }
        },
        {
          key: "B",
          label: "Modifico alcuni punti della proposta per renderla più condivisibile.",
          strength: "Flessibilità e mediazione testuale",
          feedback: "Saper adattare gli emendamenti senza tradire l’obiettivo principale è una delle competenze più apprezzate nella diplomazia multilaterale.",
          scores: { internazionale: 3, diplomatico: 1 }
        },
        {
          key: "C",
          label: "Cerco di creare alleanze con i Paesi che hanno interessi simili.",
          strength: "Costruzione di coalizioni",
          feedback: "Alle Nazioni Unite nessun Paese agisce da solo: individuare partner con obiettivi convergenti permette di costruire una maggioranza solida.",
          scores: { stratega: 3, oratore: 1 }
        }
      ]
    },
    {
      id: 4,
      code: "MISSIONE 4",
      topic: "PROBLEMI GLOBALI",
      image: "assets/images/hero-un-hq.jpg",
      imageAlt: "Palazzo di Vetro delle Nazioni Unite a New York",
      question: "La commissione deve affrontare un’importante emergenza internazionale. Qual è il tuo primo approccio?",
      options: [
        {
          key: "A",
          label: "Analizzo il problema e cerco possibili soluzioni.",
          strength: "Analisi dei problemi globali",
          feedback: "Davanti alle grandi emergenze, distinguere cause, dati e priorità consente alla commissione di elaborare interventi realistici e misurabili.",
          scores: { stratega: 3, diplomatico: 1 }
        },
        {
          key: "B",
          label: "Mi confronto con gli altri delegati.",
          strength: "Dialogo multilaterale",
          feedback: "Il confronto immediato evita scelte isolate e favorisce una risposta coordinata tra Paesi che dispongono di risorse ed esperienze differenti.",
          scores: { oratore: 3, internazionale: 1 }
        },
        {
          key: "C",
          label: "Cerco di capire quali conseguenze potrebbe avere il problema sui diversi Paesi.",
          strength: "Sguardo globale e prospettiva",
          feedback: "Le crisi internazionali non colpiscono tutti nello stesso modo: considerare l’impatto su realtà geografiche e sociali diverse è essenziale per soluzioni eque.",
          scores: { internazionale: 3, stratega: 1 }
        }
      ]
    },
    {
      id: 5,
      code: "MISSIONE 5",
      topic: "LAVORO DI SQUADRA",
      image: "assets/images/mission-teamwork.jpg",
      imageAlt: "Giovani di culture diverse che collaborano in commissione ONU",
      question: "Ti trovi a lavorare con ragazzi provenienti da Paesi e culture differenti. Come contribuisci al gruppo?",
      options: [
        {
          key: "A",
          label: "Condivido le mie idee e partecipo attivamente.",
          strength: "Contributo aperto e interculturale",
          feedback: "Portare il proprio punto di vista con rispetto arricchisce il dibattito e valorizza la diversità di esperienze presente in ogni commissione internazionale.",
          scores: { internazionale: 3, oratore: 1 }
        },
        {
          key: "B",
          label: "Aiuto il gruppo a trovare una soluzione comune.",
          strength: "Coesione di squadra",
          feedback: "Unire visioni e sensibilità diverse in un documento unico è il cuore del lavoro diplomatico nelle simulazioni NMUN.",
          scores: { diplomatico: 3, internazionale: 1 }
        },
        {
          key: "C",
          label: "Prendo iniziativa e cerco di organizzare il lavoro.",
          strength: "Leadership collaborativa",
          feedback: "Quando i tempi stringono, saper distribuire i compiti e dare ritmo al gruppo trasforma le idee in una risoluzione pronta per il voto.",
          scores: { oratore: 3, stratega: 1 }
        }
      ]
    }
  ]
};
