import {
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  Gem,
  Grid3x3,
  Home,
  type LucideIcon,
  Moon,
  ScrollText,
  Sparkles,
  Sun,
} from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { buildWafq, computeAbjad, normalizeDigits } from "./abjad";
import { SURAS, type Sura } from "./quran";

type Theme = {
  label: string;
  bg: string;
  card: string;
  title: string;
  body: string;
  gold: string;
  muted: string;
  line: string;
  icon: LucideIcon;
};

const THEMES: Record<string, Theme> = {
  lumiere: { label: "Lumière", bg: "#FFFFFF", card: "#F5F5F5", title: "#1F7A5C", body: "#1A1A1A", gold: "#D4AF37", muted: "#6b7280", line: "#e5e7eb", icon: Sun },
  emeraude: { label: "Émeraude", bg: "#1F7A5C", card: "#0B3D2E", title: "#D4AF37", body: "#FFFFFF", gold: "#F0D375", muted: "#cdece0", line: "rgba(255,255,255,0.14)", icon: Gem },
  nuit: { label: "Nuit", bg: "#0B3D2E", card: "#0A2A20", title: "#FFFFFF", body: "#EAF3EE", gold: "#D4AF37", muted: "#9db8ac", line: "rgba(255,255,255,0.10)", icon: Moon },
};

function Lantern({ size = 34, gold = "#D4AF37", deep = "#0B3D2E" }: { size?: number; gold?: string; deep?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Lanterne">
      <line x1="32" y1="3" x2="32" y2="11" stroke={gold} strokeWidth="1.6" />
      <path d="M28 11 h8 v3 h-8 z" fill={gold} />
      <path d="M22 20 q10 -9 20 0 z" fill={deep} stroke={gold} strokeWidth="1.6" />
      <rect x="21" y="20" width="22" height="26" rx="4" fill={deep} stroke={gold} strokeWidth="1.6" />
      <rect x="27" y="26" width="10" height="16" rx="4" fill="#FBE7A1" />
      <circle cx="32" cy="34" r="3.4" fill={gold} />
      <path d="M27 46 h10 v3 h-10 z" fill={gold} />
      <path d="M30 49 h4 l-2 5 z" fill={gold} />
    </svg>
  );
}

function Pill({ active, onClick, icon: Icon, children, t }: { active: boolean; onClick: () => void; icon: LucideIcon; children: React.ReactNode; t: Theme }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 999,
        border: `1px solid ${active ? t.gold : t.line}`, cursor: "pointer",
        background: active ? t.gold : "transparent",
        color: active ? "#0B3D2E" : t.body, fontWeight: active ? 600 : 500,
        fontSize: 13, whiteSpace: "nowrap", transition: "all .2s",
      }}
    >
      <Icon size={15} /> {children}
    </button>
  );
}

function Card({ t, children, style }: { t: Theme; children: React.ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ background: t.card, border: `1px solid ${t.line}`, borderRadius: 18, padding: 20, ...style }}>
      {children}
    </div>
  );
}

function HeritageTag({ t }: { t: Theme }) {
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, letterSpacing: ".08em",
        textTransform: "uppercase", color: t.gold, border: `1px solid ${t.gold}`, borderRadius: 999,
        padding: "3px 10px", fontWeight: 600,
      }}
    >
      <Sparkles size={12} /> Patrimoine historique
    </span>
  );
}

function AbjadModule({ t }: { t: Theme }) {
  const [input, setInput] = useState("محمد");
  const { total, breakdown } = computeAbjad(input);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 26, margin: 0 }}>Calculateur Abjad</h2>
        <HeritageTag t={t} />
      </div>
      <p style={{ color: t.muted, fontSize: 13, margin: 0, lineHeight: 1.6 }}>
        Valeur numérique classique (abjad hawwaz / ʿIlm al-Ḥurūf) d'un mot arabe. Diacritiques ignorés automatiquement.
      </p>
      <Card t={t}>
        <label htmlFor="abjad-input" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          Mot arabe à calculer
        </label>
        <input
          id="abjad-input"
          dir="rtl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="أدخل كلمة عربية"
          style={{
            width: "100%", boxSizing: "border-box", background: t.bg, color: t.body,
            border: `1px solid ${t.line}`, borderRadius: 12, padding: "14px 16px",
            fontSize: 22, textAlign: "right", outline: "none",
          }}
        />
        <div style={{ marginTop: 18, textAlign: "center" }}>
          <div style={{ color: t.muted, fontSize: 12, textTransform: "uppercase", letterSpacing: ".1em" }}>Valeur totale</div>
          <div style={{ fontFamily: "Playfair Display, serif", color: t.gold, fontSize: 52, fontWeight: 700, lineHeight: 1 }}>{total}</div>
        </div>
      </Card>
      {breakdown.length > 0 && (
        <Card t={t}>
          <div style={{ color: t.muted, fontSize: 12, marginBottom: 10, textTransform: "uppercase", letterSpacing: ".1em" }}>Décomposition</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, direction: "rtl" }}>
            {breakdown.map((b, i) => (
              <div key={`${b.ch}-${i}`} style={{ display: "grid", placeItems: "center", minWidth: 46, padding: "8px 6px", background: t.bg, border: `1px solid ${t.line}`, borderRadius: 10 }}>
                <span style={{ fontSize: 22, color: t.body }}>{b.ch}</span>
                <span style={{ fontSize: 13, color: t.gold, fontWeight: 700 }}>{b.val}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function WafqModule({ t }: { t: Theme }) {
  const [word, setWord] = useState("رحمن");
  const { total } = computeAbjad(word);
  const trimmed = normalizeDigits(word.trim());
  const numeric = /^\d+$/.test(trimmed);
  const V = numeric ? Number.parseInt(trimmed, 10) : total;
  const { grid, r, sumCross, sumOther, isPerfect } = buildWafq(V);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 26, margin: 0 }}>Générateur de Wafq (3×3)</h2>
        <HeritageTag t={t} />
      </div>
      <p style={{ color: t.muted, fontSize: 13, margin: 0, lineHeight: 1.6 }}>
        Reconstruction du carré numérique historique (synthèse al-Ghazālī / al-Būnī). Entre un mot ou un nombre — la valeur V devient la somme de la croix centrale.
      </p>
      <Card t={t}>
        <label htmlFor="wafq-input" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          Mot ou nombre pour générer le carré
        </label>
        <input
          id="wafq-input"
          dir={numeric ? "ltr" : "rtl"}
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="كلمة أو رقم"
          style={{
            width: "100%", boxSizing: "border-box", background: t.bg, color: t.body,
            border: `1px solid ${t.line}`, borderRadius: 12, padding: "14px 16px",
            fontSize: 22, textAlign: numeric ? "left" : "right", outline: "none",
          }}
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, maxWidth: 300, margin: "20px auto 0" }}>
          {grid.flat().map((cell, i) => {
            const center = i === 4;
            return (
              <div
                key={`cell-${i}`}
                style={{
                  aspectRatio: "1", display: "grid", placeItems: "center",
                  background: center ? t.gold : t.bg,
                  color: center ? "#0B3D2E" : t.title,
                  border: `1px solid ${center ? t.gold : t.line}`, borderRadius: 12,
                  fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700,
                }}
              >
                {cell}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 18, textAlign: "center", fontSize: 13, color: t.body }}>
          <div>Croix centrale (ligne + colonne + diagonales) = <strong style={{ color: t.gold }}>{sumCross}</strong></div>
          {isPerfect ? (
            <div style={{ color: t.muted, marginTop: 4 }}>Carré magique parfait : toutes les lignes valent {sumCross}.</div>
          ) : (
            <div style={{ color: t.muted, marginTop: 4 }}>Lignes périphériques = {sumOther} · le reste ({r}) est porté par le qalb central.</div>
          )}
        </div>
      </Card>
    </div>
  );
}

function CoranModule({ t }: { t: Theme }) {
  const [suraN, setSuraN] = useState<number>(SURAS[0].n);
  const sura = SURAS.find((s) => s.n === suraN) as Sura;
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 26, margin: 0 }}>Al-Qurʾān al-Karīm</h2>
        <span style={{ fontSize: 11, color: t.muted }}>{SURAS.length} sourates courtes (hors-ligne)</span>
      </div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
        {SURAS.map((s) => (
          <Pill key={s.n} active={s.n === suraN} onClick={() => setSuraN(s.n)} icon={BookOpen} t={t}>
            {s.n}. {s.name}
          </Pill>
        ))}
      </div>
      <Card t={t}>
        <div style={{ textAlign: "center", borderBottom: `1px solid ${t.line}`, paddingBottom: 14, marginBottom: 14 }}>
          <div style={{ fontFamily: "Amiri, serif", fontSize: 30, color: t.title, direction: "rtl" }}>{sura.arabicName}</div>
          <div style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>
            Sourate {sura.n} · {sura.name} — {sura.meaning} · révélée à {sura.place}
          </div>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          {sura.ayat.map((a) => (
            <div key={a.n}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, direction: "rtl" }}>
                <span
                  aria-hidden
                  style={{
                    flexShrink: 0, display: "grid", placeItems: "center", width: 26, height: 26, marginTop: 6,
                    borderRadius: 999, border: `1px solid ${t.gold}`, color: t.gold, fontSize: 12, fontWeight: 700,
                  }}
                >
                  {a.n}
                </span>
                <span style={{ fontFamily: "Amiri, serif", fontSize: 26, lineHeight: 2, color: t.body }}>{a.ar}</span>
              </div>
              <div style={{ color: t.muted, fontSize: 13, marginTop: 4, lineHeight: 1.6 }}>{a.fr}</div>
            </div>
          ))}
        </div>
      </Card>
      <p style={{ color: t.muted, fontSize: 11, textAlign: "center", lineHeight: 1.7 }}>
        Traductions du sens à titre indicatif. La référence demeure le texte arabe. Corpus étendu à brancher via une API (ex. AlQuran Cloud).
      </p>
    </div>
  );
}

function Soon({ t, title, note }: { t: Theme; title: string; note: string }) {
  return (
    <Card t={t} style={{ textAlign: "center", padding: 40 }}>
      <h2 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 26, margin: "0 0 8px" }}>{title}</h2>
      <p style={{ color: t.muted, fontSize: 14, margin: 0 }}>{note}</p>
      <span style={{ display: "inline-block", marginTop: 14, color: t.gold, border: `1px solid ${t.gold}`, borderRadius: 999, padding: "4px 14px", fontSize: 12, fontWeight: 600 }}>
        À brancher
      </span>
    </Card>
  );
}

function HomeView({ t, go }: { t: Theme; go: (tab: string) => void }) {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={{ textAlign: "center", padding: "10px 0 4px" }}>
        <div style={{ fontFamily: "Amiri, serif", fontSize: 40, color: t.title, direction: "rtl" }}>نور الدين</div>
        <div style={{ color: t.muted, fontSize: 13, marginTop: 2 }}>La lumière du savoir authentique</div>
      </div>
      <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        <Card t={t}>
          <BookOpen size={22} color={t.gold} />
          <h3 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 20, margin: "10px 0 6px" }}>Guidance · Ẓāhir</h3>
          <p style={{ color: t.muted, fontSize: 13, margin: "0 0 14px", lineHeight: 1.6 }}>Coran, horaires de prière, encyclopédie des récits authentiques, adhkar & douas.</p>
          <button type="button" onClick={() => go("coran")} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", color: t.gold, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13, padding: 0 }}>
            Explorer <ArrowRight size={15} />
          </button>
        </Card>
        <Card t={t}>
          <Sparkles size={22} color={t.gold} />
          <h3 style={{ fontFamily: "Playfair Display, serif", color: t.title, fontSize: 20, margin: "10px 0 6px" }}>Patrimoine · Turāth</h3>
          <p style={{ color: t.muted, fontSize: 13, margin: "0 0 14px", lineHeight: 1.6 }}>Sciences des lettres et des nombres présentées comme héritage historique : Abjad, Wafq, heures planétaires.</p>
          <button type="button" onClick={() => go("abjad")} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "transparent", color: t.gold, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13, padding: 0 }}>
            Découvrir <ArrowRight size={15} />
          </button>
        </Card>
      </div>
      <p style={{ color: t.muted, fontSize: 12, textAlign: "center", lineHeight: 1.7, maxWidth: 520, margin: "4px auto 0" }}>
        Les modules du pilier Patrimoine documentent la tradition intellectuelle classique (al-Būnī, al-Ghazālī, Ibn ʿArabī) à des fins de recherche culturelle et historique.
      </p>
    </div>
  );
}

const NAV: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "accueil", label: "Accueil", icon: Home },
  { id: "abjad", label: "Abjad", icon: Calculator },
  { id: "wafq", label: "Wafq", icon: Grid3x3 },
  { id: "coran", label: "Coran", icon: BookOpen },
  { id: "horaires", label: "Horaires", icon: Clock },
  { id: "recits", label: "Récits", icon: ScrollText },
];

export default function NoorAlDin() {
  const [theme, setTheme] = useState("emeraude");
  const [tab, setTab] = useState("accueil");
  const t = THEMES[theme];

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Playfair+Display:wght@500;600;700&display=swap";
    document.head.appendChild(l);
    return () => {
      document.head.removeChild(l);
    };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.body, fontFamily: "system-ui, sans-serif", transition: "background .3s, color .3s" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "20px 16px 60px" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, paddingBottom: 18, borderBottom: `1px solid ${t.line}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Lantern gold={t.gold} deep={theme === "lumiere" ? "#1F7A5C" : "#0B3D2E"} />
            <div>
              <div style={{ fontFamily: "Playfair Display, serif", fontWeight: 700, fontSize: 20, color: t.title, lineHeight: 1 }}>Noor al-Din</div>
              <div style={{ fontFamily: "Amiri, serif", fontSize: 14, color: t.muted, direction: "rtl" }}>نور الدين</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {Object.entries(THEMES).map(([key, th]) => {
              const Icon = th.icon;
              const on = key === theme;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTheme(key)}
                  title={th.label}
                  aria-label={`Thème ${th.label}`}
                  aria-pressed={on}
                  style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 12, cursor: "pointer", border: `1px solid ${on ? t.gold : t.line}`, background: on ? t.gold : "transparent", color: on ? "#0B3D2E" : t.body }}
                >
                  <Icon size={17} />
                </button>
              );
            })}
          </div>
        </header>

        <nav style={{ display: "flex", gap: 8, overflowX: "auto", padding: "16px 0 20px" }} aria-label="Navigation principale">
          {NAV.map((n) => (
            <Pill key={n.id} active={tab === n.id} onClick={() => setTab(n.id)} icon={n.icon} t={t}>
              {n.label}
            </Pill>
          ))}
        </nav>

        {tab === "accueil" && <HomeView t={t} go={setTab} />}
        {tab === "abjad" && <AbjadModule t={t} />}
        {tab === "wafq" && <WafqModule t={t} />}
        {tab === "coran" && <CoranModule t={t} />}
        {tab === "horaires" && <Soon t={t} title="Horaires de prière" note="Adhan.js — méthodes MWL/ISNA/Makkah, Tahajjud dynamique, fuseau auto." />}
        {tab === "recits" && <Soon t={t} title="Récits authentiques" note="Encyclopédie : prophètes, Sīra, compagnons — sources Coran & hadiths." />}
      </div>
    </div>
  );
}
