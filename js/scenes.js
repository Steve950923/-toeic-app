window.TOEIC = window.TOEIC || {};

// Crisp vector workplace/daily scenes for Listening Part 1 (Photo Description)
window.TOEIC.SCENES = {
  meeting: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#eef2ff"/>
      <!-- Wall & Whiteboard -->
      <rect x="0" y="0" width="560" height="190" fill="#e2e8f0"/>
      <rect x="130" y="25" width="260" height="125" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="4"/>
      <!-- Bar Chart on board -->
      <line x1="160" y1="125" x2="360" y2="125" stroke="#64748b" stroke-width="2"/>
      <rect x="178" y="90" width="26" height="35" fill="#6366f1"/>
      <rect x="220" y="72" width="26" height="53" fill="#0ea5e9"/>
      <rect x="262" y="54" width="26" height="71" fill="#4f46e5"/>
      <rect x="304" y="42" width="26" height="83" fill="#10b981"/>
      <!-- Presenter standing pointing at chart -->
      <circle cx="105" cy="82" r="20" fill="#fed7aa"/>
      <path d="M85 78 Q105 55 125 78" fill="#1e293b"/>
      <rect x="83" y="106" width="44" height="72" rx="12" fill="#1e3a8a"/>
      <line x1="125" y1="120" x2="175" y2="85" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
      <line x1="175" y1="85" x2="215" y2="68" stroke="#475569" stroke-width="3"/>
      <!-- Conference Table -->
      <polygon points="80,220 480,220 520,285 40,285" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
      <!-- Laptops & Notebooks on table -->
      <polygon points="210,235 265,235 255,252 200,252" fill="#334155"/>
      <polygon points="212,212 267,212 265,235 210,235" fill="#475569"/>
      <rect x="315" y="236" width="42" height="24" rx="2" fill="#ffffff" stroke="#94a3b8"/>
      <circle cx="385" cy="245" r="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <!-- Seated Colleagues -->
      <circle cx="240" cy="176" r="17" fill="#fde68a"/>
      <rect x="220" y="195" width="40" height="32" rx="10" fill="#0f766e"/>
      <circle cx="340" cy="176" r="17" fill="#fed7aa"/>
      <rect x="320" y="195" width="40" height="32" rx="10" fill="#475569"/>
      <circle cx="430" cy="178" r="17" fill="#fcd34d"/>
      <rect x="410" y="197" width="40" height="32" rx="10" fill="#7c3aed"/>
    </svg>`,

  warehouse: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#f1f5f9"/>
      <!-- Floor -->
      <rect x="0" y="220" width="560" height="80" fill="#cbd5e1"/>
      <!-- Metal Shelving Racks -->
      <rect x="30" y="30" width="10" height="205" fill="#475569"/>
      <rect x="270" y="30" width="10" height="205" fill="#475569"/>
      <rect x="30" y="95" width="250" height="8" fill="#64748b"/>
      <rect x="30" y="160" width="250" height="8" fill="#64748b"/>
      <rect x="30" y="225" width="250" height="8" fill="#64748b"/>
      <!-- Cardboard Boxes stacked on shelves -->
      <rect x="48" y="55" width="52" height="40" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <rect x="108" y="45" width="60" height="50" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <rect x="176" y="60" width="48" height="35" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <rect x="52" y="115" width="65" height="45" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <rect x="128" y="122" width="54" height="38" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <rect x="190" y="110" width="70" height="50" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <rect x="60" y="180" width="72" height="45" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <rect x="145" y="185" width="62" height="40" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <!-- Worker with Clipboard & Safety Vest -->
      <circle cx="380" cy="112" r="20" fill="#fed7aa"/>
      <path d="M358 106 Q380 80 402 106 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <rect x="358" y="135" width="44" height="68" rx="10" fill="#84cc16"/>
      <rect x="366" y="135" width="28" height="68" fill="#bef264" opacity="0.7"/>
      <rect x="363" y="203" width="14" height="58" rx="4" fill="#1e293b"/>
      <rect x="383" y="203" width="14" height="58" rx="4" fill="#1e293b"/>
      <!-- Clipboard in hand -->
      <rect x="325" y="148" width="26" height="34" rx="3" fill="#92400e"/>
      <rect x="329" y="154" width="18" height="24" fill="#ffffff"/>
      <!-- Hand truck with boxes -->
      <rect x="445" y="195" width="55" height="42" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <rect x="448" y="155" width="48" height="40" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      <line x1="505" y1="120" x2="505" y2="245" stroke="#334155" stroke-width="6"/>
      <line x1="440" y1="245" x2="510" y2="245" stroke="#334155" stroke-width="6"/>
      <circle cx="505" cy="252" r="12" fill="#1e293b"/>
    </svg>`,

  cafe: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#fef3c7"/>
      <!-- Large Cafe Window -->
      <rect x="40" y="25" width="260" height="150" rx="6" fill="#bae6fd" stroke="#78350f" stroke-width="6"/>
      <line x1="170" y1="25" x2="170" y2="175" stroke="#78350f" stroke-width="4"/>
      <circle cx="95" cy="70" r="22" fill="#fde047"/>
      <!-- Potted Plant -->
      <rect x="465" y="175" width="46" height="48" rx="5" fill="#b45309"/>
      <ellipse cx="488" cy="140" rx="34" ry="42" fill="#16a34a"/>
      <!-- Round Cafe Table -->
      <ellipse cx="280" cy="220" rx="110" ry="26" fill="#92400e"/>
      <rect x="272" y="242" width="16" height="48" fill="#451a03"/>
      <!-- Two People Seated Talking with Coffee -->
      <circle cx="155" cy="135" r="21" fill="#fed7aa"/>
      <path d="M134 132 Q155 102 176 132" fill="#451a03"/>
      <rect x="132" y="160" width="46" height="68" rx="14" fill="#2563eb"/>
      <circle cx="400" cy="135" r="21" fill="#fde68a"/>
      <path d="M379 135 Q400 100 421 135 L423 158 L377 158 Z" fill="#1e293b"/>
      <rect x="377" y="160" width="46" height="68" rx="14" fill="#db2777"/>
      <!-- Coffee Cups & Open Laptop on Table -->
      <rect x="220" y="198" width="22" height="18" rx="4" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="318" y="198" width="22" height="18" rx="4" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="256" y="192" width="46" height="28" rx="3" fill="#334155"/>
    </svg>`,

  airport: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#e0f2fe"/>
      <!-- Terminal Window & Airplane -->
      <rect x="20" y="20" width="520" height="135" fill="#bae6fd" stroke="#64748b" stroke-width="3"/>
      <ellipse cx="380" cy="95" rx="85" ry="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="435,95 468,62 478,62 460,95" fill="#2563eb"/>
      <polygon points="355,95 385,118 408,118 390,95" fill="#cbd5e1"/>
      <!-- Gate Sign -->
      <rect x="45" y="34" width="130" height="44" rx="6" fill="#1e293b"/>
      <text x="110" y="62" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="800" fill="#facc15">GATE B12</text>
      <!-- Terminal Floor -->
      <rect x="0" y="155" width="560" height="145" fill="#e2e8f0"/>
      <!-- Waiting Chairs Row -->
      <rect x="45" y="195" width="210" height="14" rx="4" fill="#475569"/>
      <rect x="55" y="168" width="42" height="28" rx="5" fill="#334155"/>
      <rect x="110" y="168" width="42" height="28" rx="5" fill="#334155"/>
      <rect x="165" y="168" width="42" height="28" rx="5" fill="#334155"/>
      <!-- Traveler pulling rolling suitcase -->
      <circle cx="345" cy="148" r="19" fill="#fed7aa"/>
      <rect x="325" y="170" width="40" height="60" rx="10" fill="#0f766e"/>
      <rect x="331" y="230" width="12" height="45" rx="4" fill="#1e293b"/>
      <rect x="348" y="230" width="12" height="45" rx="4" fill="#1e293b"/>
      <!-- Suitcase -->
      <line x1="365" y1="196" x2="405" y2="210" stroke="#334155" stroke-width="4"/>
      <rect x="400" y="205" width="44" height="62" rx="6" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <circle cx="410" cy="272" r="6" fill="#0f172a"/>
      <circle cx="434" cy="272" r="6" fill="#0f172a"/>
    </svg>`,

  printer: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#f8fafc"/>
      <rect x="0" y="230" width="560" height="70" fill="#cbd5e1"/>
      <!-- Office Copier / Printer -->
      <rect x="175" y="110" width="150" height="135" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>
      <rect x="185" y="92" width="130" height="20" rx="4" fill="#94a3b8"/>
      <rect x="195" y="145" width="110" height="32" rx="4" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="195" y="190" width="110" height="36" rx="4" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="295" y="118" width="20" height="14" rx="2" fill="#22c55e"/>
      <!-- Paper Tray -->
      <rect x="325" y="138" width="45" height="8" fill="#64748b"/>
      <rect x="328" y="130" width="34" height="8" fill="#ffffff" stroke="#cbd5e1"/>
      <!-- Person Standing Operating Copier -->
      <circle cx="115" cy="98" r="20" fill="#fde68a"/>
      <path d="M95 96 Q115 68 135 96" fill="#1e293b"/>
      <rect x="93" y="122" width="44" height="70" rx="12" fill="#4f46e5"/>
      <line x1="135" y1="135" x2="195" y2="115" stroke="#4f46e5" stroke-width="10" stroke-linecap="round"/>
      <rect x="98" y="192" width="14" height="60" rx="4" fill="#334155"/>
      <rect x="118" y="192" width="14" height="60" rx="4" fill="#334155"/>
      <!-- Filing Cabinet -->
      <rect x="420" y="95" width="90" height="150" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
      <rect x="432" y="110" width="66" height="36" fill="#cbd5e1"/>
      <rect x="432" y="154" width="66" height="36" fill="#cbd5e1"/>
      <rect x="432" y="198" width="66" height="36" fill="#cbd5e1"/>
    </svg>`,

  hotel: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#fefce8"/>
      <!-- Hotel Wall & Sign -->
      <rect x="180" y="28" width="200" height="44" rx="6" fill="#1e3a8a"/>
      <text x="280" y="56" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#fde047">RECEPTION</text>
      <!-- Receptionist behind desk -->
      <circle cx="280" cy="122" r="20" fill="#fed7aa"/>
      <rect x="256" y="145" width="48" height="48" rx="10" fill="#1e293b"/>
      <!-- Front Desk Counter -->
      <rect x="120" y="182" width="320" height="88" rx="8" fill="#78350f"/>
      <rect x="110" y="172" width="340" height="16" rx="4" fill="#d6d3d1"/>
      <!-- Computer Monitor on desk -->
      <rect x="200" y="142" width="44" height="30" rx="3" fill="#334155"/>
      <!-- Guest standing at desk with luggage -->
      <circle cx="430" cy="130" r="20" fill="#fde68a"/>
      <rect x="408" y="154" width="44" height="65" rx="12" fill="#0284c7"/>
      <rect x="413" y="219" width="13" height="52" rx="4" fill="#334155"/>
      <rect x="433" y="219" width="13" height="52" rx="4" fill="#334155"/>
      <rect x="468" y="210" width="38" height="58" rx="6" fill="#475569"/>
    </svg>`
};
