import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.join(__dirname, 'public', 'assets');

// 1. Program Icons
const progPlayschool = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <linearGradient id="pGrad1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF758C"/>
      <stop offset="100%" stop-color="#FF7EB3"/>
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="46" fill="#FFF0F5" stroke="#FFB6C1" stroke-width="2"/>
  <!-- Teddy Bear face -->
  <circle cx="32" cy="30" r="11" fill="#D97706"/>
  <circle cx="32" cy="30" r="6" fill="#FDE68A"/>
  <circle cx="68" cy="30" r="11" fill="#D97706"/>
  <circle cx="68" cy="30" r="6" fill="#FDE68A"/>
  <circle cx="50" cy="48" r="24" fill="#F59E0B"/>
  <ellipse cx="50" cy="53" rx="13" ry="10" fill="#FEF3C7"/>
  <ellipse cx="50" cy="48" rx="4" ry="3" fill="#78350F"/>
  <path d="M47 54 Q50 58 53 54" stroke="#78350F" stroke-width="2" fill="none"/>
  <circle cx="43" cy="44" r="2.5" fill="#1F2937"/>
  <circle cx="57" cy="44" r="2.5" fill="#1F2937"/>
  <!-- Building Block A -->
  <rect x="22" y="66" width="24" height="24" rx="4" fill="#3B82F6"/>
  <text x="34" y="83" font-family="Arial Black, sans-serif" font-size="14" fill="#FFFFFF" text-anchor="middle">A</text>
  <!-- Building Block B -->
  <rect x="52" y="66" width="24" height="24" rx="4" fill="#EF4444"/>
  <text x="64" y="83" font-family="Arial Black, sans-serif" font-size="14" fill="#FFFFFF" text-anchor="middle">B</text>
</svg>`;

const progNursery = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <circle cx="50" cy="50" r="46" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
  <!-- Palette -->
  <path d="M22 55 Q20 25 50 22 Q80 20 82 50 Q83 75 65 78 Q55 80 50 72 Q45 64 35 68 Q25 72 22 55 Z" fill="#FDE047" stroke="#D97706" stroke-width="2"/>
  <circle cx="36" cy="36" r="5" fill="#EF4444"/>
  <circle cx="52" cy="32" r="5" fill="#3B82F6"/>
  <circle cx="68" cy="38" r="5" fill="#10B981"/>
  <circle cx="72" cy="54" r="5" fill="#8B5CF6"/>
  <circle cx="35" cy="52" r="6" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
  <!-- Paintbrush -->
  <g transform="translate(42, 42) rotate(45)">
    <rect x="-3" y="10" width="6" height="35" rx="2" fill="#78350F"/>
    <rect x="-4" y="2" width="8" height="8" rx="1" fill="#94A3B8"/>
    <path d="M-4 2 Q0 -10 4 2 Z" fill="#EF4444"/>
  </g>
  <!-- Music note -->
  <path d="M72 16 L84 12 L84 26 M76 28 A4 4 0 1 1 72 24 A4 4 0 0 1 76 28 M84 26 A4 4 0 1 1 80 22 A4 4 0 0 1 84 26" fill="#EC4899" stroke="#EC4899" stroke-width="2"/>
</svg>`;

const progLkg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <circle cx="50" cy="50" r="46" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
  <!-- Numbers 1 2 3 with playful shapes -->
  <rect x="18" y="24" width="28" height="32" rx="6" fill="#3B82F6"/>
  <text x="32" y="47" font-family="'Comic Sans MS', 'Arial Black', sans-serif" font-weight="bold" font-size="22" fill="#FFFFFF" text-anchor="middle">1</text>
  
  <rect x="52" y="20" width="28" height="32" rx="6" fill="#F59E0B"/>
  <text x="66" y="43" font-family="'Comic Sans MS', 'Arial Black', sans-serif" font-weight="bold" font-size="22" fill="#FFFFFF" text-anchor="middle">2</text>
  
  <rect x="35" y="52" width="30" height="34" rx="6" fill="#10B981"/>
  <text x="50" y="77" font-family="'Comic Sans MS', 'Arial Black', sans-serif" font-weight="bold" font-size="22" fill="#FFFFFF" text-anchor="middle">3</text>
  
  <polygon points="20,75 25,65 30,75" fill="#EC4899"/>
  <circle cx="76" cy="68" r="6" fill="#8B5CF6"/>
</svg>`;

const progUkg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <circle cx="50" cy="50" r="46" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="2"/>
  <!-- Open Book -->
  <g transform="translate(18, 25)">
    <path d="M32 30 Q16 20 0 28 L0 58 Q16 50 32 60 Z" fill="#FBCFE8" stroke="#DB2777" stroke-width="2"/>
    <path d="M32 30 Q48 20 64 28 L64 58 Q48 50 32 60 Z" fill="#FDF2F8" stroke="#DB2777" stroke-width="2"/>
    <line x1="32" y1="28" x2="32" y2="60" stroke="#BE185D" stroke-width="3"/>
    <line x1="8" y1="36" x2="24" y2="34" stroke="#BE185D" stroke-width="2" stroke-linecap="round"/>
    <line x1="8" y1="44" x2="22" y2="42" stroke="#BE185D" stroke-width="2" stroke-linecap="round"/>
    <line x1="40" y1="34" x2="56" y2="36" stroke="#BE185D" stroke-width="2" stroke-linecap="round"/>
    <line x1="42" y1="42" x2="56" y2="44" stroke="#BE185D" stroke-width="2" stroke-linecap="round"/>
  </g>
  <!-- Magnifying glass looking at stars -->
  <g transform="translate(48, 12)">
    <circle cx="20" cy="20" r="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
    <line x1="28" y1="28" x2="38" y2="38" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
    <polygon points="20,13 22,18 27,18 23,21 25,26 20,23 15,26 17,21 13,18 18,18" fill="#FBBF24"/>
  </g>
</svg>`;

const progPrimary = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <circle cx="50" cy="50" r="46" fill="#FEF2F2" stroke="#FECACA" stroke-width="2"/>
  <!-- Graduation Cap -->
  <polygon points="50,22 80,33 50,44 20,33" fill="#1E3A8A"/>
  <path d="M30 38 L30 52 Q50 62 70 52 L70 38" fill="#1D4ED8"/>
  <circle cx="50" cy="33" r="3" fill="#FBBF24"/>
  <path d="M50 33 L80 44 L80 55" stroke="#F59E0B" stroke-width="2" fill="none"/>
  <circle cx="80" cy="56" r="3" fill="#F59E0B"/>
  <!-- Pencil -->
  <g transform="translate(24, 55) rotate(-35)">
    <polygon points="0,0 25,0 25,8 0,8" fill="#FBBF24"/>
    <polygon points="-8,4 0,0 0,8" fill="#FED7AA"/>
    <polygon points="-8,4 -4,2 -4,6" fill="#1E293B"/>
    <rect x="25" y="0" width="6" height="8" fill="#EF4444"/>
  </g>
  <!-- Science Flask -->
  <g transform="translate(56, 52)">
    <path d="M12 0 L18 0 L18 10 L26 24 A4 4 0 0 1 22 28 L8 28 A4 4 0 0 1 4 24 L12 10 Z" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
    <path d="M7 22 Q15 18 23 22 L22 26 L8 26 Z" fill="#3B82F6"/>
    <circle cx="12" cy="18" r="2" fill="#FFFFFF"/>
    <circle cx="17" cy="22" r="1.5" fill="#FFFFFF"/>
  </g>
</svg>`;

// 2. Stat Icons
const statStudents = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
  <circle cx="32" cy="32" r="30" fill="#E0F2FE"/>
  <!-- 2 Children smiling -->
  <circle cx="23" cy="22" r="8" fill="#FED7AA"/>
  <path d="M16 20 Q23 12 30 20" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
  <path d="M14 36 L32 36 L35 48 L11 48 Z" fill="#0284C7"/>
  
  <circle cx="41" cy="24" r="8" fill="#FED7AA"/>
  <path d="M34 22 Q41 14 48 22" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
  <path d="M32 38 L50 38 L53 48 L29 48 Z" fill="#F43F5E"/>
  
  <polygon points="32,49 34,53 38,53 35,55 36,59 32,57 28,59 29,55 26,53 30,53" fill="#FBBF24"/>
</svg>`;

const statTrophy = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
  <circle cx="32" cy="32" r="30" fill="#FEF9C3"/>
  <!-- Golden Trophy -->
  <path d="M20 18 L44 18 L40 34 Q32 40 24 34 Z" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
  <path d="M22 20 L42 20 L38 32 Q32 37 26 32 Z" fill="#FBBF24"/>
  <!-- Handles -->
  <path d="M20 22 C12 22 12 30 20 32" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
  <path d="M44 22 C52 22 52 30 44 32" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
  <!-- Stem & Base -->
  <rect x="29" y="37" width="6" height="8" fill="#D97706"/>
  <polygon points="22,45 42,45 44,52 20,52" fill="#78350F"/>
  <polygon points="24,47 40,47 41,51 23,51" fill="#92400E"/>
  <!-- Star on trophy -->
  <polygon points="32,24 33.5,27.5 37,27.5 34,29.5 35,33 32,31 29,33 30,29.5 27,27.5 30.5,27.5" fill="#FFFFFF"/>
</svg>`;

const statBook = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
  <circle cx="32" cy="32" r="30" fill="#F3E8FF"/>
  <!-- Colorful open book with bookmarks & stars -->
  <path d="M32 24 Q20 18 10 22 L10 44 Q20 40 32 45 Z" fill="#E9D5FF" stroke="#9333EA" stroke-width="2"/>
  <path d="M32 24 Q44 18 54 22 L54 44 Q44 40 32 45 Z" fill="#FAF5FF" stroke="#9333EA" stroke-width="2"/>
  <line x1="32" y1="23" x2="32" y2="46" stroke="#7E22CE" stroke-width="3"/>
  <!-- Sparks -->
  <polygon points="32,12 33,15 36,16 33,17 32,20 31,17 28,16 31,15" fill="#F59E0B"/>
  <polygon points="18,16 19,18 21,19 19,20 18,22 17,20 15,19 17,18" fill="#EC4899"/>
  <polygon points="46,16 47,18 49,19 47,20 46,22 45,20 43,19 45,18" fill="#3B82F6"/>
</svg>`;

const statStar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
  <circle cx="32" cy="32" r="30" fill="#FFE4E6"/>
  <!-- Cheerful Star with smiling face -->
  <polygon points="32,12 37.5,23.5 50,25 41,33.5 43.5,46 32,40 20.5,46 23,33.5 14,25 26.5,23.5" fill="#F43F5E" stroke="#E11D48" stroke-width="2"/>
  <polygon points="32,15 36.5,24.5 47,26 39,33.5 41,44 32,38.5 23,44 25,33.5 17,26 27.5,24.5" fill="#FB7185"/>
  <!-- Cute smile inside star -->
  <circle cx="28" cy="28" r="2" fill="#FFFFFF"/>
  <circle cx="36" cy="28" r="2" fill="#FFFFFF"/>
  <path d="M29 33 Q32 36 35 33" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

// 3. Wooden Board SVG
const woodenBoard = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 100" width="100%" height="100%">
  <defs>
    <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A16207"/>
      <stop offset="50%" stop-color="#854D0E"/>
      <stop offset="100%" stop-color="#713F12"/>
    </linearGradient>
    <filter id="boardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000000" flood-opacity="0.3"/>
    </filter>
  </defs>
  <!-- Hanging Ropes -->
  <line x1="50" y1="0" x2="50" y2="25" stroke="#D97706" stroke-width="4" stroke-dasharray="2 3"/>
  <line x1="290" y1="0" x2="290" y2="25" stroke="#D97706" stroke-width="4" stroke-dasharray="2 3"/>
  <circle cx="50" cy="25" r="5" fill="#451A03"/>
  <circle cx="290" cy="25" r="5" fill="#451A03"/>
  <!-- Main Wood Plank -->
  <g filter="url(#boardShadow)">
    <rect x="15" y="20" width="310" height="70" rx="14" fill="url(#woodGrad)" stroke="#582900" stroke-width="4"/>
    <!-- Wood grain lines -->
    <path d="M25 40 Q100 36 200 42 T315 39" stroke="#582900" stroke-width="2" fill="none" opacity="0.6"/>
    <path d="M25 65 Q130 68 230 62 T315 67" stroke="#582900" stroke-width="2" fill="none" opacity="0.6"/>
    <!-- Screws/Nails in corners -->
    <circle cx="32" cy="35" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
    <line x1="30" y1="35" x2="34" y2="35" stroke="#475569" stroke-width="1.5"/>
    <circle cx="308" cy="35" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
    <line x1="306" y1="35" x2="310" y2="35" stroke="#475569" stroke-width="1.5"/>
    <circle cx="32" cy="75" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
    <line x1="30" y1="75" x2="34" y2="75" stroke="#475569" stroke-width="1.5"/>
    <circle cx="308" cy="75" r="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
    <line x1="306" y1="75" x2="310" y2="75" stroke="#475569" stroke-width="1.5"/>
    <!-- Text: Dream Big Learn Big -->
    <text x="170" y="55" font-family="'Fredoka', 'Comic Sans MS', cursive, sans-serif" font-weight="bold" font-size="22" fill="#FEF08A" text-anchor="middle" letter-spacing="1">
      ★ DREAM BIG ★
    </text>
    <text x="170" y="78" font-family="'Fredoka', 'Comic Sans MS', cursive, sans-serif" font-weight="bold" font-size="19" fill="#FFFFFF" text-anchor="middle" letter-spacing="1.5">
      LEARN BIG
    </text>
  </g>
</svg>`;

// Write all additional SVGs
fs.writeFileSync(path.join(assetsDir, 'prog-playschool.svg'), progPlayschool);
fs.writeFileSync(path.join(assetsDir, 'prog-nursery.svg'), progNursery);
fs.writeFileSync(path.join(assetsDir, 'prog-lkg.svg'), progLkg);
fs.writeFileSync(path.join(assetsDir, 'prog-ukg.svg'), progUkg);
fs.writeFileSync(path.join(assetsDir, 'prog-primary.svg'), progPrimary);

fs.writeFileSync(path.join(assetsDir, 'stat-students.svg'), statStudents);
fs.writeFileSync(path.join(assetsDir, 'stat-trophy.svg'), statTrophy);
fs.writeFileSync(path.join(assetsDir, 'stat-book.svg'), statBook);
fs.writeFileSync(path.join(assetsDir, 'stat-star.svg'), statStar);

fs.writeFileSync(path.join(assetsDir, 'wooden-board.svg'), woodenBoard);

console.log('Successfully generated all program, stat, and wooden board SVG assets!');
