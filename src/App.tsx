import { createContext, useContext, useEffect, useRef, useState } from "react";
import { englishHobbies, englishLabels, englishProjects } from "./portfolio-en";
import cvEnglish from "./imports/profile/julie-manceau-cv-en.pdf?url";
import cvFrench from "./imports/profile/julie-manceau-cv-fr.pdf?url";
import julieBird from "./imports/julie-bird.png";
import characterOne from "./imports/decorations/character-1.png";
import characterTwo from "./imports/decorations/character-2.png";
import characterThree from "./imports/decorations/character-3.png";
import doodleCrown from "./imports/decorations/doodle-crown.png";
import doodleSpiral from "./imports/decorations/doodle-spiral.png";
import doodleSpring from "./imports/decorations/doodle-spring.png";
import doodleStarburst from "./imports/decorations/doodle-starburst.png";
import doodleSun from "./imports/decorations/doodle-sun.png";
import unrealLogo from "./imports/logos/unrealengine.svg";
import unityLogo from "./imports/logos/unity.svg";
import photoshopLogo from "./imports/logos/photoshop.svg";
import indesignLogo from "./imports/logos/indesign.svg";
import miroLogo from "./imports/logos/miro.svg";
import githubLogo from "./imports/logos/github.svg";
import notionLogo from "./imports/logos/notion.svg";
import linkedinLogo from "./imports/logos/linkedin.svg";
import itchioLogo from "./imports/logos/itchio.svg";
import pencilHobby from "./imports/hobbies/pencil.png";
import attractionHobby from "./imports/hobbies/attraction.png";
import montageHobby from "./imports/hobbies/montage.png";
import wazaOverview from "./imports/waza/prototype-overview.jpg";
import wazaSession from "./imports/waza/game-session.jpg";
import wazaShahiPaneer from "./imports/waza/shahi-paneer.jpg";
import wazaKeyArt from "./imports/waza/key-art.jpg";
import wazaKarma from "./imports/waza/karma-card.jpg";
import wazaCardBack from "./imports/waza/card-back.jpg";
import wazaTamilNadu from "./imports/waza/tamil-nadu.jpg";
import wazaDalTadka from "./imports/waza/dal-tadka.jpg";
import wazaPoissonCurry from "./imports/waza/poisson-curry.jpg";
import wazaGameBox from "./imports/waza/game-box.jpg";
import hubPlatformLogo from "./imports/hub-roblox/la-plateforme.jpg";
import hubPirateArea from "./imports/hub-roblox/pirate-area.jpg";
import hubVolcanoIsland from "./imports/hub-roblox/volcano-island.jpg";
import hubGamesOverview from "./imports/hub-roblox/games-hub.jpg";
import hubCityArea from "./imports/hub-roblox/city-area.jpg";
import theatreGariguette from "./imports/theatre-ombres/gariguette-studio.webp";
import theatreConcept from "./imports/theatre-ombres/concept-art.webp";
import theatrePoster from "./imports/theatre-ombres/poster.webp";
import theatreShadowStage from "./imports/theatre-ombres/shadow-stage.webp";
import theatreMainStage from "./imports/theatre-ombres/main-stage.webp";
import theatreTicketBooth from "./imports/theatre-ombres/ticket-booth.webp";
import theatreBackstage from "./imports/theatre-ombres/backstage.webp";
import happyToyInteraction from "./imports/happy-place/toy-interaction.webp";
import happyOxygenBottle from "./imports/happy-place/oxygen-bottle.webp";
import happyBedOxygen from "./imports/happy-place/bed-oxygen.webp";
import happyTutorial from "./imports/happy-place/tutorial.webp";
import happyLogo from "./imports/happy-place/logo.webp";
import boulotLogo from "./imports/boulot-dodo/logo.png";
import boulotGameIcon from "./imports/boulot-dodo/icone-jeu.webp";
import boulotInGameScreen from "./imports/boulot-dodo/screen-in-game.webp";
import boulotPreviousLayout from "./imports/boulot-dodo/ancienne-organisation.webp";
import boulotFly from "./imports/boulot-dodo/mouche-illustration.webp";
import boulotSquashedFly from "./imports/boulot-dodo/mouche-ecrasee.webp";
import boulotCharacter from "./imports/boulot-dodo/personnage.png";
import boulotWorkingEmployee from "./imports/boulot-dodo/employe-travail.webp";
import boulotOverloadedEmployee from "./imports/boulot-dodo/employe-surcharge.webp";
import boulotDifficulty from "./imports/boulot-dodo/selecteur-difficulte.webp";
import boulotRecruitmentWheel from "./imports/boulot-dodo/roue-recrutement.webp";
import boulotJulieCard from "./imports/boulot-dodo/carte-julie.png";
import boulotFiringScreen from "./imports/boulot-dodo/ecran-licenciement.webp";
import boulotFiringPoster from "./imports/boulot-dodo/licenciement-apercu.webp";
import boulotFiringVideo from "./imports/boulot-dodo/licenciement-employe.mp4?url";
import boulotTornPaper from "./imports/boulot-dodo/feuille-dechiree.webp";
import boulotPaper from "./imports/boulot-dodo/feuille.webp";
import theatreLogo from "./imports/theatre-ombres/logo.webp";
import juliePortrait from "./imports/profile/julie-manceau.webp";
import juliePortraitAlt from "./imports/profile/julie-manceau-alt.webp";
import theatreFestivalTeam from "./imports/theatre-ombres/festival-equipe.webp";
import theatreFestivalVr from "./imports/theatre-ombres/festival-vr.webp";
import ijanooGameIcon from "./imports/ijanoo/game-icon.webp";
import ijanooGameplay from "./imports/ijanoo/gameplay.webp";
import ijanooMenu from "./imports/ijanoo/menu-principal.webp";
import ijanooTitle from "./imports/ijanoo/game-title.webp";
import ijanooCharacterSheet from "./imports/ijanoo/character-design.webp";
import ijanooIdleSprite from "./imports/ijanoo/idle-sprite.webp";
import ijanooBA2 from "./imports/ijanoo/ba2.webp";
import ijanooBackgroundAssets from "./imports/ijanoo/date-time-background-assets.webp";
import lifePoster from "./imports/life-cycle/poster.webp";
import lifeFormsLogo from "./imports/life-cycle/forms-logo.webp";
import lifeForestCharacter from "./imports/life-cycle/forest-character.webp";
import lifeFormsWheel from "./imports/life-cycle/forms-wheel.webp";
import lifeCredits from "./imports/life-cycle/credits.webp";
import lifeReincarnation from "./imports/life-cycle/reincarnation.webp";
import lifeHumanExploration from "./imports/life-cycle/human-exploration.webp";
import lifeStalkers from "./imports/life-cycle/stalkers.webp";
import lifeSacredStone from "./imports/life-cycle/sacred-stone.webp";
import lifeSwampSquirrel from "./imports/life-cycle/swamp-squirrel.webp";
import lifeFleeingBear from "./imports/life-cycle/fleeing-bear.webp";
import lifeLandscape from "./imports/life-cycle/luminous-landscape.webp";
import lifeForestView from "./imports/life-cycle/forest-view.webp";
import lifeRuins from "./imports/life-cycle/ruins.webp";
import lifeSpiritPath from "./imports/life-cycle/spirit-path.webp";

type Tab = "profil" | "projets" | "contact";
type Category = "Tous" | "Jeux vidéo" | "Jeux de société" | "Annexe";
type Language = "fr" | "en";
const LanguageContext = createContext<Language>("fr");
const translate = (language: Language, text: string) => language === "en" ? englishLabels[text] ?? text : text;
function useTranslate() {
  const language = useContext(LanguageContext);
  return (text: string) => translate(language, text);
}
function T({ children }: { children: string }) {
  return <>{useTranslate()(children)}</>;
}

// ── Category ambiance ─────────────────────────────────────────────────────────
const AMBIANCE: Record<Category, { bg: string; star: string; deco: string; accent: string }> = {
  "Tous":           { bg: "#8c9e7e", star: "#f0c840", deco: "rgba(30,50,20,0.35)",  accent: "#3d5525" },
  "Jeux vidéo":     { bg: "#7a9494", star: "#80d8d0", deco: "rgba(20,60,60,0.3)",   accent: "#2a5548" },
  "Jeux de société":{ bg: "#9a9a6c", star: "#f5d060", deco: "rgba(50,50,10,0.35)",  accent: "#4a5018" },
  "Annexe":         { bg: "#9e8a74", star: "#f0a870", deco: "rgba(60,35,15,0.35)",  accent: "#5a3820" },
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

function HobbyIcon({ src }: { src: string }) {
  return (
    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#f0ece2" }}>
      <img src={src} alt="" className="w-9 h-9 object-contain" aria-hidden="true" />
    </div>
  );
}

const PROJECT_HIGHLIGHTS = [
  { term: "jeux vidéo", className: "hl-blue" },
  { term: "jeux de société", className: "hl-coral" },
  ...[
    "projet de fin d'études",
    "intelligence artificielle",
    "gestion de projet",
    "Direction Artistique",
    "Réalité virtuelle",
    "Jeu de société",
    "Unreal Engine",
    "Roblox Studio",
    "Game Designers",
    "Sound Design",
    "Level Design",
    "Game Design",
    "gestion de production",
    "mécaniques de jeu",
    "Art Graphique",
    "Color ADD",
    "son spatialisé",
    "assets et textures",
    "énigmes environnementales",
    "système de réincarnation",
    "scénario interactif",
    "Meta Quest 3",
    "méthode Agile",
    "interface mobile",
    "UI Designer",
    "bug de l'An 2000",
    "sélection de jeux",
    "théâtre d'ombres",
    "duel de cuisine",
    "énigmes",
    "oxygène",
    "masque",
    "Game Jam",
    "UI/UX",
    "Unity",
    "MOBART",
    "prototype",
    "illustration",
    "immersion",
    "production",
    "accessibilité",
    "réincarnation",
    "BRASSART Aix-en-Provence",
    "gestion de projet, la PAO",
    "Direction Artistique, l'UI/UX et le Level design",
    "création visuelle",
    "autodidacte",
    "greyblocks",
    "playtests",
  ].map(term => ({ term, className: "hl-green" })),
  ...["9 mois", "un mois", "2 jours", "9 jours", "12 fins", "6 février 2026", "3 juin 2026", "long terme", "dernière année d'un cursus de 3 ans", "stage de 2 à 6 mois", "juillet 2027", "3 dernières années"].map(term => ({ term, className: "hl-yellow" })),
  ...[
    "polyvalence",
    "créativité",
    "cohésion",
    "accessible",
    "immersive",
    "originale",
    "unique",
    "personnel",
    "collective",
    "mystique",
    "mystérieux",
    "forte personnalité",
    "univers décalé",
    "cohésion d'équipe",
    "vision commune",
    "idée personnelle",
    "accessible à un large public",
    "univers original",
    "enfer bureaucratique",
    "vacances bien méritées",
    "triste réalité",
    "beau décor",
    "mystérieuse forêt",
    "meilleur cuisinier d'Inde",
    "Game Design est devenu pour moi une source infinie de découvertes",
    "personne polyvalente",
    "d'autres passions nourrissent ma créativité",
    "donner vie à ses pensées",
    "penser pour le joueur",
    "images, le son et le montage",
    "redécouvrir les souvenirs",
  ].map(term => ({ term, className: "hl-pink" })),
].sort((a, b) => b.term.length - a.term.length);

function highlightPattern(terms: { term: string }[]) {
  const alternatives = terms.map(({ term }) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return new RegExp(`(?<![\\p{L}\\p{N}])(${alternatives})(?![\\p{L}\\p{N}])`, "giu");
}
const PROJECT_HIGHLIGHT_PATTERN = highlightPattern(PROJECT_HIGHLIGHTS);

const EN_PROJECT_HIGHLIGHTS = [
  { term: "video games", className: "hl-blue" },
  { term: "board games", className: "hl-coral" },
  ...["graduation project", "project management", "art direction", "game design", "level design", "sound design", "Unreal Engine", "Roblox Studio", "game designers", "production management", "game mechanics", "spatial audio", "environmental puzzles", "reincarnation system", "interactive stories", "virtual reality", "Meta Quest 3", "Agile approach", "board game", "Y2K bug", "AI", "ColorADD", "UI/UX", "Unity", "MOBART", "prototype", "BRASSART Aix-en-Provence", "project management and desktop publishing", "art direction, UI/UX and level design", "visual side of a project", "greybox layouts", "playtest"].map(term => ({ term, className: "hl-green" })),
  ...["nine months", "one month", "two days", "nine days", "12 endings", "6 February 2026", "3 June 2026", "long-term", "final year of a three-year Game Design programme", "two- to six-month game design internship", "July 2027", "past three years"].map(term => ({ term, className: "hl-yellow" })),
  ...["versatile, eager to learn", "creativity", "teamwork", "accessible", "immersive", "shared vision", "original idea", "bureaucratic hell", "well-deserved holiday", "mysterious forest", "making games is an endless source of discoveries", "my other interests fuel my creativity", "bringing ideas to life", "bringing my ideas to life", "designing for players", "thinking about the player", "images, sound and editing", "rediscover those memories"].map(term => ({ term, className: "hl-pink" })),
].sort((a, b) => b.term.length - a.term.length);
const EN_PROJECT_HIGHLIGHT_PATTERN = highlightPattern(EN_PROJECT_HIGHLIGHTS);

function HighlightedProjectText({ text }: { text: string }) {
  const language = useContext(LanguageContext);
  const terms = language === "en" ? EN_PROJECT_HIGHLIGHTS : PROJECT_HIGHLIGHTS;
  const parts = text.split(language === "en" ? EN_PROJECT_HIGHLIGHT_PATTERN : PROJECT_HIGHLIGHT_PATTERN);
  const matchedTerms = parts
    .filter((_, index) => index % 2 === 1)
    .map(part => part.toLocaleLowerCase(language));
  const uniqueTerms = new Set(matchedTerms);
  const highlightedTerms = new Set<string>();

  const highlightableTerms = new Set(
    matchedTerms.filter(term => term.includes(" ") || uniqueTerms.size > 1),
  );

  if (highlightableTerms.size === 0) return <>{text}</>;

  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 !== 1) return part;

        const normalizedTerm = part.toLocaleLowerCase(language);
        if (!highlightableTerms.has(normalizedTerm) || highlightedTerms.has(normalizedTerm)) return part;

        highlightedTerms.add(normalizedTerm);
        return (
          <span
            key={`${part}-${index}`}
            className={terms.find(({ term }) => term.toLocaleLowerCase(language) === normalizedTerm)?.className}
            data-highlight-term={normalizedTerm}
          >
            {part}
          </span>
        );
      })}
    </>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const WAZA_DETAILS = {
  kind: "waza" as const,
  heroFit: "contain" as const,
  type: "Workshop — Jeu de société",
  hoverGameplay: "Les joueurs doivent réaliser un maximum de recettes en manipulant des ingrédients en bois dans une casserole cubique, à la manière d'un Tetris en 3D, afin de gagner le plus de points possibles.",
  hoverRole: [
    "Gestion de projet",
    "Conception des mécaniques",
    "Conception manuelle du prototype : assemblage, collage…",
    "Rédaction des règles du jeu",
    "Communication avec l'équipe artistique",
    "Équilibrage",
  ],
  hoverLearnings: [
    "L'importance du matériau utilisé et de son coût",
    "L'équilibrage",
    "Rédiger des règles claires pour tous",
  ],
  introduction: [
    "WAZA! est un jeu de société réalisé en première année, représentant l'Inde et un de ses plus grands piliers : la cuisine.",
    "Le prototype a été réalisé en 9 jours par une équipe de 4 Game Designers et 10 élèves en Art Graphique. Il a d'abord été présenté à des jurys, puis à des professionnels le 6 février 2026 : Camille Cherchour et Adrien Fenouillet de IELLO.",
    "Les retours constructifs et positifs nous ont donné envie de reprendre prochainement le projet afin de l'équilibrer et de l'améliorer pour pouvoir le proposer à des éditeurs de jeux.",
  ],
  pitch: "Plongez au cœur d'une rue marchande animée en Inde et incarnez un cuisinier itinérant dans un duel culinaire palpitant ! Dans WAZA!, un jeu de stratégie et de réflexion en 3D, vous devez assembler des ingrédients dans votre casserole pour concocter des recettes typiques et gagner des roupies. Optimisez vos placements et déjouez votre adversaire grâce aux cartes actions pour devenir le prestigieux Waza, le chef le plus renommé de la région. Entre gestion spatiale, coups stratégiques et saveurs exotiques, chaque partie promet un voyage unique au cœur de la cuisine indienne !",
  principle: [
    "Le but de WAZA! est de gagner le plus de points possibles en réalisant un maximum de recettes. Chaque recette rapporte plus ou moins de points selon sa difficulté.",
    "Pour les réaliser, les joueurs doivent placer des ingrédients dans une casserole cubique. À la manière d'un Tetris en 3D, aménager sa casserole pour placer les ingrédients, aux formes plus biscornues les unes que les autres, est primordial.",
    "Le joueur peut également utiliser des avantages et poser des malus à ses adversaires à l'aide de cartes action/réaction.",
    "Nous avons centré notre jeu sur la manipulation d'objets, comme des pièces complexes en bois représentant les ingrédients et de petites boîtes représentant les casseroles.",
  ],
  accessibility: "Une accessibilité supplémentaire a été pensée pour notre jeu en intégrant le Color ADD, un langage universel inclusif d'identification des couleurs, afin de permettre de différencier les différentes couleurs des cartes.",
  roleIntro: "Nous avons tous les quatre participé à la conception des mécaniques de jeu. Je me suis chargée de la gestion de production de ce premier prototype réalisé en équipe.",
  roleItems: [
    "Rédaction des règles du jeu",
    "Communication avec l'équipe d'illustration",
    "Conception manuelle du prototype",
    "Équilibrage du jeu",
  ],
  learnings: [
    "Ce projet m'a appris la polyvalence.",
    "Il m'a également permis de réfléchir à de nouveaux questionnements, notamment à travers la dimension matérielle et tactile du jeu de société.",
    "Certes, le choix du bois pour les pièces complexes est bien pour le toucher, mais nous avons appris, à la suite du jury, qu'au-delà de ça, le prix de conception est important : le bois est un bon matériau mais coûteux.",
    "J'ai également pris conscience de l'importance de la construction des règles : elles doivent être suffisamment claires et précises pour être comprises par tous les joueurs.",
    "Avec mes coéquipiers Game Designers, j'ai également pu développer des compétences en communication, création de mécaniques originales et équilibrage.",
    "La conception d'un jeu de société apporte ainsi une dimension différente à la réflexion de Game Design.",
  ],
  collaboration: [
    "Nous avons travaillé avec une équipe d'élèves en Art Graphique, qui ont fourni une esthétique exceptionnelle et unique à notre prototype.",
    "Ils ont également permis d'avoir un autre regard sur le jeu et sur la compréhension des règles.",
  ],
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Rose Roy", "Hugo Rivals", "Noé Millias"] },
    { role: "Artistes en Art Graphique", names: ["Chloé Huet", "Chloé Luciani", "Kilian Tarin", "Jade Quesada", "Estelle Bertrand", "Marjolaine Briand", "Maéva Navier", "Mathieu Moreaux", "Amélie Rousset", "Sarah Feraga"] },
  ],
  gallery: [
    { src: wazaKeyArt, alt: "L'illustration principale de WAZA!" },
    { src: wazaOverview, alt: "Vue d'ensemble du prototype WAZA!" },
    { src: wazaSession, alt: "Une partie de WAZA! en cours" },
    { src: wazaGameBox, alt: "La boîte du prototype WAZA!" },
    { src: wazaShahiPaneer, alt: "La carte recette Shahi Paneer" },
    { src: wazaDalTadka, alt: "La carte recette Dal Tadka" },
    { src: wazaPoissonCurry, alt: "La carte recette Poisson Curry" },
    { src: wazaKarma, alt: "La carte action Karma" },
    { src: wazaCardBack, alt: "Le dos d'une carte WAZA!" },
    { src: wazaTamilNadu, alt: "La carte région Tamil Nadu" },
  ],
};

const HUB_ROBLOX_DETAILS = {
  kind: "hub" as const,
  heroFit: "cover" as const,
  type: "Projet bénévole — Hub",
  hoverGameplay: "Création d'un Hub Roblox en moins d'un mois, destiné aux jeunes à partir de 8 ans fréquentant un centre social mis en place par la ville de Gardanne, avec pour objectif de leur faire découvrir différents styles de jeux disponibles sur la plateforme.",
  hoverRole: [
    "Choix d'expériences variées et adaptées",
    "Level Design et esthétique",
  ],
  hoverLearnings: [
    "Découverte de Roblox Studio",
    "Trouver des expériences adaptées à un âge cible",
  ],
  introduction: [
    "Ce projet consiste en la création d'un Hub Roblox destiné aux jeunes fréquentant un centre social mis en place par la ville de Gardanne, qui propose des ateliers et activités de loisir pour les enfants à partir de 8 ans.",
    "L'objectif était de proposer aux jeunes arrivant sur la plateforme une sélection de jeux aux styles différents, sélectionnés par Tom Meiffren et moi-même, afin de leur faire découvrir une partie de l'étendue des expériences disponibles sur Roblox.",
    "Cette sélection permet également d'éviter que les jeunes ne découvrent directement des serveurs qui ne sont pas adaptés à leur âge, ce qui constitue l'un des problèmes actuels de la plateforme.",
  ],
  hub: [
    "En moins d'un mois, nous avons créé ce Hub en utilisant exclusivement des éléments gratuits proposés par Roblox Studio.",
    "Nous avons porté une attention particulière à ce que le lieu reste agréable et immersif.",
    "Chaque portail est accompagné d'un décor permettant d'illustrer le jeu avant que le joueur ne le rejoigne pour le tester.",
  ],
  roleIntro: "Chaque tâche a été réalisée conjointement avec mon coéquipier.",
  roleItems: [
    "Sélection des jeux proposés",
    "Level Design et esthétique",
  ],
  learning: "Ce projet m'a permis de travailler sur une approche différente du Game Design, davantage centrée sur la découverte du jeu vidéo et l'expérience d'un jeune public que sur la création d'un jeu complet.",
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Tom Meiffren"] },
  ],
  gallery: [
    { src: hubGamesOverview, alt: "Vue générale du Hub Roblox et de ses portails" },
    { src: hubPlatformLogo, alt: "Logo de La Plateforme de Gardanne" },
    { src: hubPirateArea, alt: "Zone Pirate et portail vers Build a Boat" },
    { src: hubVolcanoIsland, alt: "Zone catastrophe naturelle et portail vers Natural Disaster" },
    { src: hubCityArea, alt: "Zone urbaine et portail vers Pizza Place" },
  ],
};

const BOULOT_DODO_DETAILS = {
  kind: "boulot" as const,
  heroFit: "contain" as const,
  type: "Workshop — Jeu mobile",
  hoverGameplay: "Le joueur doit gérer ses employés et leur faire traiter des dossiers tout en maintenant un équilibre entre productivité et surmenage, afin d'augmenter son salaire et atteindre son objectif.",
  hoverRole: [
    "Game Design",
    "Direction Artistique",
    "Illustrations",
    "UI/UX",
    "Support à la gestion du projet",
    "Rédaction du Game Design Document",
  ],
  hoverLearnings: [
    "Mieux comprendre le travail d'un artiste dans le jeu vidéo",
    "L'importance du confort visuel et de la surcharge cognitive",
    "L'itération des modifications pour améliorer une production",
    "Faire cohabiter deux genres de jeu différents, gestion et arcade, de manière homogène",
  ],
  introduction: [
    "Boulot Dodo Inc est un jeu mobile et accessible qui reprend le thème central du film Brazil : une bureaucratie folle et sans limite.",
    "Réalisé sur Unity dans le cadre d'un workshop d'un mois, le projet réunissait 4 Game Designers, sans participation d'une autre filière artistique.",
    "L'un des défis du projet était donc de réaliser les illustrations du jeu en limitant l'utilisation de l'intelligence artificielle. Le projet retranscrit ainsi à travers ses visuels une forte personnalité inspirée de l'univers du film.",
  ],
  pitch: "Harry est un employé d'assurance qui rêve de fuir sa vie banale. Depuis des années, il économise dans l'espoir de s'offrir un billet pour les Caraïbes. Mais, jour après jour, la même routine s'enchaîne : traitement de dossiers, coordination des équipes… La vérité est que « travailler plus pour gagner plus » n'est pas toujours si simple, et les employés que vous gérez sont loin d'être irréprochables. Entre surcharge mentale, erreurs coûteuses et décisions absurdes, vous devrez trouver le bon équilibre entre productivité et surmenage de vos employés afin de maximiser votre salaire. Sinon, vous pourrez dire adieu aux Caraïbes.",
  principle: [
    "Le joueur doit à la fois gérer ses employés et leur envoyer des papiers à traiter.",
    "Le jeu d'arcade et de gestion propose une expérience de longue durée. À la fin de chaque journée de travail, le joueur peut acheter des améliorations pour ses employés, mais également en renvoyer pour en réembaucher d'autres.",
    "Il peut développer différentes stratégies en déplaçant ses employés d'une équipe à l'autre, tout en veillant à leur type : ceux qui travaillent vite mais obtiennent de moins bons résultats, les perfectionnistes et les intermédiaires.",
    "Le joueur peut également choisir la difficulté de sa journée afin d'encaisser plus ou moins d'argent.",
    "Il progresse ainsi de semaine en semaine et doit faire augmenter sa fiche de paie.",
  ],
  artDirection: [
    "Le jeu est accompagné d'un style graphique et d'un univers décalé, permettant d'illustrer une satire de la société actuelle et de la bureaucratie.",
    "Le fait de travailler sur un univers inspiré d'un film possédant une forte personnalité nous a amenés à accorder une importance particulière à son identité visuelle.",
  ],
  roleIntro: "J'ai travaillé sur le projet avec plusieurs casquettes : Game Designer, illustratrice, UI Designer ainsi qu'un rôle de support à la gestion.",
  illustration: [
    "Étant donné que nous étions seulement 4 Game Designers, sans participation d'une autre filière, le projet se présentait comme un défi sur le plan esthétique.",
    "En ayant conscience que le thème était basé sur un film ayant une forte personnalité, il nous paraissait inconcevable d'illustrer notre jeu mobile exclusivement avec l'intelligence artificielle.",
    "Étant amateure de dessin à mes heures perdues, j'ai alors pris en charge la partie illustration du projet en parallèle de mon rôle de Game Designer.",
    "Nous avons réfléchi tous les quatre à l'ensemble du jeu et à ses mécaniques. En parallèle, j'ai réalisé la majorité des illustrations, à l'exception des icônes des améliorations. Seule une icône a été réalisé avec l'aide de l'intelligence artificielle, par manque de temps.",
  ],
  artResearch: [
    "Recherches de direction artistique",
    "Moodboard",
    "Palettes de couleurs",
  ],
  artExecution: "Après accord du groupe, j'ai réalisé les assets du jeu un à un, avec les retouches et itérations nécessaires pour obtenir le rendu souhaité.",
  uiux: "Création d'interfaces de jeu originales proposant une bonne expérience au joueur, comme l'utilisation d'une manivelle à la place d'un simple appui sur un bouton.",
  gameDesign: "Réflexion sur la cohabitation entre les genres arcade et stratégie, ainsi que brainstorming sur les rôles des employés et les bonus achetables dans la boutique.",
  management: "Aide à l'organisation du planning et à la mise à jour du Kanban.",
  gdd: "Rédaction du Game Design Document (GDD).",
  learnings: [
    "Ce projet m'a permis de mieux comprendre la dimension artistique d'un projet et le fonctionnement du travail du côté artistique, en prenant moi-même en charge une grande partie de sa réalisation.",
    "J'ai également appris l'importance du confort visuel et de la gestion de la surcharge cognitive dans une expérience de jeu : le joueur doit obtenir de nombreuses informations durant une partie. Tout afficher sans un bon agencement peut polluer sa vision et rendre le jeu incompréhensible.",
    "Enfin, ce projet m'a montré l'importance de l'itération pour faire avancer la réflexion et améliorer le rendu. Nous avons dû réfléchir à plusieurs reprises pour trouver un compromis entre les côtés arcade et gestion, car le jeu finissait par devenir long et lassant à mesure que le côté gestion prenait de l'importance.",
    "Les itérations ont aussi concerné les illustrations : il faut toujours effectuer des retouches et essayer le rendu directement en jeu pour obtenir un résultat optimal.",
  ],
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Rose Roy", "Matteo Kazandjan", "Alexis Roger"] },
  ],
  gallery: [
    { src: boulotLogo, alt: "Logo de Boulot Dodo Inc" },
    { src: boulotGameIcon, alt: "Icône du jeu" },
    { src: boulotInGameScreen, alt: "Screen In-Game" },
    { src: boulotPreviousLayout, alt: "Ancienne organisation de l'écran de jeu" },
    { src: boulotFly, alt: "Illustration de la mouche de Boulot Dodo Inc" },
    { src: boulotSquashedFly, alt: "Mouche écrasée" },
    { src: boulotCharacter, alt: "Employé" },
    { src: boulotWorkingEmployee, alt: "Employé qui travaille" },
    { src: boulotOverloadedEmployee, alt: "Employé en surcharge" },
    { src: boulotDifficulty, alt: "Sélecteur de difficulté à manivelle" },
    { src: boulotRecruitmentWheel, alt: "Illustration de la roue de recrutement" },
    { src: boulotJulieCard, alt: "Carte de Julie Manceau" },
    { src: boulotFiringScreen, alt: "Écran de Game Over" },
    {
      src: boulotFiringPoster,
      video: boulotFiringVideo,
      alt: "Licenciement d'un employé",
      description: "Un employé apparaît au centre de l'écran, puis remonte et disparaît.",
    },
    { src: boulotTornPaper, alt: "Feuille déchirée" },
    { src: boulotPaper, alt: "Feuille" },
  ],
};

const HAPPY_PLACE_DETAILS = {
  kind: "happy" as const,
  heroFit: "contain" as const,
  type: "Global Game Jam — Expérience courte",
  hoverGameplay: "Le joueur incarne un patient hospitalisé victime d'hallucinations liées à son manque d'oxygène. Il doit s'échapper d'une chambre qu'il perçoit comme un univers enfantin, en s'appuyant sur les sons et les objets qui lui permettent de retrouver progressivement la réalité, tout en surveillant son oxygène.",
  hoverRole: [
    "Level Design",
    "Communication avec l'équipe 3D",
    "Intégration des assets et textures",
    "Animations",
    "UI/UX",
    "Support au développement",
  ],
  hoverLearnings: [
    "L'importance de la cohésion d'équipe",
    "La gestion du temps et des priorités",
    "Développer le potentiel créatif d'un thème sans s'arrêter à son sens le plus courant",
  ],
  introduction: [
    "HAPPY PLACE est une démo et un jeu court de puzzle et de survie à la première personne, réalisé sur Unity lors de la Global Game Jam 2026 autour du thème « Masque ».",
    "La ville de Toulon y a proposé un grand événement tout au long de la Game Jam, avec notamment des prix réservés aux participants présents sur place. Notre équipe a obtenu le prix du meilleur Sound Design.",
    "Le projet a été réalisé en 2 jours par une équipe composée de 3 Game Designers et 4 artistes 3D.",
  ],
  pitch: "Happy Place est un jeu de puzzle et de survie à la première personne. Vous incarnez un patient hospitalisé qui semble manquer d'oxygène, ce qui provoque chez lui des hallucinations. Il doit trouver un moyen de s'échapper de cet univers enfantin et irréel en s'accrochant aux sons et aux objets qui lui rappellent la réalité. Mais pour cela, il doit faire vite et trouver sur son chemin des bouteilles d'oxygène qui lui permettront de rester en vie, car son manque d'oxygène finira par causer sa mort.",
  principle: [
    "Le but de l'expérience est de permettre au patient de s'évader de la pièce dans laquelle il se trouve.",
    "Atteint d'hallucinations et portant un masque à oxygène d'hôpital, il perçoit sa chambre comme une pièce accueillante destinée aux enfants. Mais son manque d'oxygène l'affaiblit progressivement.",
    "Autour de lui, des sons étranges provenant de différents objets attirent son attention. En interagissant avec certains d'entre eux, il les ramène progressivement à leur apparence réelle, ce qui lui permet de retrouver peu à peu la réalité.",
    "Le joueur doit alors interagir avec les différents éléments qui lui permettent de revenir à la réalité, tout en cherchant les bouteilles d'oxygène présentes dans la salle afin d'éviter de sombrer.",
    "À la fin, il découvre la véritable nature de la pièce : une vieille chambre d'hôpital désaffectée. Il peut alors fuir cette salle qu'il pensait auparavant accueillante.",
  ],
  doublePerception: [
    "Le jeu repose sur une dualité entre les deux visions de la chambre, aussi bien dans les sons que dans le style graphique et les assets.",
    "Tout a été pensé et doublé afin de différencier ces deux perceptions et de créer un contraste entre l'univers enfantin perçu par le patient et la réalité de la chambre d'hôpital.",
    "Le son occupe une place particulièrement importante dans l'expérience. Il est recommandé de jouer avec un casque ou des écouteurs afin de profiter du son spatialisé qui guide le joueur vers les objets permettant de retrouver la réalité.",
  ],
  roleIntro: [
    "J'ai travaillé sur le projet en tant que Level Designer, avec un rôle de communication avec l'équipe 3D et de support au développement.",
    "Nous avons tout d'abord réfléchi entre Game Designers à une manière originale d'aborder le thème du masque. Nous avons ensuite établi des mécaniques simples et réalisables dans le temps imparti.",
  ],
  roleItems: [
    "Conception du Level Design de la chambre",
    "Emplacement des bouteilles d'oxygène",
    "Emplacement des objets avec lesquels le joueur peut interagir",
    "Communication avec l'équipe des artistes 3D",
    "Définition du style des deux salles et des références pour les assets et textures",
    "Design des éléments d'UI",
    "Intégration des assets, textures et animations",
    "Intégration de l'UI et du menuing",
    "Support léger au développement",
  ],
  learnings: [
    "Ce projet m'a essentiellement appris l'importance du travail d'équipe et de la cohésion lors d'un projet réalisé dans un temps aussi court.",
    "Il m'a également permis de comprendre qu'un thème, même très simple, peut offrir une possibilité de création très large lorsqu'il est suffisamment réfléchi. Nous avons commencé la production plus tard que les autres groupes car nous étions bloqués sur une seule définition de « masque » : cette réflexion supplémentaire n'était donc pas à négliger.",
    "Enfin, les contraintes de la Game Jam m'ont permis de travailler davantage sur la gestion du temps et des priorités, en identifiant ce qui était nécessaire à l'expérience et ce qui pouvait être réalisé dans le temps restant. J'ai compris qu'il était parfois nécessaire de faire l'impasse sur des améliorations bénéfiques mais secondaires et chronophages pour le développement et le polish.",
  ],
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Tom Meiffren", "Rose Roy"] },
    { role: "Artistes 3D", names: ["Esteban Del Fueyo", "Coline Olivier", "Erine Lamboley", "Jérémie-Romain Ronzeau"] },
  ],
  gallery: [
    { src: happyLogo, alt: "Logo de présentation de HAPPY PLACE" },
    { src: happyToyInteraction, alt: "Interaction avec un objet dans la chambre hallucinée" },
    { src: happyOxygenBottle, alt: "Bouteille d'oxygène à récupérer pour rester en vie" },
    { src: happyBedOxygen, alt: "Recherche d'une bouteille d'oxygène près du lit" },
    { src: happyTutorial, alt: "Écran de tutoriel dans la chambre enfantine" },
  ],
  videoUrl: "https://youtu.be/tN4HXxpmdYc?si=VzwcpHYX7OYdRF3u",
};

const IJANOO_DETAILS = {
  kind: "ijanoo" as const,
  heroFit: "cover" as const,
  type: "Projet de fin d'études — Projet en cours",
  hoverGameplay: "Dans IJANOO, le joueur incarne un employé d'un centre de gestion électronique à la veille de l'an 2000. Victime d'une anomalie, il voit ses actions passées se rejouer sous forme d'échos qu'il doit exploiter comme des clones pour résoudre des énigmes et atteindre le Centre Général avant minuit.",
  hoverRole: [
    "Co-Lead et gestion de projet",
    "Lead Direction Artistique",
    "Support Level Design",
    "Communication avec des artistes",
    "UI/UX",
  ],
  introduction: [
    "IJANOO: Happy New Year! est mon projet de fin d'études. Il est actuellement en cours de développement sur le moteur de jeu Unity.",
    "Le projet a été sélectionné parmi 4 projets sur 17 pour être développé comme projet de fin d'études. Nous disposons d'une durée de production de 9 mois, avec une équipe composée de 4 Game Designers.",
    "Mon rôle de Co-Lead représente une nouvelle étape dans mon parcours : c'est un projet plus long, plus important en termes de production et particulièrement personnel, puisqu'il est né d'une idée que j'avais imaginée.",
    "Le projet étant encore en cours de production, les éléments présentés ici correspondent à son état actuel et à nos objectifs de production.",
  ],
  pitch: "IJANOO: Happy New Year! est un puzzle-platformer 2D où le joueur incarne IJANOO, un employé anonyme d'un immense centre de gestion électronique. À la veille du passage à l'an 2000, un mystérieux événement provoque une anomalie : IJANOO voit ses actions passées se rejouer sous forme d'échos. Le joueur doit alors exploiter ces échos comme des « clones » pour résoudre des énigmes environnementales, franchir des plateformes et traverser les différents pôles du centre. Son objectif : atteindre le Centre Général et réparer l'anomalie avant minuit.",
  principle: [
    "Le but du jeu est de parvenir à la fin du parcours : le Centre Général. Pour y arriver, le joueur doit résoudre des énigmes environnementales et progresser de plateforme en plateforme.",
    "L'histoire se déroule autour du thème du bug de l'an 2000, dans un monde microscopique que les humains ignorent : un centre de gestion électronique chargé de veiller au bon fonctionnement des appareils électroniques du monde.",
    "Ce centre est séparé en différents pôles, chacun ayant un rôle précis ainsi que des décors et des couleurs propres. Dans le jeu, le joueur traverse trois pôles différents avant d'atteindre le Centre Général, le cerveau du centre où se trouve le boss.",
    "L'anomalie qui se développe en IJANOO lui permet d'utiliser ses échos pour résoudre les énigmes. Chaque pôle lui permet également de développer une capacité supplémentaire.",
    "Le jeu repose ainsi sur la manipulation de compétences au service d'énigmes environnementales, le tout dans un univers unique et décalé. La narration apporte de la légèreté à l'expérience et accompagne le joueur jusqu'au dénouement de l'histoire.",
  ],
  roleIntro: "Je suis Co-Lead du projet, je pilote la direction artistique et l'UI/UX et j'apporte un soutien au Level Design.",
  projectManagement: "La gestion d'un projet de cette durée implique de nouvelles responsabilités, notamment la mise en place d'une méthode Agile avec un Gantt sur le long terme, la définition d'un scope précis et la gestion des risques et des aléas pouvant intervenir au cours de la production.",
  artDirection: [
    "Je m'occupe également de la direction artistique, ainsi que de la création des listes d'assets et de l'UI/UX, afin d'assurer une communication optimale avec les artistes et de maintenir une cohérence dans la production visuelle.",
    "La direction artistique représente un point important du projet. Je travaille donc également dans une démarche de communication avec les artistes afin de faire évoluer et concrétiser l'esthétique du jeu.",
  ],
  levelDesignSupport: "Je suis aux côtés du Lead Level Designer pour concrétiser ses idées en papier directement sur le moteur de jeu : création des greyblocks, playtests et ajustements pour un level design optimal avant de faire la version finale et esthétique des niveaux.",
  productionIntro: "La durée de production de 9 mois représente un défi différent des workshops plus courts réalisés précédemment.",
  productionNeeds: [
    "Un planning à long terme",
    "Un scope précis",
    "Une gestion des risques",
    "Un suivi des aléas de production",
    "Une communication régulière avec les différents membres de l'équipe",
    "Une démarche avec les artistes pour développer l'esthétique du jeu",
  ],
  productionConclusion: "Cette organisation doit nous permettre de faire évoluer le projet tout en gardant une vision claire de ce qui est réalisable dans le temps imparti.",
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Rose Roy", "Quentin Bres", "Maël Compin"] },
  ],
  gallery: [
    { src: ijanooMenu, alt: "Mockup du menu principal", credit: "Julie Manceau" },
    { src: ijanooTitle, alt: "Titre du jeu", credit: "Julie Manceau", background: "#1c1a16" },
    { src: ijanooGameIcon, alt: "Icône du jeu", credit: "Julie Manceau", background: "#414651" },
    { src: ijanooCharacterSheet, alt: "Planche de conception du personnage IJANOO", credit: "Cassandre Abt" },
    { src: ijanooIdleSprite, alt: "Sprite idle de IJANOO", credit: "Cassandre Abt", background: "#414651" },
    { src: ijanooBA2, alt: "Concept de BA2 (compagnon de IJANOO)", credit: "Rémy Suchet" },
    { src: ijanooBackgroundAssets, alt: "Assets de fond du Pôle Date et Heure", credit: "Romane Paillat", background: "#faf9f4" },
    { src: ijanooGameplay, alt: "Concept art de IJANOO dans le pôle Date et Heure", credit: "Romane Paillat" },
  ],
};

const THEATRE_DETAILS = {
  kind: "theatre" as const,
  heroFit: "contain" as const,
  type: "Workshop — Expérience VR",
  hoverGameplay: "Expérience immersive en réalité virtuelle créée à l'occasion de MOBART. Le joueur devient metteur en scène en assemblant des figurines pour créer ses propres histoires, avec 12 fins différentes.",
  hoverRole: [
    "Lead Game Design",
    "Narrative Design",
    "Communication avec le pôle 3D",
    "Support au développement",
  ],
  hoverLearnings: [
    "Les bases de la réalité virtuelle et de son optimisation",
    "L'importance de l'organisation et de la communication entre les pôles",
    "Les spécificités de l'écriture interactive",
  ],
  introduction: [
    "Théâtre des Ombres est une expérience accessible en réalité virtuelle.",
    "Ce projet a été réalisé en un mois, avec une équipe composée de 7 Game Designers et 12 artistes 3D. Il s'agissait de notre premier projet impliquant une communication aussi importante entre les pôles Game Design et 3D. C'est également le premier gros projet réalisé sur le moteur de jeu Unity.",
    "Il a par la suite été exposé au festival MOBART le 3 juin 2026, un festival centré sur toutes les formes d'art, où de nombreux étudiants de BRASSART Aix-en-Provence et des écoles partenaires participent et exposent.",
  ],
  pitch: "Gariguette Studio vous invite à découvrir Théâtre des Ombres, une expérience immersive où chaque mise en scène donne naissance à une histoire unique. Placez les figurines comme vous le souhaitez, expérimentez différentes situations et observez les conséquences de vos choix prendre vie sous vos yeux. Créez, testez, imaginez… et devenez le metteur en scène de votre propre récit.",
  principle: [
    "Le but de cette expérience est de construire ses propres pièces de théâtre, en totale immersion dans un univers où les figurines en bois prennent vie une fois le rideau ouvert.",
    "Le joueur contemple, cherche des figurines en bois cassées, recolle les morceaux et les place sur leurs piédestaux. La magie prend forme et l'histoire prend vie : chaque combinaison offre une fin différente.",
    "Il existe 12 fins au total, chacune animée et comptabilisée.",
    "La réalité virtuelle apporte un aspect plus immersif à l'expérience. Les contrôles restent simplifiés afin de rendre l'expérience accessible à un large public.",
  ],
  roleIntro: "J'étais Lead du pôle Game Design, avec également un rôle de communication avec le pôle 3D, de Narrative Design et de support au développement.",
  management: [
    "La gestion du projet reposait sur plusieurs leads. En Game Design, nous étions un lead, moi-même, et un co-lead. Cela permettait notamment d'assurer une bonne gestion du projet du côté Game Design lorsque je communiquais avec les artistes 3D.",
    "Cette organisation et cette communication entre les différents rôles étaient primordiales pour assurer la progression du projet, particulièrement avec une équipe aussi nombreuse.",
  ],
  threeDLeads: [
    "Gestion de projet",
    "Tech Art",
    "Direction artistique",
  ],
  narration: [
    "Avec deux autres Game Designers, nous avons également pris en charge la narration du projet.",
    "Nous avons dû réfléchir aux différentes possibilités offertes par les figurines et construire une arborescence narrative permettant de structurer les différentes histoires et leurs 12 fins.",
  ],
  developmentSupport: "J'ai également assuré un rôle de support au développement tout au long de la production.",
  learnings: [
    "Ce projet m'a permis d'apprendre énormément sur de nombreux domaines.",
    "J'ai pu découvrir les bases de la réalité virtuelle, notamment l'importance du risque de cinétose, ainsi que l'optimisation, qui représentait un défi majeur : nous devions offrir une expérience fluide avec au moins 60 FPS constants sur des Meta Quest 3, sans branchement filaire.",
    "J'ai également appris le fonctionnement d'un scénario interactif. La construction de l'arborescence nous a obligés à réfléchir aux différentes possibilités narratives et à leurs conséquences tout en gardant une cohérence entre les différentes histoires.",
    "Ce projet m'a aussi permis de comprendre l'importance de l'organisation et de la gestion pour assurer le bon fonctionnement et la cohésion d'une équipe. La communication et le lien avec les autres pôles ont été au cœur du projet, notamment dans le cadre de mon rôle de Lead Game Design et de mes échanges avec les artistes 3D.",
    "Enfin, j'ai pu constater l'importance des retours utilisateurs pour améliorer la qualité de l'expérience.",
  ],
  future: [
    "Ce projet restera pour moi celui dont je suis le plus fière pour l'instant dans l'ensemble de mon enseignement en Game Design.",
    "À l'issue de ce projet, qui a enchanté l'ensemble du groupe, nous avons créé un petit studio étudiant en souvenir, sous le nom de Gariguette Studio.",
    "Nous travaillons actuellement à faire exister réellement ce studio, avec, nous l'espérons, de nouveaux projets sous ce nom.",
  ],
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Tom Meiffren", "Alexis Roger", "Julien Lambolez", "Rose Roy", "Noé Milias", "Chloé Vastine"] },
    { role: "Artistes 3D", names: ["Laurine Campredon", "Alizée Braillon", "Alexandre Merino Romero", "Johana Grossi", "Lorena Cossio", "Layne Romand", "Noémie Marchetti", "Lisa Gasquy", "Maureen Peyron", "Thomas Berretta", "Safina Kit"] },
    { role: "Doublage", names: ["Esteban Del Fueyo"] },
  ],
  gallery: [
    { src: theatreLogo, alt: "Logo de présentation de Théâtre des Ombres" },
    { src: theatreMainStage, alt: "Backstages du théâtre avec les piédestaux" },
    { src: theatrePoster, alt: "L'affiche officielle de Théâtre des Ombres" },
    { src: theatreShadowStage, alt: "Une histoire jouée en silhouettes sur la scène" },
    { src: theatreBackstage, alt: "Une autre vue des Backstages" },
    { src: theatreTicketBooth, alt: "La billetterie de l'expérience" },
    { src: theatreConcept, alt: "Icône du jeu" },
    { src: theatreGariguette, alt: "Logo de Gariguette Studio" },
    { src: theatreFestivalTeam, alt: "L'équipe de Théâtre des Ombres au festival MOBART" },
    { src: theatreFestivalVr, alt: "Présentation de l'expérience VR au festival MOBART" },
  ],
};

const LIFE_CYCLE_DETAILS = {
  kind: "life" as const,
  heroFit: "contain" as const,
  type: "PFA —Prototype",
  hoverGameplay: "Le joueur incarne une entité de lumière capable de prendre différentes formes animales, chacune possédant ses propres capacités. Pour résoudre les énigmes et progresser, il doit apprendre à maîtriser ces formes et trouver comment mourir pour se réincarner dans celle dont il a besoin.",
  hoverRole: [
    "Développement des compétences animales",
    "Système de réincarnation",
    "Interactions environnementales",
    "Level Design",
    "Direction artistique",
    "Gestion du planning",
    "Rédaction du GDD",
  ],
  hoverLearnings: [
    "Créer des ambiances lumineuses",
    "Transformer un greybox en environnement final cohérent",
    "Comprendre l'importance du Sound Design dans l'immersion",
  ],
  introduction: [
    "LIFE CYCLE est un projet de fin d'année de première année en Game Design, réalisé sur Unreal Engine.",
    "Sélectionné parmi les 4 projets de fin d'année, il a été développé pendant un mois sous la forme d'une démo jouable, à partir d'une idée proposée par un camarade de classe.",
  ],
  pitch: "LIFE CYCLE est un jeu vidéo d'énigmes qui plonge le joueur dans un univers mystique et mystérieux. Le joueur incarne une entité de lumière capable de prendre différentes formes animales, chacune possédant ses propres capacités. Pour progresser et résoudre les énigmes, il devra comprendre quelle forme utiliser selon les obstacles rencontrés. Mais pour changer de forme, il devra trouver un moyen de mourir afin de se réincarner dans la forme souhaitée.",
  principleIntro: "Le but principal du joueur est de retrouver ses différentes formes animales et de réapprendre leurs capacités afin de progresser à travers les énigmes et, à terme, faire face aux rôdeurs et ramener ses semblables.",
  principleItems: [
    "Explorer l'environnement",
    "Résoudre des énigmes en utilisant la forme animale adaptée",
    "Comprendre les capacités de chaque forme",
    "Provoquer sa propre mort lorsque nécessaire afin de se réincarner dans une autre forme",
    "Combiner les capacités et les formes pour progresser dans des énigmes de plus en plus complexes",
  ],
  principleConclusion: "Le jeu repose ainsi sur l'utilisation des attributs et pouvoirs propres à chaque animal, au service de la résolution d'énigmes environnementales.",
  roleIntro: "J'ai été l'une des principales développeuses du projet, notamment sur les mécaniques de gameplay.",
  developmentItems: [
    "Développement des compétences propres à chaque animal",
    "Système de choix de réincarnation",
    "Événements et interactions avec l'environnement",
  ],
  otherRoles: [
    { title: "Direction artistique", text: "Création des différents moodboards et contributions à la direction artistique du jeu." },
    { title: "Level Design", text: "Participation à la réalisation du Level Design in game, notamment à travers l'intégration des assets et la création des ambiances lumineuses." },
    { title: "Gestion de production", text: "Gestion du planning et création de la liste d'assets destinée aux artistes 3D." },
    { title: "Game Design", text: "Rédaction du Game Design Document." },
  ],
  learnings: [
    "Ce projet m'a permis de développer mes compétences sur plusieurs aspects de la production, notamment la création d'ambiances lumineuses et la transformation d'un Level Design en greybox en un environnement final cohérent avec les moodboards.",
    "J'ai notamment compris que cette étape représente un travail important et long, qui aurait mérité davantage de temps et d'attention sur ce projet. Un travail plus poussé sur les décors aurait permis d'obtenir un rendu plus naturel et de mieux dissimuler l'aspect géométrique du Level Design initial.",
    "Même si je n'ai pas directement participé à la réalisation du Sound Design, ce projet m'a également fait prendre conscience de son importance. C'est un élément qui peut sembler rapide à produire et parfois secondaire, mais qui demande finalement du temps et reste indispensable à l'immersion et à l'ambiance du jeu.",
    "C'est notamment pour cette raison que nous avions choisi de réaliser nous-mêmes les musiques du jeu, avec un membre de l'équipe qui enregistrait des morceaux de handpan.",
  ],
  team: [
    { role: "Game Designers", names: ["Julie Manceau", "Rose Roy", "Alexis Roger", "Noé Milias", "Chloé Vastine"] },
    { role: "Artistes 3D", names: ["Layne Romand", "Noémie Marchetti", "Lorena Cossio"] },
  ],
  gallery: [
    { src: lifePoster, alt: "Affiche de LIFE CYCLE" },
    { src: lifeCredits, alt: "Crédits" },
    { src: lifeReincarnation, alt: "Réincarnation de l'entité de lumière" },
    { src: lifeHumanExploration, alt: "Le joueur en humain découvrant la forêt" },
    { src: lifeStalkers, alt: "Interaction entre 2 rôdeurs" },
    { src: lifeSacredStone, alt: "Le joueur en loup face au rocher sacré" },
    { src: lifeSwampSquirrel, alt: "Le joueur en écureuil dans les marécages" },
    { src: lifeFleeingBear, alt: "Le joueur en ours fuyant les rôdeurs" },
    { src: lifeForestCharacter, alt: "Humain dans la forêt" },
    { src: lifeFormsLogo, alt: "Logo de LIFE CYCLE" },
    { src: lifeFormsWheel, alt: "Roue de réincarnation" },
    { src: lifeLandscape, alt: "Zone du marécage" },
    { src: lifeForestView, alt: "Vue panoramique de la forêt" },
    { src: lifeRuins, alt: "Vue d'ensemble des ruines" },
    { src: lifeSpiritPath, alt: "Interaction entre le joueur et une branche d'arbre" },
  ],
};

const PROJECTS = [
  { id: 0, num: "N°07", title: "WAZA!",                   category: "Jeux de société", year: "2024", sortDate: 2024,
    type: "Workshop",
    tagline: "Affrontez votre adversaire dans un duel de cuisine sans répit pour être le meilleur cuisinier d'Inde.",
    desc: "Un duel culinaire en 3D où les joueurs manipulent des ingrédients en bois pour réaliser un maximum de recettes.",
    challenge: "Créer une casserole cubique lisible, équilibrer les pièces et écrire des règles accessibles dans un temps de production très court.",
    result: "Un prototype présenté à des jurys puis à Camille Cherchour et Adrien Fenouillet de IELLO.",
    tags: ["Stratégie", "2 joueurs", "Prototype", "ColorADD", "Inde", "Cuisine", "Assemblage"],
    img: wazaKeyArt,
    tools: ["Prototype manuel", "Gestion de projet", "Équilibrage", "Rédaction de règles"],
    details: WAZA_DETAILS },
  { id: 1, num: "N°02", title: "Boulot Dodo Inc",          category: "Jeux vidéo", year: "2026", sortDate: 2026,
    type: "Workshop",
    tagline: "Gérez votre équipe et survivez à l'enfer bureaucratique pour espérer des vacances bien méritées.",
    desc: "Le joueur gère des employés, traite des dossiers et cherche l'équilibre entre productivité, erreurs coûteuses et surcharge mentale.",
    challenge: "Créer une identité visuelle forte à quatre Game Designers, avec le moins possible d'intelligence artificielle, tout en conservant une interface mobile lisible.",
    result: "Un workshop Unity d'un mois réunissant Game Design, illustration, UI/UX et gestion de production.",
    tags: ["Mobile", "Arcade", "Gestion", "Unity"],
    img: boulotLogo,
    tools: ["Unity", "Illustration", "UI/UX", "Kanban", "GDD"],
    details: BOULOT_DODO_DETAILS },
  { id: 2, num: "N°03", title: "HAPPY PLACE",             category: "Jeux vidéo", year: "2026", sortDate: 2026,
    type: "Global Game Jam",
    tagline: "Respirez de l'oxygène à travers un masque et découvrez la triste réalité qui se cache derrière ce beau décor.",
    desc: "Un patient hospitalisé doit retrouver la réalité en suivant les sons et les objets qui traversent ses hallucinations, tout en surveillant son oxygène.",
    challenge: "Créer deux perceptions complètes d'une même chambre, un guidage sonore spatial et une boucle de survie en seulement deux jours.",
    result: "Prix du meilleur Sound Design lors de la Global Game Jam 2026 organisée à Toulon.",
    tags: ["Puzzle", "Survie", "Game Jam", "Prix du Sound Design", "Unity"],
    img: happyLogo,
    tools: ["Unity", "Level Design", "UI/UX", "Intégration"],
    details: HAPPY_PLACE_DETAILS },
  { id: 3, num: "N°01", title: "IJANOO: Happy New Year!", category: "Jeux vidéo", year: "2026–2027 · En cours", sortDate: 2027,
    type: "Projet de fin d'études",
    tagline: "Résolvez des énigmes dans un univers original inspiré du bug de l'An 2000.",
    desc: "Un puzzle-platformer 2D où les échos des actions passées deviennent des clones permettant de résoudre des énigmes environnementales.",
    challenge: "Piloter une production de 9 mois, fédérer une vision commune et anticiper les risques autour d'un projet personnel devenu collectif.",
    result: "Projet actuellement en cours de développement sur Unity.",
    tags: ["Projet en cours", "Puzzle-platformer", "2D", "Unity"],
    img: ijanooMenu,
    tools: ["Gestion de projet", "Direction artistique", "UI/UX", "Support développement"],
    details: IJANOO_DETAILS },
  { id: 5, num: "N°05", title: "Théâtre des Ombres",        category: "Jeux vidéo", year: "2025-2026\u00a0\u00a0", sortDate: 2025,
    type: "Workshop",
    tagline: "Construisez votre propre histoire dans un théâtre d'ombres abandonné.",
    desc: "Le joueur devient metteur en scène en assemblant et réparant des figurines en bois qui prennent vie lorsque le rideau s'ouvre.",
    challenge: "Coordonner les pôles Game Design et 3D, construire une arborescence de 12 fins et maintenir 60 FPS constants sur Meta Quest 3.",
    result: "Expérience exposée au festival MOBART le 3 juin 2026 et naissance de Gariguette Studio.",
    tags: ["Réalité virtuelle", "Narratif", "Festival", "Scénario interactif", "Unity"],
    img: theatrePoster,
    tools: ["Unity", "Meta Quest 3", "Narrative Design", "Level Design"],
    details: THEATRE_DETAILS },
  { id: 6, num: "N°06", title: "LIFE CYCLE",                category: "Jeux vidéo", year: "2025", sortDate: 2025,
    type: "Projet de fin d'année",
    tagline: "Résolvez des énigmes dans une mystérieuse forêt en vous réincarnant en différents êtres vivants.",
    desc: "Une entité de lumière apprend à maîtriser différentes formes animales et doit provoquer sa propre mort pour se réincarner dans celle dont elle a besoin.",
    challenge: "Concevoir les compétences animales, le système de réincarnation et un environnement final cohérent à partir du greybox.",
    result: "Une démo jouable réalisée en un mois par une équipe de 5 personnes.",
    tags: ["Puzzle", "Unreal Engine", "Réincarnation", "Prototype"],
    img: lifePoster,
    tools: ["Unreal Engine", "Blueprint", "Level Design", "Direction artistique", "GDD"],
    details: LIFE_CYCLE_DETAILS },
  { id: 4, num: "N°04", title: "Hub Roblox",               category: "Annexe", year: "2026", sortDate: 2026,
    type: "Projet bénévole",
    tagline: "Découvrez une sélection de jeux qui ont façonné ce que Roblox est devenu aujourd'hui.",
    desc: "Un espace immersif qui permet à un jeune public de découvrir une sélection d'expériences Roblox variées et adaptées.",
    challenge: "Créer un hub lisible et attractif uniquement avec des éléments gratuits, tout en guidant les jeunes vers des serveurs adaptés à leur âge.",
    result: "Un environnement complet construit en moins d'un mois avec des portails thématiques illustrant chaque expérience.",
    tags: ["Roblox Studio", "Médiation", "Bénévolat"],
    img: hubGamesOverview,
    tools: ["Level Design", "Sélection de jeux", "Roblox Studio"],
    details: HUB_ROBLOX_DETAILS },
];

const CATEGORIES: Category[] = ["Tous", "Jeux vidéo", "Jeux de société", "Annexe"];

type Project = (typeof PROJECTS)[number];
type ProjectDetails = Project["details"];
const ITCH_PAGES: Partial<Record<ProjectDetails["kind"], string>> = {
  life: "https://lhelm7.itch.io/life-cycle",
  waza: "https://h33o.itch.io/waza",
  theatre: "https://padi6613ar.itch.io/theatre-des-ombres",
  happy: "https://lhelm7.itch.io/happy-place",
};

function localizeDetails(details: ProjectDetails, language: Language): ProjectDetails {
  if (language === "fr") return details;
  const gallery = <Image extends { alt: string },>(images: Image[], captions: string[]) =>
    images.map((image, index) => ({ ...image, alt: captions[index] ?? image.alt }));
  switch (details.kind) {
    case "waza": return { ...details, ...englishProjects.waza, gallery: gallery(details.gallery, englishProjects.waza.captions) };
    case "hub": return { ...details, ...englishProjects.hub, gallery: gallery(details.gallery, englishProjects.hub.captions) };
    case "boulot": return { ...details, ...englishProjects.boulot, gallery: gallery(details.gallery, englishProjects.boulot.captions) };
    case "happy": return { ...details, ...englishProjects.happy, gallery: gallery(details.gallery, englishProjects.happy.captions) };
    case "ijanoo": return { ...details, ...englishProjects.ijanoo, gallery: gallery(details.gallery, englishProjects.ijanoo.captions) };
    case "theatre": return { ...details, ...englishProjects.theatre, gallery: gallery(details.gallery, englishProjects.theatre.captions) };
    case "life": return { ...details, ...englishProjects.life, gallery: gallery(details.gallery, englishProjects.life.captions) };
  }
}

function ItchProjectLink({ project, accent }: { project: Project; accent: string }) {
  const t = useTranslate();
  const href = ITCH_PAGES[project.details.kind];
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      aria-label={`${t("Voir sur itch.io")} — ${project.title}`}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white hover:underline"
      style={{ background: accent }}>
      {t("Voir sur itch.io")} <span aria-hidden="true">↗</span>
    </a>
  );
}

const HOBBIES = [
  {
    icon: pencilHobby,
    label: "Le dessin",
    short: "Depuis petite, donner vie à ses pensées est le plus grand des pouvoirs.",
    full: "Cela a toujours fait partie de ma vie. Depuis petite, donner vie à mes pensées est le plus grand des pouvoirs. Il m'arrive de dessiner pour le loisir ou même lors de projets en tant qu'autodidacte. Cela m'apprend à explorer le côté création visuelle d'un projet et de comprendre leur manière de travailler.",
    hl: ["création visuelle", "autodidacte"],
  },
  {
    icon: attractionHobby,
    label: "Les parcs d'attractions",
    short: "Un lien fort avec la création et l'immersion — penser pour le visiteur, c'est penser pour le joueur.",
    full: "Il y a un lien fort avec la création et l'immersion. Que cela soit des décors thématiques, le lore des attractions, les files d'attente, et même les sensations qu'elles me procurent, je ne me sentirai jamais mieux ailleurs que dans un endroit coupé du présent qui offre à tout le monde une pause et un moment de bonheur. Cette passion m'inspire énormément : chaque décor, chaque réflexion qu'un scénographe a effectuée pour embellir le parc, c'est exactement la réflexion que doit avoir un game designer. Penser pour le visiteur, c'est comme penser pour le joueur. Le feeling, l'immersion : là est le plus important.",
    hl: ["immersion", "feeling", "penser pour le joueur"],
  },
  {
    icon: montageHobby,
    label: "Le montage",
    short: "Raconter une expérience personnelle à travers les images, le son et le montage.",
    full: "Le souvenir est une des choses les plus importantes à mes yeux. Pour les conserver, je réalise avec mon meilleur ami des montages de vlogs de séjours en vacances. Raconter une expérience personnelle à travers les images, le son et le montage permet de redécouvrir les souvenirs d'une autre manière.",
    hl: ["images, le son et le montage", "redécouvrir les souvenirs"],
  },
];
const SKILLS = ["System design","Équilibrage","Prototypage","Narration","Réflexions artistiques"];

const TOOLS = [
  { label: "Unreal",      bg: "#1a1a1a", logo: unrealLogo,     invert: true  },
  { label: "Unity",       bg: "#f0ece2", logo: unityLogo,      invert: true  },
  { label: "Photoshop",   bg: "#001e36", logo: photoshopLogo,  invert: false },
  { label: "InDesign",    bg: "#49021f", logo: indesignLogo,   invert: false },
  { label: "Miro",        bg: "#ffd02f", logo: miroLogo,       invert: false },
  { label: "GitHub",      bg: "#24292e", logo: githubLogo,     invert: true  },
  { label: "Notion",      bg: "#f0ece2", logo: notionLogo,     invert: false },
];

// ── Floating decorations (scattered) ─────────────────────────────────────────
function ScatteredDecos({ ambiance }: { ambiance: typeof AMBIANCE["Tous"] }) {
  const { star } = ambiance;
  return (
    <>
      {/* Left column — varied heights */}
      <div className="fixed pointer-events-none" style={{ top: 80,  left: 8,  transform: "rotate(-12deg)", zIndex: 0 }}><StarSolid size={34} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 235, left: 28, transform: "rotate(9deg)", zIndex: 0 }}><Sparkle4 size={14} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 405, left: 6, transform: "rotate(-8deg)", zIndex: 0 }}><StarSolid size={18} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 550, left: 22, transform: "rotate(5deg)",   zIndex: 0 }}><Sparkle4 size={18} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 690, left: 24, transform: "rotate(13deg)", zIndex: 0 }}><StarSolid size={22} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 180, left: 12, transform: "rotate(12deg)",  zIndex: 0 }}><DiamondSpark size={16} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 28, left: 30, transform: "rotate(-5deg)", zIndex: 0 }}><Sparkle4 size={20} color={star}/></div>

      {/* Right column — varied heights */}
      <div className="fixed pointer-events-none" style={{ top: 95,  right: 14, transform: "rotate(14deg)",  zIndex: 0 }}><DiamondSpark size={20} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 165, right: 8,  transform: "rotate(-9deg)",  zIndex: 0 }}><Sparkle4 size={24} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 255, right: 30, transform: "rotate(6deg)", zIndex: 0 }}><Sparkle4 size={14} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 340, right: 6,  transform: "rotate(-11deg)", zIndex: 0 }}><StarSolid size={24} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 465, right: 26, transform: "rotate(8deg)", zIndex: 0 }}><StarSolid size={18} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ top: 640, right: 8, transform: "rotate(-12deg)", zIndex: 0 }}><Sparkle4 size={20} color={star}/></div>
      <div className="fixed pointer-events-none" style={{ bottom: 215, right: 28, transform: "rotate(5deg)", zIndex: 0 }}><StarSolid size={15} color={star}/></div>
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

function ProjectCarousel({ images, title, eyebrow, accent = "#5a7a40" }: {
  images: Array<{ src: string; alt: string; background?: string; credit?: string; video?: string; description?: string }>;
  title: string;
  eyebrow: string;
  accent?: string;
}) {
  const t = useTranslate();
  const [activeImage, setActiveImage] = useState(0);
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const currentImage = images[activeImage];
  const markFailed = () => setFailedMedia(previous => ({ ...previous, [currentImage.src]: true }));
  const showPrevious = () => setActiveImage(index => (index - 1 + images.length) % images.length);
  const showNext = () => setActiveImage(index => (index + 1) % images.length);

  return (
    <section className="pt-4">
      <div className="font-script text-lg mb-1" style={{ color: accent }}>{t(eyebrow)}</div>
      <div className="flex items-end justify-between gap-4 mb-4">
        <h2 className="font-display text-3xl" style={{ color: "#1c1a16" }}>{t(title)}</h2>
        <div className="text-xs font-semibold" style={{ color: "#8b7d6b" }}>{activeImage + 1} / {images.length}</div>
      </div>

      <figure className="rounded-3xl overflow-hidden p-3 md:p-4" style={{ background: "#f0ece2" }}>
        <div className="relative">
          {failedMedia[currentImage.src] ? (
            <div className="flex h-72 flex-col items-center justify-center rounded-2xl bg-[#e5ead8] px-16 text-center text-sm font-medium md:h-[430px]">
              {t(currentImage.video ? "Vidéo indisponible" : "Image indisponible")}
              {currentImage.video && (
                <a className="inline-flex min-h-11 items-center underline" href={currentImage.video} target="_blank" rel="noopener noreferrer">
                  {t("Ouvrir la vidéo")}
                </a>
              )}
            </div>
          ) : currentImage.video ? (
            <video
              key={currentImage.src}
              src={currentImage.video}
              poster={currentImage.src}
              aria-label={currentImage.alt}
              controls
              playsInline
              preload="metadata"
              className="mx-auto h-72 max-w-full rounded-2xl bg-[#1c1a16] object-contain md:h-[430px]"
              onError={markFailed}
            />
          ) : (
            <img
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.alt}
              className="w-full h-72 md:h-[430px] object-contain rounded-2xl"
              style={{ backgroundColor: currentImage.background }}
              onError={markFailed}
            />
          )}
          <button
            type="button"
            onClick={showPrevious}
            aria-label={t("Afficher l'image précédente")}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-xl transition-transform hover:scale-105"
            style={{ background: "rgba(250,249,244,0.92)", color: accent, boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label={t("Afficher l'image suivante")}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-xl transition-transform hover:scale-105"
            style={{ background: "rgba(250,249,244,0.92)", color: accent, boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}
          >
            ›
          </button>
        </div>
        <figcaption aria-live="polite" className="text-sm text-center px-3 pt-3 pb-1" style={{ color: "#5a5550" }}>
          {currentImage.alt}
          {currentImage.credit && <span className="block">{t("Crédits :")} {currentImage.credit}</span>}
          {currentImage.description && <span className="block pt-1">{t(currentImage.description)}</span>}
        </figcaption>
      </figure>

      <div className="flex gap-2 overflow-x-auto py-3" aria-label={`${t("Miniatures")} — ${t(title)}`}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveImage(index)}
            aria-label={`${t(image.video ? "Afficher la vidéo" : "Afficher")} — ${image.alt}`}
            aria-pressed={activeImage === index}
            className="relative flex-shrink-0 w-16 h-14 rounded-xl overflow-hidden transition-opacity"
            style={{ border: activeImage === index ? `3px solid ${accent}` : "3px solid transparent", opacity: activeImage === index ? 1 : 0.62, backgroundColor: image.background }}
          >
            <img src={image.src} alt="" className={`w-full h-full ${image.background ? "object-contain" : "object-cover"}`} aria-hidden="true" />
            {image.video && <span aria-hidden="true" className="absolute inset-0 m-auto grid size-7 place-items-center rounded-full bg-[#1c1a16] text-sm text-white">▶</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

function WazaProjectContent({ details }: {
  details: typeof WAZA_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#5a7a40" }}><T>le projet</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Une cuisine indienne à manipuler</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8 relative">
        <div className="font-script text-xl mb-3" style={{ color: "#75512f" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#3d3026" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <div className="grid grid-cols-1 gap-6">
        <section className="project-principle-block rounded-3xl p-6 md:p-8">
          <h2 className="font-display text-2xl mb-4" style={{ color: "#1c1a16" }}><T>Principe du jeu</T></h2>
          <div className="space-y-3">
            {details.principle.map(paragraph => (
              <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
            ))}
          </div>
        </section>
        <section className="rounded-3xl p-6 md:p-8" style={{ background: "#e5ead8" }}>
          <div className="font-script text-lg mb-2" style={{ color: "#5a7a40" }}><T>pour tous les joueurs</T></div>
          <h2 className="font-display text-2xl mb-4" style={{ color: "#1c1a16" }}><T>Accessibilité</T></h2>
          <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.accessibility} /></p>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <section className="project-role-block rounded-3xl p-6 md:p-8">
          <h2 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>
          <ul className="project-list-grid">
            {details.roleItems.map(item => (
              <li key={item} className="project-list-item">
                <span aria-hidden="true" style={{ color: "#5a7a40" }}>•</span><span><HighlightedProjectText text={item} /></span>
              </li>
            ))}
          </ul>
        </section>
        <section className="project-learning-block rounded-3xl p-6 md:p-8">
          <h2 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
          <div className="space-y-3">
            {details.learnings.map(paragraph => (
              <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#eee8dc" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#5a7a40" }}><T>un projet collectif</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Collaboration avec l'Art Graphique</T></h2>
        <div className="space-y-2">
          {details.collaboration.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <ProjectTeam groups={details.team} accent="#5a7a40" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie WAZA!"
        eyebrow="le prototype en images"
      />
    </div>
  );
}

function HubRobloxProjectContent({ details }: {
  details: typeof HUB_ROBLOX_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#7a6048" }}><T>le projet</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Un point d'entrée adapté aux jeunes</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#e6eadf" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#5a714e" }}><T>construit en moins d'un mois</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Le Hub</T></h2>
        <div className="space-y-3">
          {details.hub.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-5">
        <section className="project-role-block rounded-3xl p-6">
          <h2 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>
          <ul className="project-list-grid">
            {details.roleItems.map(item => (
              <li key={item} className="project-list-item">
                <span aria-hidden="true" style={{ color: "#6f825f" }}>•</span><span><HighlightedProjectText text={item} /></span>
              </li>
            ))}
          </ul>
        </section>
        <section className="project-learning-block rounded-3xl p-6">
          <h2 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
          <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.learning} /></p>
        </section>
      </div>

      <ProjectTeam groups={details.team} accent="#7a6048" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie du Hub"
        eyebrow="les espaces en images"
        accent="#5a3820"
      />
    </div>
  );
}

function ProjectTeam({ groups, accent }: {
  groups: Array<{ role: string; names: string[] }>;
  accent: string;
}) {
  return (
    <section className="rounded-3xl p-6 md:p-8" style={{ background: "#eee8dc" }}>
      <div className="font-script text-lg mb-1" style={{ color: accent }}><T>les personnes derrière le projet</T></div>
      <h2 className="font-display text-3xl mb-5" style={{ color: "#1c1a16" }}><T>Équipe du projet</T></h2>
      <div className={`grid gap-6 ${groups.length > 1 ? "md:grid-cols-2" : ""}`}>
        {groups.map(group => (
          <div key={group.role}>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: accent }}><T>{group.role}</T></h3>
            <div className="flex flex-wrap gap-2">
              {group.names.map(name => (
                <span key={name} className="rounded-full px-3 py-1.5 text-sm" style={{ background: "rgba(255,255,255,0.65)", color: "#4a4540" }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BoulotDodoProjectContent({ details }: {
  details: typeof BOULOT_DODO_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#526c78" }}><T>le projet</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>La bureaucratie comme terrain de jeu</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-xl mb-3" style={{ color: "#526c78" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#303b40" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <section className="project-principle-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Principe du jeu</T></h2>
        <div className="space-y-3">
          {details.principle.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#eee0d7" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#8a5f48" }}><T>un univers dessiné à la main</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Direction artistique</T></h2>
        <div className="space-y-3">
          {details.artDirection.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="project-role-block">
        <div className="font-script text-lg mb-1" style={{ color: "#526c78" }}><T>plusieurs casquettes</T></div>
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>

        <div className="space-y-5">
          <div className="project-role-panel rounded-3xl p-6">
            <h3 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Direction artistique &amp; illustrations</T></h3>
            <div className="space-y-3 mb-4">
              {details.illustration.map(paragraph => (
                <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-2 mb-4">
              {details.artResearch.map(item => (
                <div key={item} className="project-role-panel rounded-xl px-3 py-2 text-sm font-semibold text-center" style={{ color: "#6f4d42" }}><HighlightedProjectText text={item} /></div>
              ))}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.artExecution} /></p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: "UI/UX", text: details.uiux },
              { title: "Game Design", text: `${details.gameDesign} ${details.gdd}` },
              { title: "Support à la gestion", text: details.management },
            ].map(item => (
              <div key={item.title} className="project-role-panel rounded-3xl p-5">
                <h3 className="font-display text-xl mb-2" style={{ color: "#1c1a16" }}><T>{item.title}</T></h3>
                <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={item.text} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="project-learning-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
        <div className="space-y-3">
          {details.learnings.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <ProjectTeam groups={details.team} accent="#526c78" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie Boulot Dodo Inc"
        eyebrow="illustrations et interfaces"
        accent="#526c78"
      />
    </div>
  );
}

function HappyPlaceProjectContent({ details }: {
  details: typeof HAPPY_PLACE_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#6c5b86" }}><T>le projet</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Deux jours entre rêve et réalité</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <a
        href={details.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-3xl p-5 md:p-6 flex items-center justify-between gap-5 transition-transform hover:-translate-y-0.5"
        style={{ background: "#e8e1ed", color: "#322940" }}
      >
        <div>
          <div className="font-script text-lg mb-1" style={{ color: "#6c5b86" }}><T>voir le projet en mouvement</T></div>
          <div className="font-display text-2xl"><T>Vidéo de présentation</T></div>
        </div>
        <span className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 transition-transform group-hover:scale-105" style={{ background: "#6c5b86", color: "#fff" }} aria-hidden="true">▶</span>
      </a>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-xl mb-3" style={{ color: "#526c78" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#303b40" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <section className="project-principle-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Principe de l'expérience</T></h2>
        <div className="space-y-3">
          {details.principle.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#eee0e8" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#795b75" }}><T>hallucination et réalité</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Une double perception</T></h2>
        <div className="space-y-3">
          {details.doublePerception.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="project-role-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
        <div className="space-y-3 mb-5">
          {details.roleIntro.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
        <div className="project-list-grid">
          {details.roleItems.map(item => (
            <div key={item} className="project-list-item">
              <span aria-hidden="true" style={{ color: "#5a7a40" }}>•</span><span><HighlightedProjectText text={item} /></span>
            </div>
          ))}
        </div>
      </section>

      <section className="project-learning-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
        <div className="space-y-3">
          {details.learnings.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <ProjectTeam groups={details.team} accent="#6c5b86" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie HAPPY PLACE"
        eyebrow="l'expérience en images"
        accent="#6c5b86"
      />
    </div>
  );
}

function IjanooProjectContent({ details }: {
  details: typeof IJANOO_DETAILS;
}) {
  const t = useTranslate();
  return (
    <div className="space-y-6">
      <div className="rounded-2xl px-5 py-4 flex items-center gap-3" style={{ background: "#f5edc7" }}>
        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: "#d39b24", boxShadow: "0 0 0 5px rgba(211,155,36,0.16)" }} />
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#8a671d" }}><T>Projet en cours</T></div>
          <div className="text-sm mt-0.5" style={{ color: "#4a4030" }}><HighlightedProjectText text={t("Production de 9 mois sur Unity — les contenus présentés reflètent l'état actuel du projet.")} /></div>
        </div>
      </div>

      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#5d6f8a" }}><T>projet de fin d'études</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Une idée personnelle devenue collective</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-xl mb-3" style={{ color: "#5d6f8a" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#303946" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <section className="project-principle-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Principe du jeu</T></h2>
        <div className="space-y-3">
          {details.principle.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="project-role-block">
        <div className="font-script text-lg mb-1" style={{ color: "#5d6f8a" }}><T>pilotage et vision</T></div>
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>
        <div className="grid grid-cols-1 gap-5">
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}>Co-Lead</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.projectManagement} /></p>
          </div>
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}><T>Direction artistique &amp; UI/UX</T></h3>
            <div className="space-y-3">
              {details.artDirection.map(paragraph => (
                <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
              ))}
            </div>
          </div>
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}><T>Support au Level Design</T></h3>
            <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.levelDesignSupport} /></p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#e3e8ec" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#5d6f8a" }}><T>neuf mois de production</T></div>
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Production et gestion de projet</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.productionIntro} /></p>
        <div className="grid sm:grid-cols-2 gap-2 mb-5">
          {details.productionNeeds.map(item => (
            <div key={item} className="flex gap-2 rounded-xl px-3 py-2 text-sm" style={{ background: "rgba(255,255,255,0.55)", color: "#4a4540" }}>
              <span aria-hidden="true" style={{ color: "#5d6f8a" }}>•</span><span><HighlightedProjectText text={item} /></span>
            </div>
          ))}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.productionConclusion} /></p>
      </section>

      <ProjectTeam groups={details.team} accent="#5d6f8a" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie IJANOO"
        eyebrow="univers et recherches visuelles"
        accent="#5d6f8a"
      />
    </div>
  );
}

function TheatreProjectContent({ details }: {
  details: typeof THEATRE_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#7b4d56" }}><T>expérience VR</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Devenez metteur en scène</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-xl mb-3" style={{ color: "#7b4d56" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#3d2f32" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <section className="project-principle-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Principe de l'expérience</T></h2>
        <div className="space-y-3">
          {details.principle.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="project-role-block">
        <div className="font-script text-lg mb-1" style={{ color: "#7b4d56" }}><T>lead et narration</T></div>
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>

        <div className="grid grid-cols-1 gap-5">
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}><T>Gestion &amp; communication</T></h3>
            <div className="space-y-3 mb-4">
              {details.management.map(paragraph => (
                <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
              ))}
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#694f17" }}><T>Leads du pôle 3D</T></div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {details.threeDLeads.map(item => (
                <li key={item} className="project-list-item"><span aria-hidden="true">•</span><span><HighlightedProjectText text={item} /></span></li>
              ))}
            </ul>
          </div>
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}><T>Narration</T></h3>
            <div className="space-y-3">
              {details.narration.map(paragraph => (
                <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
              ))}
            </div>
          </div>
          <div className="project-role-panel rounded-3xl p-5">
            <h3 className="font-display text-xl mb-3" style={{ color: "#1c1a16" }}><T>Support au développement</T></h3>
            <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.developmentSupport} /></p>
          </div>
        </div>
      </section>

      <section className="project-learning-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-lg mb-1" style={{ color: "#5d6f8a" }}><T>VR, optimisation et équipe</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
        <div className="space-y-3">
          {details.learnings.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <section className="rounded-3xl p-6 md:p-8" style={{ background: "#eee0d7" }}>
        <div className="font-script text-lg mb-1" style={{ color: "#8a5f48" }}>Gariguette Studio</div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Une suite au projet</T></h2>
        <div className="space-y-3">
          {details.future.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <ProjectTeam groups={details.team} accent="#7b4d56" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie Théâtre des Ombres"
        eyebrow="l'expérience en images"
        accent="#7b4d56"
      />
    </div>
  );
}

function LifeCycleProjectContent({ details }: {
  details: typeof LIFE_CYCLE_DETAILS;
}) {
  return (
    <div className="space-y-6">
      <section>
        <div className="font-script text-lg mb-1" style={{ color: "#4d7275" }}><T>prototype Unreal Engine</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Mourir pour mieux se réincarner</T></h2>
        <div className="space-y-3">
          {details.introduction.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <blockquote className="project-pitch-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-xl mb-3" style={{ color: "#4d7275" }}>Pitch</div>
        <p className="text-sm leading-relaxed italic" style={{ color: "#2f4042" }}>« <HighlightedProjectText text={details.pitch} /> »</p>
      </blockquote>

      <section className="project-principle-block rounded-3xl p-6 md:p-8">
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Principe du jeu</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.principleIntro} /></p>
        <div className="grid md:grid-cols-2 gap-2 mb-5">
          {details.principleItems.map(item => (
            <div key={item} className="flex gap-2 rounded-xl px-3 py-2 text-sm" style={{ background: "rgba(255,255,255,0.6)", color: "#4a4540" }}>
              <span aria-hidden="true" style={{ color: "#4d7275" }}>•</span><span><HighlightedProjectText text={item} /></span>
            </div>
          ))}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.principleConclusion} /></p>
      </section>

      <section className="project-role-block">
        <div className="font-script text-lg mb-1" style={{ color: "#4d7275" }}><T>développement et production</T></div>
        <h2 className="font-display text-3xl mb-3" style={{ color: "#1c1a16" }}><T>Mon rôle</T></h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#3a3830" }}><HighlightedProjectText text={details.roleIntro} /></p>

        <div className="project-role-panel rounded-3xl p-6 mb-5">
          <h3 className="font-display text-2xl mb-3" style={{ color: "#1c1a16" }}><T>Développement gameplay</T></h3>
          <div className="project-list-grid">
            {details.developmentItems.map(item => (
              <div key={item} className="project-list-item">
                <span aria-hidden="true" style={{ color: "#5a7a40" }}>•</span><span><HighlightedProjectText text={item} /></span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {details.otherRoles.map(item => (
            <div
              key={item.title}
              className="project-role-panel rounded-3xl p-5"
            >
              <h3 className="font-display text-xl mb-2" style={{ color: "#1c1a16" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={item.text} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-learning-block rounded-3xl p-6 md:p-8">
        <div className="font-script text-lg mb-1" style={{ color: "#7a671f" }}><T>lumière, décors et immersion</T></div>
        <h2 className="font-display text-3xl mb-4" style={{ color: "#1c1a16" }}><T>Ce que j'ai appris</T></h2>
        <div className="space-y-3">
          {details.learnings.map(paragraph => (
            <p key={paragraph} className="text-sm leading-relaxed" style={{ color: "#3a3830" }}><HighlightedProjectText text={paragraph} /></p>
          ))}
        </div>
      </section>

      <ProjectTeam groups={details.team} accent="#4d7275" />

      <ProjectCarousel
        images={details.gallery}
        title="Galerie LIFE CYCLE"
        eyebrow="formes et environnements"
        accent="#4d7275"
      />
    </div>
  );
}

// ── Project Detail ─────────────────────────────────────────────────────────────
function ProjectDetail({ proj, onBack }: { proj: Project; onBack: () => void }) {
  const language = useContext(LanguageContext);
  const details = localizeDetails(proj.details, language);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [proj.id]);

  return (
    <div key={proj.id} className="max-w-4xl project-detail-content mx-auto">
      <div className="pt-4">
        <div className="card p-5 sm:p-8 relative" style={rot(0)}>
          <div className="card-pin"/>
          <button onClick={onBack} className="flex min-h-11 items-center gap-2 mb-6 text-sm font-medium"
            style={{ color: "#6a7a5a" }}
            onMouseEnter={e=>(e.currentTarget.style.color="#3d5525")}
            onMouseLeave={e=>(e.currentTarget.style.color="#6a7a5a")}>
            <span aria-hidden="true">←</span> <T>retour aux projets</T>
          </button>
          <div className="font-script text-lg mb-1" style={{ color: "#5a7a40" }}><HighlightedProjectText text={details.type} /></div>
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-4xl md:text-6xl mb-2" style={{ color: "#1c1a16" }}>{proj.id === 4 ? "Hub Roblox . La Plateforme" : proj.title}</h1>
          <div className="relative mb-6">
            <img
              src={proj.img}
              alt={proj.title}
              className={`w-full h-80 rounded-2xl ${details.kind === "boulot" ? "object-contain p-5 md:p-8" : "object-cover"}`}
              style={{
                background: "#f0ece2",
                objectPosition: proj.id === 5 ? "50% 32%" : undefined,
              }}
            />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#3d5525" }}><T>{proj.year}</T></div>
          </div>
          {details.kind === "waza" ? <WazaProjectContent details={details} />
            : details.kind === "hub" ? <HubRobloxProjectContent details={details} />
            : details.kind === "boulot" ? <BoulotDodoProjectContent details={details} />
            : details.kind === "happy" ? <HappyPlaceProjectContent details={details} />
            : details.kind === "ijanoo" ? <IjanooProjectContent details={details} />
            : details.kind === "theatre" ? <TheatreProjectContent details={details} />
            : <LifeCycleProjectContent details={details} />}
          {ITCH_PAGES[details.kind] && (
            <div className="mt-5 flex justify-end">
              <ItchProjectLink project={proj} accent={AMBIANCE[proj.category as Category].accent} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Hobbies Card (expandable) ─────────────────────────────────────────────────
function HobbiesCard() {
  const language = useContext(LanguageContext);
  const t = useTranslate();
  const [expanded, setExpanded] = useState<Record<string,boolean>>({});
  const [hoveredHobby, setHoveredHobby] = useState<string | null>(null);
  const toggle = (label: string) => setExpanded(prev => ({ ...prev, [label]: !prev[label] }));
  return (
    <div className="pt-4">
      <div className="card p-8 relative" style={rot(2)}>
        <div className="card-pin"/>
        <div className="tape-pink absolute" style={{ width: 52, top: -8, left: 44, transform: "rotate(-4deg)" }}/>
        <div className="tape-yellow absolute" style={{ width: 40, top: -8, right: 60, transform: "rotate(3deg)" }}/>
        <div className="font-script mb-0.5" style={{ color: "#925361", fontSize: "1rem" }}><T>en dehors du jeu</T></div>
        <h2 className="font-display mb-2" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}>
          Hobbies &amp; <span style={{ color: "#3d5525" }}>inspirations</span>
        </h2>
        <p className="text-sm mb-6" style={{ color: "#7a7570" }}>
          <HighlightedProjectText text={`${t("Au-delà de la passion pour la création de projets ludiques,")} ${t("d'autres passions nourrissent ma créativité")} ${t("et ma façon d'aborder le Game Design.")}`} />
        </p>
        <div className="space-y-5">
          {HOBBIES.map((h, index) => {
            const open = !!expanded[h.label] || hoveredHobby === h.label;
            const copy = language === "en" ? englishHobbies[index] : h;
            return (
              <div
                key={h.label}
                className="rounded-2xl p-4 transition-transform duration-300 md:hover:-translate-y-0.5"
                style={{ background: "#f5f2e8" }}
                onMouseEnter={() => setHoveredHobby(h.label)}
                onMouseLeave={() => setHoveredHobby(null)}
              >
                <div className="flex items-center gap-3 mb-2">
                  <HobbyIcon src={h.icon}/>
                  <div className="font-semibold text-sm" style={{ color: "#1c1a16" }}>{copy.label}</div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#5a5550" }}>
                  <HighlightedProjectText text={open ? copy.full : copy.short} />
                </p>
                <button
                  onClick={() => toggle(h.label)}
                  aria-expanded={open}
                  className="mt-2 min-h-11 text-sm font-semibold md:hidden"
                  style={{ color: "#5a7a40", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <T>{open ? "▲ Réduire" : "▼ Lire la suite"}</T>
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
  const language = useContext(LanguageContext);
  const t = useTranslate();
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [portraitToggled, setPortraitToggled] = useState(false);
  const showAlternatePortrait = portraitHovered || portraitToggled;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Hero card */}
      <div className="pt-4">
        <div className="card px-8 py-7 relative" style={rot(0)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 56, top: -8, right: 48, transform: "rotate(4deg)" }}/>
          <div className="tape-coral absolute" style={{ width: 44, top: -8, left: 36, transform: "rotate(-5deg)" }}/>
          <div className="flex items-center justify-between gap-3 md:gap-5">
            <h1 className="font-display leading-tight mb-3" style={{ fontSize: "clamp(2.6rem,7vw,4.4rem)", lineHeight: 1.05, padding: 0 }}>
              <span style={{ color: "#1c1a16" }}>Game Design </span>
              <span style={{ color: "#3d5525" }}>Portfolio</span>
            </h1>
            <img
              src={julieBird}
              alt=""
              className="object-contain flex-shrink-0"
              style={{ width: 50, height: 39, marginTop: 0, marginRight: 2, marginBottom: 3, marginLeft: 0, boxShadow: "none" }}
              aria-hidden="true"
            />
          </div>
          <p className="text-base" style={{ color: "#5a5550" }}>
            <HighlightedProjectText text={`Julie Manceau · ${t("jeux vidéo")} & ${t("jeux de société")}`} />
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
                  <div className="portrait-motion-frame w-full">
                    <button
                      type="button"
                      aria-label={t("Afficher l'autre portrait de Julie Manceau")}
                      aria-pressed={portraitToggled}
                      title={t("Survolez ou touchez le portrait")}
                      onMouseEnter={() => setPortraitHovered(true)}
                      onMouseLeave={() => setPortraitHovered(false)}
                      onClick={() => setPortraitToggled(current => !current)}
                      className="relative w-full aspect-[4/5] overflow-hidden rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                      style={{ background: "transparent", border: "none", padding: 0 }}
                    >
                      <img
                        src={juliePortrait}
                        alt={t("Portrait de Julie Manceau")}
                        aria-hidden={showAlternatePortrait}
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${showAlternatePortrait ? "opacity-0" : "opacity-100"}`}
                      />
                      <img
                        src={juliePortraitAlt}
                        alt={t("Portrait amusant de Julie Manceau cadrant son visage avec ses mains")}
                        aria-hidden={!showAlternatePortrait}
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${showAlternatePortrait ? "opacity-100" : "opacity-0"}`}
                      />
                    </button>
                  </div>
                  <div className="w-full h-px mb-3" style={{ background: "#d4cfc4" }}/>
                  <div className="font-script font-bold text-center" style={{ color: "#3d3530", fontFamily: "'Dancing Script', cursive", fontSize: "20px" }}>Julie Manceau</div>
                  <div className="text-xs mt-1 text-center" style={{ color: "#7a7060" }}>Game Designer · BRASSART Aix-en-Provence</div>
                </div>
              </div>
            </div>
            <div>
              <div className="font-script mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}><T>Mais qui est-ce ?</T></div>
              <h2 className="font-display mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)", color: "#1c1a16" }}><T>Salut, moi c'est Julie</T></h2>
              <div className="space-y-3 text-sm leading-relaxed" style={{ color: "#3a3830" }}>
                {(language === "en" ? [
                  "I’m in the final year of a three-year Game Design programme at BRASSART Aix-en-Provence.",
                  "I’ve always been curious about where things come from, how they’re made, and even how their names came about. For me, making games is an endless source of discoveries.",
                  "My studies sparked an interest in project management and desktop publishing, alongside art direction, UI/UX and level design.",
                  "I’m versatile, eager to learn and always ready to explore new worlds.",
                ] : [
                  "Je suis actuellement en dernière année d'un cursus de 3 ans dans une école de Game Design : BRASSART Aix-en-Provence.",
                  "De nature curieuse, j'ai toujours été intéressée par l'origine de toute chose, même jusqu'aux étymologies, et à comment elles ont été créées. C'est pour cela que le Game Design est devenu pour moi une source infinie de découvertes dans le processus de création d'un jeu.",
                  "Ce cursus m'a permis de développer un attrait pour la gestion de projet, la PAO et toutes réflexions concernant la Direction Artistique, l'UI/UX et le Level design.",
                  "Tout m'intéresse, je suis une personne polyvalente et toujours prête à apprendre de nouvelles choses et découvrir de nouveaux univers.",
                ]).map(paragraph => <p key={paragraph}><HighlightedProjectText text={paragraph} /></p>)}
                <p className="font-medium" style={{ color: "#3d5525" }}>
                  <HighlightedProjectText text={language === "en"
                    ? "I’m looking for a two- to six-month game design internship starting in July 2027."
                    : "Je suis actuellement à la recherche d'un stage de 2 à 6 mois en Game Design à partir de juillet 2027."} />
                </p>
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
          <div className="font-script mb-0.5" style={{ color: "#925361", fontSize: "1rem" }}><T>boîte à outils</T></div>
          <h2 className="font-display mb-6" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}><T>Compétences</T></h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {TOOLS.map(t => (
              <div key={t.label} className="flex flex-col items-center gap-1.5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{ background: t.bg }}>
                  <img src={t.logo} alt="" className={`w-7 h-7 object-contain ${t.invert ? "invert" : ""}`} aria-hidden="true" />
                </div>
                <span className="text-xs" style={{ color: "#7a7570" }}>{t.label}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-px mb-5" style={{ background: "#e8e4da" }}/>
          <div className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "#55634b" }}><T>Savoir-faire</T></div>
          <div className="flex flex-wrap gap-2">{SKILLS.map(s=><span key={s} className="skill-tag"><T>{s}</T></span>)}</div>
        </div>
      </div>

      {/* CV card */}
      <div className="pt-4">
        <div className="card p-8 md:p-10 relative text-center" style={rot(4)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 64, top: -8, left: 60, transform: "rotate(-3deg)" }}/>
          <div className="tape-purple absolute" style={{ width: 48, top: -8, right: 50, transform: "rotate(5deg)" }}/>
          <div className="font-script mb-0.5" style={{ color: "#5a7a40", fontSize: "1rem" }}><T>mon parcours</T></div>
          <h2 className="font-display mb-3" style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#1c1a16" }}><T>Envie d'en savoir plus ?</T></h2>
          <p className="text-sm mb-6 max-w-lg mx-auto" style={{ color: "#7a7570" }}><HighlightedProjectText text={t("Retrouvez mon parcours, mes expériences et mes compétences dans mon CV complet.")} /></p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: cvEnglish, label: "CV en anglais (PDF)" },
              { href: cvFrench, label: "CV en français (PDF)" },
            ].map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
                style={{ background: "#3d5525", color: "#fff" }}>
                <T>{label}</T> <span aria-hidden="true">↗</span>
              </a>
            ))}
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
  const language = useContext(LanguageContext);
  const t = useTranslate();
  const [expandedPreviewId, setExpandedPreviewId] = useState<number | null>(null);
  const filtered = (filter === "Tous" ? [...PROJECTS] : PROJECTS.filter(p => p.category === filter))
    .sort((a, b) => b.sortDate - a.sortDate || Number(a.num.slice(2)) - Number(b.num.slice(2)));
  const amb = AMBIANCE[filter];

  return (
    <div key={filter} className="max-w-4xl mx-auto space-y-6">
      {/* Header card */}
      <div className="pt-4">
        <div className="card px-8 py-7 relative" style={rot(0)}>
          <div className="card-pin"/>
          <div className="tape-yellow absolute" style={{ width: 60, top: -8, right: 56, transform: "rotate(3deg)" }}/>
          <div className="tape-coral absolute" style={{ width: 44, top: -8, left: 48, transform: "rotate(-4deg)" }}/>
          <div className="font-script mb-1" style={{ color: "#526648", fontSize: "1rem" }}><T>mes travaux</T></div>
          <h1 className="font-display mb-3" style={{ fontSize: "clamp(2.5rem,6vw,4rem)", color: "#1c1a16" }}><T>Projets</T></h1>
          <p className="text-sm mb-5" style={{ color: "#5a5550" }}><HighlightedProjectText text={t("Une partie des travaux réalisés durant les 3 dernières années.")} /></p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat=>(
              <button key={cat} onClick={()=>setFilter(cat)} aria-pressed={filter===cat}
                className={`filter-pill min-h-11 ${filter===cat?"active":""}`}
                style={filter===cat?{ background: amb.accent, borderColor: amb.accent }:{}}
              >{t(cat)}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Ambiance label */}
      <div className="flex items-center gap-2 px-1">
        <div className="w-3 h-3 rounded-full" style={{ background: amb.accent }}/>
        <p className="text-sm font-medium" style={{ color: "#171d12" }}>
          {language === "en"
            ? `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}${filter === "Tous" ? " in total" : ` · ${t(filter)}`}`
            : `${filtered.length} projet${filtered.length === 1 ? "" : "s"}${filter === "Tous" ? " au total" : ` · ${filter}`}`}
        </p>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((proj, i) => {
          const preview = language === "en" ? englishProjects[proj.details.kind] : proj.details;
          return (
          <div key={proj.id} className="pt-4">
            <div
              className="card cursor-pointer group relative"
              style={rot(i + 1)}
              onClick={event => {
                if (!(event.target as Element).closest("a, button")) onSelectProject(proj.id);
              }}
            >
              <div className="card-pin"/>
              {[
                <div key="t" className="tape-blue absolute" style={{ width: 50, top: -8, left: 40, transform: "rotate(-3deg)" }}/>,
                <div key="t" className="tape-pink absolute" style={{ width: 44, top: -8, right: 44, transform: "rotate(4deg)" }}/>,
                <div key="t" className="tape-green absolute" style={{ width: 52, top: -8, left: 50, transform: "rotate(-5deg)" }}/>,
                <div key="t" className="tape-yellow absolute" style={{ width: 46, top: -8, right: 38, transform: "rotate(3deg)" }}/>,
                <div key="t" className="tape-purple absolute" style={{ width: 48, top: -8, left: 42, transform: "rotate(-4deg)" }}/>,
              ][i % 5]}
              <div className="relative overflow-hidden mx-4 mt-5 rounded-2xl" style={{ height: 175 }}>
                <img src={proj.img} alt={proj.title}
                  className={`w-full h-full ${proj.id === 1 ? "object-contain p-3" : "object-cover"} transition-transform duration-400 group-hover:scale-105`}
                  style={{
                    filter: "sepia(8%) contrast(1.02)",
                    background: proj.id === 1 ? "#f0ece2" : undefined,
                    objectPosition: proj.id === 5 ? "50% 32%" : undefined,
                    ...(proj.id === 0 ? { height: 400, position: "static" as const } : {}),
                  }}/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/>
                {/* Category badge */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                  style={{ background: amb.accent }}>{t(proj.category)}</div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl mb-1" style={{ color: "#1c1a16" }}>
                  {proj.id === 1 ? "Boulot Dodo inc" : proj.id === 4 ? "Hub Roblox . La Plateforme" : proj.title}
                </h3>
                <p className="text-sm italic mb-3" style={{ color: "#655f5a" }}>{t(proj.type)} · {t(proj.year)}</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#5a5550" }}>
                  {language === "en" ? englishProjects[proj.details.kind].tagline : proj.tagline}
                </p>
                {proj.details && (
                  <button
                    type="button"
                    className="md:hidden mb-3 min-h-11 text-sm font-semibold"
                    style={{ color: amb.accent, background: "none", border: "none", padding: 0 }}
                    aria-expanded={expandedPreviewId === proj.id}
                    aria-controls={`preview-${proj.id}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setExpandedPreviewId(currentId => currentId === proj.id ? null : proj.id);
                    }}
                  >
                    {t(expandedPreviewId === proj.id ? "▲ Réduire" : "▼ Voir plus")}
                  </button>
                )}
                {proj.details && (
                  <div id={`preview-${proj.id}`} className={`grid ${expandedPreviewId === proj.id ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"} motion-safe:transition-[grid-template-rows,visibility] duration-300 md:grid-rows-[0fr] md:invisible md:group-hover:grid-rows-[1fr] md:group-hover:visible md:group-focus-within:grid-rows-[1fr] md:group-focus-within:visible`}>
                    <div className="min-h-0 overflow-hidden">
                    <div className="rounded-2xl p-4 mb-4 space-y-4" style={{ background: "#f5f2e8" }}>
                      <p className="text-sm leading-relaxed" style={{ color: "#4a4540" }}>
                        {preview.hoverGameplay}
                      </p>
                      <div>
                        <div className="font-script text-base mb-1.5" style={{ color: "#5a7a40" }}><T>Mon rôle</T></div>
                        <ul className="space-y-1">
                          {preview.hoverRole.map(item => (
                            <li key={item} className="flex gap-2 text-sm leading-relaxed" style={{ color: "#5a5550" }}>
                              <span aria-hidden="true" style={{ color: "#5a7a40" }}>•</span><span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {"hoverLearnings" in preview && (
                      <div>
                        <div className="font-script text-base mb-1.5" style={{ color: "#5a7a40" }}><T>Ce que j'ai appris</T></div>
                        <ul className="space-y-1">
                          {preview.hoverLearnings.map(item => (
                            <li key={item} className="flex gap-2 text-sm leading-relaxed" style={{ color: "#5a5550" }}>
                              <span aria-hidden="true" style={{ color: "#5a7a40" }}>•</span><span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      )}
                    </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mb-3">{proj.tags.map(tag=><span key={tag} className="skill-tag text-xs">{t(tag)}</span>)}</div>
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <ItchProjectLink project={proj} accent={amb.accent} />
                  <button type="button" onClick={() => onSelectProject(proj.id)}
                    aria-label={`${t("Voir le projet")} — ${proj.title}`}
                    className="min-h-11 rounded-full px-2 text-sm font-semibold hover:underline"
                    style={{ color: amb.accent }}>{t("Voir le projet")} <span aria-hidden="true">→</span></button>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Contact Page ──────────────────────────────────────────────────────────────
function ContactPage() {
  const contactLinks = [
    {
      label: "Email",
      value: "julie12manceau@gmail.com",
      href: "mailto:julie12manceau@gmail.com",
      logo: null,
      bg: "#f6e7a8",
      accent: "#66541d",
    },
    {
      label: "LinkedIn",
      value: "Julie Manceau",
      href: "https://www.linkedin.com/in/juliemanceau/",
      logo: linkedinLogo,
      bg: "#dceaf2",
      accent: "#0a66c2",
    },
    {
      label: "itch.io",
      value: "j0ujou",
      href: "https://j0ujou.itch.io",
      logo: itchioLogo,
      bg: "#f7dedb",
      accent: "#b94245",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="pt-4">
        <div className="card p-7 md:p-9 relative" style={rot(1)}>
          <div className="card-pin"/>
          <div className="tape-coral absolute" style={{ width: 58, top: -8, left: 42, transform: "rotate(-4deg)" }}/>
          <div className="tape-purple absolute" style={{ width: 52, top: -8, right: 48, transform: "rotate(5deg)" }}/>
          <div className="font-script text-center mb-1" style={{ color: "#5a7a40", fontSize: "1.1rem" }}><T>où me trouver</T></div>
          <h2 className="font-display text-center text-3xl mb-7" style={{ color: "#1c1a16" }}><T>Contactez-moi</T></h2>
          <div className="grid md:grid-cols-3 gap-4">
            {contactLinks.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group rounded-3xl p-5 min-h-44 flex flex-col justify-between transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{ background: item.bg, transform: `rotate(${ROTS[(index + 2) % ROTS.length]})`, outlineColor: item.accent }}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.72)" }}>
                    {item.logo ? (
                      <img src={item.logo} alt="" className="w-7 h-7 object-contain" aria-hidden="true" />
                    ) : (
                      <IconMail size={24} color={item.accent} />
                    )}
                  </div>
                  <span className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: item.accent }}>↗</span>
                </div>
                <div>
                  <div className="font-script text-lg mb-1" style={{ color: item.accent }}>{item.label}</div>
                  <div className="text-sm font-semibold break-words" style={{ color: "#1c1a16" }}>{item.value}</div>
                </div>
              </a>
            ))}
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

function LanguageSwitch({ language, onChange, accent }: {
  language: Language;
  onChange: (language: Language) => void;
  accent: string;
}) {
  return (
    <div role="group" aria-label={language === "fr" ? "Langue du portfolio" : "Portfolio language"}
      className="inline-flex rounded-full bg-[#faf9f4] p-0.5 shadow-sm">
      {(["fr", "en"] as const).map(option => (
        <button key={option} type="button" lang={option} aria-label={option === "fr" ? "Français" : "English"}
          aria-pressed={option === language} onClick={() => onChange(option)}
          className="min-h-11 min-w-11 rounded-full text-sm font-semibold hover:underline"
          style={option === language ? { background: accent, color: "#fff" } : { color: "#3a3830" }}>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const contentRef = useRef<HTMLElement>(null);
  const [tab, setTab]                     = useState<Tab>("profil");
  const [projectDetail, setProjectDetail] = useState<number | null>(null);
  const [filter, setFilter]               = useState<Category>("Tous");
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem("julie-portfolio-language") === "en" ? "en" : "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Julie Manceau — Game Design Portfolio" : "Julie Manceau — Portfolio de Game Design";
    try {
      localStorage.setItem("julie-portfolio-language", language);
    } catch {
      // The switch still works when storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const deduplicate = () => {
      const seen = new Set<string>();
      content.querySelectorAll<HTMLElement>("[data-highlight-term]").forEach(element => {
        const term = element.dataset.highlightTerm;
        if (!term) return;
        element.classList.toggle("duplicate-highlight", seen.has(term));
        seen.add(term);
      });
    };

    deduplicate();
    const observer = new MutationObserver(deduplicate);
    observer.observe(content, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-highlight-term"] });
    return () => observer.disconnect();
  }, []);

  const ambiance = tab === "projets" ? AMBIANCE[filter] : AMBIANCE["Tous"];

  function goTab(t: Tab) { setTab(t); if (t !== "projets") setProjectDetail(null); }
  function openProject(id: number) {
    setProjectDetail(id);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  return (
    <LanguageContext.Provider value={language}>
    <div style={{ backgroundColor: ambiance.bg, transition: "background-color 0.5s ease", minHeight: "100vh" }}>

      {/* Scattered decorations (react to ambiance) */}
      <ScatteredDecos ambiance={ambiance} />
      <UploadedDecos />

      {/* ── NAVBAR ── */}
      <nav aria-label={language === "fr" ? "Navigation principale" : "Main navigation"} className="sticky top-0 z-50" style={{ background: `${ambiance.bg}e0`, backdropFilter: "blur(12px)" }}>

        {/* Desktop row: avatar left + nav right */}
        <div className="hidden md:flex items-center justify-between px-8 py-3">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full" style={{ background: "rgba(210,215,174,0.898)" }}>
            <img src={julieBird} alt="" className="w-8 h-8 object-contain" aria-hidden="true" />
            <div>
              <div className="font-display text-sm leading-tight" style={{ color: "#1c1a16" }}>Julie M.</div>
              <div className="text-xs" style={{ color: "#7a7060" }}>game designer</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {NAV_ITEMS.map(({key,label,Icon})=>(
              <button key={key} onClick={()=>goTab(key)} aria-current={tab===key ? "page" : undefined} className={`nav-pill min-h-11 ${tab===key?"active":""}`}
                style={tab===key?{background:ambiance.accent}:{}}>
                <Icon size={14} color={tab===key?"#fff":"#4a4540"}/><T>{label}</T>
              </button>
            ))}
            <LanguageSwitch language={language} onChange={setLanguage} accent={ambiance.accent} />
          </div>
        </div>

        {/* Mobile: avatar row then tabs row */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-full" style={{ background: "rgba(210,215,174,0.898)" }}>
              <img src={julieBird} alt="" className="w-7 h-7 object-contain" aria-hidden="true" />
              <div>
                <div className="font-display text-xs leading-tight" style={{ color: "#1c1a16" }}>Julie M.</div>
                <div className="text-xs" style={{ color: "#615747" }}>game designer</div>
              </div>
            </div>
            <LanguageSwitch language={language} onChange={setLanguage} accent={ambiance.accent} />
          </div>
          {/* Mobile tabs row */}
          <div className="flex items-center justify-center gap-2 px-4 pb-3">
            {NAV_ITEMS.map(({key,label,Icon})=>(
              <button key={key} onClick={()=>goTab(key)} aria-current={tab===key ? "page" : undefined}
                className={`nav-pill min-h-11 ${tab===key?"active":""}`}
                style={{ ...(tab===key?{background:ambiance.accent}:{}), fontSize:"0.875rem", padding:"7px 12px" }}>
                <Icon size={13} color={tab===key?"#fff":"#4a4540"}/><T>{label}</T>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main ref={contentRef} className="relative z-10 px-4 md:px-8 py-6 pb-16">
        {tab === "profil"  && <ProfilePage />}
        {tab === "projets" && projectDetail === null && (
          <ProjetsPage onSelectProject={openProject} filter={filter} setFilter={setFilter}/>
        )}
        {tab === "projets" && projectDetail !== null && (
          <ProjectDetail proj={PROJECTS.find(project => project.id === projectDetail)!} onBack={()=>setProjectDetail(null)}/>
        )}
        {tab === "contact" && <ContactPage />}
      </main>
    </div>
    </LanguageContext.Provider>
  );
}
