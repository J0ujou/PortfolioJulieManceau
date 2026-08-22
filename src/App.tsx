import { useState } from "react";

type Tab = "profil" | "projets" | "contact";

// ── SVG Stickers ──────────────────────────────────────────────────────────────

function StickerStar4({ size = 40, color = "#f0c840" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill={color} className="sticker">
      <path d="M20 2L22.5 17.5L37 14L25 22L35 34L20 27L5 34L15 22L3 14L17.5 17.5Z" />
    </svg>
  );
}

function StickerSparkle({ size = 30, color = "#f0c840" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill={color} className="sticker">
      <path d="M15 0C15 0 16.2 10 20 15C16.2 20 15 30 15 30C15 30 13.8 20 10 15C13.8 10 15 0 15 0Z" />
      <path d="M0 15C0 15 10 13.8 15 10C20 13.8 30 15 30 15C30 15 20 16.2 15 20C10 16.2 0 15 0 15Z" />
    </svg>
  );
}

function StickerFlower({ size = 36, color = "#e8836a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill={color} className="sticker">
      <ellipse cx="18" cy="8"  rx="4.5" ry="7.5" />
      <ellipse cx="18" cy="28" rx="4.5" ry="7.5" />
      <ellipse cx="8"  cy="18" rx="7.5" ry="4.5" />
      <ellipse cx="28" cy="18" rx="7.5" ry="4.5" />
      <ellipse cx="11" cy="11" rx="4.5" ry="7.5" transform="rotate(-45 11 11)" />
      <ellipse cx="25" cy="25" rx="4.5" ry="7.5" transform="rotate(-45 25 25)" />
      <ellipse cx="25" cy="11" rx="4.5" ry="7.5" transform="rotate(45 25 11)" />
      <ellipse cx="11" cy="25" rx="4.5" ry="7.5" transform="rotate(45 11 25)" />
      <circle cx="18" cy="18" r="6.5" fill="#faf6ee" />
      <circle cx="18" cy="18" r="4" fill={color} />
    </svg>
  );
}

function StickerBurst({ size = 36, color = "#88b87a" }: { size?: number; color?: string }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (i * 22.5 * Math.PI) / 180;
    const r = i % 2 === 0 ? 17 : 10;
    return `${18 + r * Math.cos(a - Math.PI / 2)},${18 + r * Math.sin(a - Math.PI / 2)}`;
  }).join(" ");
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill={color} className="sticker">
      <polygon points={pts} />
    </svg>
  );
}

function StickerSquiggle({ w = 55, h = 18, color = "rgba(180,160,120,0.55)" }: { w?: number; h?: number; color?: string }) {
  return (
    <svg width={w} height={h} viewBox="0 0 55 18" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" className="sticker">
      <path d="M4 10 C8 3, 13 3, 17 10 C21 17, 26 17, 30 10 C34 3, 39 3, 43 10 C47 17, 52 17, 55 10" />
    </svg>
  );
}

function StickerHeart({ size = 30, color = "#e8836a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="sticker">
      <path d="M15 25C15 25 4 18 4 10.5C4 7 7 4 10.5 4C12.3 4 14 4.8 15 6.2C16 4.8 17.7 4 19.5 4C23 4 26 7 26 10.5C26 18 15 25 15 25Z" />
    </svg>
  );
}

function StickerStar3({ size = 24, color = "#f0c840" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className="sticker">
      <path d="M12 2L14 9H21L15.5 13.5L17.5 21L12 16.5L6.5 21L8.5 13.5L3 9H10Z" />
    </svg>
  );
}

function StickerDiamond({ size = 22, color = "#9bbce0" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill={color} className="sticker">
      <polygon points="11,1 21,11 11,21 1,11" />
    </svg>
  );
}

function StickerCircle({ size = 20, color = "#c8a06a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2.5" className="sticker">
      <circle cx="10" cy="10" r="7" />
    </svg>
  );
}

// ── Tape strip ─────────────────────────────────────────────────────────────────

function TapeStrip({
  width = 72, color = "rgba(240,220,160,0.8)", rotate = 0, top = -10, left,
  right, centerX = true,
}: {
  width?: number; color?: string; rotate?: number; top?: number;
  left?: number; right?: number; centerX?: boolean;
}) {
  const style: React.CSSProperties = {
    position: "absolute",
    width,
    height: 22,
    backgroundColor: color,
    top,
    transform: `rotate(${rotate}deg)`,
    zIndex: 10,
    borderRadius: 2,
    backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 6px)",
    opacity: 0.78,
  };
  if (centerX) { style.left = "50%"; style.marginLeft = -(width / 2); }
  else if (left !== undefined) style.left = left;
  else if (right !== undefined) style.right = right;
  return <div style={style} />;
}

// ── Spiral binding SVG ────────────────────────────────────────────────────────

function SpiralBinding({ rings = 18 }: { rings?: number }) {
  return (
    <div className="flex flex-col items-center justify-around py-4" style={{ width: 28, minHeight: "100%" }}>
      {Array.from({ length: rings }, (_, i) => (
        <div
          key={i}
          style={{
            width: 22, height: 14,
            border: "2.5px solid #8b7050",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #d4b880, #c09858)",
            boxShadow: "1px 1px 3px rgba(0,0,0,0.2)",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

// ── Nav icons ─────────────────────────────────────────────────────────────────

function IconBadge({ size = 18, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="9" cy="12" r="2.5" />
      <line x1="14" y1="10" x2="20" y2="10" />
      <line x1="14" y1="13" x2="18" y2="13" />
    </svg>
  );
}

function IconController({ size = 18, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="10" rx="5" />
      <line x1="8" y1="12" x2="11" y2="12" />
      <line x1="9.5" y1="10.5" x2="9.5" y2="13.5" />
      <circle cx="16" cy="11" r="1" fill={color} stroke="none" />
      <circle cx="15" cy="13" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function IconEnvelope({ size = 18, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polyline points="2,5 12,13 22,5" />
    </svg>
  );
}

// ── Hobby icons ───────────────────────────────────────────────────────────────

function IconDice({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="22" height="22" rx="4" />
      <circle cx="9" cy="9" r="1.4" fill={color} stroke="none" />
      <circle cx="19" cy="9" r="1.4" fill={color} stroke="none" />
      <circle cx="9" cy="19" r="1.4" fill={color} stroke="none" />
      <circle cx="19" cy="19" r="1.4" fill={color} stroke="none" />
      <circle cx="14" cy="14" r="1.4" fill={color} stroke="none" />
    </svg>
  );
}
function IconQuill({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M22 4C18 4 9 10 7 24" /><path d="M14 14C12 16 9 20 7 24" />
      <path d="M7 24L5 26M7 24L10 22" />
    </svg>
  );
}
function IconLeaf({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M7 22C7 22 8 10 20 5C20 5 20 17 7 22Z" /><path d="M7 22L14 14" />
    </svg>
  );
}
function IconFilm({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="6" width="22" height="16" rx="2" />
      <line x1="3" y1="11" x2="25" y2="11" /><line x1="3" y1="17" x2="25" y2="17" />
      <line x1="8" y1="6" x2="8" y2="11" /><line x1="8" y1="17" x2="8" y2="22" />
      <line x1="20" y1="6" x2="20" y2="11" /><line x1="20" y1="17" x2="20" y2="22" />
    </svg>
  );
}
function IconNeedle({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M20 4L8 24" /><path d="M18 4C18 4 22 4 22 8" />
      <path d="M12 16C10 17 8 22 8 24C10 24 14 21 15 19" />
    </svg>
  );
}
function IconMushroom({ size = 24, color = "#2b1e12" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <path d="M9 16C9 16 7 24 14 24C21 24 19 16 19 16" />
      <path d="M5 16C5 10 8 5 14 5C20 5 23 10 23 16H5Z" />
      <circle cx="10" cy="12" r="1.4" fill={color} stroke="none" />
      <circle cx="16" cy="10" r="1" fill={color} stroke="none" />
    </svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 0, title: "Ombres & Dés", type: "Jeu de rôle narratif · Print & Play", year: "2024",
    tagline: "Quand l'obscurité a sa propre grammaire.",
    desc: "Un jeu de rôle en papier où chaque choix du joueur modifie physiquement les tuiles du plateau. Inspiré des contes de fées sombres et de la mécanique des labyrinthes.",
    challenge: "Comment rendre tangible une conséquence narrative ? La réponse : des tuiles qui se retournent, se déchirent, disparaissent. Le joueur construit et détruit le monde en même temps.",
    result: "Prototypé en 3 mois. Testé avec 12 groupes. Présenté à Paris Est Ludique 2024 avec un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    rotation: "-rotate-1", tapeColor: "rgba(240,180,160,0.82)", labelBg: "#e8836a",
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=700&h=380&fit=crop&auto=format",
    tools: ["Affinity Designer", "Notion GDD", "Playtesting"],
  },
  {
    id: 1, title: "Tesselles", type: "Puzzle / Mobile · iOS & Android", year: "2023",
    tagline: "La géométrie islamique comme langage de jeu.",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Chaque niveau est une composition mathématique à reconstituer. Prototypé en 6 semaines lors d'une game jam.",
    challenge: "Rendre accessible une esthétique culturellement riche sans la vider de son sens. Trouver la bonne courbe de difficulté pour un public très large.",
    result: "4 000 téléchargements en 3 mois. Note de 4,7/5. Cité dans Touch Arcade comme « puzzle surprise de l'année ».",
    tags: ["Mobile", "Puzzle", "Solo"],
    rotation: "rotate-1", tapeColor: "rgba(160,200,175,0.82)", labelBg: "#68a87a",
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1611891487122-207579d67d98?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Figma", "User Testing"],
  },
  {
    id: 2, title: "La Chambre d'À Côté", type: "Walking Simulator · PC / Mac", year: "2023",
    tagline: "Chaque objet est une mémoire qui résiste.",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. L'espace change selon la façon dont vous interagissez avec lui.",
    challenge: "Traiter le deuil avec pudeur, sans mélodrame. Le joueur ne doit jamais être forcé de ressentir — mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    rotation: "-rotate-2", tapeColor: "rgba(240,220,150,0.82)", labelBg: "#c8a030",
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1585504198199-20277593b94f?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Twine", "Field Recording"],
  },
  {
    id: 3, title: "Verdana Protocol", type: "Stratégie / Gestion · PC", year: "2022",
    tagline: "Dans l'effondrement, chaque décision a un prix humain.",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Système de morale dynamique où ressources et valeurs interagissent de façon organique.",
    challenge: "Concevoir un système de morale non-manichéen. Les « mauvaises » décisions devaient avoir une logique interne, pas juste une pénalité mécanique.",
    result: "Prototype en 3 mois, équipe de 4. Projet de fin d'études aux Gobelins — mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4"],
    rotation: "rotate-2", tapeColor: "rgba(160,185,220,0.82)", labelBg: "#5880b0",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1677188010559-0667a1ed33a0?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"],
  },
];

const HOBBIES = [
  { Icon: IconDice,     label: "Jeux de rôle", note: "MJ depuis 8 ans · D&D, Blades in the Dark, Ironsworn", bg: "#faf0c0", rot: "-rotate-1" },
  { Icon: IconQuill,    label: "Écriture",      note: "Nouvelles de fantasy, journaux de campagne, micro-fictions", bg: "#f8e8e4", rot: "rotate-2" },
  { Icon: IconLeaf,     label: "Botanique",     note: "Herbier, plantes rares, potager urbain parisien", bg: "#e4f0e0", rot: "-rotate-2" },
  { Icon: IconFilm,     label: "Cinéma muet",   note: "Murnau, Lang, et les intertitres comme narration", bg: "#e4eef8", rot: "rotate-1" },
  { Icon: IconNeedle,   label: "Broderie",      note: "Motifs géométriques inspirés de voyages", bg: "#f0e8f4", rot: "-rotate-1" },
  { Icon: IconMushroom, label: "Mycologie",     note: "Forêt, identification, cartographie des spots", bg: "#f4ede4", rot: "rotate-2" },
];

const CV_ITEMS = [
  { year: "2024 —", role: "Game Designer — Atelier Ludo",        note: "Systèmes de jeu, écriture narrative, prototypage.", color: "#e8836a" },
  { year: "2022–24", role: "Game Designer Jr. — Studio Éclipse", note: "2 titres mobiles, GDD, tests utilisateurs.",         color: "#68a87a" },
  { year: "2021–22", role: "Stagiaire — Méridien Games",          note: "Balancing, création de niveaux, documentation.",    color: "#c8a030" },
  { year: "2019–22", role: "Formation — Gobelins, Paris",         note: "Création de jeux vidéo & interactifs — mention.",  color: "#5880b0" },
];

// ── Project Detail ─────────────────────────────────────────────────────────────

function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <button onClick={onBack} className="mb-6 flex items-center gap-2 transition-colors"
        style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem", color: "#8b6030" }}
        onMouseEnter={e => (e.currentTarget.style.color = "#e8836a")}
        onMouseLeave={e => (e.currentTarget.style.color = "#8b6030")}
      >
        ← retour aux projets
      </button>

      <div className={`relative pt-5 mb-8 ${proj.rotation}`}>
        <TapeStrip color={proj.tapeColor} width={88} rotate={-3} />
        <div className="paper-card overflow-hidden">
          <div className="relative">
            <img src={proj.imgDetail} alt={proj.title} className="w-full h-52 object-cover" style={{ filter: "grayscale(20%) sepia(8%)" }} />
            <div className="absolute top-3 right-3 px-3 py-1 rotate-2 rounded-sm"
              style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#2b1e12" }}>
              {proj.year}
            </div>
          </div>
          <div className="p-6 md:p-8">
            <h1 className="title-outlined-coral text-5xl md:text-6xl leading-tight mb-1">{proj.title}</h1>
            <p className="italic text-sm mb-1" style={{ color: "#8b6030" }}>{proj.type}</p>
            <p className="text-lg mb-6" style={{ fontFamily: "'Caveat', cursive", color: "#555" }}>« {proj.tagline} »</p>
            <hr className="border-dashed mb-6" style={{ borderColor: "#d4c090" }} />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-5 text-[0.88rem] leading-relaxed" style={{ color: "#2b2b2b" }}>
                {[
                  { label: "Le projet", bg: proj.labelBg, text: proj.desc },
                  { label: "Défi de design", bg: "#5880b0", text: proj.challenge },
                  { label: "Résultats", bg: "#68a87a", text: proj.result },
                ].map(s => (
                  <div key={s.label}>
                    <span className="badge-label text-white mb-2 inline-block" style={{ background: s.bg }}>{s.label}</span>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="relative pt-4 paper-card-yellow p-4 rotate-1">
                  <TapeStrip color={proj.tapeColor} width={56} rotate={2} />
                  <p className="text-xs mb-2" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>Étiquettes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-sm" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", color: "#2b1e12" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="relative pt-4 paper-card-green p-4 -rotate-1">
                  <TapeStrip color="rgba(160,200,175,0.8)" width={56} rotate={-2} />
                  <p className="text-xs mb-2" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>Outils</p>
                  {proj.tools.map(t => (
                    <div key={t} className="flex items-center gap-1.5 py-0.5">
                      <span className="text-xs" style={{ color: "#e8836a" }}>◆</span>
                      <span className="text-xs" style={{ color: "#2b2b2b" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative pt-5">
        <TapeStrip color={proj.tapeColor} width={72} rotate={3} />
        <div className="paper-card overflow-hidden rotate-1">
          <img src={proj.img} alt={`${proj.title} - process`} className="w-full h-44 object-cover" style={{ filter: "grayscale(25%) sepia(10%)" }} />
          <p className="text-center py-3 text-sm italic" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>
            Processus de création — {proj.year}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Profile Tab ───────────────────────────────────────────────────────────────

function ProfileTab() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-10">

      {/* Intro */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">
        <div className="flex flex-col items-center gap-6">
          <div className="relative pt-4">
            <TapeStrip color="rgba(240,180,160,0.82)" width={80} rotate={-4} />
            <div className="polaroid -rotate-2 w-52">
              <img src="https://images.unsplash.com/photo-1581464668854-0da56c32393c?w=300&h=300&fit=crop&auto=format"
                alt="Julie Manceau" className="w-full h-44 object-cover"
                style={{ filter: "grayscale(75%) sepia(15%)" }} />
              <p className="text-center mt-1" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.9rem", color: "#8b6030" }}>Julie · Paris 2024</p>
            </div>
          </div>

          {/* Skills */}
          <div className="relative pt-4 w-52">
            <TapeStrip color="rgba(160,200,175,0.82)" width={56} rotate={3} />
            <div className="paper-card-green p-4 rotate-1">
              <p className="mb-2" style={{ fontFamily: "'Lilita One', cursive", fontSize: "0.95rem", color: "#3a6a48" }}>Compétences</p>
              {["Game Design Systems", "Narrative Design", "Prototypage rapide", "Unity · Twine · Figma", "Rédaction GDD", "Playtesting"].map(s => (
                <div key={s} className="flex items-center gap-1.5 py-0.5">
                  <span className="text-xs" style={{ color: "#e8836a" }}>◆</span>
                  <span className="text-xs" style={{ color: "#2b2b2b" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main intro card */}
        <div className="relative pt-4">
          <TapeStrip color="rgba(240,220,150,0.82)" width={96} rotate={-2} />
          <div className="paper-card p-6 md:p-8 rotate-[0.3deg]">
            <h1 className="title-outlined-coral leading-tight mb-1" style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)" }}>
              Julie Manceau
            </h1>
            <p className="text-lg italic mb-3" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>
              Game Designer · Paris, France
            </p>
            <div className="flex gap-2 mb-4 flex-wrap">
              {["disponible", "freelance ok", "remote ok"].map(b => (
                <span key={b} className="text-xs px-2.5 py-1 rounded-full text-white"
                  style={{ background: "#88b87a", fontFamily: "'Caveat', cursive", fontSize: "0.88rem" }}>{b}</span>
              ))}
            </div>
            <hr className="border-dashed mb-4" style={{ borderColor: "#d4c090" }} />
            <div className="space-y-3 text-[0.88rem] leading-relaxed" style={{ color: "#2b2b2b" }}>
              <p>Bonjour, je suis Julie — designer de jeux passionnée par les systèmes narratifs et les mécaniques qui font ressentir quelque chose. Je crois qu'un bon jeu, c'est d'abord une question posée au joueur.</p>
              <p>J'ai grandi entre les tables de jeu de rôle de mon père et les aventures textuelles sur l'ordinateur familial. Depuis, j'essaie de capturer cette magie dans chaque projet.</p>
              <p>Diplômée des Gobelins en 2022, je travaille aujourd'hui chez Atelier Ludo avec une petite équipe formidable.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Passions */}
      <div className="relative pt-4">
        <TapeStrip color="rgba(240,180,160,0.82)" width={100} rotate={-3} left={80} centerX={false} />
        <div className="paper-card p-6 md:p-8 -rotate-[0.3deg]">
          <div className="flex items-end gap-3 mb-6">
            <h2 className="title-outlined-yellow" style={{ fontSize: "clamp(2rem,5vw,2.8rem)" }}>Mes passions</h2>
            <StickerSparkle size={26} color="#f0c840" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {HOBBIES.map(({ Icon, label, note, bg, rot }, i) => (
              <div key={label} className={`hobby-card p-4 rounded-sm relative pt-5 ${rot}`}>
                <TapeStrip color="rgba(255,255,255,0.6)" width={44} rotate={i % 2 === 0 ? -4 : 3} />
                <div style={{ background: bg, padding: "12px", borderRadius: "2px" }}>
                  <div className="mb-2"><Icon size={22} color="#2b1e12" /></div>
                  <p className="mb-1" style={{ fontFamily: "'Lilita One', cursive", fontSize: "0.88rem", color: "#2b1e12" }}>{label}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "#5a4030" }}>{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CV */}
      <div className="relative pt-4">
        <TapeStrip color="rgba(160,185,220,0.82)" width={80} rotate={2} />
        <div className="paper-card p-6 md:p-8 rotate-[0.2deg]">
          <h2 className="title-outlined-green mb-6" style={{ fontSize: "clamp(2rem,5vw,2.8rem)" }}>Parcours</h2>
          <div className="relative">
            <div className="absolute border-l-2 border-dashed top-0 bottom-0" style={{ left: 88, borderColor: "#d4c090" }} />
            <div className="space-y-5">
              {CV_ITEMS.map(item => (
                <div key={item.year} className="grid gap-4 items-start" style={{ gridTemplateColumns: "88px 1fr" }}>
                  <span className="text-right pr-3 pt-0.5 text-xs" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>{item.year}</span>
                  <div className="pl-4 relative">
                    <div className="absolute w-3 h-3 rounded-full border-2" style={{ left: -6, top: 7, background: item.color, borderColor: "#faf6ee" }} />
                    <p style={{ fontFamily: "'Lilita One', cursive", fontSize: "0.95rem", color: "#2b1e12" }}>{item.role}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#5a4030" }}>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <a href="#" style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem", color: "#e8836a" }}
              className="hover:opacity-75 transition-opacity">↓ Télécharger le CV complet (PDF)</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Projects Tab ──────────────────────────────────────────────────────────────

function ProjetsTab({ onSelectProject }: { onSelectProject: (id: number) => void }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="relative pt-4 mb-8 inline-block">
        <TapeStrip color="rgba(240,220,150,0.82)" width={80} rotate={-2} />
        <div className="paper-card-yellow px-5 py-3 -rotate-1">
          <p style={{ fontFamily: "'Lilita One', cursive", fontSize: "1rem", color: "#5a3e10" }}>
            4 projets — cliquer pour la fiche complète
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        {PROJECTS.map(proj => (
          <div key={proj.id} className={`relative pt-5 cursor-pointer group ${proj.rotation}`}
            onClick={() => onSelectProject(proj.id)}>
            <TapeStrip color={proj.tapeColor} width={72} rotate={-3} />
            <div className="paper-card overflow-hidden transition-all duration-200 group-hover:-translate-y-1.5"
              style={{ boxShadow: "2px 2px 0 rgba(0,0,0,0.06), 3px 5px 12px rgba(0,0,0,0.12)" }}>
              <div className="relative overflow-hidden">
                <img src={proj.img} alt={proj.title}
                  className="w-full h-44 object-cover transition-all duration-400 group-hover:scale-105"
                  style={{ filter: "grayscale(35%) sepia(8%)" }}
                  onMouseEnter={e => { (e.target as HTMLImageElement).style.filter = "grayscale(0%)"; }}
                  onMouseLeave={e => { (e.target as HTMLImageElement).style.filter = "grayscale(35%) sepia(8%)"; }}
                />
                <div className="absolute top-2 right-2 w-12 h-4 opacity-75 rotate-6 rounded-sm"
                  style={{ background: proj.tapeColor }} />
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#faf6ee] to-transparent" />
              </div>
              <div className="p-4 pt-2">
                <h3 className="title-solid leading-tight mb-0.5" style={{ fontSize: "1.6rem" }}>{proj.title}</h3>
                <p className="text-xs italic mb-1" style={{ color: "#8b6030" }}>{proj.type}</p>
                <p className="text-sm mb-3 line-clamp-2" style={{ color: "#444" }}>{proj.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {proj.tags.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-sm"
                      style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", color: "#2b1e12" }}>{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>{proj.year}</span>
                  <span className="text-sm group-hover:translate-x-1 transition-transform inline-block"
                    style={{ fontFamily: "'Caveat', cursive", color: "#e8836a" }}>lire la fiche →</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Contact Tab ───────────────────────────────────────────────────────────────

function ContactTab() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  return (
    <div className="max-w-3xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 items-start">
      <div className="space-y-6">
        <div className="relative pt-4">
          <TapeStrip color="rgba(160,200,175,0.82)" width={72} rotate={-3} />
          <div className="paper-card-green p-5 -rotate-1">
            <h2 className="title-outlined-green mb-3" style={{ fontSize: "1.8rem" }}>Parlons-nous !</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#3a5a30" }}>Je suis ouverte aux collaborations, missions freelance et aventures créatives.</p>
            <div className="space-y-2.5 text-sm">
              {[
                { icon: "✉", label: "julie.manceau@atelier-ludo.fr" },
                { icon: "↗", label: "linkedin.com/in/juliemanceau" },
                { icon: "◎", label: "@julie.gd · itch.io" },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-2">
                  <span style={{ color: "#e8836a", fontWeight: "bold" }}>{c.icon}</span>
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem", color: "#2b1e12" }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative pt-4">
          <TapeStrip color="rgba(240,220,150,0.82)" width={52} rotate={4} left={20} centerX={false} />
          <div className="paper-card-yellow p-4 rotate-1">
            <p style={{ fontFamily: "'Lilita One', cursive", fontSize: "0.9rem", color: "#5a3e10" }}>Disponible pour nouveaux projets</p>
            <p className="text-xs mt-1" style={{ color: "#7a5a30" }}>Réponse sous 48 h en général !</p>
          </div>
        </div>
      </div>

      <div className="relative pt-4">
        <TapeStrip color="rgba(240,180,160,0.82)" width={88} rotate={-2} />
        <div className="paper-card p-6 rotate-[0.6deg]">
          {sent ? (
            <div className="text-center py-10">
              <div className="flex justify-center gap-2 mb-3">
                <StickerStar4 size={36} color="#f0c840" />
                <StickerSparkle size={28} color="#e8836a" />
              </div>
              <h2 className="title-outlined-coral mb-2" style={{ fontSize: "2rem" }}>Message envoyé !</h2>
              <p className="text-sm" style={{ color: "#5a4030" }}>Je vous répondrai sous 48 h. Promis ✦</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }}
                className="mt-5 text-sm hover:opacity-75 transition-opacity"
                style={{ fontFamily: "'Caveat', cursive", color: "#e8836a" }}>
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h2 className="title-solid mb-5" style={{ fontSize: "1.8rem" }}>Laissez un mot ✎</h2>
              <div className="space-y-5">
                {[
                  { key: "name", label: "Votre nom", placeholder: "Marie Dupont", type: "text" },
                  { key: "email", label: "Votre email", placeholder: "marie@studio.com", type: "email" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs mb-1" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>{f.label}</label>
                    <input type={f.type} value={form[f.key as keyof typeof form]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs mb-1" style={{ fontFamily: "'Caveat', cursive", color: "#8b6030" }}>Votre message</label>
                  <textarea rows={5} value={form.msg}
                    onChange={e => setForm({ ...form, msg: e.target.value })}
                    placeholder="Bonjour Julie, j'ai un projet qui pourrait vous intéresser..." />
                </div>
                <button
                  onClick={() => { if (form.name && form.email && form.msg) setSent(true); }}
                  className="w-full py-2.5 rounded-sm transition-opacity hover:opacity-85"
                  style={{ background: "#2b1e12", color: "#faf6ee", fontFamily: "'Lilita One', cursive", fontSize: "1rem" }}>
                  Envoyer →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

const TAB_CONFIG = [
  { key: "profil"  as Tab, label: "Profil & CV", Icon: IconBadge,      color: "#f2b8a8", textColor: "#5a2810" },
  { key: "projets" as Tab, label: "Projets",     Icon: IconController,  color: "#f0d888", textColor: "#5a3e10" },
  { key: "contact" as Tab, label: "Contact",     Icon: IconEnvelope,    color: "#a8c8a4", textColor: "#2a4a28" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("profil");
  const [projectDetail, setProjectDetail] = useState<number | null>(null);

  return (
    <div className="desk-bg min-h-screen flex items-start justify-center px-2 py-6 md:px-6 md:py-10 relative overflow-x-hidden">

      {/* ── Desk stickers ── */}
      <div className="sticker fixed" style={{ top: 40, left: 16, transform: "rotate(-15deg)" }}><StickerStar4 size={42} color="#f0c840" /></div>
      <div className="sticker fixed" style={{ top: 110, left: 22, transform: "rotate(8deg)" }}><StickerFlower size={36} color="#e8836a" /></div>
      <div className="sticker fixed" style={{ top: 185, left: 10, transform: "rotate(-5deg)" }}><StickerSquiggle w={50} color="rgba(160,130,90,0.5)" /></div>
      <div className="sticker fixed" style={{ top: 250, left: 18, transform: "rotate(12deg)" }}><StickerHeart size={28} color="#e8836a" /></div>
      <div className="sticker fixed" style={{ top: 330, left: 8, transform: "rotate(-8deg)" }}><StickerDiamond size={20} color="#9bbce0" /></div>
      <div className="sticker fixed" style={{ top: 55, right: 18, transform: "rotate(18deg)" }}><StickerBurst size={38} color="#88b87a" /></div>
      <div className="sticker fixed" style={{ top: 130, right: 12, transform: "rotate(-12deg)" }}><StickerSparkle size={30} color="#f0c840" /></div>
      <div className="sticker fixed" style={{ top: 205, right: 20, transform: "rotate(6deg)" }}><StickerStar3 size={22} color="#e8836a" /></div>
      <div className="sticker fixed" style={{ top: 280, right: 14, transform: "rotate(-6deg)" }}><StickerCircle size={18} color="#c8a87a" /></div>
      <div className="sticker fixed" style={{ bottom: 100, left: 14, transform: "rotate(10deg)" }}><StickerBurst size={34} color="#f0c840" /></div>
      <div className="sticker fixed" style={{ bottom: 160, right: 10, transform: "rotate(-14deg)" }}><StickerStar4 size={32} color="#e8836a" /></div>
      <div className="sticker fixed" style={{ bottom: 220, right: 18, transform: "rotate(5deg)" }}><StickerFlower size={28} color="#88b87a" /></div>

      {/* ── Notebook ── */}
      <div className="relative z-10 w-full max-w-4xl">

        {/* Notebook cover header */}
        <div className="relative flex items-center gap-0 mb-0">
          {/* Spiral left edge */}
          <div className="flex-shrink-0 z-20" style={{ background: "#c8a06a", borderRadius: "8px 0 0 0", border: "3px solid #8b7050", borderRight: "none", minHeight: 70, display: "flex", alignItems: "center", padding: "0 4px" }}>
            <div className="flex flex-col gap-1.5">
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 20, height: 12, border: "2.5px solid #7a5a30", borderRadius: "50%", background: "linear-gradient(135deg,#d4b880,#b89058)" }} />
              ))}
            </div>
          </div>

          {/* Title band */}
          <div className="flex-1 relative px-5 py-4" style={{ background: "#2b1e12", borderRadius: "0 8px 0 0" }}>
            <div className="relative inline-block">
              <TapeStrip color="rgba(240,220,150,0.75)" width={100} rotate={-2} top={-8} centerX={false} left={0} />
              <h1 className="title-outlined-yellow" style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)", lineHeight: 1.1 }}>
                Mon carnet de bord
              </h1>
            </div>
            <p className="mt-1 italic" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#c8a06a" }}>
              Le portfolio de Julie Manceau — Game Designer ✦
            </p>
            {/* Small stickers on the cover */}
            <div className="absolute top-2 right-16" style={{ transform: "rotate(15deg)" }}><StickerSparkle size={20} color="#f0c840" /></div>
            <div className="absolute bottom-2 right-8" style={{ transform: "rotate(-8deg)" }}><StickerStar3 size={16} color="#e8836a" /></div>
          </div>
        </div>

        {/* Notebook body: spiral + content + tabs */}
        <div className="relative flex" style={{ minHeight: "72vh" }}>
          {/* Spiral binding */}
          <div className="flex-shrink-0 z-20" style={{ background: "#d4c4a0", border: "3px solid #8b7050", borderTop: "none", borderRight: "none", borderRadius: "0 0 0 8px", width: 34 }}>
            <SpiralBinding rings={16} />
          </div>

          {/* Main paper content */}
          <div className="flex-1 notebook-paper overflow-auto relative" style={{ maxHeight: "calc(100vh - 180px)", borderLeft: "none" }}>
            {tab === "profil"  && <ProfileTab />}
            {tab === "projets" && projectDetail === null && <ProjetsTab onSelectProject={id => setProjectDetail(id)} />}
            {tab === "projets" && projectDetail !== null && <ProjectDetail proj={PROJECTS[projectDetail]} onBack={() => setProjectDetail(null)} />}
            {tab === "contact" && <ContactTab />}

            {/* Page corner stickers inside notebook */}
            <div className="absolute bottom-6 right-6 opacity-60" style={{ transform: "rotate(12deg)" }}>
              <StickerSparkle size={22} color="#c8a06a" />
            </div>
            <div className="absolute bottom-10 right-14 opacity-50" style={{ transform: "rotate(-8deg)" }}>
              <StickerStar3 size={16} color="#e8836a" />
            </div>
          </div>

          {/* ── Intercalaire tabs (right edge) ── */}
          <div className="flex-shrink-0 flex flex-col justify-center gap-3 pl-1 pr-0 py-6" style={{ background: "#c8b898", borderLeft: "none", borderTop: "none", borderRadius: "0 0 8px 0", border: "3px solid #8b7050", borderLeft: "none" }}>
            {TAB_CONFIG.map(({ key, label, Icon, color, textColor }) => (
              <button
                key={key}
                onClick={() => { setTab(key); if (key !== "projets") setProjectDetail(null); }}
                className={`interc-tab ${tab === key ? "active" : ""}`}
                style={{
                  background: tab === key ? color : `${color}b0`,
                  color: textColor,
                  borderLeft: `3px solid ${color}`,
                }}
              >
                <Icon size={15} color={textColor} />
                <span style={{ writingMode: "horizontal-tb" }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Notebook bottom edge */}
        <div style={{ height: 10, background: "#c8b898", border: "3px solid #8b7050", borderTop: "none", borderRadius: "0 0 8px 8px" }} />
      </div>

      {/* Footer */}
      <div className="fixed bottom-2 left-0 right-0 text-center z-0">
        <p style={{ fontFamily: "'Caveat', cursive", fontSize: "0.75rem", color: "rgba(80,55,25,0.5)" }}>
          © 2024 Julie Manceau — fait avec ✦ et beaucoup de café
        </p>
      </div>
    </div>
  );
}
