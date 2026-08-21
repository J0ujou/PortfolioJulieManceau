import { useState } from "react";

type Tab = "profil" | "projets" | "contact";

// ── SVG Icons (hand-drawn style) ──────────────────────────────────────────────

function IconDice({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="22" height="22" rx="4" />
      <circle cx="9" cy="9" r="1.4" fill={color} stroke="none" />
      <circle cx="19" cy="9" r="1.4" fill={color} stroke="none" />
      <circle cx="9" cy="19" r="1.4" fill={color} stroke="none" />
      <circle cx="19" cy="19" r="1.4" fill={color} stroke="none" />
      <circle cx="14" cy="14" r="1.4" fill={color} stroke="none" />
    </svg>
  );
}

function IconQuill({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4C18 4 9 10 7 24" />
      <path d="M22 4C22 4 16 8 14 14" />
      <path d="M7 24L5 26M7 24L10 22" />
      <path d="M14 14C12 16 9 20 7 24" />
    </svg>
  );
}

function IconLeaf({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 22C7 22 8 10 20 5C20 5 20 17 7 22Z" />
      <path d="M7 22L14 14" />
    </svg>
  );
}

function IconFilm({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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

function IconNeedle({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4L8 24" />
      <path d="M18 4C18 4 22 4 22 8" />
      <path d="M19 6C19 6 21.5 6 21.5 8.5" strokeWidth="1.2" />
      <path d="M12 16C10 17 8 22 8 24C10 24 14 21 15 19" />
    </svg>
  );
}

function IconMushroom({ size = 28, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 16C9 16 7 24 14 24C21 24 19 16 19 16" />
      <path d="M5 16C5 10 8 5 14 5C20 5 23 10 23 16H5Z" />
      <circle cx="10" cy="12" r="1.5" fill={color} stroke="none" />
      <circle cx="16" cy="10" r="1" fill={color} stroke="none" />
      <circle cx="19" cy="14" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function IconBadge({ size = 22, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="9" cy="12" r="3" />
      <line x1="14" y1="10" x2="20" y2="10" />
      <line x1="14" y1="13" x2="18" y2="13" />
    </svg>
  );
}

function IconController({ size = 22, color = "#2b1a0e" }: { size?: number; color?: string }) {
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

function IconEnvelope({ size = 22, color = "#2b1a0e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polyline points="2,5 12,13 22,5" />
    </svg>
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
    result: "Prototypé en 3 mois. Testé avec 12 groupes différents. Présenté à Paris Est Ludique 2024 avec un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    rotation: "-rotate-1",
    pin: "pin-red",
    tapeColor: "#f9c4c4",
    cardBg: "#fff9f0",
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
    pin: "pin-blue",
    tapeColor: "#b8d5f5",
    cardBg: "#f0f6ff",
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
    challenge: "Traiter le deuil avec pudeur sans tomber dans le mélodrame. Le joueur ne doit jamais être forcé de ressentir, mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    rotation: "-rotate-2",
    pin: "pin-yellow",
    tapeColor: "#fef3a0",
    cardBg: "#fffef0",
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
    result: "Prototype complet en 3 mois, équipe de 4. Projet de fin d'études aux Gobelins, mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4", "Prototype"],
    rotation: "rotate-2",
    pin: "pin-green",
    tapeColor: "#b8f0c8",
    cardBg: "#f0fff4",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1677188010559-0667a1ed33a0?w=700&h=380&fit=crop&auto=format",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"],
  },
];

const HOBBIES = [
  { Icon: IconDice,    label: "Jeux de rôle",   note: "MJ depuis 8 ans · D&D, Blades in the Dark, Ironsworn",  color: "#fde68a", rotate: "-rotate-1" },
  { Icon: IconQuill,   label: "Écriture",        note: "Nouvelles de fantasy, journaux de campagne, micro-fictions", color: "#fce7f3", rotate: "rotate-2" },
  { Icon: IconLeaf,    label: "Botanique",       note: "Herbier, plantes rares et potager urbain parisien",      color: "#d1fae5", rotate: "-rotate-2" },
  { Icon: IconFilm,    label: "Cinéma muet",     note: "Murnau, Lang, et les intertitres comme narration",       color: "#dbeafe", rotate: "rotate-1" },
  { Icon: IconNeedle,  label: "Broderie",        note: "Motifs géométriques inspirés de voyages",                color: "#ede9fe", rotate: "-rotate-1" },
  { Icon: IconMushroom,label: "Mycologie",       note: "Sorties en forêt, identification, cartographie",         color: "#ffedd5", rotate: "rotate-2" },
];

const CV_ITEMS = [
  { year: "2024 —", role: "Game Designer — Atelier Ludo",   note: "Systèmes de jeu, écriture narrative, prototypage.", dot: "#c0392b" },
  { year: "2022–24", role: "Game Designer Jr. — Studio Éclipse", note: "2 titres mobiles, rédaction GDD, tests utilisateurs.", dot: "#2980b9" },
  { year: "2021–22", role: "Stagiaire Design — Méridien Games", note: "Balancing, création de niveaux, documentation.", dot: "#27ae60" },
  { year: "2019–22", role: "Formation — Gobelins, Paris",   note: "Création de jeux vidéo & interactifs — mention.", dot: "#e0a020" },
];

// ── Primitives ─────────────────────────────────────────────────────────────────

function PushPin({ color }: { color: string }) {
  const map: Record<string, string> = {
    "pin-red":    "from-red-400 to-red-900",
    "pin-blue":   "from-blue-400 to-blue-900",
    "pin-yellow": "from-yellow-300 to-yellow-700",
    "pin-green":  "from-green-400 to-green-900",
  };
  return (
    <div
      className={`absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${map[color] ?? "from-red-400 to-red-900"} z-20`}
      style={{ boxShadow: "0 3px 6px rgba(0,0,0,0.55), inset 0 -2px 3px rgba(0,0,0,0.3)" }}
    />
  );
}

function Tape({ color = "#fef3b2", rotate = "-rotate-2", width = "w-20" }: { color?: string; rotate?: string; width?: string }) {
  return (
    <div
      className={`absolute -top-2 left-1/2 -translate-x-1/2 ${width} h-5 opacity-70 ${rotate} z-10 rounded-[2px]`}
      style={{ backgroundColor: color }}
    />
  );
}

// ── Project Detail ─────────────────────────────────────────────────────────────

function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-[#8b4513] hover:text-[#c0392b] transition-colors"
        style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}
      >
        ← retour aux projets
      </button>

      <div className={`relative pt-6 mb-8 ${proj.rotation}`}>
        <PushPin color={proj.pin} />
        <div className="paper-card overflow-hidden">
          <div className="relative">
            <img src={proj.imgDetail} alt={proj.title} className="w-full h-56 object-cover sepia-[15%]" />
            <div
              className="absolute top-4 right-4 px-3 py-1 rotate-2 rounded-[2px]"
              style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", fontSize: "1rem", color: "#2b1a0e" }}
            >
              {proj.year}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h1 className="text-5xl md:text-6xl text-[#2b1a0e] leading-tight mb-1" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              {proj.title}
            </h1>
            <p className="text-base italic text-[#8b4513] mb-1">{proj.type}</p>
            <p className="text-xl text-[#5c3d20] mb-6" style={{ fontFamily: "'Caveat', cursive" }}>« {proj.tagline} »</p>
            <hr className="border-dashed border-[#c9a870] mb-6" />

            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-5 text-[0.9rem] text-[#3d2010] leading-relaxed">
                {[
                  { label: "Le projet ✎", color: "#c0392b", text: proj.desc },
                  { label: "Le défi de design", color: "#2980b9", text: proj.challenge },
                  { label: "Résultats", color: "#27ae60", text: proj.result },
                ].map((s) => (
                  <div key={s.label}>
                    <h3 className="mb-1.5" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem", color: s.color }}>{s.label}</h3>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="relative p-4 rotate-1" style={{ background: proj.cardBg, boxShadow: "2px 2px 8px rgba(0,0,0,0.13)" }}>
                  <Tape color={proj.tapeColor} />
                  <p className="text-sm mb-2 text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive" }}>Étiquettes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-sm text-[#2b1a0e]" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="relative p-4 -rotate-1" style={{ background: "#fffde7", boxShadow: "2px 2px 8px rgba(0,0,0,0.13)" }}>
                  <Tape color="#fef3a0" rotate="rotate-3" />
                  <p className="text-sm mb-2 text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive" }}>Outils</p>
                  {proj.tools.map((t) => (
                    <div key={t} className="flex items-center gap-1.5 py-0.5">
                      <span className="text-[#c0392b] text-xs">◆</span>
                      <span className="text-xs text-[#4a2c10]">{t}</span>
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
          <img src={proj.img} alt={`${proj.title} - détail`} className="w-full h-48 object-cover sepia-[20%] grayscale-[10%]" />
          <p className="text-center py-3 text-sm text-[#8b4513] italic" style={{ fontFamily: "'Caveat', cursive" }}>
            Photos du processus — {proj.year}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Profile Tab ───────────────────────────────────────────────────────────────

function ProfileTab() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">

      {/* Photo + intro */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">

        <div className="flex flex-col items-center gap-6">
          <div className="relative pt-5">
            <PushPin color="pin-red" />
            <div className="polaroid -rotate-2 w-56">
              <img
                src="https://images.unsplash.com/photo-1581464668854-0da56c32393c?w=320&h=320&fit=crop&auto=format"
                alt="Julie Manceau"
                className="w-full h-48 object-cover grayscale-[20%] sepia-[15%]"
              />
              <p className="text-center mt-1 text-[#5c3d20]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem" }}>
                Julie · Paris 2024 ✦
              </p>
            </div>
          </div>

          <div className="relative w-52 pt-5">
            <Tape color="#fef3b2" rotate="rotate-1" />
            <div className="paper-card-plain p-4 rotate-1" style={{ background: "#fffde7" }}>
              <p className="text-[#9b6a10] mb-2" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>Compétences ✎</p>
              {["Game Design Systems", "Narrative Design", "Prototypage rapide", "Unity · Twine · Figma", "Rédaction GDD", "Playtesting"].map((s) => (
                <div key={s} className="flex items-center gap-1.5 py-0.5">
                  <span className="text-[#c0392b] text-xs">◆</span>
                  <span className="text-xs text-[#4a2c10]">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Intro card */}
        <div className="relative pt-5">
          <PushPin color="pin-blue" />
          <div className="paper-card p-6 md:p-8 rotate-[0.4deg]">
            <h1 className="text-5xl md:text-6xl text-[#2b1a0e] mb-1 leading-tight" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              Julie Manceau
            </h1>
            <p className="text-xl text-[#8b4513] mb-2 italic" style={{ fontFamily: "'Caveat', cursive" }}>
              Game Designer · Paris, France
            </p>
            <div className="flex gap-2 mb-4 flex-wrap">
              {["disponible", "freelance ok", "remote ok"].map((b) => (
                <span key={b} className="text-xs px-2.5 py-0.5 rounded-full text-white bg-[#27ae60]" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.85rem" }}>{b}</span>
              ))}
            </div>
            <hr className="border-dashed border-[#c9a870] mb-4" />
            <div className="space-y-3 text-[0.9rem] text-[#3d2010] leading-relaxed">
              <p>Bonjour, je suis Julie — designer de jeux passionnée par les systèmes narratifs et les mécaniques qui font ressentir quelque chose. Je crois qu'un bon jeu, c'est d'abord une question posée au joueur.</p>
              <p>J'ai grandi entre les tables de jeu de rôle de mon père et les aventures textuelles sur l'ordinateur familial. Depuis, j'essaie de capturer cette magie dans chaque projet.</p>
              <p>Diplômée des Gobelins en 2022, je travaille aujourd'hui chez Atelier Ludo avec une petite équipe formidable.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hobbies */}
      <div className="relative pt-5">
        <div className="absolute -top-2 left-10 w-24 h-5 opacity-60 -rotate-3 rounded-[2px]" style={{ background: "#f9c4c4" }} />
        <div className="paper-card-aged p-6 md:p-8 -rotate-[0.3deg]">
          <h2 className="text-4xl text-[#2b1a0e] mb-6" style={{ fontFamily: "'Permanent Marker', cursive" }}>
            Mes passions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {HOBBIES.map(({ Icon, label, note, color, rotate }) => (
              <div key={label} className={`relative pt-4 ${rotate}`}>
                <Tape color={color} rotate={rotate === "-rotate-1" ? "rotate-2" : "-rotate-2"} width="w-14" />
                <div className="p-4 rounded-sm" style={{ background: color, boxShadow: "2px 2px 8px rgba(0,0,0,0.1)" }}>
                  <div className="mb-2 opacity-80">
                    <Icon size={26} color="#2b1a0e" />
                  </div>
                  <p className="font-semibold text-[#2b1a0e] mb-1" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}>{label}</p>
                  <p className="text-xs text-[#4a2c10] leading-relaxed">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CV */}
      <div className="relative pt-5">
        <Tape color="#c8ddf5" rotate="rotate-1" width="w-24" />
        <div className="paper-card-plain p-6 md:p-8 rotate-[0.3deg]">
          <h2 className="text-4xl text-[#2b1a0e] mb-6" style={{ fontFamily: "'Permanent Marker', cursive" }}>Parcours</h2>
          <div className="relative">
            <div className="absolute left-[88px] top-0 bottom-0 w-px border-l border-dashed border-[#c9a870]" />
            <div className="space-y-5">
              {CV_ITEMS.map((item) => (
                <div key={item.year} className="grid grid-cols-[88px_1fr] gap-4 items-start">
                  <span className="text-right text-[#8b4513] pr-3 pt-0.5" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.9rem" }}>{item.year}</span>
                  <div className="pl-4 relative">
                    <div className="absolute left-[-5px] top-[7px] w-2.5 h-2.5 rounded-full" style={{ background: item.dot, boxShadow: "0 0 0 3px #f7eed8" }} />
                    <p className="font-medium text-[#2b1a0e]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>{item.role}</p>
                    <p className="text-[0.82rem] text-[#5c3d20] mt-0.5">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <a href="#" className="text-[#c0392b] hover:text-[#96281b] transition-colors" style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem" }}>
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
        <PushPin color="pin-yellow" />
        <div className="paper-card-plain px-5 py-3 -rotate-1" style={{ background: "#fffde7" }}>
          <p className="text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.2rem" }}>
            4 projets — cliquer pour la fiche complète ✦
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
            <PushPin color={proj.pin} />
            <div className="paper-card overflow-hidden transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-2xl">
              <div className="relative overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-44 object-cover sepia-[30%] grayscale-[20%] group-hover:sepia-[0%] group-hover:grayscale-[0%] transition-all duration-400 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 w-14 h-4 opacity-65 rotate-6 rounded-[2px]" style={{ background: proj.tapeColor }} />
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#f7eed8] to-transparent" />
              </div>
              <div className="p-4 pt-2">
                <h3 className="text-3xl text-[#2b1a0e] leading-tight mb-0.5" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                  {proj.title}
                </h3>
                <p className="text-xs italic text-[#8b4513] mb-1">{proj.type}</p>
                <p className="text-sm text-[#5c3d20] mb-3 line-clamp-2">{proj.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {proj.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-sm text-[#2b1a0e]" style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}>{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive" }}>{proj.year}</span>
                  <span className="text-sm text-[#c0392b] group-hover:translate-x-1 transition-transform inline-block" style={{ fontFamily: "'Caveat', cursive" }}>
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
          <PushPin color="pin-green" />
          <div className="paper-card-plain p-5 -rotate-1" style={{ background: "#f0fce8" }}>
            <h2 className="text-3xl text-[#1a5a12] mb-3" style={{ fontFamily: "'Permanent Marker', cursive" }}>Parlons-nous !</h2>
            <p className="text-sm text-[#3d5c2a] leading-relaxed mb-4">Je suis ouverte aux collaborations, missions freelance et aventures créatives en tout genre.</p>
            <div className="space-y-2.5 text-sm text-[#3d2010]">
              {[
                { icon: "✉", label: "julie.manceau@atelier-ludo.fr" },
                { icon: "↗", label: "linkedin.com/in/juliemanceau" },
                { icon: "◎", label: "@julie.gd · itch.io" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-2">
                  <span className="text-[#c0392b] font-bold">{c.icon}</span>
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: "1rem" }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative pt-4">
          <Tape color="#d1fae5" rotate="-rotate-2" width="w-16" />
          <div className="p-4 -rotate-1 rounded-sm" style={{ background: "#d1fae5", boxShadow: "2px 2px 8px rgba(0,0,0,0.1)" }}>
            <p className="text-[#065f46]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}>
              Disponible pour nouveaux projets
            </p>
            <p className="text-xs text-[#065f46] mt-1">Réponse sous 48h en général !</p>
          </div>
        </div>
      </div>

      <div className="relative pt-5">
        <Tape color="#f9c4c4" rotate="rotate-1" />
        <div className="paper-card p-6 rotate-[0.7deg]">
          {sent ? (
            <div className="text-center py-10">
              <p className="text-3xl text-[#2b1a0e] mb-2" style={{ fontFamily: "'Permanent Marker', cursive" }}>Message envoyé !</p>
              <p className="text-sm text-[#5c3d20]">Je vous répondrai sous 48 h. Promis ✦</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }} className="mt-5 text-sm text-[#c0392b] hover:underline" style={{ fontFamily: "'Caveat', cursive" }}>
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl text-[#2b1a0e] mb-5" style={{ fontFamily: "'Permanent Marker', cursive" }}>Laissez un mot ✎</h2>
              <div className="space-y-5">
                {[
                  { key: "name", label: "Votre nom", placeholder: "Marie Dupont", type: "text" },
                  { key: "email", label: "Votre email", placeholder: "marie@studio.com", type: "email" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>{f.label}</label>
                    <input type={f.type} value={form[f.key as keyof typeof form]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>Votre message</label>
                  <textarea rows={5} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} placeholder="Bonjour Julie, j'ai un projet qui pourrait vous intéresser..." />
                </div>
                <button
                  onClick={() => { if (form.name && form.email && form.msg) setSent(true); }}
                  className="w-full py-2.5 bg-[#2b1a0e] hover:bg-[#c0392b] text-[#f7eed8] transition-colors duration-200 rounded-sm"
                  style={{ fontFamily: "'Permanent Marker', cursive", fontSize: "1.05rem" }}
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
    <div className="cork-board min-h-screen">

      {/* Header */}
      <div className="relative px-4 md:px-8 pt-8 pb-0">
        <div className="absolute top-4 left-10 w-16 h-4 opacity-50 -rotate-6 rounded-[2px]" style={{ background: "#fef3b2" }} />
        <div className="absolute top-6 right-16 w-20 h-4 opacity-50 rotate-4 rounded-[2px]" style={{ background: "#f9c4c4" }} />

        <div className="relative inline-block mb-5 pt-5">
          <PushPin color="pin-red" />
          <div className="paper-card-plain px-5 py-3 -rotate-1" style={{ background: "#fdf5e4" }}>
            <h1 className="text-5xl md:text-6xl text-[#2b1a0e] leading-tight" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              Mon carnet de bord
            </h1>
            <p className="text-base text-[#8b4513] mt-1 italic" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>
              Le portfolio de Julie Manceau — Game Designer ✦
            </p>
          </div>
        </div>

        {/* Nav tabs with SVG icons */}
        <div className="flex items-end gap-1 mt-3">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => { setTab(key); if (key !== "projets") setProjectDetail(null); }}
              className={`nav-tab flex items-center gap-2 ${tab === key ? "active" : ""}`}
            >
              <Icon size={18} color={tab === key ? "#2b1a0e" : "#6b3d1a"} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content panel */}
      <div
        className="mx-3 md:mx-6 rounded-b-sm rounded-tr-sm overflow-auto"
        style={{
          background: "rgba(253, 245, 228, 0.93)",
          boxShadow: "3px 5px 24px rgba(0,0,0,0.22), 5px 8px 40px rgba(0,0,0,0.14)",
          minHeight: "72vh",
          maxHeight: "calc(100vh - 180px)",
        }}
      >
        {tab === "profil" && <ProfileTab />}
        {tab === "projets" && projectDetail === null && <ProjetsTab onSelectProject={(id) => { setProjectDetail(id); }} />}
        {tab === "projets" && projectDetail !== null && <ProjectDetail proj={PROJECTS[projectDetail]} onBack={() => setProjectDetail(null)} />}
        {tab === "contact" && <ContactTab />}
      </div>

      <div className="text-center py-3">
        <p className="text-xs text-[#7a5530] opacity-70" style={{ fontFamily: "'Caveat', cursive" }}>
          © 2024 Julie Manceau — fait avec ✦ et beaucoup de café
        </p>
      </div>
    </div>
  );
}
