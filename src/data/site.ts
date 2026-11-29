// Central content for egerking.com (German and English).
// Tone: factual, enterprise-grade, third person, no superlatives.

export type Lang = 'de' | 'en';

export interface Faq { q: string; a: string }

export interface ServicePage {
  key: string;
  slug: Record<Lang, string>;
  nav: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  definition: Record<Lang, string>;
  situation: Record<Lang, string[]>;
  services: Record<Lang, string[]>;
  results: Record<Lang, string[]>;
  faq: Record<Lang, Faq[]>;
  process?: { title: Record<Lang, string>; steps: Record<Lang, { t: string; d: string }[]> };
}

export const person = {
  name: 'Esbjörn Gerking',
  brand: 'Esbjörn Gerking Digital!',
  short: 'EGD!',
  email: 'hello@egerking.com',
  street: 'Aufderhöherstr. 178',
  zip: '42699',
  city: 'Solingen',
  country: 'DE',
  linkedin: 'https://www.linkedin.com/in/esbj%C3%B6rn-gerking-b0838215a/',
  url: 'https://www.egerking.com',
};

export const qualifications: Record<Lang, string[]> = {
  de: [
    'M.A. Digital Management, Hyper Island',
    'Studium der Volks- und Betriebswirtschaftslehre, Universität zu Köln',
    'Lean Six Sigma Black Belt',
    'Master Coach (DVNLP), NLP Master',
    'Design Sprint Facilitator',
    'Innovationsmanagement nach ISO 56002',
    'Design and Facilitating Learning Spaces, KAOSPILOT',
  ],
  en: [
    'M.A. Digital Management, Hyper Island',
    'Studies in economics and business administration, University of Cologne',
    'Lean Six Sigma Black Belt',
    'Master Coach (DVNLP), NLP Master',
    'Design Sprint Facilitator',
    'Innovation Management according to ISO 56002',
    'Design and Facilitating Learning Spaces, KAOSPILOT',
  ],
};

export const ui = {
  de: {
    langName: 'Deutsch',
    otherLang: 'English',
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
    services: 'Leistungen',
    cta: 'Gespräch vereinbaren',
    ctaLong: 'Unverbindliches Gespräch vereinbaren',
    learnMore: 'Mehr erfahren',
    situation: 'Typische Ausgangslage',
    offer: 'Leistungen',
    results: 'Ergebnisse',
    faq: 'Häufige Fragen',
    related: 'Weitere Leistungen',
    contactTitle: 'Kontakt',
    contactLead: 'Ein Gespräch genügt, um zu klären, wo sich am schnellsten Wirkung erzielen lässt. Esbjörn Gerking ist per E-Mail oder über LinkedIn erreichbar.',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    copyright: 'Esbjörn Gerking Digital!',
  },
  en: {
    langName: 'English',
    otherLang: 'Deutsch',
    skip: 'Skip to content',
    menu: 'Menu',
    services: 'Services',
    cta: 'Get in touch',
    ctaLong: 'Arrange an initial conversation',
    learnMore: 'Learn more',
    situation: 'Typical starting point',
    offer: 'Services',
    results: 'Results',
    faq: 'Frequently asked questions',
    related: 'Further services',
    contactTitle: 'Contact',
    contactLead: 'One conversation is enough to clarify where impact can be achieved fastest. Esbjörn Gerking can be reached by email or via LinkedIn.',
    legal: 'Legal notice',
    privacy: 'Privacy',
    copyright: 'Esbjörn Gerking Digital!',
  },
};

// Fixed pages and their slugs per language. '' = home.
export const pages = {
  home: { de: '', en: '' },
  projects: { de: 'projekte', en: 'projects' },
  about: { de: 'ueber-mich', en: 'about' },
  insights: { de: 'insights', en: 'insights' },
  industry: { de: 'maschinenbau-industrie', en: 'manufacturing-industry' },
  contact: { de: 'kontakt', en: 'contact' },
  legal: { de: 'impressum', en: 'legal-notice' },
  privacy: { de: 'datenschutz', en: 'privacy' },
} as const;

export function href(lang: Lang, slug: string): string {
  const base = lang === 'de' ? '' : '/en';
  if (!slug) return base || '/';
  return `${base}/${slug}`;
}

export const services: ServicePage[] = [
  {
    key: 'ai',
    slug: { de: 'ki-strategie', en: 'ai-strategy' },
    nav: { de: 'KI-Strategie', en: 'AI Strategy' },
    title: { de: 'KI-Strategie mit messbarer Wirkung', en: 'AI strategy with measurable impact' },
    description: {
      de: 'KI-Strategie entwickeln: Use Cases priorisieren, Business Cases bewerten, Governance festlegen und KI in Geschäftsprozesse überführen, auch in Maschinenbau und Industrie.',
      en: 'Developing an AI strategy: prioritising use cases, assessing business cases, defining governance and bringing AI into business processes, including in manufacturing and industry.',
    },
    definition: {
      de: 'Eine KI-Strategie legt fest, wo künstliche Intelligenz im Unternehmen messbaren Nutzen stiftet, in welcher Reihenfolge Anwendungsfälle umgesetzt werden und welche Daten, Rollen und Regeln dafür nötig sind. Sie verbindet die Unternehmensstrategie mit konkreten, finanzierbaren Vorhaben.',
      en: 'An AI strategy defines where artificial intelligence creates measurable value in a company, in which order use cases are implemented and which data, roles and rules are required. It links corporate strategy with concrete, fundable initiatives.',
    },
    situation: {
      de: ['Mehrere KI-Piloten laufen parallel, ohne gemeinsames Zielbild.', 'Der Nutzen einzelner Anwendungsfälle ist schwer zu beziffern.', 'Datenqualität und Datenzugang bremsen die Umsetzung.', 'Fragen zu Datenschutz, EU AI Act und Verantwortlichkeiten sind offen.'],
      en: ['Several AI pilots run in parallel without a shared target picture.', 'The value of individual use cases is hard to quantify.', 'Data quality and data access slow down implementation.', 'Questions on data protection, the EU AI Act and accountability remain open.'],
    },
    services: {
      de: ['Standortbestimmung und KI-Reifegrad', 'Identifikation und Bewertung von Use Cases nach Nutzen, Aufwand und Risiko', 'Business Cases und Roadmap', 'KI-Governance, Rollen und Richtlinien', 'Einsatz von KI-Agenten in Prozessen wie Vertrieb, Service und Engineering', 'Begleitung der ersten Umsetzungen'],
      en: ['Assessment of the current position and AI maturity', 'Identification and evaluation of use cases by value, effort and risk', 'Business cases and roadmap', 'AI governance, roles and policies', 'Use of AI agents in processes such as sales, service and engineering', 'Support for the first implementations'],
    },
    results: {
      de: ['Priorisiertes Use-Case-Portfolio mit Business Cases', 'Umsetzungsroadmap mit Verantwortlichkeiten', 'Governance-Rahmen für den Einsatz von KI'],
      en: ['Prioritised use case portfolio with business cases', 'Implementation roadmap with clear responsibilities', 'Governance framework for the use of AI'],
    },
    faq: {
      de: [
        { q: 'Wie startet man eine KI-Strategie?', a: 'Mit einer Standortbestimmung: Welche Ziele verfolgt das Unternehmen, welche Daten liegen vor und welche Prozesse haben das größte Potenzial? Daraus entsteht eine priorisierte Liste von Anwendungsfällen, die in eine Roadmap überführt wird.' },
        { q: 'Wie lange dauert die Entwicklung einer KI-Strategie?', a: 'Je nach Größe und Ausgangslage in der Regel 5 bis 10 Arbeitstage bis zu einer abgestimmten Roadmap. Das gilt ebenso für eine Daten- oder Cloud-Strategie.' },
        { q: 'Welche Rolle spielen KI-Agenten?', a: 'KI-Agenten können wiederkehrende Aufgaben in Prozessen übernehmen, etwa im Vertrieb oder Service. Voraussetzung sind verlässliche Daten und klar definierte Regeln. Sie werden deshalb als Teil der KI-Strategie geplant, nicht isoliert.' },
      ],
      en: [
        { q: 'How do you start an AI strategy?', a: 'With an assessment: what goals does the company pursue, what data is available and which processes offer the most potential? This results in a prioritised list of use cases that is turned into a roadmap.' },
        { q: 'How long does it take to develop an AI strategy?', a: 'Depending on size and starting point, typically 5 to 10 working days until an agreed roadmap is in place. The same applies to a data or cloud strategy.' },
        { q: 'What role do AI agents play?', a: 'AI agents can take over recurring tasks in processes such as sales or service. They require reliable data and clearly defined rules, so they are planned as part of the AI strategy rather than in isolation.' },
      ],
    },
  },
  {
    key: 'data',
    slug: { de: 'datenintegration', en: 'data-integration' },
    nav: { de: 'Datenintegration', en: 'Data Integration' },
    title: { de: 'Datenintegration und Datenstrategie', en: 'Data integration and data strategy' },
    description: {
      de: 'Datenintegration für ERP, PDM, CRM und KI: Datenharmonisierung, Ontologien und eine Datenplattform als Grundlage für verlässliche digitale Lösungen.',
      en: 'Data integration for ERP, PDM, CRM and AI: data harmonisation, ontologies and a data platform as the foundation for reliable digital solutions.',
    },
    definition: {
      de: 'Datenintegration verbindet Daten aus unterschiedlichen Systemen wie ERP, PDM und CRM so, dass sie einheitlich verstanden und genutzt werden können. Eine gemeinsame Begriffswelt (Ontologie) sorgt dafür, dass Menschen, Anwendungen und KI dieselben Daten gleich interpretieren.',
      en: 'Data integration connects data from different systems such as ERP, PDM and CRM so that it can be understood and used consistently. A shared vocabulary (ontology) ensures that people, applications and AI interpret the same data in the same way.',
    },
    situation: {
      de: ['Stamm- und Produktdaten liegen in mehreren Systemen mit unterschiedlichen Definitionen.', 'Berichte widersprechen sich je nach Quelle.', 'KI-Vorhaben scheitern an fehlenden oder uneinheitlichen Daten.'],
      en: ['Master and product data sit in several systems with different definitions.', 'Reports contradict each other depending on the source.', 'AI initiatives stall due to missing or inconsistent data.'],
    },
    services: {
      de: ['Analyse der Datenlandschaft und Datenflüsse', 'Datenstrategie und Zielbild einer Datenplattform', 'Datenharmonisierung und Ontologie-Entwicklung', 'Integrationsarchitektur für ERP, PDM, CRM und CDP', 'Data Governance und Verantwortlichkeiten'],
      en: ['Analysis of the data landscape and data flows', 'Data strategy and target picture of a data platform', 'Data harmonisation and ontology development', 'Integration architecture for ERP, PDM, CRM and CDP', 'Data governance and ownership'],
    },
    results: {
      de: ['Transparenz über Datenquellen, Qualität und Verantwortliche', 'Zielarchitektur für Datenintegration', 'Gemeinsames Datenmodell als Grundlage für Analytics und KI'],
      en: ['Transparency on data sources, quality and owners', 'Target architecture for data integration', 'Shared data model as the basis for analytics and AI'],
    },
    faq: {
      de: [
        { q: 'Was ist eine Ontologie in der Datenintegration?', a: 'Eine Ontologie beschreibt die wichtigsten Begriffe eines Unternehmens, etwa Kunde, Produkt oder Auftrag, und wie sie zusammenhängen. Sie macht Daten aus verschiedenen Systemen vergleichbar und für KI nutzbar.' },
        { q: 'Braucht jedes Unternehmen eine Datenplattform?', a: 'Nicht zwingend. Entscheidend ist, welche Fragen die Daten beantworten sollen. Daraus ergibt sich, ob eine zentrale Plattform, gezielte Schnittstellen oder eine Kombination sinnvoll ist.' },
        { q: 'Wie lange dauert die Entwicklung einer Datenstrategie?', a: 'In der Regel 5 bis 10 Arbeitstage bis zu einem abgestimmten Zielbild für die Datenintegration, je nach Zahl der beteiligten Systeme.' },
      ],
      en: [
        { q: 'What is an ontology in data integration?', a: 'An ontology describes a company’s key concepts, such as customer, product or order, and how they relate. It makes data from different systems comparable and usable for AI.' },
        { q: 'Does every company need a data platform?', a: 'Not necessarily. What matters is which questions the data should answer. That determines whether a central platform, targeted interfaces or a combination makes sense.' },
        { q: 'How long does it take to develop a data strategy?', a: 'Typically 5 to 10 working days to an agreed target picture for data integration, depending on the number of systems involved.' },
      ],
    },
  },
  {
    key: 'cloud',
    slug: { de: 'cloud-strategie', en: 'cloud-strategy' },
    nav: { de: 'Cloud-Strategie', en: 'Cloud Strategy' },
    title: { de: 'Cloud-Strategie und Migrationspfad', en: 'Cloud strategy and migration path' },
    description: {
      de: 'Cloud-Strategie entwickeln: Zielbild, Betriebsmodell, Kosten und Migrationspfad für eine gewachsene IT-Landschaft.',
      en: 'Developing a cloud strategy: target picture, operating model, costs and migration path for an evolved IT landscape.',
    },
    definition: {
      de: 'Eine Cloud-Strategie beschreibt, welche Anwendungen und Daten in welcher Form in der Cloud betrieben werden, nach welchen Kriterien entschieden wird und in welchen Schritten die Migration erfolgt. Sie berücksichtigt Kosten, Sicherheit, Compliance und vorhandene Kompetenzen.',
      en: 'A cloud strategy describes which applications and data are operated in the cloud and in what form, by which criteria decisions are made and in which steps migration takes place. It takes costs, security, compliance and existing skills into account.',
    },
    situation: {
      de: ['Die IT-Landschaft ist über Jahre gewachsen und schwer zu überblicken.', 'Cloud-Kosten steigen ohne klare Steuerung.', 'Entscheidungen werden projektweise statt nach einheitlichen Kriterien getroffen.'],
      en: ['The IT landscape has grown over years and is hard to oversee.', 'Cloud costs are rising without clear control.', 'Decisions are made project by project rather than by shared criteria.'],
    },
    services: {
      de: ['Bestandsaufnahme von Anwendungen und Infrastruktur', 'Entscheidungskriterien und Zielbild (Public, Private, Hybrid)', 'Betriebsmodell und Kostensteuerung', 'Migrationspfad und Priorisierung', 'Infrastruktur als Code als Grundlage für reproduzierbaren Betrieb'],
      en: ['Inventory of applications and infrastructure', 'Decision criteria and target picture (public, private, hybrid)', 'Operating model and cost control', 'Migration path and prioritisation', 'Infrastructure as code as the basis for reproducible operations'],
    },
    results: {
      de: ['Abgestimmtes Cloud-Zielbild', 'Migrationsplan mit Reihenfolge und Aufwand', 'Transparenz über Kosten und Verantwortlichkeiten'],
      en: ['Agreed cloud target picture', 'Migration plan with sequence and effort', 'Transparency on costs and responsibilities'],
    },
    faq: {
      de: [{ q: 'Muss alles in die Cloud?', a: 'Nein. Eine Cloud-Strategie legt fest, was sinnvoll in die Cloud geht und was nicht. Entscheidend sind Nutzen, Kosten, Sicherheit und regulatorische Anforderungen.' }, { q: 'Wie lange dauert die Entwicklung einer Cloud-Strategie?', a: 'In der Regel 5 bis 10 Arbeitstage bis zu Zielbild und Migrationspfad, je nach Größe der Systemlandschaft.' }],
      en: [{ q: 'Does everything have to move to the cloud?', a: 'No. A cloud strategy defines what makes sense to move to the cloud and what does not, based on value, cost, security and regulatory requirements.' }, { q: 'How long does it take to develop a cloud strategy?', a: 'Typically 5 to 10 working days to a target picture and migration path, depending on the size of the system landscape.' }],
    },
  },
  {
    key: 'strategy',
    slug: { de: 'strategieberatung', en: 'strategy-consulting' },
    nav: { de: 'Strategieberatung', en: 'Strategy consulting' },
    title: { de: 'Strategie- und Digitalberatung', en: 'Strategy consulting and digital strategy' },
    description: {
      de: 'Digital Beratung und Strategieberatung mit Fokus auf Umsetzung: Unternehmens- und Digitalstrategie, Standortbestimmung, Handlungsfelder und Roadmap, unter anderem für Maschinenbau und Industrie.',
      en: 'Strategy consulting focused on delivery: corporate and digital strategy, assessment, fields of action and roadmap, including for manufacturing and industry.',
    },
    definition: {
      de: 'Digitalberatung bringt Unternehmensstrategie und digitale Lösungen zusammen. Kern ist die Digitalstrategie: Sie übersetzt die Unternehmensstrategie in konkrete digitale Vorhaben und beantwortet, welche Geschäftsmodelle, Prozesse und Systeme sich verändern müssen und in welcher Reihenfolge investiert wird.',
      en: 'A digital strategy translates corporate strategy into concrete digital initiatives. It answers which business models, processes and systems need to change and in which order investments are made.',
    },
    situation: {
      de: ['Es gibt viele Ideen und Initiativen, aber keine gemeinsame Richtung.', 'Bestehende Systeme wie ERP werden nicht voll genutzt.', 'Digitale Geschäftsmodelle und Services fehlen oder bleiben klein.'],
      en: ['There are many ideas and initiatives but no shared direction.', 'Existing systems such as ERP are not used to their full potential.', 'Digital business models and services are missing or remain small.'],
    },
    services: {
      de: ['Standortbestimmung und Reifegradanalyse', 'Ableitung von Handlungsfeldern aus der Unternehmensstrategie', 'Entwicklung digitaler Geschäftsmodelle und Services', 'Digitalisierung von Geschäftsprozessen (ERP, PDM, CRM)', 'Roadmap und Steuerungsmodell'],
      en: ['Assessment and maturity analysis', 'Deriving fields of action from corporate strategy', 'Development of digital business models and services', 'Digitalisation of business processes (ERP, PDM, CRM)', 'Roadmap and governance model'],
    },
    results: {
      de: ['Klare Handlungsfelder mit Zielen', 'Mehrjährige Roadmap', 'Entscheidungsgrundlage für Investitionen'],
      en: ['Clear fields of action with goals', 'Multi-year roadmap', 'Basis for investment decisions'],
    },
    faq: {
      de: [{ q: 'Was ist der Unterschied zwischen Unternehmens- und Digitalstrategie?', a: 'Die Unternehmensstrategie legt Ziele und Märkte fest. Die Digitalstrategie beschreibt, wie digitale Lösungen, Daten und Technologie diese Ziele unterstützen.' }, { q: 'Was ist eine Standortbestimmung?', a: 'Eine Analyse in 2 Tagen: Ausgangslage, Portfolio-Sicht und die drei wichtigsten Handlungsfelder. Er ist ein schneller Einstieg, bevor größere Vorhaben beginnen.' }],
      en: [{ q: 'What is the difference between corporate and digital strategy?', a: 'Corporate strategy defines goals and markets. Digital strategy describes how digital solutions, data and technology support these goals.' }, { q: 'What is an assessment?', a: 'An analysis in 2 days: starting point, portfolio view and the three most important fields of action. It is a fast way in before larger initiatives start.' }],
    },
  },
  {
    key: 'portfolio',
    slug: { de: 'portfoliomanagement', en: 'portfolio-management' },
    nav: { de: 'Portfoliomanagement', en: 'Portfolio Management' },
    title: { de: 'Projekt- und IT-Portfoliomanagement', en: 'Project and IT portfolio management' },
    description: {
      de: 'Portfoliomanagement für digitale Vorhaben: Projekte nach Nutzen, Aufwand und Risiko priorisieren, Budgets steuern und Kapazitäten planen.',
      en: 'Portfolio management for digital initiatives: prioritising projects by value, effort and risk, steering budgets and planning capacity.',
    },
    definition: {
      de: 'Portfoliomanagement steuert die Gesamtheit aller Projekte und Vorhaben eines Unternehmens. Es stellt sicher, dass Budget und Kapazität in die Vorhaben fließen, die den größten Beitrag zur Strategie leisten.',
      en: 'Portfolio management steers the entirety of a company’s projects and initiatives. It ensures that budget and capacity flow into the initiatives that contribute most to the strategy.',
    },
    situation: {
      de: ['Zu viele Projekte laufen gleichzeitig.', 'Kapazitäten sind überbucht, Prioritäten wechseln häufig.', 'Der Beitrag einzelner Projekte zur Strategie ist unklar.'],
      en: ['Too many projects run at the same time.', 'Capacity is overbooked and priorities change frequently.', 'The contribution of individual projects to the strategy is unclear.'],
    },
    services: {
      de: ['Bestandsaufnahme aller laufenden und geplanten Vorhaben', 'Bewertungsmodell nach Nutzen, Aufwand und Risiko', 'Ressourcen- und Kapazitätsplanung', 'Einführung von Portfolio-Gremien und Entscheidungsprozessen', 'OKR und Kennzahlen zur Steuerung'],
      en: ['Inventory of all running and planned initiatives', 'Evaluation model based on value, effort and risk', 'Resource and capacity planning', 'Introduction of portfolio boards and decision processes', 'OKRs and KPIs for steering'],
    },
    results: {
      de: ['Priorisiertes Portfolio mit klaren Entscheidungen', 'Transparenz über Budget und Kapazität', 'Regelmäßiger, nachvollziehbarer Steuerungsprozess'],
      en: ['Prioritised portfolio with clear decisions', 'Transparency on budget and capacity', 'Regular, traceable steering process'],
    },
    faq: {
      de: [{ q: 'Wie viele Projekte sind zu viele?', a: 'Das hängt von der verfügbaren Kapazität ab. Ein Portfolio ist überlastet, wenn Projekte regelmäßig auf Ressourcen warten oder Prioritäten ständig wechseln.' }, { q: 'Was bringt Portfoliomanagement?', a: 'Weniger parallele Vorhaben, klare Prioritäten nach Nutzen, Aufwand und Risiko und ein Budget, das dort eingesetzt wird, wo es die größte Wirkung hat.' }],
      en: [{ q: 'How many projects are too many?', a: 'That depends on available capacity. A portfolio is overloaded when projects regularly wait for resources or priorities keep changing.' }, { q: 'What does portfolio management deliver?', a: 'Fewer parallel initiatives, clear priorities by value, effort and risk, and a budget that is spent where it has the greatest impact.' }],
    },
  },
  {
    key: 'ea',
    slug: { de: 'enterprise-architecture', en: 'enterprise-architecture' },
    nav: { de: 'Enterprise Architecture', en: 'Enterprise Architecture' },
    title: { de: 'Enterprise Architecture als Steuerungsinstrument', en: 'Enterprise architecture as a steering instrument' },
    description: {
      de: 'Enterprise Architecture Beratung: Capability Maps, Zielarchitektur, Architektur-Governance und Make-or-Buy-Entscheidungen für eine IT-Landschaft, die zur Strategie passt.',
      en: 'Enterprise architecture consulting: capability maps, target architecture, architecture governance and make-or-buy decisions for an IT landscape aligned with strategy.',
    },
    definition: {
      de: 'Enterprise Architecture beschreibt, wie Geschäftsfähigkeiten, Prozesse, Anwendungen und Daten eines Unternehmens zusammenhängen. Sie dient als Grundlage, um Investitionen in die IT-Landschaft an der Strategie auszurichten.',
      en: 'Enterprise architecture describes how a company’s business capabilities, processes, applications and data are related. It serves as the basis for aligning investments in the IT landscape with the strategy.',
    },
    situation: {
      de: ['Systeme wurden über Jahre einzeln beschafft.', 'Doppelte Funktionen und Schnittstellen verursachen Kosten.', 'Architekturentscheidungen werden ohne gemeinsame Kriterien getroffen.'],
      en: ['Systems have been procured individually over years.', 'Duplicate functions and interfaces cause costs.', 'Architecture decisions are made without shared criteria.'],
    },
    services: {
      de: ['Capability Map und Anwendungslandschaft', 'Ist- und Zielarchitektur', 'Architekturprinzipien und Governance', 'Make-or-Buy- und Plattformentscheidungen', 'Aufbau eines Architektur-Boards'],
      en: ['Capability map and application landscape', 'Current and target architecture', 'Architecture principles and governance', 'Make-or-buy and platform decisions', 'Setting up an architecture board'],
    },
    results: {
      de: ['Transparente Anwendungslandschaft', 'Zielarchitektur mit Migrationsschritten', 'Nachvollziehbare Architekturentscheidungen'],
      en: ['Transparent application landscape', 'Target architecture with migration steps', 'Traceable architecture decisions'],
    },
    faq: {
      de: [{ q: 'Lohnt sich Enterprise Architecture auch für mittelständische Unternehmen?', a: 'Ja, in angepasster Form. Schon eine Capability Map und wenige klare Architekturprinzipien verbessern Investitionsentscheidungen spürbar.' }, { q: 'Was ist eine Capability Map?', a: 'Eine Capability Map beschreibt, was ein Unternehmen fachlich können muss, unabhängig von Organisation und Systemen. Sie zeigt, wo Investitionen in IT den größten Beitrag leisten.' }],
      en: [{ q: 'Is enterprise architecture worthwhile for mid-sized companies?', a: 'Yes, in an adapted form. A capability map and a few clear architecture principles already improve investment decisions noticeably.' }, { q: 'What is a capability map?', a: 'A capability map describes what a company must be able to do in business terms, independent of organisation and systems. It shows where IT investments contribute most.' }],
    },
  },
  {
    key: 'delivery',
    slug: { de: 'projektbegleitung-coaching', en: 'project-support-coaching' },
    nav: { de: 'Projektbegleitung & Coaching', en: 'Project Support & Coaching' },
    title: { de: 'Digitale Projekte zum Erfolg führen', en: 'Leading digital projects to success' },
    description: {
      de: 'Digitale Projekte zum Erfolg führen: agil, um schnell Wertschöpfung zu liefern. Sparring für Projektverantwortliche, Lean Six Sigma, agile Methoden und Coaching von Führung und Teams.',
      en: 'Leading digital projects to success: agile, to deliver value fast. Sparring for project leads, Lean Six Sigma, agile methods and coaching for leaders and teams.',
    },
    definition: {
      de: 'Projektbegleitung führt digitale Vorhaben planbar zum Erfolg. Agile Arbeitsweisen sind dabei kein Selbstzweck, sondern der schnellste Weg zu Wertschöpfung. Sie werden mit Lean Six Sigma und Coaching für Führungskräfte und Teams verbunden.',
      en: 'Project support takes digital initiatives to success in a predictable way. Agile ways of working are not an end in themselves but the fastest route to value. They are combined with Lean Six Sigma and coaching for leaders and teams.',
    },
    situation: {
      de: ['Gute Konzepte werden nur teilweise umgesetzt.', 'Projekte verzögern sich, Ziele verschieben sich.', 'Teams arbeiten mit neuen Methoden, ohne darin sicher zu sein.'],
      en: ['Good concepts are only partially implemented.', 'Projects are delayed and goals shift.', 'Teams work with new methods without being confident in them.'],
    },
    services: {
      de: ['Sparring für Projekt- und Programmverantwortliche', 'Projekt-Reviews und Neuausrichtung', 'Prozessoptimierung mit Lean Six Sigma', 'Einführung agiler Arbeitsweisen (Scrum, OKR)', 'Coaching von Führungskräften und Teams', 'Moderation von Workshops und Design Sprints'],
      en: ['Sparring for project and programme leads', 'Project reviews and realignment', 'Process optimisation with Lean Six Sigma', 'Introduction of agile ways of working (Scrum, OKR)', 'Coaching for leaders and teams', 'Facilitation of workshops and design sprints'],
    },
    results: {
      de: ['Klare Ziele, Meilensteine und Verantwortlichkeiten', 'Messbare Prozessverbesserungen', 'Teams, die neue Methoden sicher anwenden'],
      en: ['Clear goals, milestones and responsibilities', 'Measurable process improvements', 'Teams that apply new methods confidently'],
    },
    faq: {
      de: [{ q: 'Was bringt Lean Six Sigma in digitalen Projekten?', a: 'Lean Six Sigma schafft eine faktenbasierte Sicht auf Prozesse. So wird vor der Digitalisierung geklärt, welcher Prozess verbessert werden soll und woran der Erfolg gemessen wird.' }, { q: 'Wann lohnt sich eine Projektbegleitung?', a: 'Wenn sich Projekte verzögern, Ziele verschieben oder Teams mit neuen Methoden arbeiten, ohne darin sicher zu sein. Eine erfahrene Begleitung schafft Klarheit, Tempo und Verbindlichkeit.' }],
      en: [{ q: 'What does Lean Six Sigma add to digital projects?', a: 'Lean Six Sigma creates a fact-based view of processes. This clarifies before digitalisation which process is to be improved and how success will be measured.' }, { q: 'When is project support worthwhile?', a: 'When projects are delayed, goals keep shifting or teams work with new methods without being confident in them. Experienced support creates clarity, pace and commitment.' }],
    },
  },
  {
    key: 'sprints',
    slug: { de: 'design-sprints', en: 'design-sprints' },
    nav: { de: 'Design Sprints', en: 'Design Sprints' },
    title: { de: 'Design Sprints und Konzept-Sprints', en: 'Design sprints and concept sprints' },
    description: {
      de: 'Design Sprint Moderation: in fünf Tagen von der Fragestellung zum getesteten Prototyp für Produkte, Services und Prozesse.',
      en: 'Design sprint facilitation: from question to tested prototype in five days for products, services and processes.',
    },
    definition: {
      de: 'Ein Design Sprint ist ein strukturierter Workshop über fünf Tage, in dem ein Team eine konkrete Fragestellung bearbeitet, einen Prototyp entwickelt und ihn mit echten Nutzern testet. Das Ergebnis ist eine fundierte Entscheidung über das weitere Vorgehen.',
      en: 'A design sprint is a structured five-day workshop in which a team works on a specific question, develops a prototype and tests it with real users. The result is a well-founded decision on how to proceed.',
    },
    situation: {
      de: ['Eine neue Idee soll geprüft werden, bevor Budget gebunden wird.', 'Abstimmungen ziehen sich über Wochen.', 'Unterschiedliche Bereiche haben unterschiedliche Vorstellungen von der Lösung.'],
      en: ['A new idea needs to be validated before budget is committed.', 'Alignment drags on for weeks.', 'Different departments have different ideas of the solution.'],
    },
    services: {
      de: ['Tag 1: Problem, Ziel und Rahmen definieren', 'Tag 2: Lösungsideen entwickeln und skizzieren', 'Tag 3: Lösung auswählen und Storyboard erstellen', 'Tag 4: Prototyp bauen und Tests vorbereiten', 'Tag 5: Test mit echten Nutzern und Ableitung der nächsten Schritte', 'Vorbereitung und Nachbereitung'],
      en: ['Day 1: define problem, goal and scope', 'Day 2: develop and sketch solution ideas', 'Day 3: select a solution and create a storyboard', 'Day 4: build the prototype and prepare tests', 'Day 5: test with real users and derive next steps', 'Preparation and follow-up'],
    },
    results: {
      de: ['Getesteter Prototyp (Produkt, Service oder Prozess)', 'Erkenntnisse aus echten Nutzertests', 'Gemeinsame Entscheidung des Teams über das weitere Vorgehen'],
      en: ['Tested prototype (product, service or process)', 'Insights from real user tests', 'Shared team decision on how to proceed'],
    },
    faq: {
      de: [{ q: 'Für welche Themen eignet sich ein Design Sprint?', a: 'Für klar umrissene Fragen zu Produkten, Services, Prozessen oder digitalen Lösungen, bei denen schnell eine fundierte Entscheidung gebraucht wird.' }, { q: 'Wie lange dauert ein Design Sprint?', a: '5 Tage. Hinzu kommen Vor- und Nachbereitung, damit Fragestellung, Team und Testpersonen vorab feststehen und die Ergebnisse danach umgesetzt werden.' }],
      en: [{ q: 'Which topics are suitable for a design sprint?', a: 'Clearly defined questions about products, services, processes or digital solutions where a well-founded decision is needed quickly.' }, { q: 'How long does a design sprint take?', a: '5 days, plus preparation and follow-up so that the question, team and test users are set beforehand and the results are acted on afterwards.' }],
    },
  },
  {
    key: 'prototypes',
    process: {
      title: { de: 'Vom Workshop zur Lösung', en: 'From workshop to solution' },
      steps: {
        de: [
          { t: 'Workshop', d: 'Design Sprint, Bootcamp oder Workshop klärt Problem, Ziel und Lösungsidee.' },
          { t: 'Prototyp', d: 'Ein greifbarer Prototyp entsteht und wird mit Nutzern getestet.' },
          { t: 'Ausbau', d: 'Entwickler und Softwarearchitekten bauen ihn zur tragfähigen Lösung aus.' },
          { t: 'Markteinführung', d: 'Die Lösung geht früh in den Einsatz bei Kunden und wird weiterentwickelt.' },
          { t: 'Lösung', d: 'Ein digitales Produkt, das Prozesse optimiert und zum wirtschaftlichen Wachstum beiträgt.' },
        ],
        en: [
          { t: 'Workshop', d: 'A design sprint, bootcamp or workshop clarifies the problem, goal and solution idea.' },
          { t: 'Prototype', d: 'A tangible prototype is built and tested with users.' },
          { t: 'Development', d: 'Developers and software architects turn it into a robust solution.' },
          { t: 'Market launch', d: 'The solution goes into use with clients early and keeps evolving.' },
          { t: 'Solution', d: 'A digital product that optimises processes and contributes to economic growth.' },
        ],
      },
    },
    slug: { de: 'digitale-prototypen', en: 'digital-prototypes' },
    nav: { de: 'Digitale Prototypen', en: 'Digital prototypes' },
    title: { de: 'Digitale Prototypen: vom Workshop zur Lösung', en: 'Digital prototypes: from workshop to solution' },
    description: {
      de: 'Aus Workshops, Design Sprints und Bootcamps entstehen Prototypen, die gemeinsam mit Entwicklern und Softwarearchitekten zu marktfähigen digitalen Lösungen ausgebaut werden.',
      en: 'Workshops, design sprints and bootcamps produce prototypes that are developed into market-ready digital solutions together with developers and software architects.',
    },
    definition: {
      de: 'Aus jedem Workshop, Design Sprint oder Bootcamp entsteht ein greifbarer Prototyp. Gemeinsam mit einem Team aus Entwicklern und Softwarearchitekten wird daraus zügig eine tragfähige Lösung, die Kunden früh im Markt einsetzen können. Viele dieser Prototypen sind inzwischen digitale Produkte, die Prozesse optimieren und zum wirtschaftlichen Wachstum von Organisationen beitragen.',
      en: 'Every workshop, design sprint or bootcamp results in a tangible prototype. Together with a team of developers and software architects, it is quickly turned into a robust solution that clients can take to market early. Many of these prototypes have since become digital products that optimise processes and contribute to the economic growth of organisations.',
    },
    situation: {
      de: ['Aus Workshops entstehen gute Ideen, die danach nicht weiterverfolgt werden.', 'Eine Lösung soll schnell im Markt oder im Betrieb erprobt werden.', 'Zwischen Fachkonzept und Entwicklung fehlt ein gemeinsames, greifbares Bild.'],
      en: ['Workshops produce good ideas that are not followed up afterwards.', 'A solution needs to be tried out quickly in the market or in operations.', 'There is no shared, tangible picture between business concept and development.'],
    },
    services: {
      de: ['Prototypen als festes Ergebnis von Workshops, Design Sprints und Bootcamps', 'Ausbau zur marktfähigen Lösung mit Entwicklern und Softwarearchitekten', 'Architektur, die vom Prototyp in den Betrieb trägt, inklusive Daten- und KI-Komponenten', 'Tests mit Nutzern und schrittweise Weiterentwicklung', 'Übergang in Betrieb und Weiterentwicklung beim Kunden'],
      en: ['Prototypes as a fixed outcome of workshops, design sprints and bootcamps', 'Development into a market-ready solution with developers and software architects', 'An architecture that carries from prototype to operation, including data and AI components', 'User testing and step-by-step development', 'Transition to operation and further development at the client'],
    },
    results: {
      de: ['Schneller Weg von der Idee zur nutzbaren Lösung', 'Digitale Produkte, die Prozesse optimieren', 'Messbarer Beitrag zum wirtschaftlichen Wachstum'],
      en: ['A fast path from idea to usable solution', 'Digital products that optimise processes', 'A measurable contribution to economic growth'],
    },
    faq: {
      de: [{ q: 'Was passiert nach dem Workshop mit dem Prototyp?', a: 'Der Prototyp wird mit Entwicklern und Softwarearchitekten Schritt für Schritt zu einer einsatzfähigen Lösung ausgebaut, getestet und in den Betrieb übergeben.' }, { q: 'Worin unterscheidet sich ein Prototyp von einem MVP?', a: 'Ein Prototyp dient dem Lernen und Entscheiden. Ein MVP ist bereits ein erstes nutzbares Produkt im Betrieb. Ein guter Prototyp verkürzt den Weg dorthin.' }],
      en: [{ q: 'What happens to the prototype after the workshop?', a: 'Developers and software architects turn the prototype step by step into a production-ready solution, test it and hand it over to operations.' }, { q: 'How does a prototype differ from an MVP?', a: 'A prototype is for learning and deciding. An MVP is already a first usable product in operation. A good prototype shortens the path there.' }],
    },
  },
];

export const home = {
  de: {
    title: 'Digital Leadership, KI und Umsetzung',
    description: 'Esbjörn Gerking verbindet Digitalstrategie mit verlässlicher Umsetzung: KI-Strategie, Datenintegration, Portfoliomanagement und Enterprise Architecture, mit messbaren Ergebnissen.',
    eyebrow: 'Digital Leadership',
    h1: 'Aus Strategie wird Momentum.',
    lead: 'Esbjörn Gerking verbindet Digitalstrategie mit verlässlicher Umsetzung. Er schafft Klarheit über Prioritäten, führt Entscheidungen herbei und bringt Vorhaben in KI und Daten messbar ins Ziel.',
    problemTitle: 'Ausgangslage',
    problem: 'Viele parallele Vorhaben, KI-Piloten ohne messbaren Nutzen, Daten, die nicht zusammenpassen. Was fehlt, ist selten die nächste Idee, sondern jemand, der Prioritäten setzt, Entscheidungen herbeiführt und die Umsetzung in Gang bringt.',
    servicesTitle: 'Leistungen',
    servicesLead: 'Fünf Leistungsbereiche, ein Anspruch: sichtbare Ergebnisse in kurzer Zeit.',
    deliveryTitle: 'Digitale Projekte zum Erfolg führen',
    deliveryText: 'Vom ersten Workshop bis zur laufenden Lösung: Projektführung, Coaching, Design Sprints, digitale Prototypen und Lean Six Sigma bringen Strategie schnell in die Umsetzung.',
    approachTitle: 'So entsteht Momentum',
    approach: [
      { t: 'Klären', d: 'Ziele, Ausgangslage, Daten und Systeme in kurzer Zeit auf den Punkt bringen.' },
      { t: 'Entscheiden', d: 'Prioritäten nach Nutzen, Aufwand und Risiko setzen und Entscheidungen herbeiführen.' },
      { t: 'Liefern', d: 'Teams führen, erste Ergebnisse früh sichtbar machen und Wirkung messen.' },
      { t: 'Verankern', d: 'Steuerung, Rollen und Methoden so etablieren, dass das Tempo bleibt.' },
    ],
    credTitle: 'Erfahrung und Qualifikation',
    credText: 'Über 20 Jahre in Strategie, Digitalisierung und Umsetzung: in Führungsrollen, in Industrieunternehmen und in der ERP-Beratung.',
    projectsTitle: 'Aktuelle Projekte',
    aboutTitle: 'Über Esbjörn Gerking',
    aboutText: 'Erfahrener Digital Leader. Verbindet Strategie, Technologie und Umsetzung und bringt Vorhaben schnell zu messbaren Ergebnissen, mit Branchenschwerpunkt Maschinenbau und Industrie. M.A. Digital Management der Hyper Island, Lean Six Sigma Black Belt.',
  },
  en: {
    title: 'Digital leadership, AI and delivery',
    description: 'Esbjörn Gerking connects digital strategy with reliable delivery: AI strategy, data integration, portfolio management and enterprise architecture, with measurable results.',
    eyebrow: 'Digital leadership',
    h1: 'Turning strategy into momentum.',
    lead: 'Esbjörn Gerking connects digital strategy with reliable delivery. He brings clarity to priorities, drives decisions and takes AI and data initiatives to measurable results.',
    problemTitle: 'Starting point',
    problem: 'Many parallel initiatives, AI pilots without measurable value, data that does not fit together. What is missing is rarely the next idea, but someone who sets priorities, drives decisions and gets delivery going.',
    servicesTitle: 'Services',
    servicesLead: 'Five service areas, one standard: visible results in a short time.',
    deliveryTitle: 'Leading digital projects to success',
    deliveryText: 'From the first workshop to a running solution: project leadership, coaching, design sprints, digital prototypes and Lean Six Sigma put strategy into practice fast.',
    approachTitle: 'How momentum is created',
    approach: [
      { t: 'Clarify', d: 'Get goals, starting point, data and systems to the point in a short time.' },
      { t: 'Decide', d: 'Set priorities by value, effort and risk and drive decisions.' },
      { t: 'Deliver', d: 'Lead teams, make first results visible early and measure impact.' },
      { t: 'Embed', d: 'Establish governance, roles and methods so that the pace holds.' },
    ],
    credTitle: 'Experience and qualifications',
    credText: 'More than 20 years in strategy, digitalisation and delivery: in leadership roles, in industrial companies and in ERP consulting.',
    projectsTitle: 'Current projects',
    aboutTitle: 'About Esbjörn Gerking',
    aboutText: 'Experienced digital leader. Connects strategy, technology and delivery and brings initiatives to measurable results fast, with an industry focus on manufacturing and industry. M.A. in Digital Management from Hyper Island, Lean Six Sigma Black Belt.',
  },
};

export const projects = {
  de: {
    title: 'Aktuelle Projekte',
    description: 'Laufende Projekte von Esbjörn Gerking Digital!: KI-gestützte Lern-App, Knowledge Base für Technologie-Teams sowie Customer Data Platform und KI-gestütztes CRM.',
    lead: 'Drei laufende Vorhaben zeigen, wie aus einer Idee schnell eine nutzbare Lösung wird.',
    items: [
      { t: 'Lern-App für Schülerinnen und Schüler', d: 'Eine KI-gestützte Lern-App, die gezielt Wissen abfragt und den Lernfortschritt sichtbar macht.', tags: ['KI-Anwendung', 'Produktentwicklung'] },
      { t: 'Knowledge Base für Technologie-Teams', d: 'Aufbau einer Wissensbasis zu Cloud-Infrastruktur, Datenbanken, Softwareentwicklung und KI als gemeinsame Grundlage für Architektur- und Technologieentscheidungen.', tags: ['Cloud', 'Daten', 'Enterprise Architecture'] },
      { t: 'Customer Data Platform und Agentic CRM', d: 'Aufbau einer Customer Data Platform als zentrale Kundendatenbasis und eines CRM, in dem KI-Agenten Vertriebs- und Serviceprozesse unterstützen.', tags: ['Datenintegration', 'KI im Kundenprozess'] },
    ],
  },
  en: {
    title: 'Current projects',
    description: 'Current projects by Esbjörn Gerking Digital!: an AI-supported learning app, a knowledge base for technology teams, and a customer data platform with an AI-supported CRM.',
    lead: 'Three current initiatives show how an idea quickly becomes a usable solution.',
    items: [
      { t: 'Learning app for school students', d: 'An AI-supported learning app that quizzes students on specific knowledge and makes learning progress visible.', tags: ['AI application', 'Product development'] },
      { t: 'Knowledge base for technology teams', d: 'Building a knowledge base on cloud infrastructure, databases, software development and AI as a shared basis for architecture and technology decisions.', tags: ['Cloud', 'Data', 'Enterprise architecture'] },
      { t: 'Customer data platform and agentic CRM', d: 'Building a customer data platform as the central customer data base and a CRM in which AI agents support sales and service processes.', tags: ['Data integration', 'AI in customer processes'] },
    ],
  },
};

export const industry = {
  de: {
    title: 'Digitalisierung und KI in Maschinenbau und Industrie',
    description: 'Digitalisierung und KI in Maschinen- und Anlagenbau sowie Industrie schnell zur Wirkung bringen: Datenintegration, KI-Anwendungsfälle und Enterprise Architecture.',
    lead: 'Maschinen- und Anlagenbau sowie Industrieunternehmen stehen vor besonderen Anforderungen: variantenreiche Produkte, komplexe Auftragsabwicklung, gewachsene ERP- und PDM-Landschaften und ein wachsender Anteil an Service und Software.',
    points: [
      { t: 'Durchgängige Produkt- und Auftragsdaten', d: 'Integration von ERP, PDM und CRM, damit Konstruktion, Vertrieb, Fertigung und Service mit denselben Daten arbeiten.' },
      { t: 'KI in Engineering, Vertrieb und Service', d: 'Priorisierte Anwendungsfälle, etwa bei Angebotserstellung, Variantenkonfiguration, Wissensmanagement oder Serviceeinsätzen.' },
      { t: 'Service- und Software-Geschäft', d: 'Entwicklung digitaler Services und Geschäftsmodelle rund um Maschinen und Anlagen.' },
      { t: 'Lean und Prozessqualität', d: 'Lean Six Sigma als Grundlage, um Prozesse vor der Digitalisierung zu verbessern und Erfolge messbar zu machen.' },
    ],
    exp: 'Die Erfahrung stammt aus Stationen im Projektmanagement und Lean-Management in Industrieunternehmen sowie aus der Beratung zur Einführung und Weiterentwicklung von ERP-Systemen im Mittelstand.',
  },
  en: {
    title: 'Digitalisation and AI in manufacturing and industry',
    description: 'Bringing digitalisation and AI in machinery, plant engineering and industry to impact fast: data integration, AI use cases and enterprise architecture.',
    lead: 'Machinery and plant engineering companies and industrial businesses face specific requirements: products with many variants, complex order processing, evolved ERP and PDM landscapes and a growing share of service and software.',
    points: [
      { t: 'Consistent product and order data', d: 'Integrating ERP, PDM and CRM so that engineering, sales, production and service work with the same data.' },
      { t: 'AI in engineering, sales and service', d: 'Prioritised use cases, for example in quotation, variant configuration, knowledge management or field service.' },
      { t: 'Service and software business', d: 'Developing digital services and business models around machines and plants.' },
      { t: 'Lean and process quality', d: 'Lean Six Sigma as the basis for improving processes before digitalisation and making results measurable.' },
    ],
    exp: 'This experience comes from roles in project and lean management in industrial companies and from consulting on the introduction and development of ERP systems for mid-sized businesses.',
  },
};

export const about = {
  de: {
    title: 'Über Esbjörn Gerking',
    description: 'Esbjörn Gerking: erfahrener Digital Leader für Strategie, KI und Umsetzung. Lean Six Sigma Black Belt, M.A. Digital Management. Branchenschwerpunkt Maschinenbau und Industrie.',
    lead: 'Esbjörn Gerking ist ein erfahrener Leader in der digitalen Welt. Sein Anspruch: Dinge erledigt bekommen. Wo er einsteigt, entsteht Momentum, Entscheidungen fallen und echte Probleme werden schnell gelöst. Kernkompetenz ist KI in Verbindung mit Daten, Cloud, Portfolio und Architektur, mit Branchenschwerpunkt Maschinenbau und Industrie.',
    body: [
      'Seit 2005 begleitet er unter der Marke Esbjörn Gerking Digital! Unternehmen bei Strategie-, Digitalisierungs- und Innovationsvorhaben. Dazu kommen Stationen im Projektmanagement und Controlling sowie als Projektmanager und Lean-Koordinator in Industrieunternehmen, als Berater und Projektleiter für Digitalisierung in der ERP-Beratung und als Berater bei Lumen Partners.',
      'In leitenden Rollen hat er Teams geführt, Projekte und Kunden verantwortet sowie die Entwicklung neuer Lösungen und Services gesteuert. Heute liegt der Schwerpunkt auf Digitalstrategie, Enterprise Architecture, KI-Einführung sowie Datenharmonisierung und Ontologien.',
      'Als Lean Six Sigma Black Belt misst er Erfolg an der Wirkung: an schnelleren Abläufen, besseren Entscheidungen und Lösungen, die im Betrieb laufen.',
    ],
    stationsTitle: 'Berufliche Stationen (Auswahl)',
    stations: [
      'Esbjörn Gerking Digital!, Strategie, digitale Transformation und Umsetzung (seit 2005)',
      'Lumen Partners, Consultant (2018 bis 2020)',
      'abas ERP, Project Manager & Digital Transformation Consultant, zuvor Application Consultant (2016 bis 2020)',
      'Robert Herder, Projektmanager und Lean-Koordinator (2013 bis 2016)',
      'Wavetec Radar Solutions, Projektmanagement und Controlling (2009 bis 2013)',
    ],
    qualTitle: 'Ausbildung und Zertifizierungen',
  },
  en: {
    title: 'About Esbjörn Gerking',
    description: 'Esbjörn Gerking: experienced digital leader for strategy, AI and delivery. Lean Six Sigma Black Belt, M.A. Digital Management. Industry focus: manufacturing and industry.',
    lead: 'Esbjörn Gerking is an experienced leader in the digital world. His standard: getting things done. Where he steps in, momentum builds, decisions are made and real problems are solved fast. His core competence is AI combined with data, cloud, portfolio and architecture, with an industry focus on manufacturing and industry.',
    body: [
      'Since 2005 he has supported companies with strategy, digitalisation and innovation initiatives under the Esbjörn Gerking Digital! brand. His career also includes roles in project management and controlling and as project manager and lean coordinator in industrial companies, as consultant and project manager for digital transformation in ERP consulting, and as a consultant at Lumen Partners.',
      'In leadership roles he has managed teams, been responsible for projects and clients, and steered the development of new solutions and services. Today his focus is on digital strategy, enterprise architecture, AI adoption, and data harmonisation and ontologies.',
      'As a Lean Six Sigma Black Belt, he measures success by impact: faster processes, better decisions and solutions that run in operation.',
    ],
    stationsTitle: 'Career (selection)',
    stations: [
      'Esbjörn Gerking Digital!, strategy, digital transformation and delivery (since 2005)',
      'Lumen Partners, Consultant (2018 to 2020)',
      'abas ERP, Project Manager & Digital Transformation Consultant, previously Application Consultant (2016 to 2020)',
      'Robert Herder, Project Manager and Lean Coordinator (2013 to 2016)',
      'Wavetec Radar Solutions, Project Management and Controlling (2009 to 2013)',
    ],
    qualTitle: 'Education and certifications',
  },
};

export const insights = {
  de: {
    title: 'Insights: Fragen zu KI, Daten und digitaler Transformation',
    description: 'Antworten auf häufige Fragen zu KI-Strategie, Datenintegration, Cloud-Strategie, Portfoliomanagement und Enterprise Architecture.',
    lead: 'Kurze Antworten auf Fragen, die in Projekten häufig gestellt werden.',
  },
  en: {
    title: 'Insights: questions on AI, data and digital transformation',
    description: 'Answers to common questions on AI strategy, data integration, cloud strategy, portfolio management and enterprise architecture.',
    lead: 'Short answers to questions that frequently come up in projects.',
  },
};

// "Auf einen Blick": answer-first facts per service (BLUF), shown as a table
// on each service page and in the overview table on the home page.
export interface Facts { audience: string; duration: string; format: string; outcome: string }

export const factLabels = {
  de: { title: 'Auf einen Blick', service: 'Leistung', audience: 'Für wen', duration: 'Dauer', format: 'Format', outcome: 'Ergebnis' },
  en: { title: 'At a glance', service: 'Service', audience: 'For whom', duration: 'Duration', format: 'Format', outcome: 'Result' },
};

export const serviceFacts: Record<string, Record<Lang, Facts>> = {
  ai: {
    de: { audience: 'Geschäftsführung, CIO/CDO, Bereichsleitung', duration: '5 bis 10 Arbeitstage bis zur abgestimmten Roadmap', format: 'Workshops mit Management und Fachbereichen, Analyse von Daten und Prozessen', outcome: 'Priorisierte Use Cases, Business Cases, Roadmap und KI-Governance' },
    en: { audience: 'Management, CIO/CDO, heads of department', duration: '5 to 10 working days to an agreed roadmap', format: 'Workshops with management and business units, analysis of data and processes', outcome: 'Prioritised use cases, business cases, roadmap and AI governance' },
  },
  data: {
    de: { audience: 'CIO/CDO, IT-Leitung, Fachbereiche mit Datenverantwortung', duration: '5 bis 10 Arbeitstage bis zum abgestimmten Zielbild', format: 'Analyse der Systemlandschaft (z. B. ERP, CRM, PDM), Workshops', outcome: 'Zielbild für Datenintegration, gemeinsames Datenmodell (Ontologie) und Umsetzungsplan' },
    en: { audience: 'CIO/CDO, IT management, business units with data responsibility', duration: '5 to 10 working days to an agreed target picture', format: 'Analysis of the system landscape (e.g. ERP, CRM, PDM), workshops', outcome: 'Target picture for data integration, shared data model (ontology) and implementation plan' },
  },
  cloud: {
    de: { audience: 'CIO, IT-Leitung, Geschäftsführung', duration: '5 bis 10 Arbeitstage bis zu Zielbild und Migrationspfad', format: 'Bestandsaufnahme, Workshops, Bewertung von Nutzen, Kosten und Risiken', outcome: 'Cloud-Strategie, Zielbild und Migrationspfad' },
    en: { audience: 'CIO, IT management, executive management', duration: '5 to 10 working days to target picture and migration path', format: 'Inventory, workshops, assessment of value, cost and risk', outcome: 'Cloud strategy, target picture and migration path' },
  },
  strategy: {
    de: { audience: 'Geschäftsführung, Vorstand, Strategieverantwortliche', duration: 'Standortbestimmung in 2 Tagen, Strategieentwicklung je nach Umfang', format: 'Workshops mit dem Management, Standortbestimmung', outcome: 'Klare Ziele, die drei wichtigsten Handlungsfelder und ein Umsetzungsplan' },
    en: { audience: 'Executive management, board, strategy owners', duration: 'Assessment in 2 days, strategy development depending on scope', format: 'Workshops with management, assessment of the current position', outcome: 'Clear goals, the three most important fields of action and an implementation plan' },
  },
  portfolio: {
    de: { audience: 'Geschäftsführung, PMO, CIO', duration: 'Erste Portfolio-Sicht in der Standortbestimmung (2 Tage), Aufbau danach schrittweise', format: 'Bestandsaufnahme der Vorhaben, Bewertungsworkshops, Steuerungsrunden', outcome: 'Priorisiertes Portfolio mit klaren Entscheidungen und gezielter Budgetzuordnung' },
    en: { audience: 'Executive management, PMO, CIO', duration: 'First portfolio view in the assessment (2 days), then built up step by step', format: 'Inventory of initiatives, evaluation workshops, steering meetings', outcome: 'Prioritised portfolio with clear decisions and targeted budget allocation' },
  },
  ea: {
    de: { audience: 'CIO, IT-Leitung, Architekturverantwortliche', duration: 'Start mit einer Capability Map, Ausbau schrittweise je nach Umfang', format: 'Workshops, Analyse der Systemlandschaft, Aufbau eines Architekturgremiums', outcome: 'Capability Map, Zielarchitektur und klare Architekturentscheidungen' },
    en: { audience: 'CIO, IT management, architecture owners', duration: 'Start with a capability map, then expanded step by step depending on scope', format: 'Workshops, analysis of the system landscape, set-up of an architecture board', outcome: 'Capability map, target architecture and clear architecture decisions' },
  },
  delivery: {
    de: { audience: 'Projekt- und Programmverantwortliche, Führungskräfte, Teams', duration: 'Laufend, nach Bedarf', format: 'Sparring, Projektführung, Coaching von Führung und Teams', outcome: 'Projekte, die liefern, und Teams, die sicher mit neuen Methoden arbeiten' },
    en: { audience: 'Project and programme owners, leaders, teams', duration: 'Ongoing, as needed', format: 'Sparring, project leadership, coaching of leaders and teams', outcome: 'Projects that deliver and teams that work confidently with new methods' },
  },
  sprints: {
    de: { audience: 'Verantwortliche für Produkte, Services und Prozesse mit einer konkreten Fragestellung', duration: '5 Tage', format: 'Moderierter Workshop mit interdisziplinärem Team und Test mit echten Nutzern', outcome: 'Getesteter Prototyp und eine fundierte Entscheidung über das weitere Vorgehen' },
    en: { audience: 'Owners of products, services and processes with a specific question', duration: '5 days', format: 'Facilitated workshop with a cross-functional team and a test with real users', outcome: 'Tested prototype and a well-founded decision on how to proceed' },
  },
  prototypes: {
    de: { audience: 'Unternehmen, die aus einer Idee schnell eine einsatzfähige Lösung machen wollen', duration: 'Workshop oder Sprint (bis zu 5 Tage), danach Ausbau in Iterationen', format: 'Workshop, Design Sprint oder Bootcamp, Entwicklung mit Entwicklern und Softwarearchitekten', outcome: 'Einsatzfähige digitale Lösung im Markt oder im Betrieb' },
    en: { audience: 'Companies that want to turn an idea into a working solution fast', duration: 'Workshop or sprint (up to 5 days), then development in iterations', format: 'Workshop, design sprint or bootcamp, development with developers and software architects', outcome: 'Working digital solution in the market or in operation' },
  },
};

// Home page: overview table and FAQ (answer first, short and quotable).
export const homeExtra = {
  de: {
    overviewTitle: 'Leistungen im Überblick',
    overviewLead: 'Was jede Leistung liefert, für wen sie gedacht ist und wie schnell sie wirkt.',
    faq: [
      { q: 'Wofür steht Esbjörn Gerking Digital!?', a: 'Für Digital Leadership mit Umsetzung in fünf Bereichen: Strategie, Transformation, Digital Performance, Innovation und Umsetzung. Dazu gehören KI-, Daten- und Cloud-Strategie, Portfoliomanagement, Enterprise Architecture, Design Sprints und die Begleitung digitaler Projekte bis zur laufenden Lösung. Seit 2005.' },
      { q: 'Für welche Unternehmen arbeitet Esbjörn Gerking?', a: 'Für mittelständische und große Unternehmen, die Strategie und digitale Lösungen zusammenbringen wollen, im DACH-Raum und international. Branchenschwerpunkt sind Maschinenbau und Industrie.' },
      { q: 'Wie schnell gibt es erste Ergebnisse?', a: 'Eine Standortbestimmung dauert 2 Tage, eine KI-, Daten- oder Cloud-Strategie 5 bis 10 Arbeitstage und ein Design Sprint 5 Tage. Danach liegen Entscheidungen und ein Umsetzungsplan vor.' },
      { q: 'Wie läuft die Zusammenarbeit ab?', a: 'In fünf Schritten: Erstgespräch, Standortbestimmung in 2 Tagen, Konzept und Prototyp in 5 bis 10 Tagen, Umsetzung und Verankerung. Kunden arbeiten direkt mit Esbjörn Gerking, bei Bedarf ergänzt um Entwickler und Softwarearchitekten.' },
      { q: 'Wie beginnt eine Zusammenarbeit?', a: 'Mit einem unverbindlichen Gespräch, angefragt per E-Mail oder über LinkedIn. Darin wird geklärt, wo sich am schnellsten Wirkung erzielen lässt.' },
    ],
  },
  en: {
    overviewTitle: 'Services at a glance',
    overviewLead: 'What each service delivers, who it is for and how fast it takes effect.',
    faq: [
      { q: 'What does Esbjörn Gerking Digital! stand for?', a: 'Digital leadership with delivery in five areas: strategy, transformation, digital performance, innovation and delivery. This includes AI, data and cloud strategy, portfolio management, enterprise architecture, design sprints and support for digital projects through to a running solution. Since 2005.' },
      { q: 'Which companies does Esbjörn Gerking work for?', a: 'Mid-sized and large companies that want to bring strategy and digital solutions together, in the DACH region and internationally. The industry focus is manufacturing and industry.' },
      { q: 'How quickly are first results available?', a: 'An assessment takes 2 days, an AI, data or cloud strategy 5 to 10 working days and a design sprint 5 days. Decisions and an implementation plan are then in place.' },
      { q: 'How does the collaboration work?', a: 'In five steps: initial conversation, 2-day assessment, concept and prototype in 5 to 10 days, delivery and embedding. Clients work directly with Esbjörn Gerking, supplemented by developers and software architects where needed.' },
      { q: 'How does a collaboration start?', a: 'With an initial conversation, requested by email or via LinkedIn, which clarifies where impact can be achieved fastest.' },
    ],
  },
};

// Industry page: challenge table and FAQ.
export const industryExtra = {
  de: {
    tableTitle: 'Typische Herausforderungen und was hilft',
    cols: ['Herausforderung', 'Wie es sich zeigt', 'Was hilft'],
    rows: [
      ['Zu viele Initiativen, zu wenig Wirkung', 'Viele parallele Projekte, wenig Fortschritt, verteiltes Budget', 'Priorisiertes Portfolio mit klaren Entscheidungen'],
      ['KI ohne Richtung', 'Piloten und Tools ohne Business Case', 'KI-Strategie mit Use-Case-Roadmap und Governance'],
      ['Daten in Silos', 'ERP, CRM und PDM sprechen nicht miteinander', 'Zielbild für Datenintegration und gemeinsames Datenmodell'],
      ['Cloud ohne Plan', 'Gewachsene Landschaft, steigende Kosten', 'Cloud-Strategie und Migrationspfad'],
      ['IT-Landschaft passt nicht zur Strategie', 'Systeme und Prozesse wachsen unkoordiniert', 'Enterprise Architecture als Steuerungsinstrument'],
      ['Strategie bleibt auf Folien', 'Gute Pläne, schwache Umsetzung', 'Projektführung, Coaching und digitale Prototypen'],
    ],
    faq: [
      { q: 'Wo bringt KI im Maschinenbau den schnellsten Nutzen?', a: 'Häufig dort, wo viel Wissen in Dokumenten und Systemen steckt: bei Angebotserstellung, Variantenkonfiguration, technischer Dokumentation und Serviceeinsätzen. Voraussetzung sind verlässlich integrierte Daten aus ERP, PDM und CRM.' },
      { q: 'Warum ist Datenintegration in der Industrie so wichtig?', a: 'Weil Konstruktion, Vertrieb, Fertigung und Service oft mit unterschiedlichen Daten arbeiten. Erst ein gemeinsames Datenmodell macht Prozesse durchgängig und KI-Anwendungen zuverlässig.' },
      { q: 'Wie startet ein Industrieunternehmen am besten?', a: 'Mit einer Standortbestimmung in 2 Tagen oder einer KI-, Daten- oder Cloud-Strategie in 5 bis 10 Arbeitstagen. Danach liegen Prioritäten und ein Umsetzungsplan vor.' },
    ],
  },
  en: {
    tableTitle: 'Typical challenges and what helps',
    cols: ['Challenge', 'How it shows', 'What helps'],
    rows: [
      ['Too many initiatives, too little impact', 'Many parallel projects, little progress, scattered budget', 'Prioritised portfolio with clear decisions'],
      ['AI without direction', 'Pilots and tools without a business case', 'AI strategy with use case roadmap and governance'],
      ['Data in silos', 'ERP, CRM and PDM do not talk to each other', 'Target picture for data integration and a shared data model'],
      ['Cloud without a plan', 'Evolved landscape, rising costs', 'Cloud strategy and migration path'],
      ['IT landscape does not fit the strategy', 'Systems and processes grow uncoordinated', 'Enterprise architecture as a steering instrument'],
      ['Strategy stays on slides', 'Good plans, weak delivery', 'Project leadership, coaching and digital prototypes'],
    ],
    faq: [
      { q: 'Where does AI deliver value fastest in manufacturing?', a: 'Often where a lot of knowledge sits in documents and systems: quotation, variant configuration, technical documentation and field service. This requires reliably integrated data from ERP, PDM and CRM.' },
      { q: 'Why is data integration so important in industry?', a: 'Because engineering, sales, production and service often work with different data. Only a shared data model makes processes consistent and AI applications reliable.' },
      { q: 'What is the best way for an industrial company to start?', a: 'With an assessment in 2 days or an AI, data or cloud strategy in 5 to 10 working days. Priorities and an implementation plan are then in place.' },
    ],
  },
};

// Startseite im Look and Feel nach Vorlage: Karussell und Zitat-Bänder.
// Die Zitate sind Leitsätze von Esbjörn Gerking (keine Ich-Form).
export const homeLook = {
  de: {
    carousel: 'Leistungsbereiche im Überblick',
    slide: 'Folie',
    of: 'von',
    more: 'Mehr zu',
    next: 'Weiter',
    stripWorkshop: 'Workshops und Design Sprints',
    stripTeam: 'Zusammenarbeit mit Teams',
    stripIndustry: 'Einblicke aus der Industrie',
    quotes: [
      { q: 'Gute Strategie erkennt man daran, dass sie Entscheidungen im Alltag leichter macht.', a: 'Esbjörn Gerking' },
      { q: 'KI schafft dort Wert, wo Daten, Prozesse und Verantwortung zusammenpassen.', a: 'Esbjörn Gerking' },
    ],
  },
  en: {
    carousel: 'Service areas at a glance',
    slide: 'Slide',
    of: 'of',
    more: 'More on',
    next: 'Continue',
    stripWorkshop: 'Workshops and design sprints',
    stripTeam: 'Working with teams',
    stripIndustry: 'Insights from industry',
    quotes: [
      { q: 'Good strategy shows in how much easier it makes everyday decisions.', a: 'Esbjörn Gerking' },
      { q: 'AI creates value where data, processes and ownership fit together.', a: 'Esbjörn Gerking' },
    ],
  },
};
