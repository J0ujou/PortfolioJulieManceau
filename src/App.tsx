import { useState } from "react";
import img4749 from "@/imports/IMG_4749.jpeg";
import img4751 from "@/imports/IMG_4751.jpeg";

type Tab = "profil" | "projets" | "contact";

// ── SVG Decorative stickers (grass layer) ────────────────────────────────────

function StickerStar4({ size = 48, color = "#f5c800" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill={color}>
      <path d="M24 2L27 20L44 16L30 26L42 40L24 32L6 40L18 26L4 16L21 20Z" />
    </svg>
  );
}

function StickerSparkle({ size = 36, color = "#f5c800" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill={color}>
      <path d="M18 0C18 0 19.5 12 24 18C19.5 24 18 36 18 36C18 36 16.5 24 12 18C16.5 12 18 0 18 0Z" />
      <path d="M0 18C0 18 12 16.5 18 12C24 16.5 36 18 36 18C36 18 24 19.5 18 24C12 19.5 0 18 0 18Z" />
    </svg>
  );
}

function StickerFlower({ size = 42, color = "#e05a3a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 42" fill={color}>
      <ellipse cx="21" cy="10" rx="5" ry="9" />
      <ellipse cx="21" cy="32" rx="5" ry="9" />
      <ellipse cx="10" cy="21" rx="9" ry="5" />
      <ellipse cx="32" cy="21" rx="9" ry="5" />
      <ellipse cx="13" cy="13" rx="5" ry="9" transform="rotate(-45 13 13)" />
      <ellipse cx="29" cy="29" rx="5" ry="9" transform="rotate(-45 29 29)" />
      <ellipse cx="29" cy="13" rx="5" ry="9" transform="rotate(45 29 13)" />
      <ellipse cx="13" cy="29" rx="5" ry="9" transform="rotate(45 13 29)" />
      <circle cx="21" cy="21" r="7" fill="#fff" />
      <circle cx="21" cy="21" r="4" fill={color} />
    </svg>
  );
}

function StickerSquiggle({ size = 60, color = "#f8f2dc" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 0.4} viewBox="0 0 60 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
      <path d="M4 12 C8 4, 14 4, 18 12 C22 20, 28 20, 32 12 C36 4, 42 4, 46 12 C50 20, 56 20, 60 12" />
    </svg>
  );
}

function StickerBurst({ size = 44, color = "#7dc05a" }: { size?: number; color?: string }) {
  const pts = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const r = i % 2 === 0 ? 20 : 12;
    return `${22 + r * Math.cos(a)},${22 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill={color}>
      <polygon points={pts} />
    </svg>
  );
}

function StickerExclaim({ size = 32, color = "#f5c800" }: { size?: number; color?: string }) {
  return (
    <svg width={size * 0.55} height={size} viewBox="0 0 18 32" fill={color}>
      <rect x="5" y="0" width="8" height="20" rx="4" />
      <rect x="5" y="25" width="8" height="7" rx="3.5" />
    </svg>
  );
}

// ── SVG Nav icons ─────────────────────────────────────────────────────────────

function IconBadge({ size = 20, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="9" cy="12" r="3" />
      <line x1="14" y1="10" x2="20" y2="10" />
      <line x1="14" y1="13" x2="18" y2="13" />
    </svg>
  );
}

function IconController({ size = 20, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 12C6 8 9 6 12 6C15 6 18 8 18 12C18 16 16 18 12 18C8 18 6 16 6 12Z" />
      <line x1="10" y1="12" x2="14" y2="12" />
      <line x1="12" y1="10" x2="12" y2="14" />
      <circle cx="16" cy="11" r="1" fill={color} stroke="none" />
      <circle cx="15" cy="13" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function IconEnvelope({ size = 20, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polyline points="2,5 12,13 22,5" />
    </svg>
  );
}

// ── SVG Hobby icons ───────────────────────────────────────────────────────────

function IconDice({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="22" height="22" rx="4" />
      <circle cx="9" cy="9" r="1.5" fill={color} stroke="none" />
      <circle cx="19" cy="9" r="1.5" fill={color} stroke="none" />
      <circle cx="9" cy="19" r="1.5" fill={color} stroke="none" />
      <circle cx="19" cy="19" r="1.5" fill={color} stroke="none" />
      <circle cx="14" cy="14" r="1.5" fill={color} stroke="none" />
    </svg>
  );
}

function IconQuill({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4C18 4 9 10 7 24" />
      <path d="M22 4C22 4 16 8 14 14" />
      <path d="M7 24L5 26M7 24L10 22" />
      <path d="M14 14C12 16 9 20 7 24" />
    </svg>
  );
}

function IconLeaf({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 22C7 22 8 10 20 5C20 5 20 17 7 22Z" />
      <path d="M7 22L14 14" />
    </svg>
  );
}

function IconFilm({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="22" height="16" rx="2" />
      <line x1="3" y1="11" x2="25" y2="11" />
      <line x1="3" y1="17" x2="25" y2="17" />
      <line x1="8" y1="6" x2="8" y2="11" />
      <line x1="8" y1="17" x2="8" y2="22" />
      <line x1="20" y1="6" x2="20" y2="11" />
      <line x1="20" y1="17" x2="20" y2="22" />
    </svg>
  );
}

function IconNeedle({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4L8 24" />
      <path d="M18 4C18 4 22 4 22 8" />
      <path d="M12 16C10 17 8 22 8 24C10 24 14 21 15 19" />
    </svg>
  );
}

function IconMushroom({ size = 26, color = "#1a1a1a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 16C9 16 7 24 14 24C21 24 19 16 19 16" />
      <path d="M5 16C5 10 8 5 14 5C20 5 23 10 23 16H5Z" />
      <circle cx="10" cy="12" r="1.5" fill={color} stroke="none" />
      <circle cx="16" cy="10" r="1" fill={color} stroke="none" />
    </svg>
  );
}

// ── Primitives ─────────────────────────────────────────────────────────────────

function PushPin({ color = "#c0392b" }: { color?: string }) {
  return (
    <div
      className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-20"
      style={{
        background: `radial-gradient(circle at 35% 35%, color-mix(in srgb, ${color} 60%, white), ${color})`,
        boxShadow: "0 3px 7px rgba(0,0,0,0.5), inset 0 -2px 3px rgba(0,0,0,0.3)",
      }}
    />
  );
}

function Tape({ color = "#f5c800", rotate = "-rotate-2", width = "w-20" }: { color?: string; rotate?: string; width?: string }) {
  return (
    <div
      className={`absolute -top-2 left-1/2 -translate-x-1/2 ${width} h-5 opacity-75 ${rotate} z-10 rounded-[2px]`}
      style={{ backgroundColor: color }}
    />
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 0,
    title: "Ombres & Dés",
    type: "Jeu de rôle narratif · Print & Play",
    year: "2024",
    tagline: "Quand l'obscurité a sa propre grammaire.",
    desc: "Un jeu de rôle en papier où chaque choix du joueur modifie physiquement les tuiles du plateau. Inspiré des contes de fées sombres et de la mécanique des labyrinthes.",
    challenge: "Comment rendre tangible une conséquence narrative ? La réponse : des tuiles qui se retournent, se déchirent, disparaissent. Le joueur construit et détruit le monde en même temps.",
    result: "Prototypé en 3 mois. Testé avec 12 groupes. Présenté à Paris Est Ludique 2024 avec un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    rotation: "-rotate-1",
    pinColor: "#e05a3a",
    tapeColor: "#f5c800",
    labelColor: "#e05a3a",
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=700&h=380&fit=crop&auto=format",
    tools: ["Affinity Designer", "Notion GDD", "Playtesting itératif"],
  },
  {
    id: 1,
    title: "Tesselles",
    type: "Puzzle / Mobile · iOS & Android",
    year: "2023",
    tagline: "La géométrie islamique comme langage de jeu.",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Chaque niveau est une composition mathématique à reconstituer. Prototypé en 6 semaines lors d'une game jam.",
    challenge: "Rendre accessible une esthétique culturellement riche sans la vider de son sens. Trouver la bonne courbe de difficulté pour un public très large.",
    result: "4 000 téléchargements en 3 mois. Note de 4,7/5. Cité dans Touch Arcade comme « puzzle surprise de l'année ».",
    tags: ["Mobile", "Puzzle", "Solo", "Coloré"],
    rotation: "rotate-1",
    pinColor: "#2980b9",
    tapeColor: "#7dc05a",
    labelColor: "#2980b9",
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1611891487122-207579d67d98?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Figma", "User Testing"],
  },
  {
    id: 2,
    title: "La Chambre d'À Côté",
    type: "Walking Simulator · PC / Mac",
    year: "2023",
    tagline: "Chaque objet est une mémoire qui résiste.",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. L'espace change selon la façon dont vous interagissez avec lui.",
    challenge: "Traiter le deuil avec pudeur sans mélodrame. Le joueur ne doit jamais être forcé de ressentir — mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    rotation: "-rotate-2",
    pinColor: "#f5c800",
    tapeColor: "#f5c800",
    labelColor: "#e05a3a",
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1585504198199-20277593b94f?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Twine", "Field Recording"],
  },
  {
    id: 3,
    title: "Verdana Protocol",
    type: "Stratégie / Gestion · PC",
    year: "2022",
    tagline: "Dans l'effondrement, chaque décision a un prix humain.",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Système de morale dynamique où ressources et valeurs interagissent de façon organique.",
    challenge: "Concevoir un système de morale non-manichéen. Les « mauvaises » décisions devaient avoir une logique interne, pas juste une pénalité mécanique.",
    result: "Prototype en 3 mois, équipe de 4. Projet de fin d'études aux Gobelins — mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4", "Prototype"],
    rotation: "rotate-2",
    pinColor: "#7dc05a",
    tapeColor: "#7dc05a",
    labelColor: "#7dc05a",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1677188010559-0667a1ed33a0?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"],
  },
];

const HOBBIES = [
  { Icon: IconDice,    label: "Jeux de rôle",  note: "MJ depuis 8 ans · D&D, Blades in the Dark",     bg: "#f5c800", textColor: "#1a1a1a" },
  { Icon: IconQuill,   label: "Écriture",       note: "Nouvelles de fantasy, journaux, micro-fictions", bg: "#e05a3a", textColor: "#fff" },
  { Icon: IconLeaf,    label: "Botanique",      note: "Herbier, plantes rares, potager parisien",       bg: "#7dc05a", textColor: "#1a1a1a" },
  { Icon: IconFilm,    label: "Cinéma muet",    note: "Murnau, Lang, intertitres comme narration",      bg: "#2980b9", textColor: "#fff" },
  { Icon: IconNeedle,  label: "Broderie",       note: "Motifs géométriques inspirés de voyages",        bg: "#9b59b6", textColor: "#fff" },
  { Icon: IconMushroom,label: "Mycologie",      note: "Forêt, identification, cartographie",            bg: "#f39c12", textColor: "#1a1a1a" },
];

const CV_ITEMS = [
  { year: "2024 —", role: "Game Designer — Atelier Ludo",       note: "Systèmes de jeu, écriture narrative, prototypage.",  dot: "#e05a3a" },
  { year: "2022–24", role: "Game Designer Jr. — Studio Éclipse", note: "2 titres mobiles, rédaction GDD, tests utilisateurs.", dot: "#2980b9" },
  { year: "2021–22", role: "Stagiaire — Méridien Games",         note: "Balancing, création de niveaux, documentation.",      dot: "#7dc05a" },
  { year: "2019–22", role: "Formation — Gobelins, Paris",        note: "Création de jeux vidéo & interactifs — mention.",     dot: "#f5c800" },
];

// ── Project detail ─────────────────────────────────────────────────────────────

function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={onBack} className="mb-6 flex items-center gap-2 text-[#5a3e10] hover:text-[#e05a3a] transition-colors" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}>
        ← retour aux projets
      </button>

      <div className={`relative pt-6 mb-8 ${proj.rotation}`}>
        <PushPin color={proj.pinColor} />
        <div className="paper-card overflow-hidden">
          <div className="relative">
            <img src={proj.imgDetail} alt={proj.title} className="w-full h-56 object-cover grayscale-[15%]" />
            <div className="absolute top-4 right-4 px-3 py-1 rotate-2 rounded-sm" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", fontSize: "1rem", color: "#1a1a1a" }}>
              {proj.year}
            </div>
          </div>
          <div className="p-6 md:p-8">
            <h1 className="text-5xl md:text-6xl text-[#1a1a1a] leading-tight mb-1" style={{ fontFamily: "'Permanent Marker', cursive" }}>{proj.title}</h1>
            <p className="italic text-[#5a3e10] mb-1">{proj.type}</p>
            <p className="text-xl text-[#333] mb-6" style={{ fontFamily: "'Caveat', cursive" }}>« {proj.tagline} »</p>
            <hr className="border-dashed border-[#c9a870] mb-6" />
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-5 text-[0.9rem] text-[#2a2a2a] leading-relaxed">
                {[
                  { label: "Le projet", color: proj.labelColor, text: proj.desc },
                  { label: "Le défi de design", color: "#2980b9", text: proj.challenge },
                  { label: "Résultats", color: "#7dc05a", text: proj.result },
                ].map((s) => (
                  <div key={s.label}>
                    <span className="section-label text-white text-sm mb-2 inline-block" style={{ background: s.color, fontFamily: "'Permanent Marker', cursive", fontSize: "0.85rem" }}>{s.label}</span>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="relative p-4 rotate-1 paper-card-plain">
                  <Tape color={proj.tapeColor} />
                  <p className="text-xs mb-2 text-[#5a3e10]" style={{ fontFamily: "'Caveat', cursive" }}>Étiquettes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-sm text-[#1a1a1a] font-medium" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="relative p-4 -rotate-1 paper-card-plain">
                  <Tape color="#f5c800" rotate="rotate-3" />
                  <p className="text-xs mb-2 text-[#5a3e10]" style={{ fontFamily: "'Caveat', cursive" }}>Outils</p>
                  {proj.tools.map((t) => (
                    <div key={t} className="flex items-center gap-1.5 py-0.5">
                      <span className="text-[#e05a3a] text-xs">◆</span>
                      <span className="text-xs text-[#2a2a2a]">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative pt-5">
        <Tape color={proj.tapeColor} width="w-24" />
        <div className="paper-card-plain overflow-hidden rotate-1">
          <img src={proj.img} alt={`${proj.title} - process`} className="w-full h-48 object-cover grayscale-[20%]" />
          <p className="text-center py-3 text-sm text-[#5a3e10] italic" style={{ fontFamily: "'Caveat', cursive" }}>Photos du processus — {proj.year}</p>
        </div>
      </div>
    </div>
  );
}

// ── Profile Tab ───────────────────────────────────────────────────────────────

function ProfileTab() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">

      {/* Intro */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">
        <div className="flex flex-col items-center gap-6">
          <div className="relative pt-5">
            <PushPin color="#e05a3a" />
            <div className="polaroid -rotate-2 w-52">
              <img
                src="https://images.unsplash.com/photo-1581464668854-0da56c32393c?w=300&h=300&fit=crop&auto=format"
                alt="Julie Manceau"
                className="w-full h-44 object-cover grayscale sepia-[10%]"
                style={{ filter: "grayscale(80%) sepia(20%)" }}
              />
              <p className="text-center mt-1 text-[#5a3e10]" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem" }}>Julie · Paris 2024</p>
            </div>
            {/* Yellow border accent on polaroid */}
            <div className="absolute -bottom-1 -right-2 w-full h-full bg-transparent border-4 border-[#f5c800] -z-10 rotate-2" style={{ top: "1.25rem", left: "4px", right: "-8px" }} />
          </div>

          {/* Compétences */}
          <div className="relative w-52 pt-5">
            <Tape color="#7dc05a" rotate="-rotate-1" />
            <div className="paper-card-plain p-4 rotate-1">
              <p className="text-[#2a5a10] mb-2" style={{ fontFamily: "'Permanent Marker', cursive", fontSize: "1rem" }}>Compétences</p>
              {["Game Design Systems", "Narrative Design", "Prototypage rapide", "Unity · Twine · Figma", "Rédaction GDD", "Playtesting"].map((s) => (
                <div key={s} className="flex items-center gap-1.5 py-0.5">
                  <span className="text-[#e05a3a] text-xs font-bold">◆</span>
                  <span className="text-xs text-[#2a2a2a]">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main card */}
        <div className="relative pt-5">
          <PushPin color="#f5c800" />
          <div className="paper-card p-6 md:p-8 rotate-[0.4deg]">
            {/* Yellow name block like image 3 */}
            <div className="inline-block bg-[#f5c800] px-4 py-2 mb-3 -rotate-1 rounded-sm">
              <h1 className="text-4xl md:text-5xl text-[#1a1a1a] leading-tight" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                Julie Manceau
              </h1>
            </div>
            <p className="text-lg text-[#5a3e10] mb-2 italic" style={{ fontFamily: "'Caveat', cursive" }}>
              Game Designer · Paris, France
            </p>
            <div className="flex gap-2 mb-5 flex-wrap">
              {["disponible", "freelance ok", "remote ok"].map((b) => (
                <span key={b} className="text-xs px-2.5 py-1 rounded-sm text-white font-medium" style={{ background: "#7dc05a", fontFamily: "'Caveat', cursive", fontSize: "0.9rem" }}>{b}</span>
              ))}
            </div>
            <hr className="border-dashed border-[#d4b880] mb-4" />
            <div className="space-y-3 text-[0.88rem] text-[#2a2a2a] leading-relaxed">
              <p>Bonjour, je suis Julie — designer de jeux passionnée par les systèmes narratifs et les mécaniques qui font ressentir quelque chose. Je crois qu'un bon jeu, c'est d'abord une question posée au joueur.</p>
              <p>J'ai grandi entre les tables de jeu de rôle de mon père et les aventures textuelles sur l'ordinateur familial. Depuis, j'essaie de capturer cette magie dans chaque projet.</p>
              <p>Diplômée des Gobelins en 2022, je travaille aujourd'hui chez Atelier Ludo avec une petite équipe formidable.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Passions */}
      <div className="relative pt-5">
        <Tape color="#e05a3a" rotate="rotate-1" width="w-28" />
        <div className="paper-card-aged p-6 md:p-8 -rotate-[0.3deg]">
          <div className="flex items-end gap-3 mb-6">
            <h2 className="text-4xl text-[#1a1a1a]" style={{ fontFamily: "'Permanent Marker', cursive" }}>Mes passions</h2>
            <div className="mb-1"><StickerSparkle size={28} color="#f5c800" /></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {HOBBIES.map(({ Icon, label, note, bg, textColor }, i) => (
              <div
                key={label}
                className={`hobby-card p-4 rounded-sm ${i % 3 === 0 ? "-rotate-1" : i % 3 === 1 ? "rotate-1" : "-rotate-2"}`}
                style={{ background: bg }}
              >
                <div className="mb-2 opacity-85">
                  <Icon size={24} color={textColor === "#fff" ? "#ffffff" : "#1a1a1a"} />
                </div>
                <p className="font-bold mb-1" style={{ fontFamily: "'Permanent Marker', cursive", fontSize: "0.9rem", color: textColor }}>{label}</p>
                <p className="text-xs leading-relaxed" style={{ color: textColor, opacity: textColor === "#fff" ? 0.9 : 0.75 }}>{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CV */}
      <div className="relative pt-5">
        <Tape color="#f5c800" rotate="-rotate-1" width="w-20" />
        <div className="paper-card-plain p-6 md:p-8 rotate-[0.2deg]">
          <h2 className="text-4xl text-[#1a1a1a] mb-6" style={{ fontFamily: "'Permanent Marker', cursive" }}>Parcours</h2>
          <div className="relative">
            <div className="absolute left-[88px] top-0 bottom-0 border-l-2 border-dashed border-[#d4b880]" />
            <div className="space-y-5">
              {CV_ITEMS.map((item) => (
                <div key={item.year} className="grid grid-cols-[88px_1fr] gap-4 items-start">
                  <span className="text-right text-[#5a3e10] pr-3 pt-0.5" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.88rem" }}>{item.year}</span>
                  <div className="pl-4 relative">
                    <div className="absolute left-[-6px] top-[7px] w-3 h-3 rounded-full border-2 border-[#f8f2dc]" style={{ background: item.dot }} />
                    <p className="font-medium text-[#1a1a1a]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>{item.role}</p>
                    <p className="text-[0.8rem] text-[#555] mt-0.5">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <a href="#" className="text-[#e05a3a] hover:text-[#c04020] transition-colors" style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem" }}>
              ↓ Télécharger le CV complet (PDF)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Projects Tab ──────────────────────────────────────────────────────────────

function ProjetsTab({ onSelectProject }: { onSelectProject: (id: number) => void }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="relative pt-5 mb-8 inline-block">
        <PushPin color="#f5c800" />
        <div className="paper-yellow px-5 py-3 -rotate-1 rounded-sm">
          <p className="text-[#1a1a1a]" style={{ fontFamily: "'Permanent Marker', cursive", fontSize: "1.1rem" }}>
            4 projets — cliquer pour la fiche complète
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className={`relative pt-6 cursor-pointer group ${proj.rotation}`}
            onClick={() => onSelectProject(proj.id)}
          >
            <PushPin color={proj.pinColor} />
            <div className="paper-card overflow-hidden transition-all duration-200 group-hover:-translate-y-1.5 group-hover:shadow-2xl">
              <div className="relative overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-44 object-cover transition-all duration-400 group-hover:scale-105"
                  style={{ filter: "grayscale(40%) sepia(10%)" }}
                  onMouseEnter={(e) => { (e.target as HTMLImageElement).style.filter = "grayscale(0%) sepia(0%)"; }}
                  onMouseLeave={(e) => { (e.target as HTMLImageElement).style.filter = "grayscale(40%) sepia(10%)"; }}
                />
                <div className="absolute top-3 right-3 w-14 h-4 opacity-80 rotate-6 rounded-[2px]" style={{ background: proj.tapeColor }} />
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#f8f2dc] to-transparent" />
              </div>
              <div className="p-4 pt-2">
                {/* Yellow name block like image 3 */}
                <div className="inline-block px-2 py-0.5 mb-1 rounded-sm" style={{ background: proj.tapeColor }}>
                  <h3 className="text-2xl text-[#1a1a1a] leading-tight" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                    {proj.title}
                  </h3>
                </div>
                <p className="text-xs italic text-[#5a3e10] mb-1 mt-1">{proj.type}</p>
                <p className="text-sm text-[#444] mb-3 line-clamp-2">{proj.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {proj.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-sm text-[#1a1a1a] font-medium" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}>{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#5a3e10]" style={{ fontFamily: "'Caveat', cursive" }}>{proj.year}</span>
                  <span className="text-sm text-[#e05a3a] group-hover:translate-x-1 transition-transform inline-block" style={{ fontFamily: "'Caveat', cursive" }}>
                    lire la fiche →
                  </span>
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
    <div className="max-w-3xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 items-start">
      <div className="space-y-6">
        <div className="relative pt-5">
          <PushPin color="#7dc05a" />
          <div className="paper-card-plain p-5 -rotate-1" style={{ background: "#edf7e4" }}>
            <div className="inline-block bg-[#7dc05a] px-3 py-1 mb-3 rounded-sm">
              <h2 className="text-2xl text-white" style={{ fontFamily: "'Permanent Marker', cursive" }}>Parlons-nous !</h2>
            </div>
            <p className="text-sm text-[#2a5a10] leading-relaxed mb-4">Je suis ouverte aux collaborations, missions freelance et aventures créatives.</p>
            <div className="space-y-2.5 text-sm text-[#2a2a2a]">
              {[
                { icon: "✉", label: "julie.manceau@atelier-ludo.fr" },
                { icon: "↗", label: "linkedin.com/in/juliemanceau" },
                { icon: "◎", label: "@julie.gd · itch.io" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-2">
                  <span className="text-[#e05a3a] font-bold">{c.icon}</span>
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem" }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative pt-4">
          <Tape color="#f5c800" rotate="-rotate-2" width="w-16" />
          <div className="p-4 -rotate-1 rounded-sm paper-yellow">
            <p className="text-[#1a1a1a] font-medium" style={{ fontFamily: "'Permanent Marker', cursive", fontSize: "0.95rem" }}>
              Disponible pour nouveaux projets
            </p>
            <p className="text-xs text-[#333] mt-1">Réponse sous 48h en général !</p>
          </div>
        </div>
      </div>

      <div className="relative pt-5">
        <Tape color="#e05a3a" rotate="rotate-1" />
        <div className="paper-card p-6 rotate-[0.7deg]">
          {sent ? (
            <div className="text-center py-10">
              <div className="flex justify-center mb-3"><StickerBurst size={48} color="#f5c800" /></div>
              <p className="text-3xl text-[#1a1a1a] mb-2" style={{ fontFamily: "'Permanent Marker', cursive" }}>Message envoyé !</p>
              <p className="text-sm text-[#555]">Je vous répondrai sous 48 h. Promis ✦</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }} className="mt-5 text-sm text-[#e05a3a] hover:underline" style={{ fontFamily: "'Caveat', cursive" }}>
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl text-[#1a1a1a] mb-5" style={{ fontFamily: "'Permanent Marker', cursive" }}>Laissez un mot ✎</h2>
              <div className="space-y-5">
                {[
                  { key: "name", label: "Votre nom", placeholder: "Marie Dupont", type: "text" },
                  { key: "email", label: "Votre email", placeholder: "marie@studio.com", type: "email" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs text-[#5a3e10] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>{f.label}</label>
                    <input type={f.type} value={form[f.key as keyof typeof form]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs text-[#5a3e10] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>Votre message</label>
                  <textarea rows={5} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} placeholder="Bonjour Julie, j'ai un projet qui pourrait vous intéresser..." />
                </div>
                <button
                  onClick={() => { if (form.name && form.email && form.msg) setSent(true); }}
                  className="w-full py-2.5 text-[#f8f2dc] transition-colors duration-200 rounded-sm hover:opacity-90"
                  style={{ background: "#1a1a1a", fontFamily: "'Permanent Marker', cursive", fontSize: "1rem" }}
                >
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

export default function App() {
  const [tab, setTab] = useState<Tab>("profil");
  const [projectDetail, setProjectDetail] = useState<number | null>(null);

  const tabs: { key: Tab; label: string; Icon: React.FC<{ size?: number; color?: string }> }[] = [
    { key: "profil",  label: "Profil & CV", Icon: IconBadge },
    { key: "projets", label: "Projets",     Icon: IconController },
    { key: "contact", label: "Contact",     Icon: IconEnvelope },
  ];

  return (
    <div className="grass-bg min-h-screen relative overflow-x-hidden">

      {/* Decorative stickers on grass — fixed around the cork panel */}
      <div className="grass-sticker" style={{ top: 60, left: 12, transform: "rotate(-15deg)" }}>
        <StickerStar4 size={44} color="#f5c800" />
      </div>
      <div className="grass-sticker" style={{ top: 130, left: 20, transform: "rotate(8deg)" }}>
        <StickerExclaim size={28} color="#e05a3a" />
      </div>
      <div className="grass-sticker" style={{ top: 200, left: 8, transform: "rotate(-5deg)" }}>
        <StickerSquiggle size={54} color="rgba(255,255,255,0.55)" />
      </div>
      <div className="grass-sticker" style={{ top: 70, right: 14, transform: "rotate(20deg)" }}>
        <StickerFlower size={40} color="#e05a3a" />
      </div>
      <div className="grass-sticker" style={{ top: 160, right: 10, transform: "rotate(-10deg)" }}>
        <StickerSparkle size={32} color="#f5c800" />
      </div>
      <div className="grass-sticker" style={{ top: 230, right: 16, transform: "rotate(5deg)" }}>
        <StickerBurst size={36} color="#7dc05a" />
      </div>
      <div className="grass-sticker" style={{ bottom: 80, left: 12, transform: "rotate(12deg)" }}>
        <StickerBurst size={42} color="#f5c800" />
      </div>
      <div className="grass-sticker" style={{ bottom: 140, right: 10, transform: "rotate(-8deg)" }}>
        <StickerStar4 size={38} color="#e05a3a" />
      </div>

      {/* Main cork board */}
      <div className="relative z-10 mx-3 md:mx-8 mt-8 mb-8 cork-panel rounded-sm">
        {/* Board header */}
        <div className="px-5 md:px-8 pt-7 pb-0">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-0">
            {/* Title card pinned to board */}
            <div className="relative pt-5 inline-block">
              <PushPin color="#e05a3a" />
              <div className="paper-card-plain px-5 py-3 -rotate-1 rounded-sm">
                <div className="inline-block bg-[#f5c800] px-3 py-1 -rotate-1 rounded-sm mb-1">
                  <h1 className="text-3xl md:text-4xl text-[#1a1a1a] leading-tight" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                    Mon carnet de bord
                  </h1>
                </div>
                <p className="text-sm text-[#5a3e10] italic mt-1" style={{ fontFamily: "'Caveat', cursive" }}>
                  Le portfolio de Julie Manceau — Game Designer ✦
                </p>
              </div>
            </div>

            {/* Small decorative on header */}
            <div className="flex items-end gap-2 pb-2 pr-2">
              <div style={{ transform: "rotate(-10deg)" }}><StickerSparkle size={24} color="#f5c800" /></div>
              <div style={{ transform: "rotate(5deg)" }}><StickerStar4 size={28} color="#e05a3a" /></div>
            </div>
          </div>

          {/* Nav tabs */}
          <div className="flex items-end gap-1 mt-5">
            {tabs.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => { setTab(key); if (key !== "projets") setProjectDetail(null); }}
                className={`nav-tab ${tab === key ? "active" : ""}`}
              >
                <Icon size={17} color={tab === key ? "#1a1a1a" : "#5a3e10"} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content panel */}
        <div
          className="rounded-b-sm rounded-tr-sm overflow-auto"
          style={{
            background: "rgba(248, 242, 220, 0.94)",
            minHeight: "68vh",
            maxHeight: "calc(100vh - 220px)",
          }}
        >
          {tab === "profil" && <ProfileTab />}
          {tab === "projets" && projectDetail === null && <ProjetsTab onSelectProject={(id) => setProjectDetail(id)} />}
          {tab === "projets" && projectDetail !== null && <ProjectDetail proj={PROJECTS[projectDetail]} onBack={() => setProjectDetail(null)} />}
          {tab === "contact" && <ContactTab />}
        </div>
      </div>

      {/* Footer on grass */}
      <div className="relative z-10 text-center pb-4">
        <p className="text-xs text-white opacity-60" style={{ fontFamily: "'Caveat', cursive" }}>
          © 2024 Julie Manceau — fait avec ✦ et beaucoup de café
        </p>
      </div>
    </div>
  );
}

// silence unused import warning — images imported for potential future use
void img4749; void img4751;
