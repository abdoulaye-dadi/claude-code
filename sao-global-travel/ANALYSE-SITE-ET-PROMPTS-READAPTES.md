# SAO GLOBAL TRAVEL — Analyse générale du site & Prompts réadaptés

> Document de référence produit par l'équipe projet SAO Global Travel.
> Périmètre : audit complet de `saoglobaltravel.lovable.app` (code source réel inspecté via le
> projet Lovable `305bfe80-fa0d-48b4-aa66-f6fd5df2fb50`, workspace « Maison's Lovable »),
> charte de réadaptation, et les 5 prompts « hero section » réadaptés à l'identité SAO,
> prêts à être envoyés à Lovable pour créer les nouvelles pages **sans rien casser de l'existant**.

---

## PARTIE A — ANALYSE GÉNÉRALE DU SITE EXISTANT

### A.1 Fiche technique

| Élément | Valeur constatée |
|---|---|
| URL publiée | https://saoglobaltravel.lovable.app |
| Projet Lovable | `Sao Global Travel` — ID `305bfe80-fa0d-48b4-aa66-f6fd5df2fb50` |
| Stack | TanStack Start (React 19 + TypeScript) · Tailwind CSS v4 (`@theme inline`) · shadcn/ui · Framer Motion · lucide-react |
| Routing | **Une seule route** : `src/routes/index.tsx` (~600 lignes, tout le site dans un fichier) |
| Langue | Français uniquement |
| Backend | Aucun (pas de base de données, pas d'edge functions, aucun formulaire branché) |
| Assets | `sao-logo.png`, `hero-bg.jpg` (N'Djamena au coucher de soleil), 4 photos destinations (Dubaï, Paris, Istanbul, La Mecque) |

### A.2 Design system en place (à réutiliser tel quel dans toutes les nouvelles pages)

Tokens définis dans `src/styles.css` :

| Token | Valeur oklch | Équivalent hex approx. | Usage |
|---|---|---|---|
| `--navy-deep` | `oklch(0.18 0.05 265)` | `#131A33` | Fond sombre, texte principal, boutons primaires |
| `--navy` | `oklch(0.26 0.07 265)` | `#232F55` | Hover des boutons navy |
| `--gold` | `oklch(0.78 0.13 80)` | `#D9A83F` | Accent, CTA, filets, icônes |
| `--gold-soft` | `oklch(0.88 0.08 85)` | `#EBCB8B` | Hover doré |
| `--cream` | `oklch(0.985 0.012 80)` | `#FCF9F2` | Fond clair, texte sur navy |

- **Polices** : `--font-display: "Playfair Display", "Cormorant Garamond", serif` (titres, avec italiques dorés) · `--font-sans: "Inter"` (corps).
- **Utilities maison** : `gold-rule` (label uppercase avec filets dorés de part et d'autre), `luxe-card` (carte blanche, bordure or 25 %, ombre `--shadow-luxe`), `--shadow-gold`.
- **Signature visuelle** : titres serif géants avec un mot en *italique doré*, boutons `rounded-full`, alternance de sections crème / navy profond.

### A.3 Structure actuelle de la page (ordre réel dans le code)

1. **PromoBar** — bandeau doré avec compte à rebours (« Offre limitée · -20% sur Dubaï, Paris & Istanbul »), fermable.
2. **Navbar** fixe — logo rond + « SAO / GLOBAL TRAVEL », liens : Accueil, Destinations, Services, Assistant IA, Offres, Contact ; CTA « Réserver » doré ; menu burger mobile.
3. **Hero** — image statique de N'Djamena + double dégradé navy, logo animé, label `gold-rule` « Agence de voyage premium · Tchad », H1 « Voyagez. *Découvrez.* Connectez le monde. », 2 CTA (« Découvrir les destinations », « Réserver sur WhatsApp »), 3 stats (120+ destinations, 24/7, 100 % sur mesure).
4. **SearchSection** — carte de recherche (Destination / Date / Voyageurs) chevauchant le hero (`-mt-16`).
5. **Services** — 5 cartes + 1 carte « Service VIP » sur fond navy.
6. **Destinations** — section navy, 4 cartes 3:4 (Dubaï 850 000 FCFA, Paris 720 000, Istanbul 640 000, Omra & Hajj).
7. **Assistant IA** — vitrine en 2 colonnes avec faux chat de démonstration.
8. **Offres** — 3 cartes promo avec prix barrés.
9. **Témoignages** — 3 cartes 5 étoiles (Mariam D., Abdoulaye M., Fatimé H.).
10. **Contact** — coordonnées (+235 66 28 86 49, WhatsApp, contact@saoglobaltravel.com, N'Djamena) + formulaire.
11. **Footer** — logo, navigation, réseaux sociaux, © année dynamique.
12. **Flottants** — bouton WhatsApp (bas droite, pastille « en ligne ») + barre CTA mobile sticky (Appeler / Réserver).

### A.4 Forces

- Identité **parfaitement alignée** avec les visuels de la marque (affiches N'Djamena/Istanbul, logo) : navy + or + crème, ton premium, slogan « Voyagez. Découvrez. Connectez le monde. » repris partout.
- Vraie logique de conversion locale : WhatsApp omniprésent, CTA mobile sticky, téléphone cliquable — adapté au marché tchadien.
- SEO de base propre (title, description, Open Graph, `loading="lazy"`, alt).
- Design system tokenisé (tout passe par les variables CSS) → les nouvelles pages peuvent être ajoutées proprement.
- Animations Framer Motion sobres et professionnelles.

### A.5 Faiblesses et risques identifiés

| # | Constat | Impact | Recommandation |
|---|---|---|---|
| 1 | **Logo avec fond blanc non détouré** : dans le hero, le logo s'affiche dans un rectangle blanc (visible sur la capture du site) | Casse l'effet premium dès le premier écran | Remplacer par un PNG à fond transparent (ou version dorée monochrome) |
| 2 | **Tout le site dans une seule route** (`index.tsx`) | Impossible d'ajouter des pages sans gonfler le fichier ; maintenance difficile | Les nouveaux prompts ci-dessous créent des **routes séparées** (`/vip`, `/destinations-a-la-une`, etc.) |
| 3 | Recherche, formulaire contact et assistant IA **non fonctionnels** (aucun backend) | Promesse non tenue côté utilisateur | Phase 2 : brancher Supabase (leads) puis un vrai assistant |
| 4 | Hero **statique** (image) alors que la nouvelle direction artistique demande des **vidéos plein écran** | Écart avec l'ambition « premium vidéo » des 5 prompts fournis | Traité par les prompts réadaptés ci-dessous |
| 5 | Liens réseaux sociaux en `#`, pas de mentions légales / CGV, prix codés en dur | Crédibilité et conformité | À compléter en V1 |
| 6 | FR uniquement, FCFA uniquement | Limite l'ambition « Global » | Multilingue FR/EN/AR prévu en V1 (cf. Phase 23 du master plan) |

**Verdict** : le socle visuel est excellent et doit être **conservé à 100 %**. Le travail consiste à *ajouter* des pages spectaculaires (heroes vidéo) qui reprennent les 5 structures fournies, réhabillées aux couleurs/polices/textes/logo SAO — sans modifier l'existant.

---

## PARTIE B — CHARTE DE RÉADAPTATION (mapping appliqué aux 5 prompts)

Règle d'or demandée : **structure, classes, animations, timings et vidéos strictement identiques** aux prompts d'origine. Seuls changent : textes, marque, logo, couleurs, polices, images.

| Élément des prompts d'origine | Réadaptation SAO |
|---|---|
| Marques fictives (SkyElite, Atelier, Aurai, CINEMATIC, Logoipsum) | **SAO Global Travel** (logo image `src/assets/sao-logo.png` + wordmark « SAO / GLOBAL TRAVEL ») |
| Couleur sombre `#202A36` / noir | `var(--navy-deep)` (`#131A33`) ; hover `#1a2229` → `var(--navy)` |
| Blanc / gris neutres | `var(--cream)` pour les fonds clairs et textes sur navy ; gris de structure conservés là où le prompt d'origine les impose |
| Accent | `var(--gold)` (hover `var(--gold-soft)`) |
| Instrument Serif / Askan Light / Fustat / Schibsted Grotesk | **Playfair Display** (400/700 + *italic*) pour tous les rôles « display » ; **Inter** conservé pour le corps (déjà la police sans du site) |
| Slogans | « Voyagez. Découvrez. Connectez le monde. » · « Votre accès vers le monde » · « Le Tchad, notre origine. Le monde, notre destination. » |
| Contact | +235 66 28 86 49 · WhatsApp `wa.me/23566288649` · contact@saoglobaltravel.com · N'Djamena, Tchad |
| Navigation | Accueil · Destinations · Services · Assistant IA · Offres · Contact (identique au site) |
| Vidéos CloudFront | **URLs inchangées** (exigence : rien d'autre ne doit changer) |
| Devise / marché | FCFA (XAF), départs depuis N'Djamena |

Rappels d'intégration valables pour chaque prompt (bloc « RÈGLES » inclus dans chacun) :
- Ne **rien** supprimer ni modifier de la page d'accueil existante.
- Créer chaque section comme **nouvelle route TanStack Start** (`src/routes/<page>.tsx`).
- Réutiliser les tokens existants (`--navy-deep`, `--gold`, `--cream`, `font-display`, `gold-rule`, `luxe-card`) au lieu de redéclarer des couleurs.
- Ajouter le lien de la nouvelle page dans la navbar et le footer existants (seul ajout autorisé dans les fichiers existants).

---

## PARTIE C — LES 5 PROMPTS RÉADAPTÉS (prêts à envoyer à Lovable, un par message)

### PROMPT 1 — Page « SAO VIP » (hero jet privé, ex-SkyElite) → route `/vip`

```
Crée une nouvelle page /vip (nouvelle route TanStack Start src/routes/vip.tsx) : hero de landing
page « jet privé / service VIP » premium, avec les spécifications EXACTES suivantes.

RÈGLES ABSOLUES : ne modifie AUCUNE section existante de la page d'accueil ; réutilise les tokens
CSS existants (--navy-deep, --gold, --cream, font-display Playfair Display, Inter) ; ajoute
uniquement un lien « VIP » dans la navbar et le footer existants.

Vidéo de fond :
Utilise exactement cette URL CloudFront :
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4
La vidéo doit être en autoplay, muted, loop continu, avec l'attribut playsInline.
La vidéo couvre tout le viewport (100vh) avec object-cover.

Barre de navigation :
Logo SAO (image src/assets/sao-logo.png, h-10 rounded-full) + wordmark « SAO Global Travel »
à gauche (text-2xl, font-semibold, couleur var(--navy-deep), wordmark en font-display).
Menu desktop (caché sur mobile, visible md:flex) : Accueil, Destinations, Offres, Avantages, Contact.
Liens de navigation en var(--navy-deep) avec hover:opacity-70 transition.
Bouton menu hamburger mobile avec les icônes Lucide React (Menu/X).
Le menu mobile apparaît en dropdown avec fond white/95, backdrop blur, coins arrondis, ombre.
Largeur max 7xl, centré avec px-8 py-6.

Contenu du hero (centré, -mt-80 pour remonter) :
Petit label uppercase : « SERVICE VIP · SAO GLOBAL TRAVEL » (text-sm, font-semibold,
couleur var(--gold), tracking-wider, mb-4).
Grand titre en deux lignes avec effet de chevauchement, en font-display (Playfair Display) :
Ligne 1 : « Premium. » (text-6xl md:text-7xl lg:text-8xl, font-normal, text-gray-500,
leading-none, tracking-tighter)
Ligne 2 : « Accessible. » (même taille, couleur : var(--navy-deep), margin-top négatif : -12px
pour le chevauchement)
Sous-titre : « Votre accès vers le monde. » (text-lg md:text-xl, gray-600, mb-6, max-w-2xl)
Deux boutons call-to-action (gap-4, centrés) :
Bouton « Découvrir » : px-4 py-2, rounded-full, fond var(--gold), texte var(--navy-deep),
font-medium, hover fond var(--gold-soft)
Bouton « Réserver » : px-4 py-2, rounded-full, texte var(--cream), fond var(--navy-deep),
hover var(--navy) avec transitions fluides

Typographie :
Titres en Playfair Display (déjà chargée dans le projet), corps en Inter (400, 500, 600, 700).

Setup technique :
React avec TypeScript, Tailwind CSS, Lucide React pour les icônes, hook useState pour le
menu mobile, conteneur plein écran (h-screen), breakpoints mobile-first md/lg,
toutes les transitions avec transition-colors.

Structure du layout :
Conteneur externe : min-h-screen, fond var(--cream)
Section hero : relative, h-screen, overflow-hidden
Wrapper de contenu : relative, h-full, flex flex-col
Zone de contenu principale : flex-1, flex items-center justify-center

Rendu propre, moderne et premium avec des interactions fluides.
```

### PROMPT 2 — Page « Sur Mesure » (hero éditorial serif, ex-Atelier) → route `/sur-mesure`

```
Crée une nouvelle page /sur-mesure (nouvelle route src/routes/sur-mesure.tsx) : hero plein écran
pour l'offre voyages sur mesure de SAO Global Travel, avec menu mobile hamburger animé,
en React + Tailwind CSS + Lucide React. Spécifications exactes :

RÈGLES ABSOLUES : ne rien modifier de l'existant ; réutiliser Playfair Display (rôle serif,
à la place d'Instrument Serif — regular + italic) et Inter (300, 400, 500, 600) déjà présents ;
ajouter seulement le lien « Sur mesure » dans la navbar et le footer existants.

Config Tailwind — étendre fontFamily :
'display-serif': Playfair Display serif ; sans : Inter, system-ui, sans-serif.

Fond :
Vidéo plein écran en boucle, autoplay, muted, couvrant tout le viewport avec object-cover.
URL vidéo (inchangée) :
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204103_f607742e-09da-4cf5-bb06-4e67b0a531de.mp4

Layout : section w-full h-screen overflow-hidden, vidéo en position absolue derrière une couche
de contenu relative z-10 en flex flex-col h-full.

Navbar :
Barre flex horizontale, padding px-6 md:px-12 lg:px-16 py-5 md:py-6.
Gauche : logo texte « SAO Global Travel » (blanc, font-semibold, text-lg, tracking-tight,
font-sans) suivi des liens desktop (cachés mobile, visibles md+) : « Destinations »,
« Sur mesure », « Groupes », « Conseils » — style text-white/80 hover:text-white text-sm
font-light transition-colors duration-200.
Droite : lien texte « Nous contacter » (caché mobile) + bouton « Réserver » (fond blanc,
texte var(--navy-deep), rounded-full, px-5 py-2, caché mobile) + bouton hamburger
(visible uniquement mobile, md:hidden).
Hamburger : 3 lignes (2px de haut, blanches, rounded-full), ligne du milieu plus courte
(w-4 vs w-6). À l'ouverture, lignes haut/bas pivotent 45/-45 degrés et se translatent,
celle du milieu disparaît en fondu. Easing cubic-bezier(0.76,0,0.24,1), durée 500ms.

Overlay menu mobile (fixed inset-0 z-50, md:hidden) :
Backdrop bg-black/90 backdrop-blur-xl, fondu 700ms.
Contenu en fondu avec le même easing 700ms.
Header identique à la navbar avec logo + bouton de fermeture (X formé de lignes pivotées).
Liens : empilés verticalement, centrés, text-4xl sm:text-5xl en Playfair Display, texte blanc,
chacun avec border-b border-white/10, py-4. À l'ouverture, animation décalée
(150ms + index*80ms), translation de translate-y-8 vers translate-y-0. Hover : hover:pl-4.
Items : « Destinations », « Sur mesure », « Groupes », « Conseils », « Nous contacter ».
Footer du menu : bouton pleine largeur « Réserver » (fond blanc, texte var(--navy-deep),
rounded-full, py-4), fondu avec délai 550ms.

Contenu du hero (centré sous la navbar) :
Conteneur : flex-1 flex flex-col items-center justify-start pt-4 sm:pt-6 md:pt-8 lg:pt-10
px-6 text-center.
Titre (h1) : Playfair Display, texte blanc, text-3xl sm:text-4xl md:text-5xl lg:text-6xl
xl:text-7xl, leading-[1.1], max-w-5xl.
Contenu du texte (avec retours à la ligne, les mots italiques en spans italic Playfair Display) :
VOYAGES <italique>sur</italique> MESURE
PENSÉS <italique>pour</italique> LES GRANDS
VOYAGEURS
Sous-texte (p) : mt-4 md:mt-5 text-white/70 text-sm md:text-base font-light max-w-md
leading-relaxed :
« Le Tchad, notre origine. Le monde, notre destination » + retour à la ligne (hidden sm:block)
+ « — des itinéraires taillés à votre image. »
Rangée de boutons : mt-5 md:mt-6 flex flex-col sm:flex-row items-center gap-4 :
Primaire : « Voir les destinations » avec icône ArrowRight (lucide-react), fond blanc, texte
var(--navy-deep), rounded-full, px-7 py-3, text-sm font-medium. Au hover la flèche se
translate de 0.5 vers la droite.
Secondaire : « Voir la vidéo » avec icône Play (lucide-react), transparent avec
border border-white/40, texte blanc, rounded-full, px-7 py-3. Hover : bg-white/10 border-white/60.

Dépendances : React, lucide-react (ArrowRight, Play), Tailwind CSS. Aucune autre librairie UI.
```

### PROMPT 3 — Page « Club SAO » (hero waitlist glassmorphism, ex-Aurai) → route `/club`

```
Crée une nouvelle page /club (nouvelle route src/routes/club.tsx) : landing plein écran pour
« Club SAO » — le programme membres privilège de SAO Global Travel. Une seule section de la
hauteur du viewport avec vidéo de fond en boucle et contenu superposé.

RÈGLES ABSOLUES : ne rien modifier de l'existant ; Playfair Display remplace « Askan Light »
pour le rôle serif de marque ; Inter (300–600) reste la police UI ; ajouter seulement le lien
« Club SAO » dans la navbar et le footer existants.

Vidéo de fond :
Élément <video> plein écran avec autoPlay, loop, muted, playsInline.
URL (inchangée) :
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260618_174853_aac61aa2-0f3f-4cf1-bc78-7f657dd11164.mp4
object-cover sur tout le viewport. Point focal :
Mobile (défaut) : object-position: 80% center ; Tablette (md) : right center ;
Desktop (lg) : center center.

Layout : contenu en absolute inset-0 z-10, flex column. Padding px-4 sm:px-10 lg:px-12
py-4 sm:py-8.

Navigation (haut), <nav> flex items-center justify-between :
Pilule gauche (glassmorphism) : bg-black/20 backdrop-blur-md rounded-2xl border border-white/10,
padding px-4 py-2.5 sm:px-6 sm:py-4. Contient : le logo SAO (image src/assets/sao-logo.png,
w-5 h-5 sm:w-7 sm:h-7, rounded-full) ; le texte de marque « SAO » en Playfair Display,
blanc, text-base sm:text-xl tracking-wide ; l'icône menu hamburger (lucide-react Menu/X)
avec marge gauche ml-4 sm:ml-32 md:ml-64 lg:ml-96.
Bouton droite (desktop uniquement) : hidden sm:block, fond blanc, texte var(--navy-deep),
font-medium text-sm px-6 py-3 rounded-full. Texte : « Rejoindre le Club ».

Menu mobile (au toggle) : sm:hidden, absolute top-[4.5rem] left-4 right-4, bg-black/30
backdrop-blur-xl rounded-2xl p-5 border border-white/10. Liens : « Avantages », « Destinations »,
« Contact » (texte blanc) + bouton pleine largeur « Rejoindre le Club ».

Contenu principal (aligné en bas) :
Sur mobile un spacer flex-1 sm:hidden pousse le contenu vers le bas.
Conteneur : flex flex-col sm:flex-1 sm:flex-row sm:items-end pb-4 sm:pb-12 lg:pb-16 sm:mt-auto.

Colonne gauche :
1. Titre : Playfair Display, texte blanc, text-[2rem] sm:text-[3.5rem] md:text-[4.5rem]
lg:text-[5.5rem], leading-[1.05], tracking-tight, max-w-[700px].
Texte : « Le monde est toujours à votre portée. »
2. Sous-titre : text-white/70 text-xs sm:text-base md:text-lg max-w-[520px] leading-relaxed.
Texte : « Le Club SAO est votre compagnon de voyage permanent. Conçu par nos experts,
il vous apporte tarifs privilégiés, priorité d'embarquement et conciergerie dédiée,
exactement quand vous en avez besoin. »
3. Formulaire e-mail : pilule arrondie avec bouton intégré.
Conteneur : bg-black/30 backdrop-blur-md rounded-full border border-white/10.
Input : fond transparent, texte blanc, placeholder « Votre adresse e-mail »,
px-4 sm:px-6 py-3 sm:py-4 text-sm.
Bouton (absolute right-1.5) : fond blanc, texte var(--navy-deep), text-xs sm:text-sm
font-medium px-3 sm:px-6 py-2 sm:py-3 rounded-full. Texte : « Rejoindre le Club ».
À la soumission : toast de confirmation avec l'e-mail saisi.
4. Pilules mobile uniquement : flex sm:hidden flex-wrap gap-2 mt-2 — trois pilules
bg-black/30 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/10.
Labels : « Conciergerie 24/7 », « Tarifs privilégiés », « Assistance visa ».

Colonne droite (desktop uniquement) : hidden sm:flex flex-col items-end gap-2 self-end —
les trois mêmes pilules en text-xs sm:text-sm px-4 py-2.

Principes de design :
Pas d'overlay sombre sur la vidéo — le contraste vient du glassmorphism.
Éléments interactifs en bg-black/20 ou bg-black/30 avec backdrop-blur-md ou backdrop-blur-xl.
Bordures border-white/10 partout. Texte blanc, /70 pour le secondaire.
rounded-full pour boutons et inputs, rounded-2xl pour les conteneurs.
Titre de page : « Club SAO — SAO Global Travel ».
```

### PROMPT 4 — Page « Destination à la une » (hero cinématique, ex-CINEMATIC) → route `/a-la-une`

```
Crée une nouvelle page /a-la-une (nouvelle route src/routes/a-la-une.tsx) : hero cinématique
plein viewport « destination à la une » pour SAO Global Travel, en React + Tailwind CSS +
Lucide React, police Inter (300–700) pour l'UI et Playfair Display pour le titre.
Toute la page est un seul hero pleine hauteur — pas de scroll, pas d'autres sections.

RÈGLES ABSOLUES : ne rien modifier de l'existant ; ajouter seulement le lien « À la une »
dans la navbar et le footer existants.

VIDÉO DE FOND :
Vidéo plein écran en boucle, muted, autoplay, object-cover, en position fixed derrière tout
à z-index 0. URL (inchangée) :
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4

OVERLAY DE FLOU EN BAS (pas d'assombrissement par dégradé) :
Un seul div overlay fixe plein écran avec backdrop-blur-xl fort, masqué par CSS pour que le
flou n'apparaisse qu'en bas et s'estompe vers le milieu :
mask-image: linear-gradient(to top, black 0%, transparent 45%) (avec préfixe -webkit-).
pointer-events-none, z-index 1. AUCUN dégradé sombre — uniquement du flou.

EFFET LIQUID GLASS (classe réutilisable .liquid-glass, propriétés exactes) :
background: rgba(255, 255, 255, 0.01) avec background-blend-mode: luminosity ;
backdrop-filter: blur(4px) (avec préfixe -webkit-) ; border: none ;
box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1) ; position: relative; overflow: hidden ;
pseudo-élément ::before créant une fine bordure lumineuse :
position: absolute; inset: 0; border-radius: inherit; padding: 1.4px ;
background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%,
rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%,
rgba(255,255,255,0.45) 100%) ;
-webkit-mask avec linear-gradient(#fff 0 0) content-box et linear-gradient(#fff 0 0),
-webkit-mask-composite: xor et mask-composite: exclude ; pointer-events: none.

ANIMATION BLUR-FADE-UP (sur chaque élément, délais échelonnés) :
@keyframes blurFadeUp : from { opacity: 0; filter: blur(20px); transform: translateY(40px) }
to { opacity: 1; filter: blur(0); transform: translateY(0) }.
Classe .animate-blur-fade-up : animation blurFadeUp 1s ease-out forwards, opacity: 0 initiale.
Chaque élément reçoit un animationDelay en style inline.

NAVBAR (z-index 50, relative) :
Horizontale, justify-between, padding px-4 sm:px-6 md:px-12 py-4 md:py-6.
Gauche : logo texte « SAO GLOBAL TRAVEL » (h-8 md:h-10), blur-fade-up délai 0ms.
Centre (desktop uniquement, caché sous lg) : liens « Destinations », « Séjours »,
« Sélection SAO », « Témoignages », « Offres » — text-sm, hover:text-gray-300
transition-colors, délais blur-fade-up de 100ms à 300ms (pas de 50ms).
Droite (sm et plus) :
Bouton « Rechercher » — pilule rounded-full liquid-glass avec le texte et l'icône Lucide
Search (size 18), padding px-4 md:px-6 py-2, blur-fade-up 350ms.
Bouton profil rond — w-10 h-10 rounded-full liquid-glass, icône Lucide User (size 18),
blur-fade-up 400ms.
Bouton hamburger visible uniquement sous lg — w-10 h-10 rounded-full liquid-glass, transition
animée entre Menu et X (rotate-180, opacity, scale-50, duration-500 ease-out), blur-fade-up 350ms.

MENU MOBILE (sous lg) :
Dropdown en absolu sous la navbar (top-[72px]), z-index 40. Ouvert : translate-y-0 opacity-100 ;
fermé : -translate-y-4 opacity-0 pointer-events-none, duration-500 ease-out.
Fond bg-gray-900/95 backdrop-blur-lg, border-t border-b border-gray-800, shadow-2xl.
Les 5 mêmes liens en colonne, py-3 px-3 rounded-lg, hover:bg-gray-800/50, animations d'entrée
décalées (translate-x, pas de 50ms). Sous sm, boutons Rechercher et Profil dans une section
bordée en bas.

CONTENU HERO (bas du viewport) :
Conteneur flex-1 flex flex-col justify-end, padding px-4 sm:px-6 md:px-12 pb-8 md:pb-16, z-10.
À l'intérieur, layout flex-col md:flex-row items-end gap-8 :

Côté gauche (flex-1) :
Rangée métadonnées — flex-wrap, gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm,
blur-fade-up 300ms :
Icône Star (size 16, fill-white, sm:w-5 sm:h-5) + « Destination 5★ · Sélection SAO » (font-medium)
Icône Clock (size 16) + « 6h de vol depuis N'Djamena »
Icône Calendar (size 16) + « Décembre 2026 »
Titre — Playfair Display, text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal,
letter-spacing -0.04em, mb-4 md:mb-6, blur-fade-up 400ms.
Texte : « Dubaï. Vivez l'exception. »
Description — text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-12 max-w-2xl,
blur-fade-up 500ms. Texte : « Un voyage entre démesure et traditions, où le désert rencontre
l'avenir. Dès 850 000 FCFA au départ de N'Djamena. »
Boutons CTA — flex-wrap, gap-3 sm:gap-4 :
« Réserver maintenant » — fond blanc, texte var(--navy-deep), rounded-full font-medium,
px-6 sm:px-8 py-2.5 sm:py-3, icône Lucide Play (size 18, fill remplie), hover:bg-gray-200,
blur-fade-up 600ms.
« En savoir plus » — rounded-full font-medium liquid-glass, même padding, blur-fade-up 700ms.

Côté droit (flèches de navigation) :
Rangée de deux pilules (md:w-auto, alignées à droite desktop, à gauche mobile) :
« Précédent » — rounded-full liquid-glass, px-4 sm:px-6 py-2.5 sm:py-3, icône ChevronLeft,
blur-fade-up 800ms.
« Suivant » — même style avec ChevronRight, blur-fade-up 900ms.
Les flèches font défiler les destinations à la une : Dubaï → Paris → Istanbul → Omra & Hajj
(le titre, la description, le prix et les métadonnées changent avec la même animation).

PALETTE : fond noir pur (bg-black) ; texte blanc, text-gray-400 pour le sous-titre ;
tous les éléments de verre en .liquid-glass ; seul élément plein : le bouton
« Réserver maintenant » (fond blanc, texte navy).

RÉCAP DES DÉLAIS : Logo 0ms ; liens nav 100→300ms ; Rechercher 350ms ; Profil 400ms ;
métadonnées 300ms ; titre 400ms ; description 500ms ; Réserver 600ms ; En savoir plus 700ms ;
Précédent 800ms ; Suivant 900ms.

BREAKPOINTS : sous sm — textes réduits, paddings resserrés, Rechercher/Profil cachés
(disponibles dans le menu mobile) ; sous lg — liens cachés, hamburger visible ;
md et plus — layout côte à côte ; lg et plus — navbar desktop complète.
```

### PROMPT 5 — Page « Assistant IA » (hero recherche IA, ex-Logoipsum) → route `/assistant`

```
Crée une nouvelle page /assistant (nouvelle route src/routes/assistant.tsx) : hero moderne
avec vidéo de fond en boucle pour l'Assistant IA de SAO Global Travel. Spécifications exactes :

RÈGLES ABSOLUES : ne rien modifier de l'existant (la section vitrine « Assistant IA » de la
page d'accueil reste intacte ; cette page est la version plein écran) ; ajouter seulement le
lien navbar/footer.

Vidéo de fond :
URL (inchangée) :
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4
Taille : 115% en largeur et hauteur. Position : centrée horizontalement, ancrée en haut
avec point focal object-top.
Système de fondu JavaScript custom (PAS de transitions CSS) :
fade-in de 250ms basé sur requestAnimationFrame au chargement/début de boucle ;
fade-out de 250ms quand il reste 0,55 seconde avant la fin de la vidéo ;
un booléen fadingOutRef empêche le re-déclenchement du fade-out par les événements
timeUpdate répétés ;
à « ended » : opacité mise à 0, délai de 100ms, retour à currentTime = 0, lecture,
fondu de retour ;
chaque nouveau fondu annule les animation frames en cours pour éviter les animations
concurrentes ; les fondus reprennent depuis l'opacité courante (pas de saut).

Polices : Playfair Display (400, 500, 600, 700) pour le rôle display (remplace Fustat et
Schibsted Grotesk) et Inter (400, 500, 600, 700) pour l'UI.

Barre de navigation :
Logo : « SAO Global Travel » (Playfair Display SemiBold, 24px, -1.44px de tracking) avec
l'image du logo (src/assets/sao-logo.png, h-9, rounded-full).
Items du menu (Inter Medium, 16px, -0.2px tracking) :
Destinations · Services (avec icône chevron dropdown) · Offres · Témoignages · Contact
Boutons à droite :
« Créer un compte » (fond transparent, 82px de large minimum)
« Se connecter » (fond var(--navy-deep), texte blanc, 101px de large minimum)
Padding : 120px horizontal, 16px vertical.

Contenu hero (remonté de 50px avec -mt-[50px]) :
Composant Badge :
Badge sombre (fond #0e1311) avec icône étoile + texte « Nouveau »
Fond clair avec le texte : « Découvrez l'assistant voyage SAO »
Police : Inter Regular, 14px. Coins arrondis, ombre subtile.
Titre principal :
Texte : « Planifiez votre voyage en un instant »
Police : Playfair Display Bold, 80px, -4.8px tracking, line-height: none
Couleur : var(--navy-deep), centré.
Sous-titre :
Texte : « Décrivez votre projet et recevez itinéraires, tarifs et conseils immédiatement.
Voyagez plus malin, depuis N'Djamena vers le monde entier. »
Police : Inter Medium, 20px, -0.4px tracking. Couleur : #505050.
Max-width : 736px, largeur : 542px.

Boîte de recherche :
Backdrop blur avec fond sombre transparent (rgba(19,26,51,0.35) — navy translucide)
Dimensions : 728px max-width, 200px de hauteur, arrondi 18px
Rangée du haut : infos
Gauche : « Assistance 24/7 » avec bouton doré « Premium » (fond var(--gold),
texte var(--navy-deep))
Droite : icône IA + « Propulsé par SAO IA »
Police : Inter Medium, 12px, texte blanc
Zone de saisie principale :
Fond blanc, arrondi 12px, ombre
Placeholder : « Où souhaitez-vous voyager ? » (16px, rgba(0,0,0,0.6))
Bouton de soumission circulaire var(--navy-deep) avec icône flèche vers le haut (36px)
Rangée du bas :
Gauche : trois boutons d'action (fonds gris, arrondi 6px) :
« Joindre » avec icône trombone · « Voix » avec icône micro · « Suggestions » avec icône loupe
Droite : compteur de caractères « 0/3 000 » (12px, gris)

Icônes (SVG) : chevron bas, flèche haut, étoile, étincelle IA, trombone, micro, loupe.

Espacements :
Navigation → hero : 60px · header → boîte de recherche : 44px · badge → titre : 34px ·
titre → sous-titre : 34px · contenu remonté de 50px · padding horizontal : 120px
(responsive : réduire à px-6 sous md).

Palette :
Texte principal : var(--navy-deep) · Texte gris : #505050 · Fonds gris clair : #f8f8f8 ·
Bouton Premium : var(--gold) · Badge sombre : #0e1311 · Blanc : #ffffff ·
Overlay : rgba(19,26,51,0.35)

Structure des composants :
Composant VideoBackground avec la logique de fondu custom · Barre de navigation ·
Conteneur hero centré avec contraintes max-width · Sous-composants badge, header et
boîte de recherche · Tous les éléments positionnés au-dessus de la vidéo plein écran.
```

---

## PARTIE D — PLAN D'EXÉCUTION

### D.1 Ordre d'envoi à Lovable (un prompt par message, vérifier le rendu entre chaque)

| Étape | Action | Vérification avant de passer à la suite |
|---|---|---|
| 0 | Corriger le logo (uploader un PNG détouré) | Le hero de l'accueil n'affiche plus de rectangle blanc |
| 1 | Prompt 4 — `/a-la-une` (le plus proche de l'existant : vitrine destinations) | Vidéo en boucle, flèches Précédent/Suivant changent la destination, lien navbar ajouté |
| 2 | Prompt 1 — `/vip` | Menu mobile OK, couleurs = tokens du site |
| 3 | Prompt 5 — `/assistant` | Fondu vidéo JS sans à-coups, responsive < md |
| 4 | Prompt 2 — `/sur-mesure` | Animation hamburger + overlay 700ms |
| 5 | Prompt 3 — `/club` | Formulaire e-mail avec toast, pilules glassmorphism |
| 6 | Demander à Lovable de relier les 5 pages dans le footer (colonne « Expériences ») | Navigation cohérente sur tout le site |

### D.2 Règles de non-régression (à répéter à Lovable si nécessaire)

1. La page d'accueil (`src/routes/index.tsx`) ne doit **jamais** être réécrite — seuls les
   tableaux `links` de la Navbar et du Footer peuvent recevoir de nouvelles entrées.
2. Aucune nouvelle déclaration de couleur : tout passe par `--navy-deep`, `--navy`, `--gold`,
   `--gold-soft`, `--cream` (exceptions : les valeurs imposées par les prompts d'origine —
   verre liquide, gris de structure, badge #0e1311).
3. Les URLs vidéo CloudFront ne doivent pas être remplacées.
4. Chaque page conserve le bouton WhatsApp flottant et la barre CTA mobile existants
   (composants déjà présents, à importer).

### D.3 Étapes suivantes (hors périmètre de ce document, cf. master plan 47 phases)

- **Backend** : activer Supabase (leads du formulaire contact + waitlist du Club SAO).
- **Assistant IA réel** : brancher la boîte de recherche sur une edge function.
- **Multilingue** FR/EN/AR et multi-devises XAF/USD/EUR (Phases 22–23).
- **Moteur de recherche vols** : dépendance commerciale à un accès GDS/agrégateur
  (Amadeus Self-Service en MVP), cf. Phase 15.

---

*Fin du document. Toute modification de l'identité (couleurs, slogans, contacts) doit être
répercutée dans la Partie B avant de renvoyer un prompt.*
