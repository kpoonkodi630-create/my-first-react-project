import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// 1. School Bus SVG
const busSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#BAE6FD"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="busGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCD34D"/>
      <stop offset="60%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E0F7FA"/>
      <stop offset="100%" stop-color="#B2EBF2"/>
    </linearGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.18"/>
    </filter>
  </defs>
  <!-- Background -->
  <rect width="600" height="450" fill="url(#skyGrad)" rx="20"/>
  <!-- Sun & Clouds -->
  <circle cx="500" cy="80" r="45" fill="#FBBF24" opacity="0.9"/>
  <circle cx="500" cy="80" r="55" fill="#FDE68A" opacity="0.4"/>
  <g fill="#FFFFFF" opacity="0.85">
    <ellipse cx="120" cy="90" rx="45" ry="25"/>
    <ellipse cx="155" cy="80" rx="35" ry="25"/>
    <ellipse cx="90" cy="95" rx="30" ry="20"/>
  </g>
  <!-- Hills & Green Grass -->
  <path d="M-20 340 Q150 290 320 320 T620 310 L620 450 L-20 450 Z" fill="#86EFAC"/>
  <path d="M-20 360 Q200 320 420 350 T620 335 L620 450 L-20 450 Z" fill="#4ADE80"/>
  <!-- Road -->
  <rect x="0" y="380" width="600" height="70" fill="#64748B"/>
  <line x1="20" y1="415" x2="100" y2="415" stroke="#FDE047" stroke-width="6" stroke-dasharray="25 20"/>
  <line x1="140" y1="415" x2="580" y2="415" stroke="#FDE047" stroke-width="6" stroke-dasharray="35 25"/>
  <!-- School Bus Body -->
  <g filter="url(#softShadow)">
    <!-- Shadow under bus -->
    <ellipse cx="300" cy="385" rx="210" ry="14" fill="#1E293B" opacity="0.3"/>
    <!-- Main Yellow Bus Body -->
    <path d="M120 200 Q120 170 150 170 L430 170 Q480 170 495 210 L510 260 Q520 270 520 290 L520 350 Q520 360 510 360 L110 360 Q100 360 100 345 L100 230 Q100 200 120 200 Z" fill="url(#busGrad)"/>
    <!-- Black Stripes -->
    <rect x="100" y="275" width="418" height="12" fill="#1E293B"/>
    <rect x="100" y="325" width="418" height="6" fill="#1E293B"/>
    <!-- Windows -->
    <!-- Front Windshield -->
    <path d="M445 185 L480 185 Q492 205 500 245 L445 245 Z" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="3"/>
    <!-- Side Windows with kids waving -->
    <rect x="120" y="185" width="60" height="60" rx="8" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="3"/>
    <rect x="195" y="185" width="60" height="60" rx="8" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="3"/>
    <rect x="270" y="185" width="60" height="60" rx="8" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="3"/>
    <rect x="345" y="185" width="60" height="60" rx="8" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="3"/>
    <!-- Little Kids inside Windows -->
    <!-- Kid 1 -->
    <circle cx="150" cy="220" r="16" fill="#FBCFE8"/>
    <circle cx="150" cy="216" r="14" fill="#FED7AA"/>
    <path d="M140 210 Q150 198 160 210" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
    <circle cx="145" cy="216" r="2" fill="#1F2937"/>
    <circle cx="155" cy="216" r="2" fill="#1F2937"/>
    <path d="M147 222 Q150 225 153 222" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Waving hand -->
    <ellipse cx="172" cy="210" rx="5" ry="7" fill="#FED7AA" transform="rotate(25 172 210)"/>
    <!-- Kid 2 -->
    <circle cx="225" cy="216" r="14" fill="#FDE68A"/>
    <path d="M214 212 Q225 200 236 212" stroke="#1E293B" stroke-width="8" stroke-linecap="round"/>
    <circle cx="221" cy="216" r="2" fill="#1F2937"/>
    <circle cx="229" cy="216" r="2" fill="#1F2937"/>
    <path d="M222 222 Q225 226 228 222" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Kid 3 -->
    <circle cx="300" cy="216" r="14" fill="#FED7AA"/>
    <path d="M288 210 Q300 196 312 210" stroke="#B45309" stroke-width="8" stroke-linecap="round"/>
    <circle cx="296" cy="216" r="2" fill="#1F2937"/>
    <circle cx="304" cy="216" r="2" fill="#1F2937"/>
    <path d="M298 222 Q300 226 302 222" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Waving hand -->
    <ellipse cx="322" cy="208" rx="5" ry="7" fill="#FED7AA" transform="rotate(30 322 208)"/>
    <!-- Driver -->
    <circle cx="470" cy="220" r="15" fill="#FED7AA"/>
    <path d="M455 212 Q470 202 485 212" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
    <!-- School Bus Text -->
    <rect x="180" y="293" width="220" height="26" rx="5" fill="#FEF08A"/>
    <text x="290" y="312" font-family="'Arial Black', Impact, sans-serif" font-weight="bold" font-size="16" fill="#1E293B" text-anchor="middle" letter-spacing="3">LITTLE CHAMPS BUS</text>
    <!-- Front Grill & Headlight -->
    <rect x="508" y="290" width="14" height="22" rx="4" fill="#F87171"/>
    <circle cx="512" cy="270" r="10" fill="#FEF08A" stroke="#CBD5E1" stroke-width="3"/>
    <!-- Wheels -->
    <!-- Back Wheel -->
    <g transform="translate(160, 360)">
      <circle cx="0" cy="0" r="38" fill="#1E293B"/>
      <circle cx="0" cy="0" r="24" fill="#94A3B8"/>
      <circle cx="0" cy="0" r="12" fill="#475569"/>
      <circle cx="0" cy="0" r="6" fill="#F8FAFC"/>
    </g>
    <!-- Front Wheel -->
    <g transform="translate(420, 360)">
      <circle cx="0" cy="0" r="38" fill="#1E293B"/>
      <circle cx="0" cy="0" r="24" fill="#94A3B8"/>
      <circle cx="0" cy="0" r="12" fill="#475569"/>
      <circle cx="0" cy="0" r="6" fill="#F8FAFC"/>
    </g>
    <!-- Stop Sign -->
    <polygon points="415,280 430,270 445,280 445,295 430,305 415,295" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
    <text x="430" y="292" font-family="Arial, sans-serif" font-weight="bold" font-size="8" fill="#FFFFFF" text-anchor="middle">STOP</text>
  </g>
  <!-- Flowers and Grass details -->
  <circle cx="50" cy="400" r="6" fill="#F43F5E"/>
  <circle cx="70" cy="405" r="5" fill="#FBBF24"/>
  <circle cx="540" cy="400" r="7" fill="#A855F7"/>
  <circle cx="560" cy="406" r="6" fill="#EC4899"/>
</svg>`;

// 2. Classroom Activities SVG
const classroomSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="boardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#065F46"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="tableGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F472B6"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
    <filter id="cShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.15"/>
    </filter>
  </defs>
  <!-- Wall -->
  <rect width="600" height="450" fill="url(#wallGrad)" rx="20"/>
  <!-- Floor -->
  <rect x="0" y="340" width="600" height="110" fill="#E2E8F0"/>
  <line x1="0" y1="340" x2="600" y2="340" stroke="#CBD5E1" stroke-width="4"/>
  <!-- Bunting Pennants on ceiling -->
  <polygon points="20,0 50,40 80,0" fill="#EF4444"/>
  <polygon points="80,0 110,40 140,0" fill="#3B82F6"/>
  <polygon points="140,0 170,40 200,0" fill="#10B981"/>
  <polygon points="200,0 230,40 260,0" fill="#F59E0B"/>
  <polygon points="260,0 290,40 320,0" fill="#8B5CF6"/>
  <polygon points="320,0 350,40 380,0" fill="#EC4899"/>
  <polygon points="380,0 410,40 440,0" fill="#06B6D4"/>
  <polygon points="440,0 470,40 500,0" fill="#EF4444"/>
  <polygon points="500,0 530,40 560,0" fill="#F59E0B"/>
  <polygon points="560,0 590,40 620,0" fill="#10B981"/>
  <!-- Green Blackboard -->
  <g filter="url(#cShadow)">
    <rect x="120" y="50" width="360" height="150" rx="12" fill="#78350F"/>
    <rect x="130" y="60" width="340" height="130" rx="6" fill="url(#boardGrad)"/>
    <!-- Board drawings -->
    <text x="160" y="105" font-family="'Comic Sans MS', cursive, sans-serif" font-weight="bold" font-size="28" fill="#FDE047">A B C</text>
    <text x="360" y="105" font-family="'Comic Sans MS', cursive, sans-serif" font-weight="bold" font-size="28" fill="#F472B6">1 2 3</text>
    <text x="250" y="150" font-family="'Comic Sans MS', cursive, sans-serif" font-weight="bold" font-size="24" fill="#FFFFFF">★ Fun Learning ★</text>
    <polygon points="160,130 170,150 150,150" fill="#60A5FA"/>
    <rect x="420" y="130" width="25" height="25" fill="#34D399"/>
  </g>
  <!-- Colorful Classroom Round Activity Table -->
  <g filter="url(#cShadow)">
    <ellipse cx="300" cy="350" rx="230" ry="60" fill="url(#tableGrad)"/>
    <ellipse cx="300" cy="340" rx="220" ry="50" fill="#FBCFE8"/>
  </g>
  <!-- Paint palettes, paper sheets, crayons on table -->
  <g transform="translate(180, 310)">
    <!-- Palette -->
    <ellipse cx="40" cy="20" rx="30" ry="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
    <circle cx="25" cy="15" r="5" fill="#EF4444"/>
    <circle cx="40" cy="12" r="5" fill="#3B82F6"/>
    <circle cx="55" cy="18" r="5" fill="#F59E0B"/>
    <circle cx="35" cy="28" r="5" fill="#10B981"/>
  </g>
  <!-- Activity Sheets with kid art -->
  <g transform="translate(260, 305)">
    <rect x="0" y="0" width="80" height="55" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" transform="rotate(-5 40 27)"/>
    <circle cx="25" cy="20" r="10" fill="#FBBF24"/>
    <path d="M10 40 Q40 25 70 42" stroke="#10B981" stroke-width="4" fill="none"/>
    <polygon points="45,15 50,30 40,30" fill="#EF4444"/>
  </g>
  <!-- Crayon Box -->
  <g transform="translate(360, 310)">
    <rect x="0" y="0" width="50" height="35" rx="5" fill="#3B82F6"/>
    <rect x="5" y="-12" width="6" height="15" fill="#EF4444"/>
    <rect x="14" y="-10" width="6" height="15" fill="#F59E0B"/>
    <rect x="23" y="-14" width="6" height="15" fill="#10B981"/>
    <rect x="32" y="-11" width="6" height="15" fill="#8B5CF6"/>
    <rect x="40" y="-8" width="6" height="15" fill="#EC4899"/>
  </g>
  <!-- Children Working Together -->
  <!-- Left Child (Girl painting) -->
  <g transform="translate(130, 220)">
    <circle cx="50" cy="40" r="30" fill="#FED7AA"/>
    <!-- Ponytails -->
    <circle cx="15" cy="35" r="14" fill="#78350F"/>
    <circle cx="85" cy="35" r="14" fill="#78350F"/>
    <circle cx="50" cy="35" r="30" fill="#78350F"/>
    <circle cx="50" cy="44" r="26" fill="#FED7AA"/>
    <!-- Face -->
    <circle cx="42" cy="42" r="3" fill="#1F2937"/>
    <circle cx="58" cy="42" r="3" fill="#1F2937"/>
    <path d="M44 54 Q50 60 56 54" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Body -->
    <path d="M25 80 L75 80 L85 140 L15 140 Z" fill="#6366F1"/>
    <!-- Paintbrush in hand -->
    <line x1="75" y1="95" x2="105" y2="105" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
    <polygon points="105,105 112,107 106,112" fill="#EF4444"/>
  </g>
  <!-- Right Child (Boy drawing) -->
  <g transform="translate(380, 220)">
    <circle cx="50" cy="40" r="30" fill="#FED7AA"/>
    <!-- Hair -->
    <path d="M20 40 Q50 10 80 40 Q80 20 50 15 Q20 20 20 40" fill="#1F2937"/>
    <circle cx="50" cy="44" r="26" fill="#FED7AA"/>
    <!-- Face -->
    <circle cx="42" cy="42" r="3" fill="#1F2937"/>
    <circle cx="58" cy="42" r="3" fill="#1F2937"/>
    <path d="M44 54 Q50 60 56 54" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Body -->
    <path d="M25 80 L75 80 L85 140 L15 140 Z" fill="#10B981"/>
  </g>
</svg>`;

// 3. Children Learning with Teachers SVG
const teacherSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="bgTeach" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EDE9FE"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
    <linearGradient id="bookGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="50%" stop-color="#FCD34D"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#bgTeach)" rx="20"/>
  <!-- Cozy classroom rug -->
  <ellipse cx="300" cy="380" rx="260" ry="50" fill="#C4B5FD" opacity="0.6"/>
  <ellipse cx="300" cy="380" rx="240" ry="40" fill="#A78BFA" opacity="0.5"/>
  <!-- Bookshelf on wall -->
  <g transform="translate(420, 50)">
    <rect x="0" y="0" width="140" height="180" rx="8" fill="#B45309"/>
    <rect x="10" y="10" width="120" height="45" fill="#78350F"/>
    <rect x="10" y="65" width="120" height="45" fill="#78350F"/>
    <rect x="10" y="120" width="120" height="50" fill="#78350F"/>
    <!-- Books on shelves -->
    <rect x="15" y="18" width="15" height="35" fill="#EF4444" rx="2"/>
    <rect x="33" y="15" width="18" height="38" fill="#3B82F6" rx="2"/>
    <rect x="54" y="22" width="14" height="31" fill="#10B981" rx="2"/>
    <rect x="71" y="16" width="20" height="37" fill="#F59E0B" rx="2"/>
    <rect x="94" y="20" width="16" height="33" fill="#EC4899" rx="2"/>
    
    <rect x="15" y="72" width="22" height="36" fill="#8B5CF6" rx="2"/>
    <rect x="40" y="75" width="16" height="33" fill="#06B6D4" rx="2"/>
    <rect x="60" y="70" width="19" height="38" fill="#F43F5E" rx="2"/>
    <rect x="82" y="76" width="25" height="32" fill="#EAB308" rx="2"/>
    <!-- Globe on top shelf -->
    <circle cx="65" cy="142" r="18" fill="#38BDF8"/>
    <path d="M55 142 Q65 132 75 142 Q65 152 55 142" fill="#4ADE80"/>
  </g>
  <!-- Big Cheerful Teacher Sitting in Cozy Chair -->
  <g transform="translate(180, 100)">
    <!-- Armchair -->
    <path d="M-40 180 Q-40 80 40 80 Q120 80 120 180 Z" fill="#9333EA" opacity="0.3"/>
    <!-- Teacher Body -->
    <path d="M10 130 Q40 110 70 130 L90 260 L-10 260 Z" fill="#7C3AED"/>
    <!-- Neck & Head -->
    <rect x="30" y="90" width="20" height="20" fill="#FED7AA"/>
    <circle cx="40" cy="60" r="32" fill="#FED7AA"/>
    <!-- Hair bun -->
    <ellipse cx="40" cy="25" rx="18" ry="14" fill="#581C87"/>
    <path d="M10 50 Q40 25 70 50 Q40 38 10 50" fill="#581C87"/>
    <!-- Glasses -->
    <rect x="22" y="52" width="15" height="12" rx="3" fill="none" stroke="#DB2777" stroke-width="3"/>
    <rect x="43" y="52" width="15" height="12" rx="3" fill="none" stroke="#DB2777" stroke-width="3"/>
    <line x1="37" y1="58" x2="43" y2="58" stroke="#DB2777" stroke-width="3"/>
    <!-- Smiling Eyes & Mouth -->
    <circle cx="30" cy="58" r="2.5" fill="#1E293B"/>
    <circle cx="50" cy="58" r="2.5" fill="#1E293B"/>
    <path d="M32 72 Q40 80 48 72" stroke="#EF4444" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- Big Open Storybook held by teacher -->
    <g transform="translate(-10, 150)">
      <!-- Left Page -->
      <path d="M50 30 Q10 20 -20 30 L-25 90 Q10 80 50 90 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>
      <!-- Right Page -->
      <path d="M50 30 Q90 20 120 30 L125 90 Q90 80 50 90 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>
      <!-- Book spine -->
      <line x1="50" y1="28" x2="50" y2="92" stroke="#B45309" stroke-width="5"/>
      <!-- Magic illustration coming out of book -->
      <text x="-5" y="60" font-size="20">🐘</text>
      <text x="75" y="60" font-size="20">🌈</text>
      <circle cx="50" cy="15" r="4" fill="#FBBF24"/>
      <circle cx="35" cy="5" r="3" fill="#EC4899"/>
      <circle cx="65" cy="8" r="3" fill="#3B82F6"/>
    </g>
  </g>
  <!-- 3 Happy Kids Sitting around listening -->
  <!-- Kid 1 (Left) -->
  <g transform="translate(60, 260)">
    <circle cx="35" cy="30" r="20" fill="#FED7AA"/>
    <path d="M18 25 Q35 10 52 25" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
    <circle cx="30" cy="30" r="2" fill="#1E293B"/>
    <circle cx="42" cy="30" r="2" fill="#1E293B"/>
    <path d="M32 38 Q36 42 40 38" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M15 55 L55 55 L65 110 L5 110 Z" fill="#F43F5E"/>
  </g>
  <!-- Kid 2 (Center-Front) -->
  <g transform="translate(320, 270)">
    <circle cx="35" cy="30" r="20" fill="#FDE68A"/>
    <path d="M15 22 Q35 8 55 22" stroke="#1E293B" stroke-width="8" stroke-linecap="round"/>
    <circle cx="30" cy="30" r="2" fill="#1E293B"/>
    <circle cx="42" cy="30" r="2" fill="#1E293B"/>
    <path d="M32 38 Q36 42 40 38" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M15 55 L55 55 L65 110 L5 110 Z" fill="#0EA5E9"/>
  </g>
  <!-- Kid 3 (Right) -->
  <g transform="translate(420, 260)">
    <circle cx="35" cy="30" r="20" fill="#FED7AA"/>
    <!-- Curly Hair -->
    <circle cx="20" cy="20" r="8" fill="#B45309"/>
    <circle cx="35" cy="14" r="9" fill="#B45309"/>
    <circle cx="50" cy="20" r="8" fill="#B45309"/>
    <circle cx="30" cy="30" r="2" fill="#1E293B"/>
    <circle cx="42" cy="30" r="2" fill="#1E293B"/>
    <path d="M32 38 Q36 42 40 38" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M15 55 L55 55 L65 110 L5 110 Z" fill="#10B981"/>
  </g>
</svg>`;

// 4. Children Playing in Playground SVG
const playgroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7DD3FC"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="pGrass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="slideGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#pSky)" rx="20"/>
  <!-- Big Happy Sun -->
  <circle cx="80" cy="80" r="40" fill="#FBBF24"/>
  <circle cx="80" cy="80" r="48" fill="#FDE68A" opacity="0.4"/>
  <!-- Clouds -->
  <ellipse cx="280" cy="70" rx="50" ry="25" fill="#FFFFFF" opacity="0.9"/>
  <ellipse cx="320" cy="65" rx="35" ry="20" fill="#FFFFFF" opacity="0.9"/>
  <ellipse cx="490" cy="90" rx="40" ry="20" fill="#FFFFFF" opacity="0.85"/>
  <!-- Lush Green Hills -->
  <path d="M-20 280 Q180 230 380 260 T620 250 L620 450 L-20 450 Z" fill="#86EFAC"/>
  <path d="M-20 310 Q220 260 440 290 T620 280 L620 450 L-20 450 Z" fill="url(#pGrass)"/>
  <!-- Trees in background -->
  <g transform="translate(50, 180)">
    <rect x="25" y="50" width="14" height="60" fill="#78350F"/>
    <circle cx="32" cy="40" r="35" fill="#15803D"/>
    <circle cx="15" cy="50" r="25" fill="#16A34A"/>
    <circle cx="50" cy="50" r="25" fill="#22C55E"/>
  </g>
  <g transform="translate(500, 170)">
    <rect x="25" y="50" width="14" height="60" fill="#78350F"/>
    <circle cx="32" cy="40" r="35" fill="#15803D"/>
    <circle cx="15" cy="50" r="25" fill="#16A34A"/>
    <circle cx="50" cy="50" r="25" fill="#22C55E"/>
  </g>
  <!-- Playground Slide -->
  <g transform="translate(130, 140)">
    <!-- Tower -->
    <rect x="30" y="40" width="60" height="170" fill="#F59E0B" rx="4"/>
    <polygon points="15,40 60,-5 105,40" fill="#EF4444"/>
    <!-- Ladder -->
    <line x1="20" y1="210" x2="30" y2="70" stroke="#3B82F6" stroke-width="6"/>
    <line x1="20" y1="95" x2="30" y2="95" stroke="#CBD5E1" stroke-width="4"/>
    <line x1="22" y1="125" x2="29" y2="125" stroke="#CBD5E1" stroke-width="4"/>
    <line x1="24" y1="155" x2="28" y2="155" stroke="#CBD5E1" stroke-width="4"/>
    <line x1="25" y1="185" x2="27" y2="185" stroke="#CBD5E1" stroke-width="4"/>
    <!-- Chute / Slide -->
    <path d="M85 70 Q130 90 190 180 Q220 220 250 215" fill="none" stroke="#F43F5E" stroke-width="32" stroke-linecap="round"/>
    <path d="M85 70 Q130 90 190 180 Q220 220 250 215" fill="none" stroke="#FB7185" stroke-width="24" stroke-linecap="round"/>
    <!-- Support leg -->
    <line x1="160" y1="140" x2="160" y2="210" stroke="#64748B" stroke-width="5"/>
    <!-- Child sliding down with arms up! -->
    <g transform="translate(160, 110)">
      <circle cx="20" cy="15" r="14" fill="#FED7AA"/>
      <path d="M10 10 Q20 2 30 10" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <circle cx="16" cy="14" r="2" fill="#1E293B"/>
      <circle cx="24" cy="14" r="2" fill="#1E293B"/>
      <path d="M17 21 Q20 25 23 21" stroke="#EF4444" stroke-width="2" fill="none"/>
      <!-- Body sliding -->
      <rect x="10" y="28" width="22" height="25" rx="5" fill="#3B82F6" transform="rotate(35 20 35)"/>
      <!-- Arms up excitedly -->
      <line x1="10" y1="32" x2="-2" y2="16" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
      <line x1="28" y1="32" x2="38" y2="16" stroke="#FED7AA" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
  <!-- Playground Swing Set on the right -->
  <g transform="translate(400, 160)">
    <!-- A-frame posts -->
    <line x1="20" y1="190" x2="60" y2="30" stroke="#8B5CF6" stroke-width="8" stroke-linecap="round"/>
    <line x1="160" y1="190" x2="120" y2="30" stroke="#8B5CF6" stroke-width="8" stroke-linecap="round"/>
    <!-- Top bar -->
    <line x1="40" y1="30" x2="140" y2="30" stroke="#7C3AED" stroke-width="10" stroke-linecap="round"/>
    <!-- Chains -->
    <line x1="75" y1="35" x2="70" y2="135" stroke="#94A3B8" stroke-width="3"/>
    <line x1="105" y1="35" x2="100" y2="135" stroke="#94A3B8" stroke-width="3"/>
    <!-- Seat -->
    <rect x="62" y="135" width="46" height="8" rx="3" fill="#F59E0B"/>
    <!-- Happy Girl swinging -->
    <g transform="translate(68, 85)">
      <circle cx="18" cy="15" r="14" fill="#FED7AA"/>
      <!-- Pigtails flying -->
      <ellipse cx="2" cy="14" rx="7" ry="5" fill="#B45309"/>
      <ellipse cx="34" cy="14" rx="7" ry="5" fill="#B45309"/>
      <circle cx="14" cy="14" r="2" fill="#1E293B"/>
      <circle cx="22" cy="14" r="2" fill="#1E293B"/>
      <path d="M15 21 Q18 25 21 21" stroke="#EF4444" stroke-width="2" fill="none"/>
      <rect x="7" y="28" width="22" height="24" rx="4" fill="#EC4899"/>
    </g>
  </g>
  <!-- Colorful soccer ball on grass -->
  <circle cx="100" cy="380" r="16" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
  <polygon points="100,372 106,378 103,386 97,386 94,378" fill="#1E293B"/>
</svg>`;

// 5. Children Playing with Toys SVG
const toysSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="tRoom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#tRoom)" rx="20"/>
  <!-- Play Mat with geometric color patches -->
  <rect x="40" y="280" width="520" height="140" rx="20" fill="#E0E7FF"/>
  <rect x="60" y="300" width="110" height="100" rx="10" fill="#93C5FD"/>
  <rect x="180" y="300" width="110" height="100" rx="10" fill="#FCA5A5"/>
  <rect x="300" y="300" width="110" height="100" rx="10" fill="#86EFAC"/>
  <rect x="420" y="300" width="110" height="100" rx="10" fill="#FDE047"/>
  <!-- Giant Teddy Bear -->
  <g transform="translate(70, 160)">
    <!-- Ears -->
    <circle cx="45" cy="45" r="16" fill="#B45309"/>
    <circle cx="45" cy="45" r="9" fill="#FCD34D"/>
    <circle cx="115" cy="45" r="16" fill="#B45309"/>
    <circle cx="115" cy="45" r="9" fill="#FCD34D"/>
    <!-- Head -->
    <circle cx="80" cy="75" r="42" fill="#D97706"/>
    <!-- Muzzle -->
    <ellipse cx="80" cy="88" rx="22" ry="16" fill="#FDE68A"/>
    <ellipse cx="80" cy="80" rx="7" ry="5" fill="#78350F"/>
    <path d="M75 88 Q80 94 85 88" stroke="#78350F" stroke-width="2" fill="none"/>
    <!-- Eyes -->
    <circle cx="68" cy="70" r="4" fill="#1F2937"/>
    <circle cx="92" cy="70" r="4" fill="#1F2937"/>
    <!-- Bow tie -->
    <polygon points="65,115 80,123 65,131" fill="#EF4444"/>
    <polygon points="95,115 80,123 95,131" fill="#EF4444"/>
    <circle cx="80" cy="123" r="5" fill="#DC2626"/>
    <!-- Belly -->
    <ellipse cx="80" cy="165" rx="45" ry="42" fill="#D97706"/>
    <ellipse cx="80" cy="165" rx="28" ry="26" fill="#FDE68A"/>
    <!-- Paws -->
    <circle cx="35" cy="155" r="16" fill="#B45309"/>
    <circle cx="125" cy="155" r="16" fill="#B45309"/>
    <circle cx="50" cy="205" r="18" fill="#B45309"/>
    <circle cx="110" cy="205" r="18" fill="#B45309"/>
  </g>
  <!-- Wooden Building Blocks Pyramid -->
  <g transform="translate(240, 210)">
    <!-- Bottom row -->
    <rect x="0" y="60" width="38" height="38" rx="4" fill="#EF4444"/>
    <text x="19" y="86" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">A</text>
    <rect x="44" y="60" width="38" height="38" rx="4" fill="#3B82F6"/>
    <text x="63" y="86" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">B</text>
    <rect x="88" y="60" width="38" height="38" rx="4" fill="#10B981"/>
    <text x="107" y="86" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">C</text>
    <rect x="132" y="60" width="38" height="38" rx="4" fill="#F59E0B"/>
    <text x="151" y="86" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">D</text>
    <!-- Middle row -->
    <rect x="22" y="16" width="38" height="38" rx="4" fill="#8B5CF6"/>
    <text x="41" y="42" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">1</text>
    <rect x="66" y="16" width="38" height="38" rx="4" fill="#EC4899"/>
    <text x="85" y="42" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">2</text>
    <rect x="110" y="16" width="38" height="38" rx="4" fill="#06B6D4"/>
    <text x="129" y="42" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">3</text>
    <!-- Top block -->
    <rect x="66" y="-28" width="38" height="38" rx="4" fill="#F43F5E"/>
    <text x="85" y="-2" font-family="'Arial Black'" font-size="20" fill="#FFFFFF" text-anchor="middle">★</text>
  </g>
  <!-- Wooden Toy Train -->
  <g transform="translate(230, 330)">
    <!-- Engine -->
    <rect x="0" y="10" width="55" height="35" rx="6" fill="#F43F5E"/>
    <rect x="30" y="-8" width="22" height="22" rx="4" fill="#3B82F6"/>
    <rect x="8" y="0" width="10" height="12" fill="#F59E0B"/>
    <circle cx="14" cy="45" r="9" fill="#1E293B"/>
    <circle cx="40" cy="45" r="9" fill="#1E293B"/>
    <!-- Hitch -->
    <line x1="55" y1="28" x2="68" y2="28" stroke="#64748B" stroke-width="4"/>
    <!-- Wagon 1 -->
    <rect x="68" y="16" width="45" height="28" rx="5" fill="#10B981"/>
    <circle cx="80" cy="45" r="8" fill="#1E293B"/>
    <circle cx="102" cy="45" r="8" fill="#1E293B"/>
    <!-- Hitch 2 -->
    <line x1="113" y1="28" x2="124" y2="28" stroke="#64748B" stroke-width="4"/>
    <!-- Wagon 2 -->
    <rect x="124" y="16" width="45" height="28" rx="5" fill="#EAB308"/>
    <circle cx="136" cy="45" r="8" fill="#1E293B"/>
    <circle cx="158" cy="45" r="8" fill="#1E293B"/>
  </g>
  <!-- Two Toddlers Playing Happily -->
  <g transform="translate(440, 190)">
    <circle cx="40" cy="30" r="22" fill="#FED7AA"/>
    <!-- Curly Hair -->
    <path d="M20 25 Q40 5 60 25" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>
    <circle cx="34" cy="30" r="2.5" fill="#1E293B"/>
    <circle cx="46" cy="30" r="2.5" fill="#1E293B"/>
    <path d="M36 38 Q40 43 44 38" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M20 55 L60 55 L70 120 L10 120 Z" fill="#8B5CF6"/>
  </g>
</svg>`;

// 6. Students in Uniform SVG
const uniformSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="100%" height="100%">
  <defs>
    <linearGradient id="uSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="uBldg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FDE047"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#uSky)" rx="20"/>
  <!-- School Building in background -->
  <g transform="translate(80, 40)">
    <rect x="60" y="80" width="320" height="180" rx="8" fill="url(#uBldg)" stroke="#F59E0B" stroke-width="3"/>
    <polygon points="50,80 220,10 390,80" fill="#EF4444"/>
    <!-- Clock Tower -->
    <circle cx="220" cy="50" r="22" fill="#FFFFFF" stroke="#991B1B" stroke-width="3"/>
    <line x1="220" y1="50" x2="220" y2="36" stroke="#1E293B" stroke-width="2"/>
    <line x1="220" y1="50" x2="230" y2="50" stroke="#1E293B" stroke-width="2"/>
    <!-- Windows -->
    <rect x="90" y="100" width="36" height="42" rx="4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="150" y="100" width="36" height="42" rx="4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="250" y="100" width="36" height="42" rx="4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="310" y="100" width="36" height="42" rx="4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
    <!-- School Arch Door -->
    <path d="M190 260 L190 190 Q220 170 250 190 L250 260 Z" fill="#78350F"/>
  </g>
  <!-- Grass ground -->
  <path d="M-20 280 Q300 240 620 280 L620 450 L-20 450 Z" fill="#22C55E"/>
  <!-- 4 Happy Uniform Students -->
  <!-- Student 1 (Boy) -->
  <g transform="translate(70, 180)">
    <circle cx="35" cy="40" r="24" fill="#FED7AA"/>
    <path d="M15 35 Q35 15 55 35" stroke="#1E293B" stroke-width="9" stroke-linecap="round"/>
    <circle cx="28" cy="38" r="2.5" fill="#1E293B"/>
    <circle cx="42" cy="38" r="2.5" fill="#1E293B"/>
    <path d="M30 48 Q35 53 40 48" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Blue Uniform Shirt & Tie -->
    <path d="M10 65 L60 65 L68 140 L2 140 Z" fill="#93C5FD"/>
    <!-- Dark Blue Tie -->
    <polygon points="32,65 38,65 40,110 35,118 30,110" fill="#1E3A8A"/>
    <!-- Shorts -->
    <rect x="12" y="140" width="46" height="45" rx="3" fill="#1E3A8A"/>
    <!-- Thumbs up -->
    <ellipse cx="65" cy="85" rx="6" ry="10" fill="#FED7AA"/>
  </g>
  <!-- Student 2 (Girl) -->
  <g transform="translate(180, 190)">
    <circle cx="35" cy="40" r="24" fill="#FED7AA"/>
    <!-- Pigtails -->
    <circle cx="8" cy="35" r="10" fill="#78350F"/>
    <circle cx="62" cy="35" r="10" fill="#78350F"/>
    <path d="M16 35 Q35 18 54 35" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
    <circle cx="28" cy="38" r="2.5" fill="#1E293B"/>
    <circle cx="42" cy="38" r="2.5" fill="#1E293B"/>
    <path d="M30 48 Q35 53 40 48" stroke="#EF4444" stroke-width="2" fill="none"/>
    <!-- Uniform Pinafore dress -->
    <path d="M10 65 L60 65 L70 145 L0 145 Z" fill="#93C5FD"/>
    <polygon points="32,65 38,65 40,105 35,112 30,105" fill="#1E3A8A"/>
    <!-- Blue Skirt -->
    <path d="M8 120 L62 120 L72 175 L-2 175 Z" fill="#1E3A8A"/>
    <!-- Holding yellow book -->
    <rect x="42" y="80" width="25" height="35" rx="3" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
  </g>
  <!-- Student 3 (Boy) -->
  <g transform="translate(310, 185)">
    <circle cx="35" cy="40" r="24" fill="#FDE68A"/>
    <path d="M15 32 Q35 15 55 32" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>
    <circle cx="28" cy="38" r="2.5" fill="#1E293B"/>
    <circle cx="42" cy="38" r="2.5" fill="#1E293B"/>
    <path d="M30 48 Q35 53 40 48" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M10 65 L60 65 L68 140 L2 140 Z" fill="#93C5FD"/>
    <polygon points="32,65 38,65 40,110 35,118 30,110" fill="#1E3A8A"/>
    <rect x="12" y="140" width="46" height="45" rx="3" fill="#1E3A8A"/>
    <!-- Thumbs up -->
    <ellipse cx="6" cy="85" rx="6" ry="10" fill="#FDE68A"/>
  </g>
  <!-- Student 4 (Girl) -->
  <g transform="translate(430, 190)">
    <circle cx="35" cy="40" r="24" fill="#FED7AA"/>
    <!-- Headband & hair -->
    <path d="M10 38 Q35 10 60 38" stroke="#FFFFFF" stroke-width="5" fill="none"/>
    <path d="M14 36 Q35 16 56 36" stroke="#1E293B" stroke-width="8" stroke-linecap="round"/>
    <circle cx="28" cy="38" r="2.5" fill="#1E293B"/>
    <circle cx="42" cy="38" r="2.5" fill="#1E293B"/>
    <path d="M30 48 Q35 53 40 48" stroke="#EF4444" stroke-width="2" fill="none"/>
    <path d="M10 65 L60 65 L70 145 L0 145 Z" fill="#93C5FD"/>
    <polygon points="32,65 38,65 40,105 35,112 30,105" fill="#1E3A8A"/>
    <path d="M8 120 L62 120 L72 175 L-2 175 Z" fill="#1E3A8A"/>
    <!-- Holding pink book -->
    <rect x="5" y="80" width="25" height="35" rx="3" fill="#F472B6" stroke="#DB2777" stroke-width="2"/>
  </g>
</svg>`;

// Write all SVGs
fs.writeFileSync(path.join(assetsDir, 'gallery-bus.svg'), busSvg);
fs.writeFileSync(path.join(assetsDir, 'gallery-classroom.svg'), classroomSvg);
fs.writeFileSync(path.join(assetsDir, 'gallery-teacher.svg'), teacherSvg);
fs.writeFileSync(path.join(assetsDir, 'gallery-playground.svg'), playgroundSvg);
fs.writeFileSync(path.join(assetsDir, 'gallery-toys.svg'), toysSvg);
fs.writeFileSync(path.join(assetsDir, 'gallery-uniform.svg'), uniformSvg);

console.log('Successfully created gallery SVGs in public/assets/');
