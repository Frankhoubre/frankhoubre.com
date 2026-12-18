import { Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";

/**
 * Polices auto-hébergées par next/font (aucune requête vers Google côté
 * visiteur, zéro layout shift). Direction « Cinéma / Studio moderne » :
 * - Inter Tight : titres éditoriaux nets, lisibles à toutes les tailles (sans
 *   collisions d'accents).
 * - Instrument Serif : accents éditoriaux en italique (.or, citations, signature).
 * - Inter : corps de texte et interface.
 * - JetBrains Mono : métadonnées, dates, timecodes (préchargée pour éviter le CLS).
 */
export const titleFont = Inter_Tight({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const titleTextFont = Instrument_Serif({
  variable: "--font-title-text",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const displayFont = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const codeFont = JetBrains_Mono({
  variable: "--font-tc",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: true,
});

/** Classes à poser sur <html> pour exposer les variables de police. */
export const fontVariables = `${titleFont.variable} ${titleTextFont.variable} ${displayFont.variable} ${bodyFont.variable} ${codeFont.variable}`;
