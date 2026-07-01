// Science des lettres (ʿIlm al-Ḥurūf) — logique pure, sans dépendance UI.
// Extrait dans son propre module pour être testable et réutilisable.

// Table abjad orientale (mashriqī) : أبجد هوز حطي كلمن سعفص قرشت ثخذ ضظغ.
// Les formes de la hamza valent 1, la tāʾ marbūṭa (ة) vaut comme le hāʾ (5),
// l'alif maqṣūra (ى) vaut comme le yāʾ (10).
export const ABJAD: Record<string, number> = {
  ا: 1, أ: 1, إ: 1, آ: 1, ء: 1, ئ: 1, ؤ: 1,
  ب: 2, ج: 3, د: 4, ه: 5, ة: 5, و: 6, ز: 7, ح: 8, ط: 9,
  ي: 10, ى: 10, ك: 20, ل: 30, م: 40, ن: 50, س: 60, ع: 70, ف: 80, ص: 90,
  ق: 100, ر: 200, ش: 300, ت: 400, ث: 500, خ: 600, ذ: 700, ض: 800, ظ: 900, غ: 1000,
};

// Retire les diacritiques (harakāt, tanwīn, shadda, sukūn) et le tatwīl (ـ).
export const stripDiacritics = (s: string): string =>
  s.replace(/[ً-ْـ]/g, "");

// Convertit les chiffres arabes-indiens (٠-٩ et ۰-۹) en chiffres ASCII.
export const normalizeDigits = (s: string): string =>
  s.replace(/[٠-٩۰-۹]/g, (d) =>
    String(d.codePointAt(0)! & 0xf),
  );

export type AbjadPart = { ch: string; val: number };

export function computeAbjad(text: string): {
  total: number;
  breakdown: AbjadPart[];
} {
  const clean = stripDiacritics(text);
  const breakdown: AbjadPart[] = [];
  let total = 0;
  for (const ch of clean) {
    const val = ABJAD[ch];
    if (val !== undefined) {
      breakdown.push({ ch, val });
      total += val;
    }
  }
  return { total, breakdown };
}

export type Wafq = {
  grid: number[][];
  r: number;
  sumCross: number;
  sumOther: number;
  isPerfect: boolean;
};

// Construction du wafq 3×3 à partir d'une valeur V.
//
// Un vrai carré magique 3×3 d'entiers a forcément une constante magique
// divisible par 3 (elle vaut 3 × la case centrale). On ne peut donc obtenir
// « toutes les lignes = V » que si V est divisible par 3.
//
// On part du carré Lo Shu (constante 15, centre 5) que l'on décale de
// (⌊V/3⌋ − 5) sur chaque case : chaque ligne vaut alors 3·⌊V/3⌋ = V − r,
// où r = V mod 3. On ajoute enfin le reste r à la case centrale (qalb) :
//   • la croix centrale (ligne + colonne + 2 diagonales) passe par le centre
//     → elle vaut (V − r) + r = V ;
//   • les lignes périphériques restent à V − r.
// Quand r = 0, le carré est un carré magique parfait (toutes lignes = V).
export function buildWafq(V: number): Wafq {
  const c = Math.floor(V / 3);
  const r = ((V % 3) + 3) % 3; // reste non négatif même si V < 0
  const LO_SHU = [
    [4, 9, 2],
    [3, 5, 7],
    [8, 1, 6],
  ];
  const shift = c - 5;
  const grid = LO_SHU.map((row) => row.map((v) => v + shift));
  grid[1][1] += r;
  return { grid, r, sumCross: V, sumOther: V - r, isPerfect: r === 0 };
}
