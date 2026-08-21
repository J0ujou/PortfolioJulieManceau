import { useState } from "react";

type Tab = "profil" | "projets" | "contact";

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
    result: "Prototypé en 3 mois. Testé avec 12 groupes différents. Le jeu a été présenté à Paris Est Ludique 2024 et reçu un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    rotation: "-rotate-1",
    pin: "pin-red",
    pinColor: "#c0392b",
    tapeColor: "#f9c4c4",
    cardBg: "#fff9f0",
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=700&h=380&fit=crop&auto=format",
    sticker: "🎲",
    stickerRotate: "rotate-12",
    tools: ["Affinity Designer", "Notion GDD", "Playtesting itératif"],
  },
  {
    id: 1,
    title: "Tesselles",
    type: "Puzzle / Mobile · iOS & Android",
    year: "2023",
    tagline: "La géométrie islamique comme langage de jeu.",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Chaque niveau est une composition mathématique à reconstituer. Prototypé en 6 semaines lors d'une game jam, puis développé en 4 mois.",
    challenge: "Rendre accessible une esthétique culturellement riche sans la vider de son sens. Trouver la bonne courbe de difficulté pour un public très large.",
    result: "4 000 téléchargements en 3 mois. Note de 4,7/5 sur les stores. Cité dans Touch Arcade comme « puzzle surprise de l'année ».",
    tags: ["Mobile", "Puzzle", "Solo", "Coloré"],
    rotation: "rotate-1",
    pin: "pin-blue",
    pinColor: "#2980b9",
    tapeColor: "#b8d5f5",
    cardBg: "#f0f6ff",
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1611891487122-207579d67d98?w=700&h=380&fit=crop&auto=format",
    sticker: "✨",
    stickerRotate: "-rotate-6",
    tools: ["Unity", "Figma", "User Testing"],
  },
  {
    id: 2,
    title: "La Chambre d'À Côté",
    type: "Walking Simulator · PC / Mac",
    year: "2023",
    tagline: "Chaque objet est une mémoire qui résiste.",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. L'espace lui-même change selon comment vous interagissez — ou n'interagissez pas — avec lui.",
    challenge: "Traiter le deuil avec pudeur sans tomber dans le mélodrame. Le joueur ne doit jamais se sentir forcé de ressentir, mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Une pièce courte qui a généré des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    rotation: "-rotate-2",
    pin: "pin-yellow",
    pinColor: "#e0a020",
    tapeColor: "#fef3a0",
    cardBg: "#fffef0",
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1585504198199-20277593b94f?w=700&h=380&fit=crop&auto=format",
    sticker: "🕯️",
    stickerRotate: "rotate-3",
    tools: ["Unity", "Twine", "Field Recording"],
  },
  {
    id: 3,
    title: "Verdana Protocol",
    type: "Stratégie / Gestion · PC",
    year: "2022",
    tagline: "Dans l'effondrement, chaque décision a un prix humain.",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Un système de morale dynamique où les ressources et les valeurs des personnages interagissent de façon organique.",
    challenge: "Concevoir un système de morale qui ne soit pas manichéen. Les « mauvaises » décisions devaient avoir une logique interne, pas juste une pénalité mécanique.",
    result: "Prototype complet en 3 mois avec une équipe de 4. Présenté à notre promotion des Gobelins comme projet de fin d'études avec la mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4", "Prototype"],
    rotation: "rotate-2",
    pin: "pin-green",
    pinColor: "#27ae60",
    tapeColor: "#b8f0c8",
    cardBg: "#f0fff4",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    imgDetail: "https://images.unsplash.com/photo-1677188010559-0667a1ed33a0?w=700&h=380&fit=crop&auto=format",
    sticker: "⚙️",
    stickerRotate: "-rotate-12",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"],
  },
];

const HOBBIES = [
  { emoji: "🎲", label: "Jeux de rôle", note: "Maîtresse de jeu depuis 8 ans · D&D, Blades in the Dark, Ironsworn", color: "#fde68a", rotate: "-rotate-1" },
  { emoji: "✍️", label: "Écriture", note: "Nouvelles de fantasy, journaux de campagne, micro-fictions", color: "#fce7f3", rotate: "rotate-2" },
  { emoji: "🌿", label: "Botanique", note: "Herbier, plantes rares et potager urbain sur mon balcon parisien", color: "#d1fae5", rotate: "-rotate-2" },
  { emoji: "🎞️", label: "Cinéma muet", note: "Passionnée par Murnau, Lang, et les intertitres comme narration", color: "#dbeafe", rotate: "rotate-1" },
  { emoji: "🧵", label: "Broderie", note: "Motifs géométriques inspirés de mes voyages", color: "#ede9fe", rotate: "-rotate-1" },
  { emoji: "🍄", label: "Mycologie", note: "Sorties en forêt, identification, cartographie des spots secrets", color: "#ffedd5", rotate: "rotate-2" },
];

const CV_ITEMS = [
  { year: "2024–", role: "Game Designer — Atelier Ludo", note: "Conception de systèmes de jeu, écriture narrative, prototypage papier et numérique.", dot: "#c0392b" },
  { year: "2022–24", role: "Game Designer Jr. — Studio Éclipse", note: "Participation au développement de 2 titres mobiles, rédaction GDD, tests utilisateurs.", dot: "#2980b9" },
  { year: "2021–22", role: "Stagiaire Design — Méridien Games", note: "Balancing économique, création de niveaux, documentation technique.", dot: "#27ae60" },
  { year: "2019–22", role: "Formation — Gobelins, Paris", note: "Création de jeux vidéo & interactifs. Diplômée avec mention.", dot: "#e0a020" },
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

// ── Project Detail Page ────────────────────────────────────────────────────────

function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-[#8b4513] hover:text-[#c0392b] transition-colors"
        style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}
      >
        ← retour aux projets
      </button>

      {/* Hero card */}
      <div className={`relative pt-6 mb-8 ${proj.rotation}`}>
        <PushPin color={proj.pin} />
        <div className="paper-card overflow-hidden">
          {/* Image banner */}
          <div className="relative">
            <img
              src={proj.imgDetail}
              alt={proj.title}
              className="w-full h-56 object-cover sepia-[15%]"
            />
            {/* Year badge */}
            <div
              className="absolute top-4 right-4 px-3 py-1 rotate-2"
              style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive", fontSize: "1rem", color: "#2b1a0e", borderRadius: "2px" }}
            >
              {proj.year}
            </div>
            {/* Sticker */}
            <div
              className={`sticker absolute bottom-3 left-4 text-4xl ${proj.stickerRotate}`}
              style={{ filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.3))" }}
            >
              {proj.sticker}
            </div>
          </div>

          <div className="p-6 md:p-8">
            {/* Title */}
            <h1
              className="text-5xl md:text-6xl text-[#2b1a0e] leading-tight mb-1"
              style={{ fontFamily: "'Permanent Marker', cursive" }}
            >
              {proj.title}
            </h1>
            <p className="text-base italic text-[#8b4513] mb-1">{proj.type}</p>
            <p
              className="text-xl text-[#5c3d20] mb-6"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              « {proj.tagline} »
            </p>

            <hr className="border-dashed border-[#c9a870] mb-6" />

            <div className="grid md:grid-cols-3 gap-6">
              {/* Description */}
              <div className="md:col-span-2 space-y-4 text-[0.9rem] text-[#3d2010] leading-relaxed">
                <div>
                  <h3
                    className="text-xl text-[#c0392b] mb-2"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem" }}
                  >
                    Le projet ✎
                  </h3>
                  <p>{proj.desc}</p>
                </div>
                <div>
                  <h3
                    className="text-xl text-[#2980b9] mb-2"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem" }}
                  >
                    Le défi de design ⚡
                  </h3>
                  <p>{proj.challenge}</p>
                </div>
                <div>
                  <h3
                    className="text-xl text-[#27ae60] mb-2"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "1.3rem" }}
                  >
                    Résultats ✓
                  </h3>
                  <p>{proj.result}</p>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Tags post-it */}
                <div
                  className="relative p-4 rotate-1"
                  style={{ background: proj.cardBg, boxShadow: "2px 2px 8px rgba(0,0,0,0.15)" }}
                >
                  <Tape color={proj.tapeColor} />
                  <p
                    className="text-sm font-semibold mb-2 text-[#8b4513]"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem" }}
                  >
                    Étiquettes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-sm text-[#2b1a0e]"
                        style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tools post-it */}
                <div
                  className="relative p-4 -rotate-1"
                  style={{ background: "#fffde7", boxShadow: "2px 2px 8px rgba(0,0,0,0.15)" }}
                >
                  <Tape color="#fef3a0" rotate="rotate-3" />
                  <p
                    className="text-sm font-semibold mb-2 text-[#8b4513]"
                    style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem" }}
                  >
                    Outils utilisés
                  </p>
                  {proj.tools.map((tool) => (
                    <div key={tool} className="flex items-center gap-1.5 py-0.5">
                      <span className="text-[#c0392b] text-xs">◆</span>
                      <span className="text-xs text-[#4a2c10]">{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second image */}
      <div className="relative pt-5">
        <Tape color={proj.tapeColor} width="w-24" />
        <div className="paper-card-plain overflow-hidden rotate-1">
          <img
            src={proj.img}
            alt={`${proj.title} - détail`}
            className="w-full h-48 object-cover sepia-[20%] grayscale-[10%]"
          />
          <p
            className="text-center py-3 text-sm text-[#8b4513] italic"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Photos du processus de création — {proj.year}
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

      {/* Top grid: photo + intro */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-start">

        {/* Photo + skills col */}
        <div className="flex flex-col items-center gap-6">
          <div className="relative pt-5">
            <PushPin color="pin-red" />
            {/* Sticker on polaroid */}
            <div className="sticker absolute -right-4 -top-1 text-3xl rotate-12 z-20" style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.3))" }}>⭐</div>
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

          {/* Skills note */}
          <div className="relative w-52 pt-5">
            <Tape color="#fef3b2" rotate="rotate-1" />
            <div className="paper-card-plain p-4 rotate-1" style={{ background: "#fffde7" }}>
              <p className="text-[#9b6a10] mb-2" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>
                Compétences ✎
              </p>
              {["Game Design Systems", "Narrative Design", "Prototypage rapide", "Unity · Twine · Figma", "Rédaction GDD", "Playtesting"].map((s) => (
                <div key={s} className="flex items-center gap-1.5 py-0.5">
                  <span className="text-[#c0392b] text-xs">◆</span>
                  <span className="text-xs text-[#4a2c10]">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main intro letter */}
        <div className="relative pt-5">
          <PushPin color="pin-blue" />
          <div className="sticker absolute -right-2 -top-3 text-4xl -rotate-12 z-20" style={{ filter: "drop-shadow(1px 2px 4px rgba(0,0,0,0.25))" }}>🎮</div>
          <div className="paper-card p-6 md:p-8 rotate-[0.4deg]">
            <h1
              className="text-5xl md:text-6xl text-[#2b1a0e] mb-1 leading-tight"
              style={{ fontFamily: "'Permanent Marker', cursive" }}
            >
              Julie Manceau
            </h1>
            <p className="text-xl text-[#8b4513] mb-1 italic" style={{ fontFamily: "'Caveat', cursive" }}>
              Game Designer · Paris, France
            </p>
            <div className="flex gap-2 mb-4 flex-wrap">
              {["disponible", "freelance ok", "remote ok"].map((b) => (
                <span key={b} className="text-xs px-2.5 py-0.5 rounded-full text-white bg-[#27ae60]" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.85rem" }}>
                  {b}
                </span>
              ))}
            </div>
            <hr className="border-dashed border-[#c9a870] mb-5" />
            <div className="space-y-3 text-[0.9rem] text-[#3d2010] leading-relaxed">
              <p>Bonjour, je suis Julie — designer de jeux passionnée par les systèmes narratifs et les mécaniques qui font ressentir quelque chose. Je crois qu'un bon jeu, c'est d'abord une question posée au joueur.</p>
              <p>J'ai grandi entre les tables de jeu de rôle de mon père et les aventures textuelles sur l'ordinateur familial. Depuis, j'essaie de capturer cette magie dans chaque projet — prototype papier ou expérience numérique.</p>
              <p>Diplômée des Gobelins en 2022, je travaille aujourd'hui chez Atelier Ludo avec une petite équipe formidable.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hobbies section */}
      <div className="relative pt-5">
        <div className="absolute -top-2 left-10 w-24 h-5 opacity-65 rotate-[-3deg] rounded-[2px]" style={{ background: "#f9c4c4" }} />
        <div className="paper-card-aged p-6 md:p-8 -rotate-[0.3deg]">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-4xl text-[#2b1a0e]" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              Mes passions
            </h2>
            <span className="text-3xl sticker rotate-6" style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.2))" }}>🌟</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {HOBBIES.map((h) => (
              <div key={h.label} className={`relative pt-4 ${h.rotate}`}>
                <Tape color={h.color} rotate={h.rotate === "-rotate-1" ? "rotate-2" : "-rotate-2"} width="w-14" />
                <div
                  className="p-4 rounded-sm"
                  style={{ background: h.color, boxShadow: "2px 2px 8px rgba(0,0,0,0.12)" }}
                >
                  <div className="text-3xl mb-2">{h.emoji}</div>
                  <p className="font-semibold text-[#2b1a0e] mb-1" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}>
                    {h.label}
                  </p>
                  <p className="text-xs text-[#4a2c10] leading-relaxed">{h.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CV timeline */}
      <div className="relative pt-5">
        <Tape color="#c8ddf5" rotate="rotate-1" width="w-24" />
        <div className="paper-card-plain p-6 md:p-8 rotate-[0.3deg]">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-4xl text-[#2b1a0e]" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              Parcours
            </h2>
            <span className="text-2xl">↓</span>
          </div>
          <div className="relative">
            <div className="absolute left-[88px] top-0 bottom-0 w-px border-l border-dashed border-[#c9a870]" />
            <div className="space-y-5">
              {CV_ITEMS.map((item) => (
                <div key={item.year} className="grid grid-cols-[88px_1fr] gap-4 items-start">
                  <span className="text-right text-[#8b4513] pr-3 pt-0.5" style={{ fontFamily: "'Caveat', cursive", fontSize: "0.9rem" }}>
                    {item.year}
                  </span>
                  <div className="pl-4 relative">
                    <div className="absolute left-[-5px] top-[7px] w-2.5 h-2.5 rounded-full" style={{ background: item.dot, boxShadow: `0 0 0 3px #f7eed8` }} />
                    <p className="font-medium text-[#2b1a0e]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem" }}>
                      {item.role}
                    </p>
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

      {/* Header note */}
      <div className="relative pt-5 mb-8 inline-block">
        <PushPin color="pin-yellow" />
        <div className="paper-card-plain px-5 py-3 -rotate-1" style={{ background: "#fffde7" }}>
          <p className="text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.2rem" }}>
            4 projets — cliquer pour lire la fiche complète ✦
          </p>
        </div>
      </div>

      {/* Scattered stickers on the board */}
      <div className="relative">
        <div className="sticker absolute top-8 right-4 text-5xl rotate-12 z-10 pointer-events-none" style={{ filter: "drop-shadow(2px 3px 5px rgba(0,0,0,0.25))" }}>🌈</div>
        <div className="sticker absolute top-[55%] left-2 text-4xl -rotate-6 z-10 pointer-events-none" style={{ filter: "drop-shadow(2px 3px 5px rgba(0,0,0,0.25))" }}>💡</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className={`relative pt-6 cursor-pointer group ${proj.rotation}`}
            onClick={() => onSelectProject(proj.id)}
          >
            <PushPin color={proj.pin} />
            {/* Floating sticker */}
            <div
              className={`sticker absolute -top-2 -right-2 text-3xl ${proj.stickerRotate} z-10`}
              style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.3))" }}
            >
              {proj.sticker}
            </div>

            <div className="paper-card overflow-hidden transition-shadow duration-200 group-hover:shadow-2xl">
              {/* Photo */}
              <div className="relative overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-44 object-cover sepia-[30%] grayscale-[20%] group-hover:sepia-[0%] group-hover:grayscale-[0%] transition-all duration-400 group-hover:scale-105"
                />
                {/* Tape on photo */}
                <div
                  className="absolute top-3 right-3 w-14 h-4 opacity-65 rotate-6 rounded-[2px]"
                  style={{ background: proj.tapeColor }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#f7eed8] to-transparent" />
              </div>

              <div className="p-4 pt-2">
                <h3
                  className="text-3xl text-[#2b1a0e] leading-tight mb-0.5"
                  style={{ fontFamily: "'Permanent Marker', cursive" }}
                >
                  {proj.title}
                </h3>
                <p className="text-xs italic text-[#8b4513] mb-1">{proj.type}</p>
                <p className="text-sm text-[#5c3d20] mb-3 line-clamp-2">{proj.tagline}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-sm text-[#2b1a0e]"
                      style={{ background: proj.tapeColor, fontFamily: "'Caveat', cursive" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#8b4513]" style={{ fontFamily: "'Caveat', cursive" }}>{proj.year}</span>
                  <span
                    className="text-sm text-[#c0392b] group-hover:translate-x-1 transition-transform inline-block"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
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

      {/* Left: note + coords */}
      <div className="space-y-6">
        <div className="relative pt-5">
          <PushPin color="pin-green" />
          <div className="sticker absolute -right-3 -top-2 text-3xl rotate-12 z-20" style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.25))" }}>💌</div>
          <div className="paper-card-plain p-5 -rotate-1" style={{ background: "#f0fce8" }}>
            <h2 className="text-3xl text-[#1a5a12] mb-3" style={{ fontFamily: "'Permanent Marker', cursive" }}>
              Parlons-nous !
            </h2>
            <p className="text-sm text-[#3d5c2a] leading-relaxed mb-4">
              Je suis ouverte aux collaborations, missions freelance et aventures créatives. N'hésitez pas !
            </p>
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

        {/* Disponibilité sticker */}
        <div className="relative pt-4">
          <Tape color="#d1fae5" rotate="-rotate-2" width="w-16" />
          <div className="p-4 -rotate-1 rounded-sm" style={{ background: "#d1fae5", boxShadow: "2px 2px 8px rgba(0,0,0,0.12)" }}>
            <p className="text-[#065f46]" style={{ fontFamily: "'Caveat', cursive", fontSize: "1.1rem" }}>
              🟢 Disponible pour nouveaux projets
            </p>
            <p className="text-xs text-[#065f46] mt-1">Réponse sous 48h en général !</p>
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="relative pt-5">
        <Tape color="#f9c4c4" rotate="rotate-1" />
        <div className="paper-card p-6 rotate-[0.7deg]">
          {sent ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-3">🎉</div>
              <p className="text-3xl text-[#2b1a0e] mb-2" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                Message envoyé !
              </p>
              <p className="text-sm text-[#5c3d20]">Je vous répondrai sous 48 h. Promis ✦</p>
              <button
                onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }}
                className="mt-5 text-sm text-[#c0392b] hover:underline"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl text-[#2b1a0e] mb-5" style={{ fontFamily: "'Permanent Marker', cursive" }}>
                Laissez un mot ✎
              </h2>
              <div className="space-y-5">
                {[
                  { key: "name", label: "Votre nom", placeholder: "Marie Dupont", type: "text" },
                  { key: "email", label: "Votre email", placeholder: "marie@studio.com", type: "email" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "'Caveat', cursive" }}>
                    Votre message
                  </label>
                  <textarea
                    rows={5}
                    value={form.msg}
                    onChange={(e) => setForm({ ...form, msg: e.target.value })}
                    placeholder="Bonjour Julie, j'ai un projet qui pourrait vous intéresser..."
                  />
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

  const handleSelectProject = (id: number) => {
    setProjectDetail(id);
    setTab("projets");
  };

  const handleBackFromProject = () => setProjectDetail(null);

  const tabs: { key: Tab; label: string; emoji: string }[] = [
    { key: "profil", label: "Profil & CV", emoji: "🪪" },
    { key: "projets", label: "Projets", emoji: "🎲" },
    { key: "contact", label: "Contact", emoji: "✉" },
  ];

  return (
    <div className="cork-board min-h-screen">

      {/* Decorative stickers on the board */}
      <div className="fixed top-12 right-6 text-4xl sticker rotate-12 z-0 pointer-events-none" style={{ filter: "drop-shadow(2px 3px 5px rgba(0,0,0,0.3))" }}>🌸</div>
      <div className="fixed bottom-20 right-8 text-5xl sticker -rotate-6 z-0 pointer-events-none" style={{ filter: "drop-shadow(2px 3px 5px rgba(0,0,0,0.3))" }}>🎯</div>
      <div className="fixed bottom-32 left-5 text-3xl sticker rotate-3 z-0 pointer-events-none" style={{ filter: "drop-shadow(2px 3px 5px rgba(0,0,0,0.3))" }}>📌</div>

      {/* Header */}
      <div className="relative px-4 md:px-8 pt-8 pb-0">
        {/* Tape strips on header */}
        <div className="absolute top-4 left-10 w-16 h-4 opacity-55 -rotate-6 rounded-[2px]" style={{ background: "#fef3b2" }} />
        <div className="absolute top-6 right-16 w-20 h-4 opacity-55 rotate-4 rounded-[2px]" style={{ background: "#f9c4c4" }} />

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

        {/* Nav */}
        <div className="flex items-end gap-1 mt-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); if (t.key !== "projets") setProjectDetail(null); }}
              className={`nav-tab ${tab === t.key ? "active" : ""}`}
            >
              <span className="mr-1.5">{t.emoji}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content panel */}
      <div
        className="mx-3 md:mx-6 rounded-b-sm rounded-tr-sm overflow-auto"
        style={{
          background: "rgba(253, 245, 228, 0.93)",
          boxShadow: "3px 5px 24px rgba(0,0,0,0.28), 5px 8px 40px rgba(0,0,0,0.16)",
          minHeight: "72vh",
          maxHeight: "calc(100vh - 180px)",
        }}
      >
        {tab === "profil" && <ProfileTab />}
        {tab === "projets" && projectDetail === null && (
          <ProjetsTab onSelectProject={handleSelectProject} />
        )}
        {tab === "projets" && projectDetail !== null && (
          <ProjectDetail
            proj={PROJECTS[projectDetail]}
            onBack={handleBackFromProject}
          />
        )}
        {tab === "contact" && <ContactTab />}
      </div>

      {/* Footer */}
      <div className="text-center py-3">
        <p className="text-xs text-[#7a5530] opacity-70" style={{ fontFamily: "'Caveat', cursive" }}>
          © 2024 Julie Manceau — fait avec ✦ et beaucoup de café
        </p>
      </div>
    </div>
  );
}
