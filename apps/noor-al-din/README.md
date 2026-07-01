# Noor al-Din · نور الدين

Application React (Vite + TypeScript) autour de deux piliers :

- **Guidance (Ẓāhir)** — Coran (corpus embarqué de sourates courtes), avec
  emplacements pour les horaires de prière et les récits authentiques.
- **Patrimoine (Turāth)** — sciences classiques des lettres et des nombres
  présentées comme héritage historique : calculateur **Abjad** et générateur de
  **Wafq** (carré 3×3).

Trois thèmes : Lumière (clair), Émeraude, Nuit.

## Démarrer

```bash
cd apps/noor-al-din
bun install      # ou npm install
bun run dev      # serveur de développement Vite
bun run build    # typecheck (tsc --noEmit) + build de production
bun test         # tests de la logique pure (abjad / wafq)
```

Ce dossier est **autonome** : il possède ses propres dépendances et n'est pas
un workspace du projet racine, afin de ne pas alourdir l'installation du CLI.

## Structure

| Fichier            | Rôle                                                        |
| ------------------ | ----------------------------------------------------------- |
| `src/abjad.ts`     | Logique pure : table Abjad, `computeAbjad`, `buildWafq`.    |
| `src/quran.ts`     | Corpus embarqué de sourates (arabe + traduction du sens).   |
| `src/NoorAlDin.tsx`| Composant racine et modules UI.                             |
| `src/abjad.test.ts`| Tests `bun:test` de la logique.                             |

## Notes de revue (review)

Cette version corrige et documente le composant d'origine :

- **Table Abjad** — vérifiée conforme à la séquence orientale (mashriqī)
  `أبجد هوز حطي كلمن سعفص قرشت ثخذ ضظغ` jusqu'à `غ = 1000`. Aucune erreur de
  valeur (couverte par tests).
- **Math du Wafq** — un vrai carré magique 3×3 d'entiers impose une constante
  divisible par 3 (= 3 × la case centrale). Il est donc *impossible* d'avoir
  « toutes les lignes = V » quand `V mod 3 ≠ 0`. La construction ne garantit
  alors que la **croix centrale** (ligne + colonne + 2 diagonales) = V ; ce
  comportement est désormais commenté dans le code, testé, et affiché
  honnêtement dans l'UI. Le reste `r` est calculé de façon non négative même
  pour un V négatif.
- **Accessibilité** — libellés (`<label>`) associés aux champs, `aria-pressed`
  sur les onglets et sélecteurs de thème, `aria-label` sur les boutons icône et
  le SVG de la lanterne.
- **Chiffres** — le module Wafq accepte désormais les chiffres arabes-indiens
  (٠-٩ / ۰-۹) en plus des chiffres ASCII.
- **Logique extraite** — `abjad.ts` séparé de l'UI pour être testable.
- **Types** — passage en TypeScript strict (props typées, plus de `any`).

## Avertissement

Les modules Abjad et Wafq documentent une tradition intellectuelle classique
(al-Būnī, al-Ghazālī, Ibn ʿArabī) à des fins culturelles et historiques. Les
traductions coraniques sont des traductions du *sens*, données à titre
indicatif ; la référence demeure le texte arabe.
