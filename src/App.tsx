import { useState } from "react";

type Tab = "profil" | "projets" | "contact";

const PROJECTS = [
  {
    title: "Ombres & Dés",
    type: "Jeu de rôle narratif",
    year: "2024",
    desc: "Un jeu de rôle en papier où chaque choix du joueur modifie physiquement les tuiles du plateau. Inspiré des contes de fées sombres.",
    tags: ["Narratif", "Print & Play", "Coopératif"],
    rotation: "-rotate-1",
    pin: "pin-red",
    tape: "bg-[#f9d4d4]",
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=400&h=240&fit=crop&auto=format",
  },
  {
    title: "Tesselles",
    type: "Puzzle / Mobile",
    year: "2023",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Prototypé en 6 semaines lors d'une game jam. 4 000 téléchargements.",
    tags: ["Mobile", "Puzzle", "Solo"],
    rotation: "rotate-1",
    pin: "pin-blue",
    tape: "bg-[#c8ddf5]",
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=400&h=240&fit=crop&auto=format",
  },
  {
    title: "La Chambre d'À Côté",
    type: "Walking simulator / PC",
    year: "2023",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. Sélectionné à l'Indie Cup Europe.",
    tags: ["Narratif", "PC", "Horror"],
    rotation: "-rotate-2",
    pin: "pin-yellow",
    tape: "bg-[#fef3b2]",
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=400&h=240&fit=crop&auto=format",
  },
  {
    title: "Verdana Protocol",
    type: "Stratégie / PC",
    year: "2022",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Système de morale basé sur des ressources dynamiques.",
    tags: ["Stratégie", "PC", "Équipe 4"],
    rotation: "rotate-2",
    pin: "pin-green",
    tape: "bg-[#c8f5d4]",
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=400&h=240&fit=crop&auto=format",
  },
];

const CV_ITEMS = [
  {
    year: "2024–",
    role: "Game Designer — Atelier Ludo",
    note: "Conception de systèmes de jeu, écriture narrative, prototypage papier et numérique.",
  },
  {
    year: "2022–24",
    role: "Game Designer Jr. — Studio Éclipse",
    note: "Participation au développement de 2 titres mobiles, rédaction GDD, tests utilisateurs.",
  },
  {
    year: "2021–22",
    role: "Stagiaire Design — Méridien Games",
    note: "Balancing économique, création de niveaux, documentation technique.",
  },
  {
    year: "2019–22",
    role: "Formation — Gobelins, Paris",
    note: "Création de jeux vidéo & interactifs. Diplômée avec mention.",
  },
];

function PushPin({ color }: { color: string }) {
  const colors: Record<string, string> = {
    "pin-red": "from-red-400 to-red-800",
    "pin-blue": "from-blue-400 to-blue-800",
    "pin-yellow": "from-yellow-300 to-yellow-600",
    "pin-green": "from-green-400 to-green-800",
  };
  return (
    <div
      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-gradient-to-br ${colors[color] ?? "from-red-400 to-red-800"} shadow-md z-10`}
      style={{ boxShadow: "0 2px 5px rgba(0,0,0,0.5), inset 0 -2px 3px rgba(0,0,0,0.25)" }}
    />
  );
}

function TapeStrip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute top-[-8px] left-1/2 -translate-x-1/2 w-20 h-5 opacity-70 rotate-[-2deg] z-10 ${className}`}
      style={{ borderRadius: "2px" }}
    />
  );
}

function ProfileTab() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-10 items-start">
      {/* Polaroid photo */}
      <div className="flex flex-col items-center gap-5">
        <div className="relative pt-4">
          <PushPin color="pin-red" />
          <div className="polaroid rotate-[-2deg] w-64">
            <img
              src="https://images.unsplash.com/photo-1581464668854-0da56c32393c?w=320&h=320&fit=crop&auto=format"
              alt="Julie Manceau, game designer"
              className="w-full h-52 object-cover grayscale-[20%] sepia-[15%]"
            />
            <p
              className="text-center mt-2 text-base text-[#5c3d20]"
              style={{ fontFamily: "var(--font-hand)", fontSize: "1.05rem" }}
            >
              Julie, Paris 2024 ✦
            </p>
          </div>
        </div>

        {/* Skills post-it */}
        <div className="relative w-56 pt-4">
          <TapeStrip className="bg-[#fef3b2]" />
          <div
            className="paper-card-plain p-4 rotate-[1deg]"
            style={{ background: "#fffde7" }}
          >
            <p
              className="text-sm font-semibold mb-2 text-[#9b6a10]"
              style={{ fontFamily: "var(--font-hand)", fontSize: "1rem" }}
            >
              Compétences ✎
            </p>
            {[
              "Game Design Systems",
              "Narrative Design",
              "Prototypage rapide",
              "Unity · Twine · Figma",
              "Rédaction GDD",
              "Playtesting",
            ].map((s) => (
              <div key={s} className="flex items-center gap-1.5 py-0.5">
                <span className="text-[#c0392b] text-xs">◆</span>
                <span className="text-xs text-[#4a2c10]" style={{ fontFamily: "var(--font-body)" }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main letter card */}
      <div className="relative pt-5">
        <PushPin color="pin-blue" />
        <div className="paper-card p-6 md:p-8 rotate-[0.5deg]">
          <h1
            className="text-5xl text-[#2b1a0e] mb-1 leading-tight"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            Julie Manceau
          </h1>
          <p
            className="text-xl text-[#8b4513] mb-5 italic"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            Game Designer · Paris, France
          </p>
          <hr className="border-[#c9a870] border-dashed mb-5" />

          <div className="space-y-4 text-[0.92rem] text-[#3d2010] leading-relaxed">
            <p>
              Bonjour, je suis Julie — designer de jeux passionnée par les systèmes
              narratifs et les mécaniques qui font ressentir quelque chose. Je crois
              qu'un bon jeu, c'est d'abord une question posée au joueur.
            </p>
            <p>
              J'ai grandi entre les tables de jeu de rôle de mon père et les
              aventures textuelles sur l'ordinateur familial. Depuis, j'essaie de
              capturer cette magie dans chaque projet — qu'il s'agisse d'un
              prototype papier ou d'une expérience numérique.
            </p>
            <p>
              Diplômée des Gobelins en 2022, j'ai ensuite travaillé en studio
              avant de rejoindre Atelier Ludo où je conçois aujourd'hui des jeux
              indépendants avec une petite équipe formidable.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["🎲 Jeux de rôle", "✍️ Écriture", "🌿 Botanique", "🎞️ Cinéma muet"].map(
              (h) => (
                <span
                  key={h}
                  className="text-sm px-3 py-1 rounded-sm text-[#5c3d20] bg-[#ede0c4]"
                  style={{ fontFamily: "var(--font-hand)", fontSize: "0.95rem" }}
                >
                  {h}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* CV section */}
      <div className="md:col-span-2 relative pt-5">
        <div className="relative">
          <TapeStrip className="bg-[#c8ddf5]" />
          <div className="paper-card-aged p-6 rotate-[-0.3deg]">
            <h2
              className="text-3xl text-[#2b1a0e] mb-5"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              Parcours ↓
            </h2>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[90px] top-0 bottom-0 w-px bg-[#c9a870] border-dashed" />
              <div className="space-y-5">
                {CV_ITEMS.map((item) => (
                  <div key={item.year} className="grid grid-cols-[90px_1fr] gap-4 items-start">
                    <span
                      className="text-right text-[#8b4513] text-sm font-semibold pr-3 pt-0.5"
                      style={{ fontFamily: "var(--font-hand)", fontSize: "0.9rem" }}
                    >
                      {item.year}
                    </span>
                    <div className="pl-4 relative">
                      <div
                        className="absolute left-[-4px] top-[6px] w-2 h-2 rounded-full bg-[#c0392b]"
                        style={{ boxShadow: "0 0 0 3px #ede0c4" }}
                      />
                      <p
                        className="font-medium text-[#2b1a0e] text-sm"
                        style={{ fontFamily: "var(--font-hand)", fontSize: "1rem" }}
                      >
                        {item.role}
                      </p>
                      <p className="text-[0.82rem] text-[#5c3d20] mt-0.5">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download CV note */}
            <div className="mt-6 flex justify-end">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-[#c0392b] hover:text-[#96281b] transition-colors"
                style={{ fontFamily: "var(--font-hand)", fontSize: "1rem" }}
              >
                ↓ Télécharger le CV complet (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjetsTab() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="relative pt-4 mb-8 inline-block">
        <PushPin color="pin-yellow" />
        <div
          className="paper-card-plain px-5 py-3 rotate-[-1deg]"
          style={{ background: "#fffde7" }}
        >
          <p
            className="text-xl text-[#8b4513]"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            4 projets, chacun une question différente ✦
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {PROJECTS.map((proj, i) => (
          <div
            key={proj.title}
            className={`relative pt-5 cursor-pointer group transition-transform duration-200 hover:-translate-y-1 ${proj.rotation}`}
            onClick={() => setSelected(selected === i ? null : i)}
          >
            <PushPin color={proj.pin} />
            <div className="paper-card overflow-hidden">
              <div className="relative">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-40 object-cover grayscale-[25%] sepia-[20%] group-hover:grayscale-[0%] group-hover:sepia-[0%] transition-all duration-300"
                />
                <div className={`absolute top-2 right-2 w-16 h-5 opacity-65 rotate-[4deg] ${proj.tape} rounded-[2px]`} />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className="text-2xl text-[#2b1a0e]"
                    style={{ fontFamily: "var(--font-hand)" }}
                  >
                    {proj.title}
                  </h3>
                  <span
                    className="text-xs text-[#8b4513] mt-1"
                    style={{ fontFamily: "var(--font-hand)" }}
                  >
                    {proj.year}
                  </span>
                </div>
                <p
                  className="text-xs italic text-[#8b4513] mb-2"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {proj.type}
                </p>

                {selected === i && (
                  <p className="text-[0.84rem] text-[#3d2010] leading-relaxed mb-3">
                    {proj.desc}
                  </p>
                )}
                {selected !== i && (
                  <p className="text-[0.8rem] text-[#7a5535] italic">
                    cliquer pour lire la fiche →
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[0.72rem] px-2 py-0.5 rounded-sm bg-[#e8d5b0] text-[#5c3d20]"
                      style={{ fontFamily: "var(--font-hand)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactTab() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 items-start">
      {/* Little note pinned */}
      <div className="relative pt-5">
        <PushPin color="pin-green" />
        <div
          className="paper-card-plain p-5 rotate-[-1.5deg]"
          style={{ background: "#f0fce8" }}
        >
          <p
            className="text-2xl text-[#2b5a1a] mb-3"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            Un projet ensemble ?
          </p>
          <p className="text-sm text-[#3d5c2a] leading-relaxed">
            Je suis ouverte aux collaborations, aux missions freelance et aux
            aventures créatives en tout genre. N'hésitez pas à laisser un mot
            ci-contre !
          </p>

          <div className="mt-5 space-y-2.5 text-sm text-[#3d2010]">
            <div className="flex items-center gap-2">
              <span className="text-[#c0392b]">✉</span>
              <span style={{ fontFamily: "var(--font-hand)" }}>
                julie.manceau@atelier-ludo.fr
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#c0392b]">↗</span>
              <span style={{ fontFamily: "var(--font-hand)" }}>
                linkedin.com/in/juliemanceau
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#c0392b]">◎</span>
              <span style={{ fontFamily: "var(--font-hand)" }}>
                @julie.gd · itch.io
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact form */}
      <div className="relative pt-5">
        <TapeStrip className="bg-[#f9d4d4]" />
        <div className="paper-card p-6 rotate-[0.8deg]">
          {sent ? (
            <div className="text-center py-8">
              <p
                className="text-4xl text-[#2b1a0e] mb-3"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                Message envoyé ! ✓
              </p>
              <p className="text-sm text-[#5c3d20]">
                Je vous répondrai sous 48 h. Promis.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }}
                className="mt-4 text-sm text-[#c0392b] hover:underline"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                ← envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <h2
                className="text-2xl text-[#2b1a0e] mb-5"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                Laissez-moi un mot ✎
              </h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "var(--font-hand)" }}>
                    Votre nom
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Marie Dupont"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "var(--font-hand)" }}>
                    Votre email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="marie@studio.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#8b4513] mb-1" style={{ fontFamily: "var(--font-hand)" }}>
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
                  onClick={() => {
                    if (form.name && form.email && form.msg) setSent(true);
                  }}
                  className="mt-2 w-full py-2.5 bg-[#2b1a0e] hover:bg-[#c0392b] text-[#f7eed8] transition-colors duration-200 rounded-sm text-base"
                  style={{ fontFamily: "var(--font-hand)", fontSize: "1.05rem" }}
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

export default function App() {
  const [tab, setTab] = useState<Tab>("profil");

  const tabs: { key: Tab; label: string; emoji: string }[] = [
    { key: "profil", label: "Profil & CV", emoji: "🪪" },
    { key: "projets", label: "Projets", emoji: "🎲" },
    { key: "contact", label: "Contact", emoji: "✉" },
  ];

  return (
    <div className="cork-board min-h-screen">
      {/* Header */}
      <div className="relative px-6 pt-8 pb-0">
        {/* Decorative tape strips */}
        <div className="absolute top-3 left-8 w-16 h-4 bg-[#fef3b2] opacity-60 rotate-[-5deg] rounded-[2px]" />
        <div className="absolute top-5 right-12 w-20 h-4 bg-[#f9d4d4] opacity-60 rotate-[4deg] rounded-[2px]" />

        <div className="relative inline-block mb-6">
          <PushPin color="pin-red" />
          <div
            className="paper-card-plain px-6 py-3 rotate-[-0.8deg]"
            style={{ background: "#fdf5e4" }}
          >
            <h1
              className="text-4xl md:text-5xl text-[#2b1a0e] tracking-wide"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              Mon carnet de bord ✦
            </h1>
            <p
              className="text-base text-[#8b4513] mt-0.5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Le portfolio de Julie Manceau — Game Designer
            </p>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex items-end gap-1 mt-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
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
        className="mx-4 md:mx-6 rounded-b-sm rounded-tr-sm overflow-hidden"
        style={{
          background: "rgba(253, 245, 228, 0.92)",
          boxShadow: "2px 4px 20px rgba(0,0,0,0.25), 4px 6px 30px rgba(0,0,0,0.15)",
          minHeight: "70vh",
        }}
      >
        {tab === "profil" && <ProfileTab />}
        {tab === "projets" && <ProjetsTab />}
        {tab === "contact" && <ContactTab />}
      </div>

      {/* Footer */}
      <div className="text-center py-4 mt-2">
        <p
          className="text-xs text-[#8b6040] opacity-70"
          style={{ fontFamily: "var(--font-hand)" }}
        >
          © 2024 Julie Manceau — fait avec ✦ et beaucoup de café
        </p>
      </div>
    </div>
  );
}
