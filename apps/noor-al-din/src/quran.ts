// Petit corpus embarqué de sourates courtes et très connues, pour rendre
// l'onglet Coran fonctionnel hors-ligne (sans dépendre d'une API externe).
// Les traductions françaises sont des traductions du *sens* (tafsīr abrégé),
// données à titre indicatif. Le texte de référence reste l'arabe.

export type Ayah = {
  n: number;
  ar: string;
  fr: string;
};

export type Sura = {
  n: number;
  name: string; // translittération
  arabicName: string;
  meaning: string; // sens du nom en français
  place: "Mecque" | "Médine";
  ayat: Ayah[];
};

export const SURAS: Sura[] = [
  {
    n: 1,
    name: "Al-Fātiḥa",
    arabicName: "الفاتحة",
    meaning: "L'Ouverture",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", fr: "Louange à Allah, Seigneur de l'univers." },
      { n: 3, ar: "الرَّحْمَٰنِ الرَّحِيمِ", fr: "Le Tout Miséricordieux, le Très Miséricordieux," },
      { n: 4, ar: "مَالِكِ يَوْمِ الدِّينِ", fr: "Maître du Jour de la rétribution." },
      { n: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", fr: "C'est Toi que nous adorons, et c'est Toi dont nous implorons secours." },
      { n: 6, ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", fr: "Guide-nous dans le droit chemin," },
      { n: 7, ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", fr: "le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés." },
    ],
  },
  {
    n: 103,
    name: "Al-ʿAṣr",
    arabicName: "العصر",
    meaning: "Le Temps",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "وَالْعَصْرِ", fr: "Par le Temps !" },
      { n: 3, ar: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", fr: "L'homme est certes en perdition," },
      { n: 4, ar: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", fr: "sauf ceux qui croient et accomplissent les bonnes œuvres, s'enjoignent mutuellement la vérité et s'enjoignent mutuellement l'endurance." },
    ],
  },
  {
    n: 108,
    name: "Al-Kawthar",
    arabicName: "الكوثر",
    meaning: "L'Abondance",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", fr: "Nous t'avons certes accordé l'Abondance." },
      { n: 3, ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", fr: "Accomplis donc la prière pour ton Seigneur et sacrifie." },
      { n: 4, ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", fr: "Celui qui te hait sera certes sans postérité." },
    ],
  },
  {
    n: 112,
    name: "Al-Ikhlāṣ",
    arabicName: "الإخلاص",
    meaning: "Le Monothéisme pur",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", fr: "Dis : Il est Allah, Unique." },
      { n: 3, ar: "اللَّهُ الصَّمَدُ", fr: "Allah, Le Seul à être imploré pour ce que nous désirons." },
      { n: 4, ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ", fr: "Il n'a jamais engendré, n'a pas été engendré non plus." },
      { n: 5, ar: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", fr: "Et nul n'est égal à Lui." },
    ],
  },
  {
    n: 113,
    name: "Al-Falaq",
    arabicName: "الفلق",
    meaning: "L'Aube naissante",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", fr: "Dis : Je cherche protection auprès du Seigneur de l'aube naissante," },
      { n: 3, ar: "مِن شَرِّ مَا خَلَقَ", fr: "contre le mal des êtres qu'Il a créés," },
      { n: 4, ar: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", fr: "contre le mal de l'obscurité quand elle s'approfondit," },
      { n: 5, ar: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", fr: "contre le mal de celles qui soufflent sur les nœuds," },
      { n: 6, ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", fr: "et contre le mal de l'envieux quand il envie." },
    ],
  },
  {
    n: 114,
    name: "An-Nās",
    arabicName: "الناس",
    meaning: "Les Hommes",
    place: "Mecque",
    ayat: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux." },
      { n: 2, ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", fr: "Dis : Je cherche protection auprès du Seigneur des hommes," },
      { n: 3, ar: "مَلِكِ النَّاسِ", fr: "le Souverain des hommes," },
      { n: 4, ar: "إِلَٰهِ النَّاسِ", fr: "Dieu des hommes," },
      { n: 5, ar: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", fr: "contre le mal du mauvais conseiller, furtif," },
      { n: 6, ar: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", fr: "qui souffle le mal dans les poitrines des hommes," },
      { n: 7, ar: "مِنَ الْجِنَّةِ وَالنَّاسِ", fr: "qu'il soit parmi les djinns ou parmi les hommes." },
    ],
  },
];
