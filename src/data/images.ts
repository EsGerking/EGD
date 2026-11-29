// Images are stored locally in public/img (Content-Security-Policy: img-src 'self').
// Unsplash photos are used under the Unsplash License (https://unsplash.com/license);
// the source is listed in the legal notice. Own photos come from the previous egerking.com site.
import type { Lang } from './site';

export interface Img {
  file: string; // base name in public/img, available as -800.webp and -1600.webp (portrait: -400/-800)
  alt: Record<Lang, string>;
  source: 'own' | 'unsplash';
  url?: string; // original file on the Unsplash CDN
  page?: string; // photo page on unsplash.com (licence checked: Unsplash License, not Unsplash+)
  credit?: string; // photographer (Unsplash)
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images: Record<string, Img> = {
  hero: { file: 'hero', source: 'unsplash', url: unsplash('1581091226825-a6a2a5aee158'), page: 'https://unsplash.com/photos/ZPeXrWxOjRQ', credit: 'ThisisEngineering', alt: { de: 'Ingenieurin arbeitet am Laptop neben einer Produktionsanlage', en: 'Engineer working on a laptop next to production equipment' } },
  industry: { file: 'industry', source: 'unsplash', url: unsplash('1567789884554-0b844b597180'), page: 'https://unsplash.com/photos/jHZ70nRk7Ns', credit: 'Lenny Kuhne', alt: { de: 'Industrieroboter in einer Fertigungslinie', en: 'Industrial robots on a manufacturing line' } },
  ai: { file: 'ai', source: 'unsplash', url: unsplash('1451187580459-43490279c0fa'), page: 'https://unsplash.com/photos/Q1p7bh3SHj8', credit: 'NASA', alt: { de: 'Vernetzte Lichter auf der Erde bei Nacht', en: 'Connected city lights on Earth at night' } },
  data: { file: 'data', source: 'unsplash', url: unsplash('1460925895917-afdab827c52f'), page: 'https://unsplash.com/photos/hpjSkU2UYSU', credit: 'Carlos Muza', alt: { de: 'Laptop mit Dashboard und Kennzahlen', en: 'Laptop showing a dashboard with key figures' } },
  cloud: { file: 'cloud', source: 'unsplash', url: unsplash('1558494949-ef010cbdcc31'), page: 'https://unsplash.com/photos/M5tzZtFCOfs', credit: 'Taylor Vick', alt: { de: 'Server-Racks in einem Rechenzentrum', en: 'Server racks in a data centre' } },
  strategy: { file: 'strategy', source: 'unsplash', url: unsplash('1610215965865-85f9a2ba7ed9'), page: 'https://unsplash.com/photos/jZO4N9dQMUY', credit: 'Gabriele Tirelli', alt: { de: 'Kreuzung zweier Feldwege zwischen Äckern von oben', en: 'Crossing of two farm tracks between fields from above' } },
  portfolio: { file: 'portfolio', source: 'unsplash', url: unsplash('1518186285589-2f7649de83e0'), page: 'https://unsplash.com/photos/dBI_My696Rk', credit: 'Chris Liverani', alt: { de: 'Bildschirm mit Kennzahlen-Verläufen', en: 'Screen with trend charts' } },
  ea: { file: 'ea', source: 'unsplash', url: unsplash('1581092160562-40aa08e78837'), page: 'https://unsplash.com/photos/WDCE0T4khsE', credit: 'ThisisEngineering', alt: { de: 'Technische Zeichnungen auf einem Arbeitstisch', en: 'Technical drawings on a workbench' } },
  projects: { file: 'projects', source: 'unsplash', url: unsplash('1521737604893-d14cc237f11d'), page: 'https://unsplash.com/photos/QckxruozjRg', credit: 'Annie Spratt', alt: { de: 'Projektteam arbeitet gemeinsam am Tisch', en: 'Project team working together at a table' } },
  delivery: { file: 'delivery', source: 'own', alt: { de: 'Workshop-Wand mit strukturierten Haftnotizen', en: 'Workshop wall with structured sticky notes' } },
  sprints: { file: 'sprints', source: 'own', alt: { de: 'Design Sprint: zwei Teilnehmer an der Ideenwand', en: 'Design sprint: two participants at the idea wall' } },
  prototypes: { file: 'prototypes', source: 'own', alt: { de: 'Skizzen und Entwürfe für einen Prototyp auf dem Tisch', en: 'Sketches and drafts for a prototype on a table' } },
  portrait: { file: 'portrait', source: 'own', alt: { de: 'Esbjörn Gerking', en: 'Esbjörn Gerking' } },
  // Aerial photos for area pages and photo bands (Unsplash, photographers in the legal notice).
  road: { file: 'a-road', source: 'unsplash', url: unsplash('1758475006789-c599edb58e72'), page: 'https://unsplash.com/photos/g9KyGSXo6Yo', credit: 'Stan Versluis', alt: { de: 'Kurvige Straße durch einen Wald von oben', en: 'Winding road through a forest from above' } },
  areaStrategy: { file: 'a-strategy', source: 'unsplash', url: unsplash('1508916319692-80a99da75692'), page: 'https://unsplash.com/photos/Jt9syHEhrPE', credit: 'Deva Darshan', alt: { de: 'Autobahnkreuz von oben', en: 'Motorway interchange from above' } },
  areaTransformation: { file: 'a-transformation', source: 'unsplash', url: unsplash('1508233620467-f79f1e317a05'), page: 'https://unsplash.com/photos/zS4lUqLEiNA', credit: 'Jack Anstey', alt: { de: 'Serpentinenstraße in einer Berglandschaft von oben', en: 'Switchback road in a mountain landscape from above' } },
  areaPerformance: { file: 'a-performance', source: 'unsplash', url: unsplash('1724364552281-dbed323c4633'), page: 'https://unsplash.com/photos/IVG8SDczupk', credit: 'Logan Voss', alt: { de: 'Containerhafen mit Schiffen aus der Luft', en: 'Container port with ships from the air' } },
  areaInnovation: { file: 'a-innovation', source: 'unsplash', url: unsplash('1562519990-50eb51e282b2'), page: 'https://unsplash.com/photos/JRUVbgJJTBM', credit: 'Thomas Réaubourg', alt: { de: 'Windräder in einer grünen Landschaft', en: 'Wind turbines in a green landscape' } },
  areaDelivery: { file: 'a-delivery', source: 'unsplash', url: unsplash('1512187849-463fdb898f21'), page: 'https://unsplash.com/photos/p9vBVq_-nXY', credit: 'David Martin', alt: { de: 'Schrägseilbrücke über einen Fluss', en: 'Cable-stayed bridge over a river' } },
  process: { file: 'a-process', source: 'unsplash', url: unsplash('1515674744565-0d7112cd179a'), page: 'https://unsplash.com/photos/-gS54SWrHMg', credit: 'CHUTTERSNAP', alt: { de: 'Brücke über das Meer von oben', en: 'Bridge across the sea from above' } },
  factory: { file: 'a-industry', source: 'unsplash', url: unsplash('1561471828-96e54774b225'), page: 'https://unsplash.com/photos/SP3Jj1nT40k', credit: 'Ümit Yıldırım', alt: { de: 'Industrieanlage von oben', en: 'Industrial plant from above' } },
  forest: { file: 'a-forest', source: 'unsplash', url: unsplash('1534196355937-f3d8b0cae922'), page: 'https://unsplash.com/photos/8CukBgj-b94', credit: 'Peter Fogden', alt: { de: 'Straße zwischen Wald und Wasser von oben', en: 'Road between forest and water from above' } },
  mountain: { file: 'a-mountain', source: 'unsplash', url: unsplash('1603799388146-6969ea39b839'), page: 'https://unsplash.com/photos/pI4DSTLXD0E', credit: 'Luke Stackpoole', alt: { de: 'Straße durch einen Nadelwald von oben', en: 'Road through a conifer forest from above' } },
  fields: { file: 'a-fields', source: 'unsplash', url: unsplash('1619719826894-89d6c4fd5739'), page: 'https://unsplash.com/photos/GNhlIrxu1h0', credit: 'Red Zeppelin', alt: { de: 'Traktor zwischen Feldern von oben', en: 'Tractor between fields from above' } },
};

export const serviceImage: Record<string, string> = {
  ai: 'ai', data: 'data', cloud: 'cloud', strategy: 'strategy', portfolio: 'portfolio', ea: 'ea', delivery: 'delivery', sprints: 'sprints', prototypes: 'prototypes',
};
