import { useState } from "react";

type Tab = "profil" | "projets" | "contact";

// ── SVG Stickers ──────────────────────────────────────────────────────────────

function StarSolid({ size = 36, color = "#f0c840" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill={color}>
      <path d="M18 2l3.6 10.8H33l-9.2 6.7 3.5 10.8L18 24 8.7 30.3l3.5-10.8L3 12.8h11.4z" />
    </svg>
  );
}

function Sparkle4({ size = 20, color = "#f0c840" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
      <path d="M10 0c0 0 1 7 4 10-3 3-4 10-4 10s-1-7-4-10c3-3 4-10 4-10z" />
      <path d="M0 10c0 0 7-1 10-4 3 3 10 4 10 4s-7 1-10 4c-3-3-10-4-10-4z" />
    </svg>
  );
}

function FlowerDoodle({ size = 40, color = "rgba(30,50,20,0.35)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <circle cx="20" cy="20" r="4" />
      <ellipse cx="20" cy="10" rx="4" ry="6" />
      <ellipse cx="20" cy="30" rx="4" ry="6" />
      <ellipse cx="10" cy="20" rx="6" ry="4" />
      <ellipse cx="30" cy="20" rx="6" ry="4" />
    </svg>
  );
}

function Squiggle({ w = 60, color = "rgba(30,50,20,0.4)" }: { w?: number; color?: string }) {
  return (
    <svg width={w} height={20} viewBox={`0 0 ${w} 20`} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      <path d={`M4 10 C${w*0.15} 3, ${w*0.28} 3, ${w*0.4} 10 C${w*0.52} 17, ${w*0.65} 17, ${w*0.77} 10 C${w*0.88} 3, ${w*0.95} 5, ${w-2} 10`} />
    </svg>
  );
}

function HeartOutline({ size = 26, color = "rgba(240,140,160,0.8)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 22s-9.5-6-9.5-13A6.5 6.5 0 0 1 13 4.5 6.5 6.5 0 0 1 22.5 9C22.5 16 13 22 13 22z" />
    </svg>
  );
}

function RingsDecor({ size = 36, color = "rgba(30,50,20,0.3)" }: { size?: number; color?: string }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 58 36" fill="none" stroke={color} strokeWidth="2">
      <circle cx="12" cy="18" r="10" />
      <circle cx="29" cy="18" r="10" />
      <circle cx="46" cy="18" r="10" />
    </svg>
  );
}

function DiamondSpark({ size = 16, color = "#6a8a50" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
      <path d="M8 0l1.5 6.5L16 8l-6.5 1.5L8 16l-1.5-6.5L0 8l6.5-1.5z" />
    </svg>
  );
}

// ── Nav icons ─────────────────────────────────────────────────────────────────

function IconUser({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="8" cy="5.5" r="3" />
      <path d="M1.5 14c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5" />
    </svg>
  );
}

function IconGrid({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="1" width="6" height="6" rx="1.5" />
      <rect x="9" y="1" width="6" height="6" rx="1.5" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" />
    </svg>
  );
}

function IconMail({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="14" height="10" rx="2" />
      <polyline points="1,3 8,9 15,3" />
    </svg>
  );
}

// ── Hobby icons (in circles) ──────────────────────────────────────────────────

function HobbyIcon({ emoji }: { emoji: string }) {
  return (
    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
      style={{ background: "#f0ece2" }}>
      {emoji}
    </div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 0, num: "N°01",
    title: "Ombres & Dés",
    type: "Jeu de rôle narratif · Print & Play",
    year: "2024",
    tagline: "Quand l'obscurité a sa propre grammaire.",
    desc: "Un jeu de rôle en papier où chaque choix du joueur modifie physiquement les tuiles du plateau. Inspiré des contes de fées sombres et de la mécanique des labyrinthes.",
    challenge: "Comment rendre tangible une conséquence narrative ? La réponse : des tuiles qui se retournent, se déchirent, disparaissent. Le joueur construit et détruit le monde en même temps.",
    result: "Prototypé en 3 mois. Testé avec 12 groupes différents. Présenté à Paris Est Ludique 2024 avec un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    category: "Jeux de société",
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=700&h=400&fit=crop&auto=format",
    tools: ["Affinity Designer", "Notion GDD", "Playtesting itératif"],
  },
  {
    id: 1, num: "N°02",
    title: "Tesselles",
    type: "Puzzle / Mobile · iOS & Android",
    year: "2023",
    tagline: "La géométrie islamique comme langage de jeu.",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Chaque niveau est une composition mathématique à reconstituer. Prototypé en 6 semaines lors d'une game jam, puis développé en 4 mois.",
    challenge: "Rendre accessible une esthétique culturellement riche sans la vider de son sens. Trouver la bonne courbe de difficulté pour un public très large.",
    result: "4 000 téléchargements en 3 mois. Note de 4,7/5 sur les stores. Cité dans Touch Arcade comme « puzzle surprise de l'année ».",
    tags: ["Mobile", "Puzzle", "Solo", "Coloré"],
    category: "Jeux vidéo",
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Figma", "User Testing"],
  },
  {
    id: 2, num: "N°03",
    title: "La Chambre d'À Côté",
    type: "Walking Simulator · PC / Mac",
    year: "2023",
    tagline: "Chaque objet est une mémoire qui résiste.",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. L'espace lui-même change selon comment vous interagissez — ou n'interagissez pas — avec lui.",
    challenge: "Traiter le deuil avec pudeur sans tomber dans le mélodrame. Le joueur ne doit jamais se sentir forcé de ressentir, mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Une pièce courte qui a généré des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    category: "Jeux vidéo",
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Twine", "Field Recording"],
  },
  {
    id: 3, num: "N°04",
    title: "Verdana Protocol",
    type: "Stratégie / Gestion · PC",
    year: "2022",
    tagline: "Dans l'effondrement, chaque décision a un prix humain.",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Un système de morale dynamique où les ressources et les valeurs des personnages interagissent de façon organique.",
    challenge: "Concevoir un système de morale qui ne soit pas manichéen. Les « mauvaises » décisions devaient avoir une logique interne, pas juste une pénalité mécanique.",
    result: "Prototype complet en 3 mois avec une équipe de 4. Présenté à notre promotion des Gobelins comme projet de fin d'études avec la mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4", "Prototype"],
    category: "Jeux vidéo",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"],
  },
];

const CATEGORIES = ["Tous", "Jeux vidéo", "Jeux de société", "Bénévolat"];

const HOBBIES = [
  { emoji: "🎲", label: "Jeux de société", note: "éurogames, jeux à l'ancienne, prototypes maison" },
  { emoji: "✂️", label: "Prototypage cartonné", note: "découpé, collé, testé à la maison" },
  { emoji: "📷", label: "Photographie de plateau", note: "figer le matériel en belle lumière" },
  { emoji: "📚", label: "BD franco-belges", note: "narration visuelle et rythme" },
  { emoji: "🥾", label: "Randonnée", note: "les meilleures idées marchent avec moi" },
  { emoji: "🌿", label: "Botanique", note: "herbier, plantes rares et potager urbain" },
];

const SKILLS = ["System design", "Équilibrage", "Prototypage", "Narration", "Level design", "UX"];

const CV_ITEMS = [
  { year: "2024 —", role: "Game Designer — Atelier Ludo", note: "Conception de systèmes de jeu, écriture narrative, prototypage papier et numérique." },
  { year: "2022–24", role: "Game Designer Jr. — Studio Éclipse", note: "Participation au développement de 2 titres mobiles, rédaction GDD, tests utilisateurs." },
  { year: "2021–22", role: "Stagiaire Design — Méridien Games", note: "Balancing économique, création de niveaux, documentation technique." },
  { year: "2019–22", role: "Formation — Gobelins, Paris", note: "Création de jeux vidéo & interactifs. Diplômée avec mention." },
];

// ── Project Detail ─────────────────────────────────────────────────────────────

function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="card p-8 relative">
        <div className="card-pin" />
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-6 text-sm font-medium transition-colors"
          style={{ color: "#6a7a5a" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#3d5525")}
          onMouseLeave={e => (e.currentTarget.style.color = "#6a7a5a")}
        >
          ← retour aux projets
        </button>

        <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#a0a898" }}>{proj.num}</div>
        <div className="font-script text-lg mb-1" style={{ color: "#5a7a40" }}>{proj.type}</div>
        <h1 className="font-display text-5xl md:text-6xl mb-2" style={{ color: "#1c1a16" }}>{proj.title}</h1>
        <p className="text-lg italic mb-6" style={{ color: "#6a6560", fontFamily: "'Dancing Script', cursive" }}>« {proj.tagline} »</p>

        <div className="relative mb-6">
          <img src={proj.img} alt={proj.title} className="w-full h-60 object-cover rounded-2xl" style={{ filter: "sepia(8%) contrast(1.02)" }} />
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#3d5525" }}>{proj.year}</div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-5">
            {[
              { label: "Le projet", text: proj.desc },
              { label: "Défi de design", text: proj.challenge },
              { label: "Résultats", text: proj.result },
            ].map(s => (
              <div key={s.label}>
                <div className="font-script text-base mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>{s.label}</div>
                <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#a0a898" }}>Tags</div>
              <div className="flex flex-wrap gap-1.5">
                {proj.tags.map(t => <span key={t} className="skill-tag text-xs">{t}</span>)}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#a0a898" }}>Outils</div>
              {proj.tools.map(t => (
                <div key={t} className="flex items-center gap-2 py-1">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#5a7a40" }} />
                  <span className="text-sm" style={{ color: "#3a3830" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Profile Page ──────────────────────────────────────────────────────────────

function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-5">

      {/* Hero card */}
      <div className="card px-8 py-7 relative">
        <div className="card-pin" />
        {/* Tape top-right */}
        <div className="tape-yellow absolute" style={{ width: 56, top: -8, right: 48, transform: "rotate(4deg)" }} />

        <div className="font-script mb-1" style={{ color: "#c8b040", fontSize: "1.1rem" }}>portfolio</div>
        <h1 className="font-display leading-tight mb-3" style={{ fontSize: "clamp(2.8rem, 7vw, 4.5rem)", lineHeight: 1.05 }}>
          <span style={{ color: "#1c1a16" }}>Game Design </span>
          <span style={{ color: "#3d5525" }}>Portfolio</span>
        </h1>
        <p className="text-base" style={{ color: "#5a5550" }}>
          Julie Manceau · <span className="hl-yellow">jeux vidéo</span> & <span className="hl-pink">jeux de société</span>
        </p>
      </div>

      {/* About card */}
      <div className="card p-8 relative">
        <div className="card-pin" />

        {/* Portrait */}
        <div className="grid md:grid-cols-[220px_1fr] gap-8 items-start">
          <div className="flex flex-col items-center">
            {/* Purple tape on portrait */}
            <div className="relative w-full">
              <div className="tape-purple" style={{ width: 80, top: -8, left: "50%", transform: "translateX(-50%) rotate(-2deg)" }} />
              <div className="rounded-2xl p-5 flex flex-col items-center" style={{ background: "#e8e3d0" }}>
                <div className="font-display text-4xl mb-2" style={{ color: "#3d3530" }}>JM</div>
                <div className="font-script text-sm mb-4" style={{ color: "#7a7060" }}>ton portrait</div>
                <div className="w-full h-px mb-4" style={{ background: "#d4cfc4" }} />
                <div className="font-script text-base font-bold" style={{ color: "#3d3530", fontFamily: "'Dancing Script', cursive" }}>Julie Manceau</div>
                <div className="text-xs mt-1" style={{ color: "#7a7060" }}>Game Designer · Paris</div>
              </div>
            </div>
          </div>

          <div>
            <div className="font-script mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>Mais qui ça ?</div>
            <h2 className="font-display mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", color: "#1c1a16" }}>
              Salut, moi c'est Julie
            </h2>
            <div className="space-y-3 text-sm leading-relaxed" style={{ color: "#3a3830" }}>
              <p>
                Je <span className="hl-green">conçois des mécaniques</span>, j'<span className="hl-yellow">équilibre des économies</span> et je <span className="hl-pink">prototyppe beaucoup</span>. Diplômée en game design, je travaille aussi bien à l'écran qu'avec du carton et des dés. Mon obsession : qu'un jeu reste <span className="hl-yellow">lisible sans jamais perdre sa profondeur</span>.
              </p>
              <p>
                J'aime les <span className="hl-yellow">boucles courtes</span>, le <span className="hl-pink">feedback clair</span> et les playtests qui mentent poliment pour <span className="hl-yellow">remettre tout le monde sur les rails</span>.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-5">
              {SKILLS.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* Hobbies card */}
      <div className="card p-8 relative">
        <div className="card-pin" />
        <div className="font-script mb-0.5" style={{ color: "#d090a0", fontSize: "1rem" }}>en dehors du jeu</div>
        <h2 className="font-display mb-6" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>
          Hobbies &amp; <span style={{ color: "#3d5525" }}>inspirations</span>
        </h2>
        <div className="space-y-4">
          {HOBBIES.map(h => (
            <div key={h.label} className="flex items-start gap-4">
              <HobbyIcon emoji={h.emoji} />
              <div>
                <div className="font-semibold text-sm mb-0.5" style={{ color: "#1c1a16" }}>{h.label}</div>
                <div className="text-sm" style={{ color: "#7a7570" }}>{h.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CV card */}
      <div className="card p-8 relative">
        <div className="card-pin" />
        <div className="tape-yellow absolute" style={{ width: 64, top: -8, left: 60, transform: "rotate(-3deg)" }} />
        <div className="font-script mb-0.5" style={{ color: "#5a7a40", fontSize: "1rem" }}>mon parcours</div>
        <h2 className="font-display mb-6" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>Expérience</h2>
        <div className="space-y-5">
          {CV_ITEMS.map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="text-xs font-semibold flex-shrink-0 mt-0.5 w-16 text-right" style={{ color: "#a0a898" }}>{item.year}</div>
              <div className="w-px self-stretch mx-1" style={{ background: "#e0ddd4" }} />
              <div>
                <div className="font-semibold text-sm" style={{ color: "#1c1a16" }}>{item.role}</div>
                <div className="text-xs mt-0.5" style={{ color: "#7a7570" }}>{item.note}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: "#5a7a40" }}>
            ↓ Télécharger le CV complet (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Projects Page ─────────────────────────────────────────────────────────────

function ProjetsPage({ onSelectProject }: { onSelectProject: (id: number) => void }) {
  const [filter, setFilter] = useState("Tous");

  const filtered = filter === "Tous" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header card */}
      <div className="card px-8 py-7 relative">
        <div className="card-pin" />
        <div className="tape-yellow absolute" style={{ width: 60, top: -8, right: 56, transform: "rotate(3deg)" }} />
        <div className="font-script mb-1" style={{ color: "#7a8a70", fontSize: "1rem" }}>mes travaux</div>
        <h1 className="font-display mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4rem)", color: "#1c1a16" }}>Projets</h1>
        <p className="text-sm mb-5" style={{ color: "#5a5550" }}>De l'écran au carton — chaque jeu, sa mécanique et son pourquoi.</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={`filter-pill ${filter === cat ? "active" : ""}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map(proj => (
          <div
            key={proj.id}
            className="card cursor-pointer group overflow-hidden"
            onClick={() => onSelectProject(proj.id)}
          >
            <div className="card-pin" />
            <div className="p-5 pb-3">
              <div className="text-xs font-semibold" style={{ color: "#a0a898" }}>{proj.num}</div>
            </div>
            <div className="relative overflow-hidden" style={{ height: 180 }}>
              <img
                src={proj.img}
                alt={proj.title}
                className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                style={{ filter: "sepia(8%) contrast(1.02)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl mb-1" style={{ color: "#1c1a16" }}>{proj.title}</h3>
              <p className="text-xs italic mb-3" style={{ color: "#7a7570" }}>{proj.type} · {proj.year}</p>
              <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "#5a5550" }}>{proj.tagline}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {proj.tags.map(t => <span key={t} className="skill-tag text-xs">{t}</span>)}
              </div>
              <div className="flex items-center justify-end">
                <span className="text-sm font-medium group-hover:translate-x-1 transition-transform inline-block" style={{ color: "#3d5525" }}>
                  Voir le projet →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Contact Page ──────────────────────────────────────────────────────────────

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="card px-8 py-7 relative">
        <div className="card-pin" />
        <div className="tape-yellow absolute" style={{ width: 52, top: -8, right: 40, transform: "rotate(5deg)" }} />
        <div className="font-script mb-1" style={{ color: "#7a8a70", fontSize: "1rem" }}>restons en contact</div>
        <h1 className="font-display mb-2" style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "#1c1a16" }}>Travaillons ensemble</h1>
        <p className="text-sm" style={{ color: "#5a5550" }}>Un projet de jeu ? Décrivez-le, je réponds sous 48h.</p>
      </div>

      {/* Form + info */}
      <div className="grid md:grid-cols-[1fr_300px] gap-5">
        {/* Form card */}
        <div className="card p-8 relative">
          <div className="tape-yellow absolute" style={{ width: 68, top: -8, left: 24, transform: "rotate(-2deg)" }} />
          {sent ? (
            <div className="text-center py-12">
              <div className="flex justify-center mb-4"><StarSolid size={40} color="#f0c840" /></div>
              <h2 className="font-display text-3xl mb-2" style={{ color: "#1c1a16" }}>Message envoyé !</h2>
              <p className="text-sm" style={{ color: "#7a7570" }}>Je vous répondrai sous 48 h.</p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }}
                className="mt-5 text-sm font-medium" style={{ color: "#5a7a40" }}>
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {[
                { key: "name",  label: "Comment vous appelez-vous ?", placeholder: "Votre nom",        type: "text" },
                { key: "email", label: "Où dois-je répondre ?",       placeholder: "vous@studio.com",  type: "email" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold mb-2" style={{ color: "#3a3830" }}>{f.label}</label>
                  <input type={f.type} className="form-input"
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "#3a3830" }}>Votre message</label>
                <textarea className="form-input"
                  value={form.msg}
                  onChange={e => setForm({ ...form, msg: e.target.value })}
                  placeholder="Décrivez votre jeu, ses ambitions, où vous en êtes…"
                  rows={5} />
              </div>
              <button
                onClick={() => { if (form.name && form.email && form.msg) setSent(true); }}
                className="w-full py-3 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#3d5525", fontSize: "0.95rem" }}
              >
                Envoyer le message
              </button>
            </div>
          )}
        </div>

        {/* Info cards */}
        <div className="space-y-4">
          <div className="card-sm p-6 relative">
            <div className="card-pin" />
            <div className="font-script mb-3" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>directement</div>
            <div className="space-y-3">
              {[
                { label: "Email",    value: "julie.manceau@atelier-ludo.fr" },
                { label: "Basée à", value: "Paris, France" },
                { label: "Disponible", value: "Freelance & collaborations" },
              ].map(item => (
                <div key={item.label}>
                  <div className="text-xs font-semibold mb-0.5" style={{ color: "#a0a898" }}>{item.label}</div>
                  <div className="text-sm font-medium" style={{ color: "#1c1a16" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-sm p-6 relative">
            <div className="card-pin" />
            <div className="font-script mb-3" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>ailleurs</div>
            <div className="space-y-2">
              {[
                { label: "LinkedIn", value: "linkedin.com/in/juliemanceau" },
                { label: "itch.io",  value: "@julie.gd" },
              ].map(item => (
                <div key={item.label}>
                  <div className="text-xs font-semibold mb-0.5" style={{ color: "#a0a898" }}>{item.label}</div>
                  <div className="text-sm font-medium" style={{ color: "#3d5525" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

const NAV = [
  { key: "profil"  as Tab, label: "Profil",  Icon: IconUser },
  { key: "projets" as Tab, label: "Projets", Icon: IconGrid },
  { key: "contact" as Tab, label: "Contact", Icon: IconMail },
];

export default function App() {
  const [tab, setTab]                     = useState<Tab>("profil");
  const [projectDetail, setProjectDetail] = useState<number | null>(null);

  return (
    <div className="sage-bg relative overflow-x-hidden">

      {/* ── Background decorations ── */}
      <div className="fixed pointer-events-none" style={{ top: 90,  left: 14,  transform: "rotate(-10deg)", zIndex: 0 }}><StarSolid size={38} color="#f0c840" /></div>
      <div className="fixed pointer-events-none" style={{ top: 160, left: 22,  transform: "rotate(5deg)",   zIndex: 0 }}><FlowerDoodle size={36} /></div>
      <div className="fixed pointer-events-none" style={{ top: 240, left: 10,  transform: "rotate(-5deg)",  zIndex: 0 }}><RingsDecor size={28} /></div>
      <div className="fixed pointer-events-none" style={{ top: 340, left: 18,  transform: "rotate(8deg)",   zIndex: 0 }}><Squiggle w={48} /></div>
      <div className="fixed pointer-events-none" style={{ top: 100, right: 16, transform: "rotate(15deg)",  zIndex: 0 }}><DiamondSpark size={18} color="#c8d8b0" /></div>
      <div className="fixed pointer-events-none" style={{ top: 160, right: 20, transform: "rotate(-8deg)",  zIndex: 0 }}><Sparkle4 size={22} color="#f0c840" /></div>
      <div className="fixed pointer-events-none" style={{ top: 240, right: 12, transform: "rotate(6deg)",   zIndex: 0 }}><HeartOutline size={26} /></div>
      <div className="fixed pointer-events-none" style={{ top: 310, right: 18, transform: "rotate(-12deg)", zIndex: 0 }}><FlowerDoodle size={30} /></div>
      <div className="fixed pointer-events-none" style={{ bottom: 120, left: 16,  transform: "rotate(12deg)",  zIndex: 0 }}><StarSolid size={28} color="#f0c840" /></div>
      <div className="fixed pointer-events-none" style={{ bottom: 180, right: 14, transform: "rotate(-6deg)",  zIndex: 0 }}><Squiggle w={52} /></div>
      <div className="fixed pointer-events-none" style={{ bottom: 90,  right: 20, transform: "rotate(10deg)",  zIndex: 0 }}><Sparkle4 size={18} color="#d0e8b0" /></div>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-3"
        style={{ background: "rgba(140,158,126,0.85)", backdropFilter: "blur(12px)" }}>

        {/* Avatar pill */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full"
          style={{ background: "rgba(30,26,22,0.9)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: "#4a4540", color: "#f0e8d8" }}>:)</div>
          <div>
            <div className="font-display text-sm leading-tight" style={{ color: "#f0e8d8" }}>Julie M.</div>
            <div className="text-xs" style={{ color: "#a09888" }}>game designer</div>
          </div>
        </div>

        {/* Nav pills */}
        <div className="flex items-center gap-2">
          {NAV.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => { setTab(key); if (key !== "projets") setProjectDetail(null); }}
              className={`nav-pill ${tab === key ? "active" : ""}`}
            >
              <Icon size={14} color={tab === key ? "#fff" : "#4a4540"} />
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="relative z-10 px-4 md:px-8 py-8 pb-16">
        {tab === "profil"  && <ProfilePage />}
        {tab === "projets" && projectDetail === null && (
          <ProjetsPage onSelectProject={id => setProjectDetail(id)} />
        )}
        {tab === "projets" && projectDetail !== null && (
          <ProjectDetail proj={PROJECTS[projectDetail]} onBack={() => setProjectDetail(null)} />
        )}
        {tab === "contact" && <ContactPage />}
      </main>
    </div>
  );
}
