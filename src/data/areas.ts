// The five service areas (main navigation) and the process page.
// Each area is a hub page that answers one question up front (BLUF) and links
// to the detailed service pages in src/data/site.ts. Texts: third person,
// factual, no superlatives; always German and English together.
import type { Lang, Faq } from './site';

export interface AreaTopic { t: string; d: string }

export interface Area {
  key: string;
  slug: Record<Lang, string>;
  nav: Record<Lang, string>;
  claim: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  intro: Record<Lang, string>;
  image: string; // key in images.ts
  services: string[]; // keys of detailed service pages
  topics: Record<Lang, AreaTopic[]>;
  faq: Record<Lang, Faq[]>;
}

export const areas: Area[] = [
  {
    key: 'strategy',
    slug: { de: 'strategie', en: 'strategy' },
    nav: { de: 'Strategie', en: 'Strategy' },
    claim: { de: 'Klare Richtung. Schnelle Entscheidungen.', en: 'Clear direction. Fast decisions.' },
    title: { de: 'Strategie: Digital-, KI- und Cloud-Strategie mit Umsetzungsplan', en: 'Strategy: digital, AI and cloud strategy with an implementation plan' },
    description: { de: 'Digitalstrategie, KI-Strategie und Cloud-Strategie, die zu Entscheidungen führt: Standortbestimmung in 2 Tagen, Roadmap in 5 bis 10 Arbeitstagen.', en: 'Digital, AI and cloud strategy that leads to decisions: assessment in 2 days, roadmap in 5 to 10 working days.' },
    intro: { de: 'Strategie ist hier kein Foliensatz, sondern eine Entscheidungsgrundlage: Wohin soll das Unternehmen digital, welche drei Handlungsfelder zählen jetzt, und was wird zuerst umgesetzt. Eine Standortbestimmung dauert 2 Tage, eine KI-, Daten- oder Cloud-Strategie 5 bis 10 Arbeitstage.', en: 'Strategy here is not a slide deck but a basis for decisions: where the company is heading digitally, which three fields of action matter now, and what is delivered first. An assessment takes 2 days, an AI, data or cloud strategy 5 to 10 working days.' },
    image: 'areaStrategy',
    services: ['strategy', 'ai', 'cloud'],
    topics: {
      de: [
        { t: 'Digitalstrategie', d: 'Unternehmensziele und digitale Lösungen in ein Zielbild mit klaren Prioritäten bringen.' },
        { t: 'KI-Strategie', d: 'Use Cases mit Business Case priorisieren, Roadmap und KI-Governance festlegen.' },
        { t: 'Cloud-Strategie', d: 'Zielbild und Migrationspfad nach Nutzen, Kosten und Risiko.' },
        { t: 'Standortbestimmung in 2 Tagen', d: 'Mit dem Management klären: Wo steht das Unternehmen, was hat Vorrang?' },
      ],
      en: [
        { t: 'Digital strategy', d: 'Bring business goals and digital solutions together in a target picture with clear priorities.' },
        { t: 'AI strategy', d: 'Prioritise use cases with a business case, define roadmap and AI governance.' },
        { t: 'Cloud strategy', d: 'Target picture and migration path based on value, cost and risk.' },
        { t: 'Assessment in 2 days', d: 'Clarify with management: where does the company stand and what comes first?' },
      ],
    },
    faq: {
      de: [
        { q: 'Wie lange dauert die Entwicklung einer Digitalstrategie?', a: 'Eine Standortbestimmung dauert 2 Tage. Eine KI-, Daten- oder Cloud-Strategie mit abgestimmter Roadmap entsteht in 5 bis 10 Arbeitstagen.' },
        { q: 'Was ist das Ergebnis?', a: 'Klare Ziele, die drei wichtigsten Handlungsfelder, priorisierte Vorhaben mit Business Case und ein Umsetzungsplan, den das Management mitträgt.' },
        { q: 'Für wen ist das gedacht?', a: 'Für Geschäftsführung, Vorstand, CIO und CDO in mittelständischen und großen Unternehmen, besonders in Maschinenbau und Industrie.' },
      ],
      en: [
        { q: 'How long does it take to develop a digital strategy?', a: 'An assessment takes 2 days. An AI, data or cloud strategy with an agreed roadmap is developed in 5 to 10 working days.' },
        { q: 'What is the result?', a: 'Clear goals, the three most important fields of action, prioritised initiatives with a business case and an implementation plan backed by management.' },
        { q: 'Who is it for?', a: 'For executive management, boards, CIOs and CDOs in mid-sized and large companies, especially in manufacturing and industry.' },
      ],
    },
  },
  {
    key: 'transformation',
    slug: { de: 'transformation', en: 'transformation' },
    nav: { de: 'Transformation', en: 'Transformation' },
    claim: { de: 'Weniger Vorhaben. Mehr Wirkung.', en: 'Fewer initiatives. More impact.' },
    title: { de: 'Transformation: Portfoliomanagement, Enterprise Architecture und Operating Model', en: 'Transformation: portfolio management, enterprise architecture and operating model' },
    description: { de: 'Digitale Transformation steuerbar machen: priorisiertes Portfolio, Enterprise Architecture als Steuerungsinstrument und Prozesse nach Lean Six Sigma.', en: 'Making digital transformation manageable: a prioritised portfolio, enterprise architecture as a steering instrument and processes based on Lean Six Sigma.' },
    intro: { de: 'Transformation scheitert selten an Ideen, sondern an zu vielen parallelen Vorhaben und einer IT-Landschaft, die nicht zur Strategie passt. Abhilfe schaffen ein priorisiertes Portfolio mit klaren Entscheidungen, eine Capability Map als gemeinsame Sprache und Prozesse, die vor der Digitalisierung verbessert werden.', en: 'Transformation rarely fails for lack of ideas, but because of too many parallel initiatives and an IT landscape that does not fit the strategy. What helps is a prioritised portfolio with clear decisions, a capability map as a shared language and processes that are improved before they are digitalised.' },
    image: 'areaTransformation',
    services: ['portfolio', 'ea'],
    topics: {
      de: [
        { t: 'Portfoliomanagement', d: 'Vorhaben nach Nutzen, Aufwand und Risiko bewerten, stoppen, bündeln oder beschleunigen.' },
        { t: 'Enterprise Architecture', d: 'Capability Map, Zielarchitektur und ein Gremium, das Architekturentscheidungen trifft.' },
        { t: 'Operating Model', d: 'Rollen, Gremien und Steuerung so aufsetzen, dass Strategie im Alltag ankommt.' },
        { t: 'Prozesse mit Lean Six Sigma', d: 'Abläufe messbar verbessern, bevor sie digitalisiert werden.' },
      ],
      en: [
        { t: 'Portfolio management', d: 'Assess initiatives by value, effort and risk; stop, bundle or accelerate them.' },
        { t: 'Enterprise architecture', d: 'Capability map, target architecture and a board that makes architecture decisions.' },
        { t: 'Operating model', d: 'Set up roles, boards and governance so that strategy reaches day-to-day work.' },
        { t: 'Processes with Lean Six Sigma', d: 'Improve processes measurably before they are digitalised.' },
      ],
    },
    faq: {
      de: [
        { q: 'Woran erkennt man, dass ein Portfoliomanagement fehlt?', a: 'An vielen parallelen Projekten mit wenig Fortschritt, an verteiltem Budget und an Entscheidungen, die immer wieder vertagt werden.' },
        { q: 'Wozu dient Enterprise Architecture?', a: 'Sie zeigt, welche Fähigkeiten das Unternehmen braucht und welche Systeme sie abdecken. So werden Investitionen und Architekturentscheidungen nachvollziehbar.' },
        { q: 'Wie schnell gibt es eine erste Portfolio-Sicht?', a: 'In der Standortbestimmung in 2 Tagen. Danach wird das Portfoliomanagement schrittweise aufgebaut.' },
      ],
      en: [
        { q: 'How can you tell that portfolio management is missing?', a: 'Many parallel projects with little progress, scattered budget and decisions that keep being postponed.' },
        { q: 'What is enterprise architecture for?', a: 'It shows which capabilities the company needs and which systems cover them, making investments and architecture decisions traceable.' },
        { q: 'How quickly is a first portfolio view available?', a: 'In the assessment within 2 days. Portfolio management is then built up step by step.' },
      ],
    },
  },
  {
    key: 'performance',
    slug: { de: 'digital-performance', en: 'digital-performance' },
    nav: { de: 'Digital Performance', en: 'Digital Performance' },
    claim: { de: 'Daten, die zusammenpassen. KI, die im Betrieb wirkt.', en: 'Data that fits together. AI that works in operation.' },
    title: { de: 'Digital Performance: Datenintegration, KI und Prozessdigitalisierung', en: 'Digital performance: data integration, AI and process digitalisation' },
    description: { de: 'Mehr Wirkung aus Daten und KI: Datenintegration über ERP, CRM und PDM, gemeinsames Datenmodell (Ontologie), KI-Anwendungen und digitalisierte Prozesse.', en: 'More impact from data and AI: data integration across ERP, CRM and PDM, a shared data model (ontology), AI applications and digitalised processes.' },
    intro: { de: 'Digital Performance heißt: Daten fließen durchgängig zwischen ERP, CRM und PDM, KI-Anwendungen arbeiten auf verlässlicher Grundlage, und Prozesse laufen messbar schneller. Der Weg dorthin beginnt mit einem Zielbild für Datenintegration in 5 bis 10 Arbeitstagen.', en: 'Digital performance means: data flows consistently between ERP, CRM and PDM, AI applications work on a reliable basis, and processes run measurably faster. The path starts with a target picture for data integration in 5 to 10 working days.' },
    image: 'areaPerformance',
    services: ['data', 'ai', 'cloud'],
    topics: {
      de: [
        { t: 'Datenintegration und Ontologie', d: 'Ein gemeinsames Datenmodell, damit Systeme und Bereiche dieselbe Sprache sprechen.' },
        { t: 'KI und Analytics', d: 'Anwendungsfälle in Vertrieb, Engineering und Service, die im Betrieb laufen.' },
        { t: 'Prozessdigitalisierung', d: 'Durchgängige Abläufe statt Medienbrüchen, gemessen an Durchlaufzeit und Qualität.' },
        { t: 'IT-Modernisierung', d: 'Gewachsene Landschaften Schritt für Schritt in Richtung Cloud und Plattform entwickeln.' },
      ],
      en: [
        { t: 'Data integration and ontology', d: 'A shared data model so that systems and departments speak the same language.' },
        { t: 'AI and analytics', d: 'Use cases in sales, engineering and service that run in operation.' },
        { t: 'Process digitalisation', d: 'End-to-end processes instead of media breaks, measured by lead time and quality.' },
        { t: 'IT modernisation', d: 'Develop evolved landscapes step by step towards cloud and platforms.' },
      ],
    },
    faq: {
      de: [
        { q: 'Warum zuerst Datenintegration und dann KI?', a: 'Weil KI nur so gut ist wie die Daten, auf denen sie arbeitet. Ein gemeinsames Datenmodell macht Ergebnisse verlässlich und Anwendungen übertragbar.' },
        { q: 'Was ist eine Ontologie?', a: 'Ein gemeinsames, maschinenlesbares Modell der wichtigsten Begriffe und Beziehungen im Unternehmen, etwa Produkt, Kunde, Auftrag und Anlage.' },
        { q: 'Wie wird Wirkung gemessen?', a: 'An Kennzahlen wie Durchlaufzeit, Fehlerquote, Angebotsdauer oder Servicezeit, die vor dem Start festgelegt werden.' },
      ],
      en: [
        { q: 'Why data integration first and AI second?', a: 'Because AI is only as good as the data it works on. A shared data model makes results reliable and applications transferable.' },
        { q: 'What is an ontology?', a: 'A shared, machine-readable model of the key terms and relationships in the company, such as product, customer, order and plant.' },
        { q: 'How is impact measured?', a: 'With metrics such as lead time, error rate, quotation time or service time, defined before the start.' },
      ],
    },
  },
  {
    key: 'innovation',
    slug: { de: 'innovation', en: 'innovation' },
    nav: { de: 'Innovation', en: 'Innovation' },
    claim: { de: 'Von der Idee zum getesteten Prototyp in fünf Tagen.', en: 'From idea to tested prototype in five days.' },
    title: { de: 'Innovation: Design Sprints und digitale Prototypen', en: 'Innovation: design sprints and digital prototypes' },
    description: { de: 'Innovation mit Tempo: Design Sprint in 5 Tagen mit getestetem Prototyp, danach Entwicklung einsatzfähiger digitaler Lösungen in Iterationen.', en: 'Innovation at pace: a 5-day design sprint with a tested prototype, then development of working digital solutions in iterations.' },
    intro: { de: 'Ein Design Sprint beantwortet eine konkrete Geschäftsfrage in 5 Tagen: Problem klären, Lösungen skizzieren, entscheiden, Prototyp bauen und mit echten Nutzern testen. Danach wird der Prototyp mit Entwicklern und Softwarearchitekten zur einsatzfähigen Lösung ausgebaut.', en: 'A design sprint answers a specific business question in 5 days: clarify the problem, sketch solutions, decide, build a prototype and test it with real users. The prototype is then developed into a working solution with developers and software architects.' },
    image: 'areaInnovation',
    services: ['sprints', 'prototypes'],
    topics: {
      de: [
        { t: 'Design Sprint (5 Tage)', d: 'Moderierter Sprint mit interdisziplinärem Team und Test am fünften Tag.' },
        { t: 'Digitale Prototypen', d: 'Aus dem Sprint-Ergebnis eine einsatzfähige Lösung im Markt oder im Betrieb machen.' },
        { t: 'Innovationsmanagement', d: 'Ideen systematisch bewerten und in das Portfolio überführen.' },
      ],
      en: [
        { t: 'Design sprint (5 days)', d: 'Facilitated sprint with a cross-functional team and a test on day five.' },
        { t: 'Digital prototypes', d: 'Turn the sprint result into a working solution in the market or in operation.' },
        { t: 'Innovation management', d: 'Assess ideas systematically and transfer them into the portfolio.' },
      ],
    },
    faq: {
      de: [
        { q: 'Wie lange dauert ein Design Sprint?', a: '5 Tage: Problem und Ziel, Lösungsideen, Entscheidung und Storyboard, Prototyp, Test mit echten Nutzern.' },
        { q: 'Wer nimmt teil?', a: 'Ein interdisziplinäres Team von etwa 5 bis 7 Personen, darunter eine Person mit Entscheidungsbefugnis.' },
        { q: 'Was passiert nach dem Sprint?', a: 'Auf Basis der Testergebnisse wird entschieden, ob und wie der Prototyp zur einsatzfähigen Lösung ausgebaut wird.' },
      ],
      en: [
        { q: 'How long does a design sprint take?', a: '5 days: problem and goal, solution ideas, decision and storyboard, prototype, test with real users.' },
        { q: 'Who takes part?', a: 'A cross-functional team of about 5 to 7 people, including one person with decision-making authority.' },
        { q: 'What happens after the sprint?', a: 'Based on the test results, a decision is made on whether and how the prototype is developed into a working solution.' },
      ],
    },
  },
  {
    key: 'delivery',
    slug: { de: 'umsetzung', en: 'delivery' },
    nav: { de: 'Umsetzung', en: 'Delivery' },
    claim: { de: 'Wenn es darauf ankommt, dass geliefert wird.', en: 'When delivery is what counts.' },
    title: { de: 'Umsetzung: Projektführung, Coaching und Begleitung digitaler Projekte', en: 'Delivery: project leadership, coaching and support for digital projects' },
    description: { de: 'Digitale Projekte zum Erfolg führen: agil, um schnell Wertschöpfung zu liefern. Projektführung, Sparring für Führungskräfte, Coaching von Teams und Lean Six Sigma, bis die Lösung im Betrieb läuft.', en: 'Leading digital projects to success: agile, to deliver value fast. Project leadership, sparring for leaders, team coaching and Lean Six Sigma until the solution runs in operation.' },
    intro: { de: 'Umsetzung entscheidet über den Wert jeder Strategie. Digitale Projekte werden agil geführt, aber nicht um der Agilität willen: Es geht darum, schnell Wertschöpfung zu liefern. Die Begleitung reicht von der Projektführung über Sparring für Führungskräfte bis zum Coaching von Teams, damit erste Ergebnisse früh sichtbar werden und die Lösung im Betrieb läuft.', en: 'Delivery determines the value of every strategy. Digital projects are run in an agile way, but not for the sake of agility: the point is to deliver value fast. Support ranges from project leadership and sparring for leaders to team coaching, so that first results become visible early and the solution runs in operation.' },
    image: 'areaDelivery',
    services: ['delivery', 'prototypes'],
    topics: {
      de: [
        { t: 'Digitale Projekte zum Erfolg führen', d: 'Agil, aber nicht um der Agilität willen: Es geht darum, schnell Wertschöpfung zu liefern, in kurzen Zyklen und mit Ergebnissen, die im Betrieb ankommen.' },
        { t: 'Projektführung', d: 'Ziele, Plan und Steuerung so setzen, dass Projekte liefern.' },
        { t: 'Sparring für Führungskräfte', d: 'Ein erfahrener Gegenpart für Entscheidungen in digitalen Vorhaben.' },
        { t: 'Coaching von Teams', d: 'Sicher arbeiten mit agilen und hybriden Methoden.' },
        { t: 'Lean Six Sigma', d: 'Wirkung messbar machen und Verbesserungen dauerhaft verankern.' },
      ],
      en: [
        { t: 'Leading digital projects to success', d: 'Agile, but not for the sake of agility: the point is to deliver value fast, in short cycles and with results that reach operations.' },
        { t: 'Project leadership', d: 'Set goals, plan and governance so that projects deliver.' },
        { t: 'Sparring for leaders', d: 'An experienced counterpart for decisions in digital initiatives.' },
        { t: 'Team coaching', d: 'Working confidently with agile and hybrid methods.' },
        { t: 'Lean Six Sigma', d: 'Make impact measurable and embed improvements for good.' },
      ],
    },
    faq: {
      de: [
        { q: 'Wie sieht die Begleitung in der Umsetzung aus?', a: 'Je nach Bedarf als Projektführung, als regelmäßiges Sparring mit der Verantwortlichen oder dem Verantwortlichen oder als Coaching von Teams.' },
        { q: 'Wie lange dauert eine Begleitung?', a: 'Laufend und nach Bedarf, typischerweise über mehrere Wochen bis Monate, bis die Lösung im Betrieb läuft.' },
        { q: 'Wird agil gearbeitet?', a: 'Ja, wo es Tempo bringt. Agilität ist dabei kein Selbstzweck, sondern Mittel, um schnell Wertschöpfung zu liefern: kurze Zyklen, früh sichtbare Ergebnisse und klare Entscheidungen. Wo ein hybrider oder klassischer Plan besser passt, wird er genutzt.' },
        { q: 'Woran wird Erfolg gemessen?', a: 'An vorher vereinbarten Zielen und Kennzahlen, etwa Termintreue, Durchlaufzeit oder Nutzung der neuen Lösung.' },
      ],
      en: [
        { q: 'What does support in delivery look like?', a: 'Depending on need, as project leadership, as regular sparring with the person responsible or as coaching of teams.' },
        { q: 'How long does support last?', a: 'Ongoing and as needed, typically over several weeks to months until the solution runs in operation.' },
        { q: 'Is the work agile?', a: 'Yes, where it adds speed. Agility is not an end in itself but a means to deliver value fast: short cycles, results visible early and clear decisions. Where a hybrid or classic plan fits better, it is used.' },
        { q: 'How is success measured?', a: 'Against goals and metrics agreed in advance, such as schedule adherence, lead time or use of the new solution.' },
      ],
    },
  },
];

export const areaByService: Record<string, string> = {
  strategy: 'strategy', ai: 'strategy', cloud: 'strategy',
  portfolio: 'transformation', ea: 'transformation',
  data: 'performance',
  sprints: 'innovation', prototypes: 'innovation',
  delivery: 'delivery',
};

export const areaLabels = {
  de: { topics: 'Schwerpunkte', services: 'Leistungen im Detail', all: 'Alle Bereiche', overview: 'Leistungsbereiche' },
  en: { topics: 'Focus topics', services: 'Services in detail', all: 'All areas', overview: 'Service areas' },
};

// Process page: one path from the first conversation to a running solution.
export interface ProcessStep { t: string; badge: string; d: string; result: string }

export const processPage = {
  slug: { de: 'vorgehen', en: 'approach' },
  de: {
    nav: 'Vorgehen',
    title: 'Vorgehen: vom ersten Gespräch zur laufenden Lösung',
    description: 'So läuft die Zusammenarbeit mit Esbjörn Gerking Digital! ab: Erstgespräch, Standortbestimmung in 2 Tagen, Konzept und Prototyp in 5 bis 10 Tagen, Umsetzung und Verankerung.',
    h1: 'Vom ersten Gespräch zur laufenden Lösung',
    lead: 'Die Zusammenarbeit folgt fünf Schritten. Die ersten drei klären und entscheiden in wenigen Tagen, was zählt. Die letzten beiden bringen die Lösung in den Betrieb und sorgen dafür, dass das Tempo bleibt. Jeder Schritt endet mit einem greifbaren Ergebnis, und nach jedem Schritt kann neu entschieden werden.',
    figure: 'Fünf Schritte zur Wirkung',
    phases: ['Klären und entscheiden', 'Umsetzen und verankern'],
    steps: [
      { t: 'Erstgespräch', badge: '60 Minuten', d: 'Ziele, Ausgangslage und Erwartungen klären, unverbindlich', result: 'Gemeinsames Verständnis und ein Vorschlag für den Einstieg' },
      { t: 'Standortbestimmung', badge: '2 Tage', d: 'Mit dem Management klären, wo das Unternehmen steht, und Prioritäten setzen', result: 'Die drei wichtigsten Handlungsfelder und erste Entscheidungen' },
      { t: 'Konzept und Prototyp', badge: '5 bis 10 Tage', d: 'Zielbild und Roadmap als Konzept, dazu ein Prototyp, im Design Sprint mit Nutzern getestet', result: 'Roadmap mit Business Case und getesteter Prototyp' },
      { t: 'Umsetzung', badge: 'Wochen bis Monate', d: 'Projektführung, Prototyp zur Lösung, Teams liefern', result: 'Einsatzfähige Lösung im Betrieb' },
      { t: 'Verankern', badge: 'laufend', d: 'Portfolio, Architektur und Steuerung etablieren, Wirkung messen', result: 'Dauerhafte Steuerung und messbare Wirkung' },
    ] as ProcessStep[],
    tableTitle: 'Die Schritte im Überblick',
    cols: ['Schritt', 'Dauer', 'Inhalt', 'Ergebnis'],
    faq: [
      { q: 'Muss jedes Vorhaben alle fünf Schritte durchlaufen?', a: 'Nein. Der Einstieg richtet sich nach der Ausgangslage. Manche Vorhaben starten direkt mit einem Design Sprint, andere mit der Begleitung eines laufenden Projekts.' },
      { q: 'Was kostet das Erstgespräch?', a: 'Nichts. Es dauert etwa 60 Minuten und klärt, wo sich am schnellsten Wirkung erzielen lässt.' },
      { q: 'Wer arbeitet mit?', a: 'Kunden arbeiten direkt mit Esbjörn Gerking. Für die Umsetzung kommen bei Bedarf Entwickler und Softwarearchitekten hinzu.' },
      { q: 'Wie schnell liegen erste Ergebnisse vor?', a: 'Nach der Standortbestimmung in 2 Tagen. Konzept, Roadmap und getesteter Prototyp folgen nach 5 bis 10 Tagen.' },
    ],
  },
  en: {
    nav: 'Approach',
    title: 'Approach: from the first conversation to a running solution',
    description: 'How collaboration with Esbjörn Gerking Digital! works: initial conversation, 2-day assessment, concept and prototype in 5 to 10 days, delivery and embedding.',
    h1: 'From the first conversation to a running solution',
    lead: 'Collaboration follows five steps. The first three clarify and decide what matters within days. The last two bring the solution into operation and keep the pace. Every step ends with a tangible result, and after every step there is a new decision.',
    figure: 'Five steps to impact',
    phases: ['Clarify and decide', 'Deliver and embed'],
    steps: [
      { t: 'Initial conversation', badge: '60 minutes', d: 'Clarify goals, starting point and expectations, without obligation', result: 'Shared understanding and a proposal for getting started' },
      { t: 'Assessment', badge: '2 days', d: 'Clarify with management where the company stands and set priorities', result: 'The three most important fields of action and first decisions' },
      { t: 'Concept and prototype', badge: '5 to 10 days', d: 'Target picture and roadmap as a concept, plus a prototype tested with users in a design sprint', result: 'Roadmap with business case and tested prototype' },
      { t: 'Delivery', badge: 'weeks to months', d: 'Project leadership, prototype to solution, teams deliver', result: 'Working solution in operation' },
      { t: 'Embed', badge: 'ongoing', d: 'Establish portfolio, architecture and governance, measure impact', result: 'Lasting governance and measurable impact' },
    ] as ProcessStep[],
    tableTitle: 'The steps at a glance',
    cols: ['Step', 'Duration', 'Content', 'Result'],
    faq: [
      { q: 'Does every initiative have to go through all five steps?', a: 'No. The entry point depends on the starting situation. Some initiatives start directly with a design sprint, others with support for an ongoing project.' },
      { q: 'What does the initial conversation cost?', a: 'Nothing. It takes about 60 minutes and clarifies where impact can be achieved fastest.' },
      { q: 'Who is involved?', a: 'Clients work directly with Esbjörn Gerking. Developers and software architects join for delivery where needed.' },
      { q: 'How quickly are first results available?', a: 'After the 2-day assessment. Concept, roadmap and tested prototype follow after 5 to 10 days.' },
    ],
  },
};

// Key figures shown in the numbers band. Only verifiable facts.
export const figures = {
  de: [
    { n: '2005', l: 'Esbjörn Gerking Digital! gegründet' },
    { n: '20+', l: 'Jahre Strategie, Digitalisierung und Umsetzung' },
    { n: '2 Tage', l: 'bis zur Standortbestimmung' },
    { n: '5 Tage', l: 'bis zum getesteten Prototyp' },
  ],
  en: [
    { n: '2005', l: 'Esbjörn Gerking Digital! founded' },
    { n: '20+', l: 'years of strategy, digitalisation and delivery' },
    { n: '2 days', l: 'to the assessment' },
    { n: '5 days', l: 'to a tested prototype' },
  ],
};
