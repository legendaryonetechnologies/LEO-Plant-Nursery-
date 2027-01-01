import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/images');
fs.mkdirSync(outDir, { recursive: true });

// Shared botanical paper/plaster backdrop defs
const softShadow = `<filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
  <feGaussianBlur in="SourceAlpha" stdDeviation="10"/>
  <feOffset dx="0" dy="14" result="offsetblur"/>
  <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
  <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>`;

const grainDef = `<filter id="grain">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/>
  <feComponentTransfer><feFuncA type="linear" slope="0.035"/></feComponentTransfer>
</filter>`;

function writeSvg(name, content) {
  fs.writeFileSync(path.join(outDir, name), content.trim() + '\n', 'utf8');
  console.log('Generated', name);
}

// 1. HERO GREENHOUSE (16:9 / 1200x900)
writeSvg('hero-greenhouse.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Sunlit botanical greenhouse illustration">
  <defs>
    ${softShadow}
    ${grainDef}
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7EFE5"/>
      <stop offset="55%" stop-color="#F5EFE3"/>
      <stop offset="100%" stop-color="#E8DEC9"/>
    </linearGradient>
    <linearGradient id="sunBeam" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.72"/>
      <stop offset="65%" stop-color="#FFF8E6" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FFF8E6" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="clayPot" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#B86B4B"/>
      <stop offset="50%" stop-color="#A8583B"/>
      <stop offset="100%" stop-color="#844129"/>
    </linearGradient>
    <linearGradient id="stoneWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EDE6D8"/>
      <stop offset="100%" stop-color="#DDD2BE"/>
    </linearGradient>
    <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#CFC3AE"/>
      <stop offset="100%" stop-color="#B8A990"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="900" fill="url(#skyGrad)"/>

  <!-- Greenhouse Arched Glasshouse Ribbing -->
  <g stroke="#2F4B3B" stroke-opacity="0.22" fill="none">
    <path d="M120 900 V370 A480 420 0 0 1 1080 370 V900" stroke-width="5"/>
    <path d="M230 900 V385 A370 330 0 0 1 970 385 V900" stroke-width="3"/>
    <path d="M350 900 V400 A250 230 0 0 1 850 400 V900" stroke-width="2.5"/>
    <line x1="600" y1="0" x2="600" y2="900" stroke-width="2"/>
    <line x1="200" y1="220" x2="1000" y2="220" stroke-width="2"/>
    <line x1="120" y1="370" x2="1080" y2="370" stroke-width="2"/>
    <line x1="120" y1="530" x2="1080" y2="530" stroke-width="2"/>
    <path d="M600 0 L190 360" stroke-width="1.5"/>
    <path d="M600 0 L1010 360" stroke-width="1.5"/>
    <path d="M600 0 L390 220" stroke-width="1.5"/>
    <path d="M600 0 L810 220" stroke-width="1.5"/>
  </g>

  <!-- Soft Morning Sunbeam Shafts -->
  <polygon points="340,0 710,0 1060,900 540,900" fill="url(#sunBeam)"/>
  <polygon points="620,0 900,0 1200,660 880,900" fill="url(#sunBeam)" opacity="0.5"/>

  <!-- Background Foliage Silhouette Layer -->
  <g fill="#2C4C3A" opacity="0.22">
    <path d="M60 720 Q120 480 280 510 Q180 610 150 750 Z"/>
    <path d="M220 710 Q320 420 470 460 Q360 580 310 730 Z"/>
    <path d="M1140 720 Q1060 440 880 480 Q1000 590 1040 760 Z"/>
    <path d="M980 710 Q860 420 710 470 Q840 580 880 740 Z"/>
  </g>

  <!-- Hanging Ferns -->
  <g transform="translate(300, 145)">
    <line x1="0" y1="-145" x2="0" y2="25" stroke="#5A4638" stroke-width="2"/>
    <path d="M-32 25 H32 L24 62 Q0 72 -24 62 Z" fill="url(#clayPot)"/>
    <rect x="-36" y="20" width="72" height="10" rx="4" fill="#9A4E33"/>
    <path d="M0 24 Q-45 6 -66 56 Q-32 38 -8 40 Q-56 76 -48 134 Q-16 86 -2 60 Q-18 118 10 162 Q18 102 12 62 Q40 102 74 128 Q50 74 18 44 Q52 44 82 64 Q56 18 0 24 Z" fill="#2A4D38"/>
  </g>

  <g transform="translate(880, 120)">
    <line x1="0" y1="-120" x2="0" y2="30" stroke="#5A4638" stroke-width="2"/>
    <path d="M-30 30 H30 L22 65 Q0 75 -22 65 Z" fill="#F0E9DC" stroke="#CFC4B1" stroke-width="2"/>
    <path d="M0 32 Q-48 16 -72 68 Q-36 52 -10 52 Q-52 94 -38 148 Q-12 98 2 68 Q10 128 28 164 Q26 102 16 66 Q48 98 78 122 Q54 70 20 46 Q56 46 84 68 Q56 22 0 32 Z" fill="#365E46"/>
  </g>

  <!-- Central Walkway & Raised Stone Benches -->
  <polygon points="0,680 1200,680 1200,900 0,900" fill="url(#stoneWall)"/>
  <polygon points="480,680 720,680 1030,900 170,900" fill="url(#pathGrad)"/>
  <line x1="480" y1="680" x2="170" y2="900" stroke="#8C7E68" stroke-width="3" opacity="0.45"/>
  <line x1="720" y1="680" x2="1030" y2="900" stroke="#8C7E68" stroke-width="3" opacity="0.45"/>

  <!-- Paving stone perspective lines -->
  <g stroke="#9D8F78" stroke-width="2" opacity="0.35">
    <line x1="430" y1="715" x2="770" y2="715"/>
    <line x1="360" y1="762" x2="840" y2="762"/>
    <line x1="275" y1="822" x2="925" y2="822"/>
  </g>

  <!-- Left Tall Palm -->
  <g transform="translate(225, 680)" filter="url(#softShadow)">
    <!-- Stems -->
    <g stroke="#284A36" stroke-width="6" fill="none" stroke-linecap="round">
      <path d="M-8 -10 Q-25 -150 -10 -270"/>
      <path d="M6 -10 Q32 -140 50 -250"/>
      <path d="M-15 -10 Q-65 -110 -105 -210"/>
    </g>
    <!-- Fronds -->
    <g fill="#224330">
      <path d="M-10 -265 Q-110 -310 -185 -245 Q-90 -260 -10 -255 Z"/>
      <path d="M-10 -265 Q80 -340 165 -290 Q70 -295 -10 -255 Z"/>
      <path d="M-10 -265 Q-40 -385 45 -430 Q18 -340 -4 -255 Z"/>
      <path d="M50 -245 Q135 -295 215 -235 Q125 -240 48 -235 Z"/>
      <path d="M-102 -208 Q-175 -220 -225 -150 Q-155 -175 -98 -198 Z"/>
    </g>
    <g fill="#3E6A4F">
      <path d="M-10 -265 Q-100 -240 -165 -170 Q-80 -210 -8 -248 Z"/>
      <path d="M50 -245 Q115 -225 180 -145 Q105 -195 45 -232 Z"/>
      <path d="M-2 -255 Q20 -330 110 -355 Q52 -298 6 -248 Z"/>
    </g>
    <!-- Terracotta Planter -->
    <path d="M-66 -12 H66 L50 112 Q0 124 -50 112 Z" fill="url(#clayPot)"/>
    <rect x="-74" y="-26" width="148" height="20" rx="6" fill="#9A4E33"/>
  </g>

  <!-- Right Monstera in Stoneware -->
  <g transform="translate(965, 690)" filter="url(#softShadow)">
    <g stroke="#1E3B2A" stroke-width="7" fill="none" stroke-linecap="round">
      <path d="M0 0 Q-20 -110 -55 -200"/>
      <path d="M8 0 Q35 -125 65 -215"/>
      <path d="M-8 0 Q-5 -150 5 -260"/>
    </g>
    <!-- Large leaves -->
    <path d="M-62 -198 C-145 -235 -165 -140 -82 -98 C-35 -125 -32 -175 -62 -198 Z" fill="#1C3A29"/>
    <path d="M68 -210 C150 -245 170 -145 85 -102 C38 -130 34 -180 68 -210 Z" fill="#2A513A"/>
    <path d="M6 -255 C-55 -355 75 -380 85 -275 C65 -235 28 -230 6 -255 Z" fill="#356246"/>
    <!-- Ribbed Cream Planter -->
    <path d="M-62 -8 H62 L52 108 Q0 118 -52 108 Z" fill="#F2ECE0" stroke="#D2C8B6" stroke-width="2"/>
    <g stroke="#D9CFBE" stroke-width="2">
      <line x1="-38" y1="-2" x2="-32" y2="104"/>
      <line x1="-18" y1="-2" x2="-15" y2="106"/>
      <line x1="2" y1="-2" x2="2" y2="107"/>
      <line x1="22" y1="-2" x2="19" y2="106"/>
      <line x1="40" y1="-2" x2="34" y2="104"/>
    </g>
    <rect x="-68" y="-20" width="136" height="16" rx="5" fill="#E6DEC9"/>
  </g>

  <!-- Midground potted accents lining walkway -->
  <g transform="translate(410, 682)">
    <path d="M0 -8 Q-38 -75 -16 -128 Q14 -82 8 -8 Z" fill="#2F5940"/>
    <path d="M4 -8 Q40 -68 28 -118 Q-4 -76 2 -8 Z" fill="#467357"/>
    <path d="M-30 -6 H30 L23 48 Q0 54 -23 48 Z" fill="url(#clayPot)"/>
    <rect x="-34" y="-14" width="68" height="10" rx="3" fill="#9A4E33"/>
  </g>
  <g transform="translate(790, 682)">
    <path d="M0 -8 Q-32 -88 -8 -136 Q20 -86 8 -8 Z" fill="#1F402D"/>
    <path d="M6 -8 Q44 -72 34 -116 Q0 -78 4 -8 Z" fill="#3C684D"/>
    <circle cx="-12" cy="-112" r="10" fill="#D57357"/>
    <circle cx="22" cy="-98" r="8" fill="#E08B6E"/>
    <path d="M-30 -6 H30 L23 48 Q0 54 -23 48 Z" fill="url(#clayPot)"/>
    <rect x="-34" y="-14" width="68" height="10" rx="3" fill="#9A4E33"/>
  </g>

  <!-- Subtle paper grain -->
  <rect width="1200" height="900" filter="url(#grain)" pointer-events="none"/>
</svg>`);

// 2. TOUR: SHADE HOUSE (4:3 / 900x675)
writeSvg('tour-shade-house.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 675" role="img" aria-label="Nursery shade-house aisle illustration">
  <defs>
    ${grainDef}
    <linearGradient id="shSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D7E4D8"/>
      <stop offset="100%" stop-color="#F2ECE0"/>
    </linearGradient>
    <linearGradient id="shClay" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#B96E50"/>
      <stop offset="100%" stop-color="#8C462D"/>
    </linearGradient>
  </defs>
  <rect width="900" height="675" fill="url(#shSky)"/>
  <!-- Shade net roof slats -->
  <g stroke="#1A3124" stroke-opacity="0.18" stroke-width="4">
    <line x1="0" y1="55" x2="900" y2="55"/>
    <line x1="0" y1="95" x2="900" y2="95"/>
    <line x1="0" y1="138" x2="900" y2="138"/>
    <line x1="0" y1="184" x2="900" y2="184"/>
    <line x1="0" y1="230" x2="900" y2="230"/>
  </g>
  <!-- Perspective support beams -->
  <g stroke="#1A3124" stroke-opacity="0.28" stroke-width="5">
    <line x1="90" y1="0" x2="360" y2="290"/>
    <line x1="810" y1="0" x2="540" y2="290"/>
    <line x1="450" y1="0" x2="450" y2="290"/>
  </g>
  <!-- Floor / gravel aisle -->
  <polygon points="0,420 900,420 900,675 0,675" fill="#E3DACB"/>
  <polygon points="365,420 535,420 790,675 110,675" fill="#CBC0AD"/>
  <!-- Left row of potted shrubs -->
  ${[0, 1, 2, 3].map((i) => {
    const s = 0.55 + i * 0.22;
    const x = 310 - i * 82;
    const y = 435 + i * 42;
    return `<g transform="translate(${x}, ${y}) scale(${s})">
      <ellipse cx="0" cy="-82" rx="48" ry="52" fill="${i % 2 === 0 ? '#1F412E' : '#2D5940'}"/>
      <ellipse cx="-22" cy="-70" rx="28" ry="36" fill="#3E6E52"/>
      <ellipse cx="22" cy="-64" rx="26" ry="32" fill="#234833"/>
      <path d="M-32 -28 H32 L24 38 Q0 46 -24 38 Z" fill="url(#shClay)"/>
      <rect x="-36" y="-36" width="72" height="10" rx="3" fill="#9A4E33"/>
    </g>`;
  }).join('\n  ')}
  <!-- Right row of potted shrubs -->
  ${[0, 1, 2, 3].map((i) => {
    const s = 0.55 + i * 0.22;
    const x = 590 + i * 82;
    const y = 435 + i * 42;
    return `<g transform="translate(${x}, ${y}) scale(${s})">
      <ellipse cx="0" cy="-86" rx="44" ry="58" fill="${i % 2 === 0 ? '#2A533C' : '#1C3929'}"/>
      <ellipse cx="20" cy="-72" rx="28" ry="36" fill="#467658"/>
      <ellipse cx="-20" cy="-62" rx="24" ry="30" fill="#244B35"/>
      <path d="M-32 -28 H32 L24 38 Q0 46 -24 38 Z" fill="#EFE8DB" stroke="#CFC4B0" stroke-width="2"/>
      <rect x="-36" y="-36" width="72" height="10" rx="3" fill="#E2D9C6"/>
    </g>`;
  }).join('\n  ')}
  <rect width="900" height="675" filter="url(#grain)" pointer-events="none"/>
</svg>`);

// 3. TOUR: TERRACOTTA YARD (4:3 / 900x675)
writeSvg('tour-terracotta-yard.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 675" role="img" aria-label="Handcrafted terracotta planters courtyard illustration">
  <defs>
    ${softShadow}
    ${grainDef}
    <linearGradient id="tyWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F6F1E6"/>
      <stop offset="100%" stop-color="#E7DFCE"/>
    </linearGradient>
    <linearGradient id="tyFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DDD2BE"/>
      <stop offset="100%" stop-color="#C8BAA2"/>
    </linearGradient>
    <linearGradient id="tyClay1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C67B5A"/>
      <stop offset="48%" stop-color="#A8583B"/>
      <stop offset="100%" stop-color="#7D3B24"/>
    </linearGradient>
    <linearGradient id="tyClay2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#D49576"/>
      <stop offset="55%" stop-color="#B86B4B"/>
      <stop offset="100%" stop-color="#8A442C"/>
    </linearGradient>
  </defs>
  <rect width="900" height="675" fill="url(#tyWall)"/>
  <!-- Soft diagonal palm leaf shadow on wall -->
  <g fill="#264533" opacity="0.08">
    <path d="M580 0 Q700 120 820 40 Q740 165 650 185 Z"/>
    <path d="M680 0 Q790 190 900 130 Q820 265 710 265 Z"/>
    <path d="M460 0 Q560 95 660 25 Q590 135 510 155 Z"/>
  </g>
  <rect x="0" y="455" width="900" height="220" fill="url(#tyFloor)"/>
  <!-- Display plinth -->
  <rect x="115" y="435" width="670" height="72" rx="6" fill="#EDE6D8" stroke="#D5CBB7" stroke-width="2"/>
  <rect x="115" y="492" width="670" height="18" fill="#D5C9B4"/>

  <!-- Tall Amphora Clay Vessel -->
  <g transform="translate(260, 445)" filter="url(#softShadow)">
    <path d="M-44 -235 H44 Q78 -145 64 -70 L46 0 H-46 L-64 -70 Q-78 -145 -44 -235 Z" fill="url(#tyClay1)"/>
    <rect x="-50" y="-250" width="100" height="18" rx="6" fill="#9A4E33"/>
    <g stroke="#7D3B24" stroke-opacity="0.28" stroke-width="2" fill="none">
      <path d="M-64 -165 Q0 -150 64 -165"/>
      <path d="M-68 -125 Q0 -110 68 -125"/>
      <path d="M-60 -85 Q0 -70 60 -85"/>
    </g>
  </g>

  <!-- Ribbed Cream Stoneware Planter -->
  <g transform="translate(475, 455)" filter="url(#softShadow)">
    <path d="M-74 -155 H74 L60 0 H-60 Z" fill="#F3EDE2" stroke="#D2C8B6" stroke-width="2"/>
    <g stroke="#D6CCB8" stroke-width="2.5">
      <line x1="-50" y1="-148" x2="-40" y2="-4"/>
      <line x1="-25" y1="-148" x2="-20" y2="-4"/>
      <line x1="0" y1="-148" x2="0" y2="-4"/>
      <line x1="25" y1="-148" x2="20" y2="-4"/>
      <line x1="50" y1="-148" x2="40" y2="-4"/>
    </g>
    <rect x="-80" y="-168" width="160" height="16" rx="5" fill="#E6DEC9"/>
  </g>

  <!-- Low Wide Clay Bowl -->
  <g transform="translate(675, 462)" filter="url(#softShadow)">
    <path d="M-92 -82 H92 Q86 -12 52 0 H-52 Q-86 -12 -92 -82 Z" fill="url(#tyClay2)"/>
    <rect x="-98" y="-94" width="196" height="16" rx="6" fill="#A8583B"/>
    <!-- Small ornamental sprig inside bowl -->
    <path d="M0 -94 Q-26 -140 -10 -182 Q24 -146 6 -94 Z" fill="#2A533C"/>
    <path d="M8 -94 Q38 -128 50 -162 Q10 -138 2 -94 Z" fill="#467658"/>
  </g>

  <rect width="900" height="675" filter="url(#grain)" pointer-events="none"/>
</svg>`);

// 4. TOUR: FLOWERING BEDS (4:3 / 900x675)
writeSvg('tour-flowering-beds.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 675" role="img" aria-label="Sunlit flowering nursery beds illustration">
  <defs>
    ${grainDef}
    <linearGradient id="fbSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EBF1E6"/>
      <stop offset="65%" stop-color="#F7F1E5"/>
      <stop offset="100%" stop-color="#E6DCC7"/>
    </linearGradient>
    <linearGradient id="fbClay" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#BC6D4E"/>
      <stop offset="100%" stop-color="#8A442C"/>
    </linearGradient>
  </defs>
  <rect width="900" height="675" fill="url(#fbSky)"/>
  <circle cx="720" cy="145" r="78" fill="#FFF8E2" opacity="0.72"/>
  <rect x="0" y="465" width="900" height="210" fill="#DCD1BD"/>
  <!-- Raised wooden bed edge -->
  <rect x="55" y="455" width="790" height="32" rx="4" fill="#9A7B5C"/>
  <!-- Flowering pots row -->
  ${[
    { x: 185, bloom: '#C7584B', sec: '#E38A76', h: 195 },
    { x: 365, bloom: '#C94E78', sec: '#E684A4', h: 225 },
    { x: 545, bloom: '#F8F6F0', sec: '#E6E1D5', h: 185 },
    { x: 725, bloom: '#D46E4D', sec: '#E89B74', h: 210 },
  ].map((p) => `<g transform="translate(${p.x}, 460)">
      <ellipse cx="0" cy="${-p.h + 55}" rx="72" ry="68" fill="#1F422E"/>
      <ellipse cx="-26" cy="${-p.h + 72}" rx="42" ry="42" fill="#325F44"/>
      <ellipse cx="28" cy="${-p.h + 62}" rx="38" ry="44" fill="#274E38"/>
      <!-- Blossoms -->
      <circle cx="-30" cy="${-p.h + 38}" r="14" fill="${p.bloom}"/>
      <circle cx="14" cy="${-p.h + 24}" r="16" fill="${p.sec}"/>
      <circle cx="38" cy="${-p.h + 54}" r="13" fill="${p.bloom}"/>
      <circle cx="-8" cy="${-p.h + 66}" r="15" fill="${p.bloom}"/>
      <circle cx="-46" cy="${-p.h + 76}" r="11" fill="${p.sec}"/>
      <circle cx="20" cy="${-p.h + 88}" r="10" fill="${p.sec}"/>
      <!-- Terracotta pot -->
      <path d="M-46 -4 H46 L34 78 Q0 88 -34 78 Z" fill="url(#fbClay)"/>
      <rect x="-52" y="-16" width="104" height="14" rx="4" fill="#9A4E33"/>
    </g>`).join('\n  ')}
  <rect width="900" height="675" filter="url(#grain)" pointer-events="none"/>
</svg>`);

// Helper for 4:5 Specimen Catalogue Cards (640x800)
function specimenFrame(title, body, potType = 'clay') {
  const potSvg = potType === 'cream'
    ? `<g transform="translate(320, 625)" filter="url(#softShadow)">
        <path d="M-92 -125 H92 L74 20 Q0 34 -74 20 Z" fill="#F2ECE0" stroke="#D1C7B4" stroke-width="2.5"/>
        <g stroke="#D8CEBC" stroke-width="2.5">
          <line x1="-58" y1="-118" x2="-46" y2="16"/>
          <line x1="-29" y1="-118" x2="-22" y2="20"/>
          <line x1="0" y1="-118" x2="0" y2="22"/>
          <line x1="29" y1="-118" x2="22" y2="20"/>
          <line x1="58" y1="-118" x2="46" y2="16"/>
        </g>
        <rect x="-98" y="-140" width="196" height="18" rx="6" fill="#E6DEC9"/>
      </g>`
    : `<g transform="translate(320, 625)" filter="url(#softShadow)">
        <path d="M-94 -125 H94 L72 20 Q0 34 -72 20 Z" fill="url(#specClay)"/>
        <rect x="-102" y="-142" width="204" height="20" rx="6" fill="#9A4E33"/>
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800" role="img" aria-label="${title} botanical illustration">
  <defs>
    ${softShadow}
    ${grainDef}
    <linearGradient id="specBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F6F1E7"/>
      <stop offset="100%" stop-color="#EAE2D2"/>
    </linearGradient>
    <linearGradient id="specClay" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C57756"/>
      <stop offset="50%" stop-color="#A8583B"/>
      <stop offset="100%" stop-color="#7D3B24"/>
    </linearGradient>
  </defs>
  <rect width="640" height="800" fill="url(#specBg)"/>
  <!-- Subtle architectural plinth -->
  <rect x="0" y="625" width="640" height="175" fill="#DFD5C3"/>
  <circle cx="320" cy="300" r="190" fill="#E3ECE2" opacity="0.45"/>
  <!-- Plant illustration -->
  ${body}
  <!-- Planter -->
  ${potSvg}
  <rect width="640" height="800" filter="url(#grain)" pointer-events="none"/>
</svg>`;
}

// 5. Monstera Deliciosa
writeSvg('plant-monstera.svg', specimenFrame('Monstera Deliciosa', `
  <g stroke="#1C3929" stroke-width="8" fill="none" stroke-linecap="round">
    <path d="M312 500 Q285 385 210 295"/>
    <path d="M328 500 Q360 365 440 275"/>
    <path d="M320 500 Q315 330 325 190"/>
  </g>
  <path d="M208 295 C115 245 100 375 190 420 C240 390 242 325 208 295 Z" fill="#1C3A29"/>
  <path d="M442 275 C538 228 552 362 460 408 C410 378 408 308 442 275 Z" fill="#2A533C"/>
  <path d="M326 185 C235 90 425 75 425 215 C405 268 355 270 326 185 Z" fill="#366549"/>
  <!-- Fenestration cutouts in bg tone -->
  <g stroke="#F0E9DC" stroke-width="7" stroke-linecap="round">
    <line x1="158" y1="335" x2="188" y2="348"/>
    <line x1="162" y1="372" x2="195" y2="378"/>
    <line x1="490" y1="318" x2="458" y2="332"/>
    <line x1="485" y1="355" x2="452" y2="362"/>
    <line x1="340" y1="158" x2="386" y2="148"/>
    <line x1="355" y1="196" x2="404" y2="192"/>
  </g>
`, 'clay'));

// 6. Areca Palm
writeSvg('plant-areca-palm.svg', specimenFrame('Areca Palm Cluster', `
  <g stroke="#294D38" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M312 500 Q278 320 218 190"/>
    <path d="M324 500 Q345 310 398 170"/>
    <path d="M318 500 Q305 290 310 120"/>
  </g>
  <g fill="#224430">
    <path d="M218 190 Q115 155 68 245 Q150 218 220 205 Z"/>
    <path d="M218 190 Q130 245 88 335 Q162 285 224 218 Z"/>
    <path d="M398 170 Q495 140 568 232 Q475 202 396 185 Z"/>
    <path d="M398 170 Q482 238 528 328 Q456 276 394 198 Z"/>
  </g>
  <g fill="#3E6E51">
    <path d="M310 120 Q235 80 185 150 Q255 128 312 135 Z"/>
    <path d="M310 120 Q390 78 448 152 Q378 130 312 135 Z"/>
    <path d="M310 120 Q290 48 335 35 Q332 82 316 122 Z"/>
    <path d="M310 220 Q220 245 148 355 Q235 288 314 238 Z"/>
    <path d="M314 215 Q405 242 478 352 Q395 286 312 235 Z"/>
  </g>
`, 'clay'));

// 7. Fiddle Leaf Fig
writeSvg('plant-ficus-lyrata.svg', specimenFrame('Fiddle Leaf Fig', `
  <line x1="320" y1="505" x2="320" y2="170" stroke="#5A4638" stroke-width="11" stroke-linecap="round"/>
  <g>
    <path d="M320 420 C240 430 165 375 188 325 C215 270 295 330 320 420 Z" fill="#1C3A29"/>
    <path d="M320 400 C400 410 475 355 452 305 C425 250 345 310 320 400 Z" fill="#2A533C"/>
    <path d="M320 310 C225 305 162 245 190 198 C220 148 295 220 320 310 Z" fill="#2F5D42"/>
    <path d="M320 290 C415 285 478 225 450 178 C420 128 345 200 320 290 Z" fill="#1F422E"/>
    <path d="M320 215 C265 145 285 72 325 75 C365 78 380 145 320 215 Z" fill="#3C6C4F"/>
  </g>
`, 'cream'));

// 8. Snake Plant
writeSvg('plant-snake-plant.svg', specimenFrame('Snake Plant Upright', `
  <g>
    <path d="M250 500 Q222 330 250 175 Q278 330 286 500 Z" fill="#1E402D"/>
    <path d="M250 175 Q268 330 278 500 H286 Q278 330 250 175 Z" fill="#C9BD72" opacity="0.72"/>
    <path d="M300 500 Q296 290 324 118 Q356 290 352 500 Z" fill="#2C573E"/>
    <path d="M324 118 Q348 290 344 500 H352 Q356 290 324 118 Z" fill="#D5C878" opacity="0.75"/>
    <path d="M352 500 Q374 340 400 205 Q412 345 388 500 Z" fill="#1A3526"/>
    <path d="M400 205 Q404 345 382 500 H388 Q412 345 400 205 Z" fill="#C9BD72" opacity="0.65"/>
    <path d="M278 500 Q268 380 285 268 Q305 380 310 500 Z" fill="#3E6E51"/>
  </g>
`, 'clay'));

// 9. Peace Lily
writeSvg('plant-peace-lily.svg', specimenFrame('Peace Lily', `
  <g>
    <path d="M312 500 C215 470 125 365 152 285 C208 295 280 380 312 500 Z" fill="#1D3D2B"/>
    <path d="M328 500 C425 470 515 365 488 285 C432 295 360 380 328 500 Z" fill="#2A533C"/>
    <path d="M316 500 C248 410 218 275 265 215 C308 258 320 385 316 500 Z" fill="#244A34"/>
    <path d="M324 500 C392 410 422 275 375 215 C332 258 320 385 324 500 Z" fill="#37664A"/>
  </g>
  <!-- White Spathes -->
  <g stroke="#3A5F47" stroke-width="5" fill="none">
    <path d="M292 495 Q255 340 238 220"/>
    <path d="M348 495 Q375 315 395 190"/>
    <path d="M320 495 Q318 300 322 145"/>
  </g>
  <g fill="#FCFBF7" stroke="#E0DBD0" stroke-width="2">
    <path d="M238 225 C195 195 215 118 242 135 C270 152 268 205 238 225 Z"/>
    <path d="M395 195 C360 165 375 95 405 112 C432 128 426 178 395 195 Z"/>
    <path d="M322 152 C285 118 298 48 332 62 C362 76 355 135 322 152 Z"/>
  </g>
  <g fill="#E6D99C">
    <ellipse cx="238" cy="180" rx="5" ry="18" transform="rotate(-12 238 180)"/>
    <ellipse cx="395" cy="152" rx="5" ry="18" transform="rotate(10 395 152)"/>
    <ellipse cx="322" cy="108" rx="5" ry="20"/>
  </g>
`, 'cream'));

// 10. Bougainvillea
writeSvg('plant-bougainvillea.svg', specimenFrame('Bougainvillea Bush', `
  <g stroke="#5E4637" stroke-width="8" fill="none" stroke-linecap="round">
    <path d="M320 500 Q300 365 250 260"/>
    <path d="M320 500 Q345 360 395 230"/>
    <path d="M320 500 Q318 330 330 160"/>
  </g>
  <ellipse cx="320" cy="275" rx="165" ry="135" fill="#1E412D"/>
  <ellipse cx="240" cy="315" rx="85" ry="75" fill="#326045"/>
  <ellipse cx="400" cy="300" rx="90" ry="78" fill="#274E38"/>
  <!-- Coral-magenta bracts -->
  <g fill="#C44D6B">
    <circle cx="245" cy="220" r="24"/>
    <circle cx="330" cy="168" r="26"/>
    <circle cx="405" cy="222" r="22"/>
    <circle cx="195" cy="295" r="20"/>
    <circle cx="310" cy="285" r="25"/>
    <circle cx="430" cy="295" r="22"/>
    <circle cx="268" cy="355" r="18"/>
    <circle cx="368" cy="348" r="20"/>
  </g>
  <g fill="#E4849C">
    <circle cx="262" cy="210" r="12"/>
    <circle cx="348" cy="158" r="13"/>
    <circle cx="395" cy="212" r="12"/>
    <circle cx="326" cy="278" r="13"/>
    <circle cx="418" cy="285" r="11"/>
  </g>
`, 'clay'));

// 11. Hibiscus
writeSvg('plant-hibiscus.svg', specimenFrame('Tropical Hibiscus', `
  <ellipse cx="320" cy="310" rx="160" ry="145" fill="#1D3E2C"/>
  <ellipse cx="255" cy="355" rx="90" ry="85" fill="#325F44"/>
  <ellipse cx="385" cy="340" rx="88" ry="82" fill="#274F38"/>
  <ellipse cx="320" cy="245" rx="92" ry="78" fill="#3F6F52"/>
  <!-- Coral-red hibiscus blooms -->
  ${[
    { x: 255, y: 245, r: 34 },
    { x: 392, y: 268, r: 30 },
    { x: 325, y: 348, r: 32 },
  ].map((b) => `<g transform="translate(${b.x}, ${b.y})">
    <circle cx="0" cy="${-b.r * 0.6}" r="${b.r * 0.55}" fill="#CF5B47"/>
    <circle cx="${b.r * 0.58}" cy="${-b.r * 0.18}" r="${b.r * 0.55}" fill="#C7503C"/>
    <circle cx="${b.r * 0.36}" cy="${b.r * 0.5}" r="${b.r * 0.55}" fill="#D66A56"/>
    <circle cx="${-b.r * 0.36}" cy="${b.r * 0.5}" r="${b.r * 0.55}" fill="#CF5B47"/>
    <circle cx="${-b.r * 0.58}" cy="${-b.r * 0.18}" r="${b.r * 0.55}" fill="#D66A56"/>
    <circle cx="0" cy="0" r="${b.r * 0.24}" fill="#7A2A1E"/>
    <line x1="0" y1="0" x2="${b.r * 0.22}" y2="${-b.r * 0.32}" stroke="#F4D37E" stroke-width="3.5" stroke-linecap="round"/>
  </g>`).join('\n  ')}
`, 'clay'));

// 12. Jasmine (Malli)
writeSvg('plant-jasmine.svg', specimenFrame('Madurai Jasmine', `
  <ellipse cx="320" cy="345" rx="152" ry="125" fill="#1F422E"/>
  <ellipse cx="255" cy="380" rx="82" ry="68" fill="#356347"/>
  <ellipse cx="385" cy="375" rx="84" ry="68" fill="#2A533C"/>
  <ellipse cx="320" cy="285" rx="88" ry="70" fill="#417254"/>
  <!-- Delicate white jasmine star blossoms -->
  ${[
    [245, 305], [320, 250], [385, 295], [220, 370], [295, 340],
    [358, 355], [410, 365], [278, 410], [342, 412], [312, 298],
  ].map(([x, y]) => `<g transform="translate(${x}, ${y})">
    <circle cx="0" cy="-9" r="6" fill="#FCFBF7"/>
    <circle cx="8" cy="-3" r="6" fill="#F8F5EE"/>
    <circle cx="5" cy="7" r="6" fill="#FCFBF7"/>
    <circle cx="-5" cy="7" r="6" fill="#F8F5EE"/>
    <circle cx="-8" cy="-3" r="6" fill="#FCFBF7"/>
    <circle cx="0" cy="0" r="3" fill="#E8D78F"/>
  </g>`).join('\n  ')}
`, 'clay'));
