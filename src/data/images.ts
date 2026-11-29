// Images are stored locally in public/img (Content-Security-Policy: img-src 'self').
// Unsplash photos are used under the Unsplash License (https://unsplash.com/license);
// the source is listed in the legal notice. Own photos come from the previous egerking.com site.
import type { Lang } from './site';

export interface Img {
  file: string; // base name in public/img, available as -800.webp and -1600.webp (portrait: -400/-800)
  alt: Record<Lang, string>;
  source: 'own' | 'unsplash';
  url?: string; // original file on the Unsplash CDN
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images: Record<string, Img> = {
  hero: { file: 'hero', source: 'unsplash', url: unsplash('1581091226825-a6a2a5aee158'), alt: { de: 'Ingenieurin arbeitet am Laptop neben einer Produktionsanlage', en: 'Engineer working on a laptop next to production equipment' } },
  industry: { file: 'industry', source: 'unsplash', url: unsplash('1567789884554-0b844b597180'), alt: { de: 'Industrieroboter in einer Fertigungslinie', en: 'Industrial robots on a manufacturing line' } },
  ai: { file: 'ai', source: 'unsplash', url: unsplash('1451187580459-43490279c0fa'), alt: { de: 'Vernetzte Lichter auf der Erde bei Nacht', en: 'Connected city lights on Earth at night' } },
  data: { file: 'data', source: 'unsplash', url: unsplash('1460925895917-afdab827c52f'), alt: { de: 'Laptop mit Dashboard und Kennzahlen', en: 'Laptop showing a dashboard with key figures' } },
  cloud: { file: 'cloud', source: 'unsplash', url: unsplash('1558494949-ef010cbdcc31'), alt: { de: 'Server-Racks in einem Rechenzentrum', en: 'Server racks in a data centre' } },
  strategy: { file: 'strategy', source: 'unsplash', url: unsplash('1552664730-d307ca884978'), alt: { de: 'Team bei einem Strategie-Workshop', en: 'Team in a strategy workshop' } },
  portfolio: { file: 'portfolio', source: 'unsplash', url: unsplash('1518186285589-2f7649de83e0'), alt: { de: 'Bildschirm mit Kennzahlen-Verläufen', en: 'Screen with trend charts' } },
  ea: { file: 'ea', source: 'unsplash', url: unsplash('1581092160562-40aa08e78837'), alt: { de: 'Technische Zeichnungen auf einem Arbeitstisch', en: 'Technical drawings on a workbench' } },
  projects: { file: 'projects', source: 'unsplash', url: unsplash('1521737604893-d14cc237f11d'), alt: { de: 'Projektteam arbeitet gemeinsam am Tisch', en: 'Project team working together at a table' } },
  delivery: { file: 'delivery', source: 'own', alt: { de: 'Workshop-Wand mit strukturierten Haftnotizen', en: 'Workshop wall with structured sticky notes' } },
  sprints: { file: 'sprints', source: 'own', alt: { de: 'Design Sprint: zwei Teilnehmer an der Ideenwand', en: 'Design sprint: two participants at the idea wall' } },
  prototypes: { file: 'prototypes', source: 'own', alt: { de: 'Skizzen und Entwürfe für einen Prototyp auf dem Tisch', en: 'Sketches and drafts for a prototype on a table' } },
  portrait: { file: 'portrait', source: 'own', alt: { de: 'Esbjörn Gerking', en: 'Esbjörn Gerking' } },
};

export const serviceImage: Record<string, string> = {
  ai: 'ai', data: 'data', cloud: 'cloud', strategy: 'strategy', portfolio: 'portfolio', ea: 'ea', delivery: 'delivery', sprints: 'sprints', prototypes: 'prototypes',
};
