import { useState } from "react";
import cvPdf from "./imports/CV_Manceau_Julie_Game_Design.pdf?url";
import characterOne from "./imports/decorations/character-1.png";
import characterTwo from "./imports/decorations/character-2.png";
import characterThree from "./imports/decorations/character-3.png";
import doodleCrown from "./imports/decorations/doodle-crown.png";
import doodleSpiral from "./imports/decorations/doodle-spiral.png";
import doodleSpring from "./imports/decorations/doodle-spring.png";
import doodleStarburst from "./imports/decorations/doodle-starburst.png";
import doodleSun from "./imports/decorations/doodle-sun.png";

type Tab = "profil" | "projets" | "contact";
type Category = "Tous" | "Jeux vidéo" | "Jeux de société" | "Bénévolat";

// ── Category ambiance ─────────────────────────────────────────────────────────
const AMBIANCE: Record<Category, { bg: string; star: string; deco: string; accent: string }> = {
  "Tous":           { bg: "#8c9e7e", star: "#f0c840", deco: "rgba(30,50,20,0.35)",  accent: "#3d5525" },
  "Jeux vidéo":     { bg: "#7a9494", star: "#80d8d0", deco: "rgba(20,60,60,0.3)",   accent: "#2a5548" },
  "Jeux de société":{ bg: "#9a9a6c", star: "#f5d060", deco: "rgba(50,50,10,0.35)",  accent: "#4a5018" },
  "Bénévolat":      { bg: "#9e8a74", star: "#f0a870", deco: "rgba(60,35,15,0.35)",  accent: "#5a3820" },
};

// ── Card rotations ─────────────────────────────────────────────────────────────
const ROTS = ["-0.9deg","0.7deg","-0.5deg","1.0deg","-0.6deg","0.4deg","-0.8deg","0.9deg"];
const rot = (i: number) => ({ transform: `rotate(${ROTS[i % ROTS.length]})` });

// ── SVG Stickers ──────────────────────────────────────────────────────────────
function StarSolid({ size = 36, color = "#f0c840" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 36 36" fill={color}><path d="M18 2l3.6 10.8H33l-9.2 6.7 3.5 10.8L18 24 8.7 30.3l3.5-10.8L3 12.8h11.4z"/></svg>;
}
function Sparkle4({ size = 20, color = "#f0c840" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill={color}><path d="M10 0c0 0 1 7 4 10-3 3-4 10-4 10s-1-7-4-10c3-3 4-10 4-10z"/><path d="M0 10c0 0 7-1 10-4 3 3 10 4 10 4s-7 1-10 4c-3-3-10-4-10-4z"/></svg>;
}
function FlowerDoodle({ size = 40, color = "rgba(30,50,20,0.35)" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><circle cx="20" cy="20" r="4"/><ellipse cx="20" cy="10" rx="4" ry="6"/><ellipse cx="20" cy="30" rx="4" ry="6"/><ellipse cx="10" cy="20" rx="6" ry="4"/><ellipse cx="30" cy="20" rx="6" ry="4"/></svg>;
}
function Squiggle({ w = 60, color = "rgba(30,50,20,0.4)" }: { w?: number; color?: string }) {
  const p = `M4 10 C${w*.15} 3,${w*.28} 3,${w*.4} 10 C${w*.52} 17,${w*.65} 17,${w*.77} 10 C${w*.88} 3,${w*.95} 5,${w-2} 10`;
  return <svg width={w} height={20} viewBox={`0 0 ${w} 20`} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><path d={p}/></svg>;
}
function HeartOutline({ size = 26, color = "rgba(240,140,160,0.85)" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 26 26" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 22s-9.5-6-9.5-13A6.5 6.5 0 0 1 13 4.5 6.5 6.5 0 0 1 22.5 9C22.5 16 13 22 13 22z"/></svg>;
}
function RingsDecor({ size = 28, color = "rgba(30,50,20,0.3)" }: { size?: number; color?: string }) {
  return <svg width={size*1.6} height={size} viewBox="0 0 58 36" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="18" r="10"/><circle cx="29" cy="18" r="10"/><circle cx="46" cy="18" r="10"/></svg>;
}
function DiamondSpark({ size = 16, color = "#c8d8b0" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill={color}><path d="M8 0l1.5 6.5L16 8l-6.5 1.5L8 16l-1.5-6.5L0 8l6.5-1.5z"/></svg>;
}
function TriangleDeco({ size = 20, color = "rgba(30,50,20,0.25)" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"><polygon points="10,2 18,18 2,18"/></svg>;
}
function CircleDeco({ size = 18, color = "rgba(30,50,20,0.25)" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke={color} strokeWidth="2"><circle cx="9" cy="9" r="7"/></svg>;
}
function CrossDeco({ size = 18, color = "rgba(30,50,20,0.3)" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><line x1="9" y1="2" x2="9" y2="16"/><line x1="2" y1="9" x2="16" y2="9"/></svg>;
}

// ── Nav icons ─────────────────────────────────────────────────────────────────
function IconUser({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"><circle cx="8" cy="5.5" r="3"/><path d="M1.5 14c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/></svg>;
}
function IconGrid({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg>;
}
function IconMail({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="14" height="10" rx="2"/><polyline points="1,3 8,9 15,3"/></svg>;
}

function HobbyIcon({ emoji }: { emoji: string }) {
  return <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: "#f0ece2" }}>{emoji}</div>;
}

// ── Data ──────────────────────────────────────────────────────────────────────
const PROJECTS = [
  { id: 0, num: "N°01", title: "Ombres & Dés",           category: "Jeux de société", year: "2024",
    type: "Jeu de rôle narratif · Print & Play",
    tagline: "Quand l'obscurité a sa propre grammaire.",
    desc: "Un jeu de rôle en papier où chaque choix du joueur modifie physiquement les tuiles du plateau. Inspiré des contes de fées sombres et de la mécanique des labyrinthes.",
    challenge: "Comment rendre tangible une conséquence narrative ? Des tuiles qui se retournent, se déchirent, disparaissent — le joueur construit et détruit le monde en même temps.",
    result: "Prototypé en 3 mois. Testé avec 12 groupes. Présenté à Paris Est Ludique 2024 avec un excellent accueil.",
    tags: ["Narratif", "Print & Play", "Coopératif", "2–5 joueurs"],
    img: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?w=700&h=400&fit=crop&auto=format",
    tools: ["Affinity Designer", "Notion GDD", "Playtesting itératif"] },
  { id: 1, num: "N°02", title: "Tesselles",               category: "Jeux vidéo", year: "2023",
    type: "Puzzle / Mobile · iOS & Android",
    tagline: "La géométrie islamique comme langage de jeu.",
    desc: "Jeu de réflexion mobile basé sur la géométrie islamique. Chaque niveau est une composition mathématique à reconstituer. Prototypé en 6 semaines lors d'une game jam.",
    challenge: "Rendre accessible une esthétique culturellement riche sans la vider de son sens. Trouver la bonne courbe de difficulté pour un public très large.",
    result: "4 000 téléchargements en 3 mois. Note de 4,7/5. Cité dans Touch Arcade comme « puzzle surprise de l'année ».",
    tags: ["Mobile", "Puzzle", "Solo", "Coloré"],
    img: "https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Figma", "User Testing"] },
  { id: 2, num: "N°03", title: "La Chambre d'À Côté",    category: "Jeux vidéo", year: "2023",
    type: "Walking Simulator · PC / Mac",
    tagline: "Chaque objet est une mémoire qui résiste.",
    desc: "Expérience narrative de 45 minutes explorant le deuil à travers les objets laissés derrière. L'espace change selon la façon dont vous interagissez — ou non — avec lui.",
    challenge: "Traiter le deuil avec pudeur sans mélodrame. Le joueur ne doit jamais se sentir forcé de ressentir, mais naturellement amené à le faire.",
    result: "Sélectionné à l'Indie Cup Europe 2023. Présenté à la Gaîté Lyrique. Des centaines de témoignages de joueurs touchés.",
    tags: ["Narratif", "PC", "Émotionnel", "Solo"],
    img: "https://images.unsplash.com/photo-1635183783375-98e857771351?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Twine", "Field Recording"] },
  { id: 3, num: "N°04", title: "Verdana Protocol",        category: "Jeux vidéo", year: "2022",
    type: "Stratégie / Gestion · PC",
    tagline: "Dans l'effondrement, chaque décision a un prix humain.",
    desc: "Prototype d'un jeu de gestion d'équipe dans un monde post-effondrement. Système de morale dynamique où ressources et valeurs des personnages interagissent de façon organique.",
    challenge: "Concevoir un système de morale non-manichéen. Les « mauvaises » décisions devaient avoir une logique interne, pas une pénalité mécanique.",
    result: "Prototype en 3 mois, équipe de 4. Projet de fin d'études aux Gobelins — mention « Excellent ».",
    tags: ["Stratégie", "PC", "Équipe 4", "Prototype"],
    img: "https://images.unsplash.com/photo-1617850332221-2c039479d407?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Notion GDD", "Miro", "Figma"] },
  { id: 5, num: "N°06", title: "Fantômes de Pixels",       category: "Jeux vidéo", year: "2024",
    type: "Platformer / Exploration · PC (Game Jam)",
    tagline: "Et si la mort n'était qu'une autre façon de jouer ?",
    desc: "Jeu de plateformes où l'on incarne le fantôme d'un ancien joueur ayant échoué à finir le niveau. Le plateau est parsemé des traces des runs précédents — erreurs et victoires partielles deviennent des indices.",
    challenge: "Transformer l'échec en mécanique de jeu positive. Chaque mort doit apporter une information concrète au joueur suivant, sans rendre le jeu trop facile.",
    result: "Réalisé en 48h lors de la Global Game Jam 2024. 1er prix « Mécanique originale » parmi 23 équipes. Disponible sur itch.io.",
    tags: ["Platformer", "PC", "Game Jam", "48h"],
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=700&h=400&fit=crop&auto=format",
    tools: ["Unity", "Aseprite", "GitHub"] },
  { id: 4, num: "N°05", title: "Ludobiblio",              category: "Bénévolat", year: "2022–23",
    type: "Bénévolat · Médiathèque de Paris 13e",
    tagline: "Rendre les jeux de plateau accessibles à tous.",
    desc: "Animation d'ateliers jeux de plateau hebdomadaires à la médiathèque de Paris 13e — familles, enfants, seniors. Sélection, conseil et initiation à une centaine de titres.",
    challenge: "Adapter la médiation selon les publics : expliquer Magic Kingdom à un enfant de 7 ans ou Wingspan à une retraitée sans jamais perdre leur attention.",
    result: "120 ateliers animés sur 18 mois. Une collection de 90 jeux enrichie et cataloguée. Partenariat reconduit et étendu à deux médiathèques supplémentaires.",
    tags: ["Bénévolat", "Médiation", "Famille", "Accessible"],
    img: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=700&h=400&fit=crop&auto=format",
    tools: ["Facilitation", "Sélection de jeux", "Atelier"] },
];

const CATEGORIES: Category[] = ["Tous", "Jeux vidéo", "Jeux de société", "Bénévolat"];

const HOBBIES = [
  {
    emoji: "✏️",
    label: "Le dessin",
    short: "Depuis petite, donner vie à ses pensées est le plus grand des pouvoirs.",
    full: "Cela a toujours fait partie de ma vie. Depuis petite, donner vie à ses pensées est le plus grand des pouvoirs. Il m'arrive de dessiner pour le loisir ou même lors de projets en tant qu'autodidacte. Cela m'apprend à explorer le côté création visuelle d'un projet et de comprendre leur manière de travailler.",
    hl: ["création visuelle", "autodidacte"],
  },
  {
    emoji: "🎢",
    label: "Les parcs d'attractions",
    short: "Un lien fort avec la création et l'immersion — penser pour le visiteur, c'est penser pour le joueur.",
    full: "Il y a un lien fort avec la création et l'immersion. Que cela soit des décors thématiques, le lore des attractions, les files d'attente, et même les sensations qu'elles me procurent, je ne me sentirai jamais mieux ailleurs que dans un endroit coupé du présent qui offre à tout le monde une pause et un moment de bonheur. Cette passion m'inspire énormément : chaque décor, chaque réflexion qu'un scénographe a effectuée pour embellir le parc, c'est exactement la réflexion que doit avoir un game designer. Penser pour le visiteur, c'est comme penser pour le joueur. Le feeling, l'immersion : là est le plus important.",
    hl: ["immersion", "feeling", "penser pour le joueur"],
  },
  {
    emoji: "🎬",
    label: "Le montage",
    short: "Raconter une expérience personnelle à travers les images, le son et le montage.",
    full: "Le souvenir est une des choses les plus importantes à mes yeux. Pour les conserver, je réalise avec mon meilleur ami des montages de vlogs de séjours en vacances. Raconter une expérience personnelle à travers les images, le son et le montage permet de redécouvrir les souvenirs d'une autre manière.",
    hl: ["images, le son et le montage", "redécouvrir les souvenirs"],
  },
];
const SKILLS = ["System design","Équilibrage","Prototypage","Narration","Level design","UX"];

const TOOLS = [
  { label: "Unreal",      bg: "#1a1a1a", color: "#fff",    abbr: "UE"  },
  { label: "Unity",       bg: "#000",    color: "#fff",    abbr: "U"   },
  { label: "Photoshop",   bg: "#001e36", color: "#31a8ff", abbr: "Ps"  },
  { label: "Illustrator", bg: "#330000", color: "#ff9a00", abbr: "Ai"  },
  { label: "InDesign",    bg: "#49021f", color: "#ff3366", abbr: "Id"  },
  { label: "Miro",        bg: "#ffd02f", color: "#050038", abbr: "Mi"  },
  { label: "GitHub",      bg: "#24292e", color: "#fff",    abbr: "GH"  },
  { label: "Word",        bg: "#2b579a", color: "#fff",    abbr: "W"   },
  { label: "Excel",       bg: "#217346", color: "#fff",    abbr: "X"   },
  { label: "PowerPoint",  bg: "#d24726", color: "#fff",    abbr: "PP"  },
];

const FORMATIONS = [
  { year: "2024 —",   role: "Études de Game Design — BRASSART",       note: "Aix-en-Provence · Game Design, Level Design, Narrative Design, Unity & Unreal." },
  { year: "2021–24",  role: "Bac Général Mention Très bien",           note: "Lycée Monté Cristo · Allauch · Numérique, Maths, Physique." },
  { year: "2017–21",  role: "DNB Mention Très bien",                   note: "Collège privé Sévigné · Marseille." },
];
const CV_ITEMS = [
  { year: "2026",     role: "Contrat Saisonnier — Protection Incendie", note: "Allauch · Surveillance zone naturelle, communication radio, travail d'équipe." },
  { year: "2024 —",   role: "Game Jam",                                 note: "Développement de jeu vidéo ou plateau, seule ou en équipe, thème imposé (2–3 jours)." },
  { year: "2024 —",   role: "Workshop — BRASSART",                      note: "Aix-en-Provence · Conception et développement d'un jeu vidéo sur cahier des charges en temps limité (~1 mois)." },
  { year: "2022",     role: "Stage — Programmation Python",             note: "Epitech · Marseille · Initiation au langage Python." },
  { year: "2021",     role: "Stage de 3e — Observation",               note: "Architecte / cheffe de projet en milieu médical · Marseille · Gestion de projets simultanés." },
];

// ── Floating decorations (scattered) ─────────────────────────────────────────
function ScatteredDecos({ ambiance }: { ambiance: typeof AMBIANCE["Tous"] }) {
  const { star, deco } = ambiance;
  return (
    <>
      {/* Left column — varied heights */}
      <div className="fixed pointer-events-none" style={{ top: 80,  left: 8,  transform: "rotate(-12deg)", zIndex: 0 }}><StarSolid size={34} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 175, left: 18, transform: "rotate(6deg)",   zIndex: 0 }}><FlowerDoodle size={32} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 270, left: 6,  transform: "rotate(-4deg)",  zIndex: 0 }}><RingsDecor size={26} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 370, left: 20, transform: "rotate(10deg)",  zIndex: 0 }}><Squiggle w={44} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 460, left: 10, transform: "rotate(-8deg)",  zIndex: 0 }}><TriangleDeco size={22} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 550, left: 22, transform: "rotate(5deg)",   zIndex: 0 }}><Sparkle4 size={18} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 640, left: 8,  transform: "rotate(-15deg)", zIndex: 0 }}><CircleDeco size={20} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 730, left: 16, transform: "rotate(8deg)",   zIndex: 0 }}><CrossDeco size={18} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 180, left: 12, transform: "rotate(12deg)",  zIndex: 0 }}><DiamondSpark size={16} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 90,  left: 8,  transform: "rotate(-6deg)",  zIndex: 0 }}><FlowerDoodle size={28} color={deco}/></div>

      {/* Right column — varied heights */}
      <div className="fixed pointer-events-none" style={{ top: 95,  right: 14, transform: "rotate(14deg)",  zIndex: 0 }}><DiamondSpark size={20} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 165, right: 8,  transform: "rotate(-9deg)",  zIndex: 0 }}><Sparkle4 size={24} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 250, right: 16, transform: "rotate(7deg)",   zIndex: 0 }}><HeartOutline size={28} color="rgba(240,140,160,0.85)"/></div>
      <div className="fixed pointer-events-none" style={{ top: 340, right: 6,  transform: "rotate(-11deg)", zIndex: 0 }}><StarSolid size={24} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 420, right: 20, transform: "rotate(4deg)",   zIndex: 0 }}><Squiggle w={48} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 510, right: 10, transform: "rotate(-7deg)",  zIndex: 0 }}><TriangleDeco size={20} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 600, right: 18, transform: "rotate(13deg)",  zIndex: 0 }}><CircleDeco size={18} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ top: 690, right: 8,  transform: "rotate(-5deg)",  zIndex: 0 }}><FlowerDoodle size={30} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 200, right: 14, transform: "rotate(9deg)",   zIndex: 0 }}><RingsDecor size={24} color={deco}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 100, right: 10, transform: "rotate(-14deg)", zIndex: 0 }}><Sparkle4 size={16} color={star}/></div>
    </>
  );
}

const UPLOADED_DECOS = [
  { src: characterOne, className: "uploaded-deco character-one" },
  { src: characterTwo, className: "uploaded-deco character-two" },
  { src: characterThree, className: "uploaded-deco character-three" },
  { src: doodleCrown, className: "uploaded-deco doodle-crown" },
  { src: doodleSpiral, className: "uploaded-deco doodle-spiral" },
  { src: doodleSpring, className: "uploaded-deco doodle-spring" },
  { src: doodleStarburst, className: "uploaded-deco doodle-starburst" },
  { src: doodleSun, className: "uploaded-deco doodle-sun" },
];

function UploadedDecos() {
  return (
    <div className="uploaded-decos" aria-hidden="true">
      {UPLOADED_DECOS.map(({ src, className }) => (
        <img key={src} src={src} className={className} alt="" />
      ))}
    </div>
  );
}

// ── Project Detail ─────────────────────────────────────────────────────────────
function ProjectDetail({ proj, onBack }: { proj: typeof PROJECTS[0]; onBack: () => void }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="pt-4">
        <div className="card p-8 relative" style={rot(0)}>
          <div className="card-pin"/>
          <button onClick={onBack} className="flex items-center gap-2 mb-6 text-sm font-medium"
            style={{ color: "#6a7a5a" }}
            onMouseEnter={e=>(e.currentTarget.style.color="#3d5525")}
            onMouseLeave={e=>(e.currentTarget.style.color="#6a7a5a")}>
            ← retour aux projets
          </button>
          <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#a0a898" }}>{proj.num}</div>
          <div className="font-script text-lg mb-1" style={{ color: "#5a7a40" }}>{proj.type}</div>
          <h1 className="font-display text-5xl md:text-6xl mb-2" style={{ color: "#1c1a16" }}>{proj.title}</h1>
          <p className="text-lg italic mb-6" style={{ color: "#6a6560", fontFamily: "'Dancing Script', cursive" }}>« {proj.tagline} »</p>
          <div className="relative mb-6">
            <img src={proj.img} alt={proj.title} className="w-full h-56 object-cover rounded-2xl" style={{ filter: "sepia(8%)" }}/>
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#3d5525" }}>{proj.year}</div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-5">
              {[{label:"Le projet",text:proj.desc},{label:"Défi de design",text:proj.challenge},{label:"Résultats",text:proj.result}].map(s=>(
                <div key={s.label}>
                  <div className="font-script text-base mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>{s.label}</div>
                  <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#a0a898" }}>Tags</div>
                <div className="flex flex-wrap gap-1.5">{proj.tags.map(t=><span key={t} className="skill-tag text-xs">{t}</span>)}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#a0a898" }}>Outils</div>
                {proj.tools.map(t=>(
                  <div key={t} className="flex items-center gap-2 py-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#5a7a40" }}/>
                    <span className="text-sm" style={{ color: "#3a3830" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Hobbies Card (expandable) ─────────────────────────────────────────────────
function HobbiesCard() {
  const [expanded, setExpanded] = useState<Record<string,boolean>>({});
  const toggle = (label: string) => setExpanded(prev => ({ ...prev, [label]: !prev[label] }));
  return (
    <div className="pt-4">
      <div className="card p-8 relative" style={rot(2)}>
        <div className="card-pin"/>
        <div className="tape-pink absolute" style={{ width: 52, top: -8, left: 44, transform: "rotate(-4deg)" }}/>
        <div className="tape-yellow absolute" style={{ width: 40, top: -8, right: 60, transform: "rotate(3deg)" }}/>
        <div className="font-script mb-0.5" style={{ color: "#d090a0", fontSize: "1rem" }}>en dehors du jeu</div>
        <h2 className="font-display mb-2" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>
          Hobbies &amp; <span style={{ color: "#3d5525" }}>inspirations</span>
        </h2>
        <p className="text-sm mb-6" style={{ color: "#7a7570" }}>
          Au-delà de la passion pour la création de projets ludiques, <span className="hl-yellow">d'autres passions nourrissent ma créativité</span> et ma façon d'aborder le Game Design.
        </p>
        <div className="space-y-5">
          {HOBBIES.map(h => {
            const open = !!expanded[h.label];
            return (
              <div key={h.label} className="rounded-2xl p-4" style={{ background: "#f5f2e8" }}>
                <div className="flex items-center gap-3 mb-2">
                  <HobbyIcon emoji={h.emoji}/>
                  <div className="font-semibold text-sm" style={{ color: "#1c1a16" }}>{h.label}</div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#5a5550" }}>
                  {open ? h.full : h.short}
                </p>
                <button
                  onClick={() => toggle(h.label)}
                  className="mt-2 text-xs font-semibold"
                  style={{ color: "#5a7a40", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {open ? "▲ Réduire" : "▼ Lire la suite"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Profile Page ──────────────────────────────────────────────────────────────
function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Hero card */}
      <div className="pt-4">
        <div className="card px-8 py-7 relative" style={rot(0)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 56, top: -8, right: 48, transform: "rotate(4deg)" }}/>
          <div className="tape-coral absolute" style={{ width: 44, top: -8, left: 36, transform: "rotate(-5deg)" }}/>
          <h1 className="font-display leading-tight mb-3" style={{ fontSize: "clamp(2.6rem,7vw,4.4rem)", lineHeight: 1.05 }}>
            <span style={{ color: "#1c1a16" }}>Game Design </span>
            <span style={{ color: "#3d5525" }}>Portfolio</span>
          </h1>
          <p className="text-base" style={{ color: "#5a5550" }}>
            Julie Manceau · <span className="hl-yellow">jeux vidéo</span> & <span className="hl-pink">jeux de société</span>
          </p>
        </div>
      </div>

      {/* About card */}
      <div className="pt-4">
        <div className="card p-8 relative" style={rot(1)}>
          <div className="card-pin"/>
          <div className="tape-blue absolute" style={{ width: 60, top: -8, right: 70, transform: "rotate(-3deg)" }}/>
          <div className="tape-green absolute" style={{ width: 40, top: -8, left: 80, transform: "rotate(6deg)" }}/>
          <div className="grid md:grid-cols-[200px_1fr] gap-8 items-start">
            <div>
              <div className="relative">
                <div className="tape-purple absolute" style={{ width: 72, top: -8, left: "50%", transform: "translateX(-50%) rotate(-2deg)" }}/>
                <div className="rounded-2xl p-5 flex flex-col items-center" style={{ background: "#e8e3d0" }}>
                  <div className="font-display text-4xl mb-2" style={{ color: "#3d3530" }}>JM</div>
                  <div className="font-script text-sm mb-3" style={{ color: "#7a7060" }}>ton portrait</div>
                  <div className="w-full h-px mb-3" style={{ background: "#d4cfc4" }}/>
                  <div className="font-script font-bold text-center" style={{ color: "#3d3530", fontFamily: "'Dancing Script', cursive", fontSize: "20px" }}>Julie Manceau</div>
                  <div className="text-xs mt-1" style={{ color: "#7a7060" }}>Game Designer · BRASSART Aix-en-Provence</div>
                </div>
              </div>
            </div>
            <div>
              <div className="font-script mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>Mais qui est-ce ?</div>
              <h2 className="font-display mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)", color: "#1c1a16" }}>Salut, moi c'est Julie</h2>
              <div className="space-y-3 text-sm leading-relaxed" style={{ color: "#3a3830" }}>
                <p>Je suis actuellement en <span className="hl-yellow">dernière année d'un cursus de 3 ans</span> dans une école de Game Design : <span className="hl-green">BRASSART Aix-en-Provence</span>.</p>
                <p>De nature curieuse, j'ai toujours été intéressée par l'origine de toute chose, même jusqu'aux étymologies, et à comment elles ont été créées. C'est pour cela que le <span className="hl-pink">Game Design est devenu une mine d'or</span> : c'est ici que l'on découvre les déroulés de création de tellement de domaines.</p>
                <p>Ce cursus m'a permis de développer un attrait pour la <span className="hl-yellow">gestion de projet, la PAO</span> et toutes réflexions concernant la <span className="hl-green">Direction Artistique, l'UI/UX et le Level design</span>.</p>
                <p>Tout m'intéresse — je suis une personne <span className="hl-pink">polyvalente</span> et toujours prête à apprendre de nouvelles choses et découvrir de nouveaux univers.</p>
                <p className="font-medium" style={{ color: "#3d5525" }}>Je suis actuellement à la recherche d'un <span className="hl-yellow">stage de 2 à 6 mois</span> en Game Design à partir de <span className="hl-pink">juillet 2027</span>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hobbies card */}
      <HobbiesCard />

      {/* Tools/Skills card */}
      <div className="pt-4">
        <div className="card p-8 relative" style={rot(3)}>
          <div className="card-pin"/>
          <div className="tape-blue absolute" style={{ width: 54, top: -8, left: 48, transform: "rotate(-3deg)" }}/>
          <div className="tape-coral absolute" style={{ width: 40, top: -8, right: 56, transform: "rotate(4deg)" }}/>
          <div className="font-script mb-0.5" style={{ color: "#d090a0", fontSize: "1rem" }}>boîte à outils</div>
          <h2 className="font-display mb-6" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>Compétences</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {TOOLS.map(t => (
              <div key={t.label} className="flex flex-col items-center gap-1.5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{ background: t.bg, color: t.color, fontFamily: "'Inter', sans-serif", letterSpacing: "0.01em" }}>
                  {t.abbr}
                </div>
                <span className="text-xs" style={{ color: "#7a7570" }}>{t.label}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-px mb-5" style={{ background: "#e8e4da" }}/>
          <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#a0a898" }}>Compétences transversales</div>
          <div className="flex flex-wrap gap-2">{SKILLS.map(s=><span key={s} className="skill-tag">{s}</span>)}</div>
        </div>
      </div>

      {/* CV card */}
      <div className="pt-4">
        <div className="card p-8 relative" style={rot(4)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 64, top: -8, left: 60, transform: "rotate(-3deg)" }}/>
          <div className="tape-purple absolute" style={{ width: 48, top: -8, right: 50, transform: "rotate(5deg)" }}/>
          <div className="font-script mb-0.5" style={{ color: "#5a7a40", fontSize: "1rem" }}>mon parcours</div>
          <h2 className="font-display mb-2" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>Formation</h2>
          <div className="space-y-4 mb-7">
            {FORMATIONS.map((item,i)=>(
              <div key={i} className="flex gap-4 items-start">
                <div className="text-xs font-semibold flex-shrink-0 mt-0.5 w-16 text-right" style={{ color: "#a0a898" }}>{item.year}</div>
                <div className="w-px self-stretch mx-1" style={{ background: "#e0ddd4" }}/>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#1c1a16" }}>{item.role}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#7a7570" }}>{item.note}</div>
                </div>
              </div>
            ))}
          </div>
          <h2 className="font-display mb-4" style={{ fontSize: "clamp(1.4rem,3vw,1.9rem)", color: "#1c1a16" }}>Expérience professionnelle</h2>
          <div className="space-y-5">
            {CV_ITEMS.map((item,i)=>(
              <div key={i} className="flex gap-4 items-start">
                <div className="text-xs font-semibold flex-shrink-0 mt-0.5 w-16 text-right" style={{ color: "#a0a898" }}>{item.year}</div>
                <div className="w-px self-stretch mx-1" style={{ background: "#e0ddd4" }}/>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#1c1a16" }}>{item.role}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#7a7570" }}>{item.note}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <a href={cvPdf} download="CV_Manceau_Julie_Game_Design.pdf" className="text-sm font-medium" style={{ color: "#5a7a40" }}>↓ Télécharger le CV complet (PDF)</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Projects Page ─────────────────────────────────────────────────────────────
function ProjetsPage({ onSelectProject, filter, setFilter }: {
  onSelectProject: (id: number) => void;
  filter: Category;
  setFilter: (c: Category) => void;
}) {
  const filtered = filter === "Tous" ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  const amb = AMBIANCE[filter];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header card */}
      <div className="pt-4">
        <div className="card px-8 py-7 relative" style={rot(0)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 60, top: -8, right: 56, transform: "rotate(3deg)" }}/>
          <div className="tape-coral absolute" style={{ width: 44, top: -8, left: 48, transform: "rotate(-4deg)" }}/>
          <div className="font-script mb-1" style={{ color: "#7a8a70", fontSize: "1rem" }}>mes travaux</div>
          <h1 className="font-display mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4rem)", color: "#1c1a16" }}>Projets</h1>
          <p className="text-sm mb-5" style={{ color: "#5a5550" }}>De l'écran au carton — chaque jeu, sa mécanique et son pourquoi.</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat=>(
              <button key={cat} onClick={()=>setFilter(cat)}
                className={`filter-pill ${filter===cat?"active":""}`}
                style={filter===cat?{ background: amb.accent, borderColor: amb.accent }:{}}
              >{cat}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Ambiance label */}
      {filter !== "Tous" && (
        <div className="flex items-center gap-2 px-1">
          <div className="w-3 h-3 rounded-full" style={{ background: amb.accent }}/>
          <p className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
            {filtered.length} projet{filtered.length > 1 ? "s" : ""} en <span style={{ color: "#fff" }}>{filter}</span>
          </p>
        </div>
      )}

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((proj, i) => (
          <div key={proj.id} className="pt-4">
            <div
              className="card cursor-pointer group relative"
              style={rot(i + 1)}
              onClick={() => onSelectProject(proj.id)}
            >
              <div className="card-pin"/>
              {[
                <div key="t" className="tape-blue absolute" style={{ width: 50, top: -8, left: 40, transform: "rotate(-3deg)" }}/>,
                <div key="t" className="tape-pink absolute" style={{ width: 44, top: -8, right: 44, transform: "rotate(4deg)" }}/>,
                <div key="t" className="tape-green absolute" style={{ width: 52, top: -8, left: 50, transform: "rotate(-5deg)" }}/>,
                <div key="t" className="tape-yellow absolute" style={{ width: 46, top: -8, right: 38, transform: "rotate(3deg)" }}/>,
                <div key="t" className="tape-purple absolute" style={{ width: 48, top: -8, left: 42, transform: "rotate(-4deg)" }}/>,
              ][i % 5]}
              <div className="p-5 pb-3">
                <div className="text-xs font-semibold" style={{ color: "#a0a898" }}>{proj.num}</div>
              </div>
              <div className="relative overflow-hidden mx-4 rounded-2xl" style={{ height: 175 }}>
                <img src={proj.img} alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  style={{ filter: "sepia(8%) contrast(1.02)" }}/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/>
                {/* Category badge */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                  style={{ background: amb.accent, opacity: 0.9 }}>{proj.category}</div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl mb-1" style={{ color: "#1c1a16" }}>{proj.title}</h3>
                <p className="text-xs italic mb-3" style={{ color: "#7a7570" }}>{proj.type} · {proj.year}</p>
                <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: "#5a5550" }}>{proj.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">{proj.tags.map(t=><span key={t} className="skill-tag text-xs">{t}</span>)}</div>
                <div className="flex justify-end">
                  <span className="text-sm font-medium group-hover:translate-x-1 transition-transform inline-block"
                    style={{ color: amb.accent }}>Voir le projet →</span>
                </div>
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
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pt-4">
        <div className="card px-8 py-7 relative" style={rot(0)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 52, top: -8, right: 40, transform: "rotate(5deg)" }}/>
          <div className="tape-blue absolute" style={{ width: 46, top: -8, left: 50, transform: "rotate(-4deg)" }}/>
          <div className="font-script mb-1" style={{ color: "#7a8a70", fontSize: "1rem" }}>restons en contact</div>
          <h1 className="font-display mb-2" style={{ fontSize: "clamp(2rem,5vw,3.5rem)", color: "#1c1a16" }}>Travaillons ensemble</h1>
          <p className="text-sm" style={{ color: "#5a5550" }}>Un projet de jeu ? Décrivez-le, je réponds sous 48h.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_290px] gap-5">
        <div className="pt-4">
          <div className="card p-8 relative" style={rot(1)}>
            <div className="tape-yellow absolute" style={{ width: 68, top: -8, left: 24, transform: "rotate(-2deg)" }}/>
            <div className="tape-coral absolute" style={{ width: 44, top: -8, right: 32, transform: "rotate(4deg)" }}/>
            {sent ? (
              <div className="text-center py-12">
                <div className="flex justify-center mb-4"><StarSolid size={40} color="#f0c840"/></div>
                <h2 className="font-display text-3xl mb-2" style={{ color: "#1c1a16" }}>Message envoyé !</h2>
                <p className="text-sm" style={{ color: "#7a7570" }}>Je vous répondrai sous 48 h.</p>
                <button onClick={()=>{setSent(false);setForm({name:"",email:"",msg:""}); }} className="mt-5 text-sm font-medium" style={{ color: "#5a7a40" }}>
                  ← envoyer un autre message
                </button>
              </div>
            ):(
              <div className="space-y-6">
                {[{key:"name",label:"Comment vous appelez-vous ?",placeholder:"Votre nom",type:"text"},
                  {key:"email",label:"Où dois-je répondre ?",placeholder:"vous@studio.com",type:"email"}].map(f=>(
                  <div key={f.key}>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#3a3830" }}>{f.label}</label>
                    <input type={f.type} className="form-input"
                      value={form[f.key as keyof typeof form]}
                      onChange={e=>setForm({...form,[f.key]:e.target.value})}
                      placeholder={f.placeholder}/>
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: "#3a3830" }}>Votre message</label>
                  <textarea className="form-input" rows={5} value={form.msg}
                    onChange={e=>setForm({...form,msg:e.target.value})}
                    placeholder="Décrivez votre jeu, ses ambitions, où vous en êtes…"/>
                </div>
                <button onClick={()=>{if(form.name&&form.email&&form.msg)setSent(true);}}
                  className="w-full py-3 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: "#3d5525", fontSize: "0.95rem" }}>
                  Envoyer le message
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="pt-4">
            <div className="card-sm p-6 relative" style={rot(2)}>
              <div className="card-pin"/>
              <div className="tape-green absolute" style={{ width: 42, top: -8, left: 30, transform: "rotate(-3deg)" }}/>
              <div className="font-script mb-3" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>directement</div>
              <div className="space-y-3">
                {[
                  {label:"Email",value:"julie12manceau@gmail.com"},
                  {label:"Basée à",value:"Bouches-du-Rhône, France"},
                  {label:"Disponible",value:"Recherche de stage (validation diplôme Game Design), bénévolat & autres projets"},
                ].map(item=>(
                  <div key={item.label}>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: "#a0a898" }}>{item.label}</div>
                    <div className="text-sm font-medium" style={{ color: "#1c1a16" }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-4">
            <div className="card-sm p-6 relative" style={rot(3)}>
              <div className="card-pin"/>
              <div className="tape-purple absolute" style={{ width: 46, top: -8, right: 28, transform: "rotate(5deg)" }}/>
              <div className="font-script mb-3" style={{ color: "#5a7a40", fontSize: "1.1rem" }}>ailleurs</div>
              <div className="space-y-2">
                {[
                  {label:"LinkedIn",value:"Julie Manceau",href:"https://www.linkedin.com/in/juliemanceau/"},
                  {label:"itch.io",value:"J0ujou",href:"https://j0ujou.itch.io"},
                ].map(item=>(
                  <div key={item.label}>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: "#a0a898" }}>{item.label}</div>
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      className="text-sm font-medium hover:underline" style={{ color: "#3d5525" }}>{item.value}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Nav ───────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { key: "profil"  as Tab, label: "Profil",  Icon: IconUser },
  { key: "projets" as Tab, label: "Projets", Icon: IconGrid },
  { key: "contact" as Tab, label: "Contact", Icon: IconMail },
];

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]                     = useState<Tab>("profil");
  const [projectDetail, setProjectDetail] = useState<number | null>(null);
  const [filter, setFilter]               = useState<Category>("Tous");

  const ambiance = tab === "projets" ? AMBIANCE[filter] : AMBIANCE["Tous"];

  function goTab(t: Tab) { setTab(t); if (t !== "projets") setProjectDetail(null); }

  return (
    <div style={{ backgroundColor: ambiance.bg, transition: "background-color 0.5s ease", minHeight: "100vh" }}>

      {/* Scattered decorations (react to ambiance) */}
      <ScatteredDecos ambiance={ambiance} />
      <UploadedDecos />

      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50" style={{ background: `${ambiance.bg}e0`, backdropFilter: "blur(12px)" }}>

        {/* Desktop row: avatar left + nav right */}
        <div className="hidden md:flex items-center justify-between px-8 py-3">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full" style={{ background: "rgba(30,26,22,0.9)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#4a4540", color: "#f0e8d8" }}>:)</div>
            <div>
              <div className="font-display text-sm leading-tight" style={{ color: "#f0e8d8" }}>Julie M.</div>
              <div className="text-xs" style={{ color: "#a09888" }}>game designer</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {NAV_ITEMS.map(({key,label,Icon})=>(
              <button key={key} onClick={()=>goTab(key)} className={`nav-pill ${tab===key?"active":""}`}
                style={tab===key?{background:ambiance.accent}:{}}>
                <Icon size={14} color={tab===key?"#fff":"#4a4540"}/>{label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: avatar row then tabs row */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-full" style={{ background: "rgba(30,26,22,0.9)" }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#4a4540", color: "#f0e8d8" }}>:)</div>
              <div>
                <div className="font-display text-xs leading-tight" style={{ color: "#f0e8d8" }}>Julie M.</div>
                <div style={{ fontSize: "0.65rem", color: "#a09888" }}>game designer</div>
              </div>
            </div>
          </div>
          {/* Mobile tabs row */}
          <div className="flex items-center justify-center gap-2 px-4 pb-3">
            {NAV_ITEMS.map(({key,label,Icon})=>(
              <button key={key} onClick={()=>goTab(key)}
                className={`nav-pill ${tab===key?"active":""}`}
                style={{ ...(tab===key?{background:ambiance.accent}:{}), fontSize:"0.82rem", padding:"7px 14px" }}>
                <Icon size={13} color={tab===key?"#fff":"#4a4540"}/>{label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="relative z-10 px-4 md:px-8 py-6 pb-16">
        {tab === "profil"  && <ProfilePage />}
        {tab === "projets" && projectDetail === null && (
          <ProjetsPage onSelectProject={id=>setProjectDetail(id)} filter={filter} setFilter={setFilter}/>
        )}
        {tab === "projets" && projectDetail !== null && (
          <ProjectDetail proj={PROJECTS[projectDetail]} onBack={()=>setProjectDetail(null)}/>
        )}
        {tab === "contact" && <ContactPage />}
      </main>
    </div>
  );
}
