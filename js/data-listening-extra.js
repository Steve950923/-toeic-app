window.TOEIC = window.TOEIC || {};
window.TOEIC.SCENES = window.TOEIC.SCENES || {};
window.TOEIC.LISTENING_PART1 = window.TOEIC.LISTENING_PART1 || [];
window.TOEIC.LISTENING_PART2 = window.TOEIC.LISTENING_PART2 || [];
window.TOEIC.LISTENING_PART3 = window.TOEIC.LISTENING_PART3 || [];
window.TOEIC.LISTENING_PART4 = window.TOEIC.LISTENING_PART4 || [];

// ===== 4 New Crisp Vector Scenes for Listening Part 1 =====
Object.assign(window.TOEIC.SCENES, {
  airport: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#f1f5f9"/>
      <rect x="0" y="0" width="560" height="175" fill="#dbeafe"/>
      <!-- Departure Board -->
      <rect x="145" y="22" width="270" height="72" rx="8" fill="#0f172a"/>
      <text x="165" y="47" font-family="system-ui,sans-serif" font-size="14" font-weight="800" fill="#38bdf8">DEPARTURES · GATE B12</text>
      <rect x="165" y="58" width="150" height="8" rx="3" fill="#e2e8f0" opacity="0.85"/>
      <rect x="330" y="58" width="65" height="8" rx="3" fill="#4ade80"/>
      <rect x="165" y="74" width="120" height="7" rx="3" fill="#94a3b8"/>
      <!-- Floor -->
      <rect x="0" y="175" width="560" height="125" fill="#e2e8f0"/>
      <!-- Waiting bench seats -->
      <rect x="55" y="185" width="205" height="18" rx="4" fill="#334155"/>
      <rect x="65" y="203" width="10" height="34" fill="#475569"/>
      <rect x="240" y="203" width="10" height="34" fill="#475569"/>
      <!-- Traveler walking pulling rolling suitcase -->
      <circle cx="365" cy="128" r="19" fill="#fed7aa"/>
      <path d="M346 125 Q365 103 384 125" fill="#1e293b"/>
      <rect x="346" y="150" width="38" height="66" rx="10" fill="#1e3a8a"/>
      <line x1="355" y1="216" x2="346" y2="262" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <line x1="375" y1="216" x2="387" y2="262" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <!-- Rolling suitcase behind traveler -->
      <line x1="382" y1="185" x2="424" y2="205" stroke="#475569" stroke-width="4"/>
      <rect x="415" y="198" width="46" height="60" rx="7" fill="#475569" stroke="#1e293b" stroke-width="2"/>
      <circle cx="426" cy="262" r="5" fill="#0f172a"/>
      <circle cx="450" cy="262" r="5" fill="#0f172a"/>
    </svg>`,
  reception: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#f8fafc"/>
      <rect x="0" y="0" width="560" height="195" fill="#e2e8f0"/>
      <!-- Company Logo Wall -->
      <rect x="190" y="34" width="180" height="44" rx="8" fill="#111827"/>
      <text x="280" y="62" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#f8fafc" letter-spacing="3">RECEPTION</text>
      <!-- Potted Plant -->
      <rect x="52" y="196" width="38" height="44" rx="5" fill="#94a3b8"/>
      <circle cx="71" cy="172" r="24" fill="#15803d"/>
      <circle cx="56" cy="182" r="16" fill="#16a34a"/>
      <circle cx="86" cy="182" r="16" fill="#16a34a"/>
      <!-- Receptionist behind counter -->
      <circle cx="255" cy="126" r="19" fill="#fed7aa"/>
      <path d="M236 126 Q255 102 274 126" fill="#1e293b"/>
      <rect x="234" y="148" width="42" height="50" rx="10" fill="#334155"/>
      <!-- Visitor handing badge/form across desk -->
      <circle cx="385" cy="122" r="19" fill="#fde68a"/>
      <path d="M366 118 Q385 98 404 118" fill="#0f172a"/>
      <rect x="364" y="144" width="42" height="72" rx="10" fill="#1e293b"/>
      <line x1="364" y1="164" x2="322" y2="178" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
      <!-- Reception Counter -->
      <rect x="140" y="184" width="215" height="82" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
      <rect x="192" y="162" width="40" height="22" rx="3" fill="#475569"/>
      <rect x="295" y="176" width="32" height="8" rx="2" fill="#e2e8f0" stroke="#64748b"/>
    </svg>`,
  construction: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#e0f2fe"/>
      <!-- Ground -->
      <rect x="0" y="215" width="560" height="85" fill="#cbd5e1"/>
      <!-- Building Frame -->
      <rect x="65" y="55" width="180" height="160" fill="none" stroke="#475569" stroke-width="7"/>
      <line x1="65" y1="110" x2="245" y2="110" stroke="#475569" stroke-width="6"/>
      <line x1="65" y1="162" x2="245" y2="162" stroke="#475569" stroke-width="6"/>
      <line x1="155" y1="55" x2="155" y2="215" stroke="#475569" stroke-width="6"/>
      <!-- Traffic Cones -->
      <polygon points="445,250 462,205 479,250" fill="#f97316"/>
      <rect x="440" y="250" width="44" height="7" rx="2" fill="#ea580c"/>
      <!-- Two Workers wearing hard hats examining blueprint -->
      <circle cx="305" cy="128" r="18" fill="#fed7aa"/>
      <path d="M284 124 Q305 100 326 124 Z" fill="#facc15"/>
      <rect x="285" y="148" width="40" height="68" rx="10" fill="#f97316"/>
      <circle cx="395" cy="128" r="18" fill="#fde68a"/>
      <path d="M374 124 Q395 100 416 124 Z" fill="#facc15"/>
      <rect x="375" y="148" width="40" height="68" rx="10" fill="#334155"/>
      <!-- Open Blueprint held between them -->
      <polygon points="315,172 385,172 378,200 322,200" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
      <line x1="330" y1="184" x2="370" y2="184" stroke="#38bdf8" stroke-width="2"/>
      <line x1="334" y1="192" x2="364" y2="192" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
  retail: `
    <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#f8fafc"/>
      <rect x="0" y="0" width="560" height="205" fill="#f1f5f9"/>
      <!-- Display Shelves -->
      <rect x="48" y="45" width="220" height="150" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
      <line x1="48" y1="95" x2="268" y2="95" stroke="#94a3b8" stroke-width="3"/>
      <line x1="48" y1="145" x2="268" y2="145" stroke="#94a3b8" stroke-width="3"/>
      <!-- Neatly arranged items on shelves -->
      <rect x="68" y="64" width="28" height="28" rx="4" fill="#1e293b"/>
      <rect x="110" y="64" width="28" height="28" rx="4" fill="#475569"/>
      <rect x="152" y="64" width="28" height="28" rx="4" fill="#0f172a"/>
      <rect x="194" y="64" width="28" height="28" rx="4" fill="#64748b"/>
      <rect x="74" y="114" width="34" height="28" rx="4" fill="#0284c7"/>
      <rect x="124" y="114" width="34" height="28" rx="4" fill="#38bdf8"/>
      <rect x="174" y="114" width="34" height="28" rx="4" fill="#0369a1"/>
      <!-- Shopper holding shopping bag inspecting an item -->
      <circle cx="365" cy="112" r="20" fill="#fed7aa"/>
      <path d="M345 110 Q365 86 385 110" fill="#1e293b"/>
      <rect x="344" y="135" width="42" height="78" rx="11" fill="#0f172a"/>
      <line x1="344" y1="154" x2="296" y2="132" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
      <rect x="280" y="116" width="22" height="24" rx="4" fill="#38bdf8"/>
      <!-- Shopping Bag -->
      <rect x="394" y="185" width="38" height="48" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <path d="M404 185 Q413 170 422 185" fill="none" stroke="#475569" stroke-width="3"/>
    </svg>`
});

// ===== Part 1 Expansion (+4: l1_07 - l1_10 -> Total 10) =====
window.TOEIC.LISTENING_PART1.push(
  {
    id: 'l1_07', scene: 'airport', accent: 'UK',
    options: [
      'A traveler is pulling a suitcase through a terminal.',
      'Passengers are boarding an airplane on the runway.',
      'A clerk is weighing luggage behind a check-in desk.',
      'Several benches are crowded with waiting travelers.'
    ],
    optionsZh: [
      '一位旅客正拉著行李箱走過航廈。',
      '乘客們正在跑道上登機。',
      '一名櫃檯人員正在幫行李秤重。',
      '幾張長椅上擠滿了候機旅客。'
    ],
    answer: 0,
    explanation: '畫面中旅客在航班資訊看板下方拖著滾輪行李箱行走，長椅則是空的，故選 (A)。'
  },
  {
    id: 'l1_08', scene: 'reception', accent: 'US',
    options: [
      'A visitor is standing across from a receptionist at a counter.',
      'A potted plant is being watered by a gardener.',
      'Two colleagues are typing on laptops side by side.',
      'The reception area is completely empty.'
    ],
    optionsZh: [
      '一位訪客正站在櫃檯對面與接待人員互動。',
      '一位園丁正在幫盆栽澆水。',
      '兩位同事並肩用筆電打字。',
      '接待區裡空無一人。'
    ],
    answer: 0,
    explanation: '圖中接待員站在櫃檯後方，訪客站在對面遞交物品，故 (A) 正確。'
  },
  {
    id: 'l1_09', scene: 'construction', accent: 'AU',
    options: [
      'Two workers in hard hats are examining a blueprint together.',
      'A crane is lifting steel beams onto a truck.',
      'Workers are painting the exterior of a finished office.',
      'Orange cones have been stacked inside a wooden crate.'
    ],
    optionsZh: [
      '兩位戴安全帽的工人正一起檢視藍圖。',
      '起重機正將鋼樑吊上卡車。',
      '工人正在幫完工的辦公室粉刷外牆。',
      '橘色三角錐被堆在木箱裡。'
    ],
    answer: 0,
    explanation: '兩名工人皆戴黃色安全帽（hard hats）並共同低頭檢視展開的工程藍圖（blueprint），故選 (A)。'
  },
  {
    id: 'l1_10', scene: 'retail', accent: 'CA',
    options: [
      'A shopper is reaching toward merchandise arranged on shelves.',
      'A cashier is scanning barcodes at a checkout lane.',
      'The display shelves are being disassembled.',
      'A customer is trying on a jacket in front of a mirror.'
    ],
    optionsZh: [
      '一位顧客正伸手拿取陳列在貨架上的商品。',
      '收銀員正在結帳通道掃描條碼。',
      '展示貨架正在被拆卸。',
      '顧客正在鏡子前試穿外套。'
    ],
    answer: 0,
    explanation: '顧客提著購物袋站在整齊陳列的貨架旁伸手檢視商品，故選 (A)。'
  }
);

// ===== Part 2 Expansion (+16: l2_13 - l2_28 -> Total 28) =====
window.TOEIC.LISTENING_PART2.push(
  {
    id: 'l2_13', tag: 'When 疑問句', accent: 'US',
    question: 'When does the orientation session for new interns begin?',
    questionZh: '新進實習生的新人訓練什麼時候開始？',
    options: ['In the third-floor training room.', 'Right after lunch at 1:30.', 'Yes, ten interns joined this month.'],
    optionsZh: ['在三樓訓練教室。', '就在午餐後一點半。', '是的，這個月有十位實習生加入。'],
    answer: 1,
    explanation: 'When 問時間，(B) Right after lunch at 1:30 正確回應時間；(A) 回地點、(C) Yes/No 無法回答 Wh 問句。'
  },
  {
    id: 'l2_14', tag: 'Where 疑問句', accent: 'UK',
    question: 'Where should I leave the signed supplier contracts?',
    questionZh: '我應該把簽好名的供應商合約放在哪裡？',
    options: ['Just hand them to Brenda at the front desk.', 'We signed them last Tuesday.', 'The supplier lowered the shipping fee.'],
    optionsZh: ['直接交給櫃檯的布蘭達就好。', '我們上週二就簽好了。', '供應商調降了運費。'],
    answer: 0,
    explanation: 'Where 問地點／去向，(A) 告知交給櫃檯的 Brenda 為最自然的多益實戰回應。'
  },
  {
    id: 'l2_15', tag: 'Who 間接回答', accent: 'AU',
    question: 'Who is leading the product demo for the Tokyo clients?',
    questionZh: '誰要主導東京客戶的產品展示？',
    options: ['That hasn’t been decided yet.', 'The flight to Tokyo leaves at noon.', 'Yes, it was a very clear demo.'],
    optionsZh: ['這件事還沒決定呢。', '飛往東京的班機中午起飛。', '是的，那場展示非常清楚。'],
    answer: 0,
    explanation: '多益 Part 2 超級高頻「不知道／還沒決定」萬用正解！(B)(C) 均為重複原句字詞（Tokyo / demo）的干擾選項。'
  },
  {
    id: 'l2_16', tag: 'Why 疑問句', accent: 'CA',
    question: 'Why was the quarterly budget review pushed back to Friday?',
    questionZh: '為什麼季度預算審查被延後到週五？',
    options: ['Several regional figures still need verification.', 'Push the green button to start.', 'About fifteen managers attended.'],
    optionsZh: ['有幾項區域數據還需要核對。', '按下綠色按鈕即可啟動。', '大約十五位經理出席。'],
    answer: 0,
    explanation: 'Why 問原因，多益正解常省略 Because 直接說原因。(B) 是同字 push 的陷阱。'
  },
  {
    id: 'l2_17', tag: 'How long 時長', accent: 'US',
    question: 'How long will the network maintenance take tonight?',
    questionZh: '今晚的網路維護大概要花多久？',
    options: ['About ninety minutes, according to IT.', 'It’s roughly two miles away.', 'Yes, the Wi-Fi works fine now.'],
    optionsZh: ['資訊部說大概九十分鐘。', '大約兩英里遠。', '是的，Wi-Fi 現在很正常。'],
    answer: 0,
    explanation: 'How long 問「時間長度」，(A) 回答 90 分鐘正解；(B) 回答距離是常見陷阱。'
  },
  {
    id: 'l2_18', tag: '選擇問句 (A or B)', accent: 'UK',
    question: 'Would you prefer to fly out Sunday evening or early Monday morning?',
    questionZh: '您偏好週日晚上起飛，還是週一一大早？',
    options: ['Yes, I booked a window seat.', 'Sunday night gives me time to rest.', 'The airport shuttle runs every hour.'],
    optionsZh: ['是的，我訂了靠窗座位。', '週日晚上飛讓我能有時間休息。', '機場接駁車每小時一班。'],
    answer: 1,
    explanation: 'A or B 選擇問句不可用 Yes/No 回答，(B) 明確選擇 Sunday night 並補充理由。'
  },
  {
    id: 'l2_19', tag: '否定疑問句', accent: 'AU',
    question: 'Didn’t the printing company deliver our exhibition flyers this morning?',
    questionZh: '印刷廠今天早上不是有送來展場傳單嗎？',
    options: ['No, their van got stuck in traffic.', 'The flyer design looks much cleaner.', 'At the downtown convention center.'],
    optionsZh: ['沒有，他們的貨車塞在車陣裡了。', '傳單設計看起來清爽多了。', '在市中心會議中心。'],
    answer: 0,
    explanation: '英文否定疑問句依「事實」作答：沒送到就用 No + 原因，故選 (A)。'
  },
  {
    id: 'l2_20', tag: '附加問句', accent: 'US',
    question: 'The hotel includes complimentary breakfast, doesn’t it?',
    questionZh: '這間飯店有附免費早餐，對吧？',
    options: ['Only if you book the business rate.', 'No, I already ate at the airport.', 'It’s located right next to the station.'],
    optionsZh: ['只有訂商務方案才有附喔。', '不用了，我在機場吃過了。', '它就在車站正旁邊。'],
    answer: 0,
    explanation: '條件式間接回答（Only if...）是 Part 2 750+ 高頻正確答案型態。'
  },
  {
    id: 'l2_21', tag: '直述句回應', accent: 'CA',
    question: 'I’m having trouble connecting my laptop to the conference projector.',
    questionZh: '我的筆電連不上會議室的投影機。',
    options: ['Try swapping out the HDMI cable.', 'The project finishes next Wednesday.', 'I already bought a new briefcase.'],
    optionsZh: ['試試看換一條 HDMI 線吧。', '這個專案下週三結束。', '我已經買了新公事包。'],
    answer: 0,
    explanation: '直述句提出問題，正解通常是「提供建議／幫忙」，(A) 提出具體解決方式；(B) 是 projector/project 同源字干擾。'
  },
  {
    id: 'l2_22', tag: '建議問句', accent: 'UK',
    question: 'Why don’t we reserve a private room at the Italian bistro for the client dinner?',
    questionZh: '我們何不在義式餐酒館訂一間包廂請客戶吃飯？',
    options: ['Because the client lives in Rome.', 'That sounds ideal—I’ll call them now.', 'Dinner starts at seven o’clock.'],
    optionsZh: ['因為客戶住在羅馬。', '聽起來太棒了，我現在就打電話訂。', '晚餐七點開始。'],
    answer: 1,
    explanation: 'Why don’t we...? 是「提議」而非問原因！不可選 Because 開頭，應選接受或委婉拒絕的 (B)。'
  },
  {
    id: 'l2_23', tag: '請求幫忙', accent: 'US',
    question: 'Could you proofread this press release before I send it to the editor?',
    questionZh: '我寄給編輯前，你能幫我校對一下這份新聞稿嗎？',
    options: ['Sure, email me the link right away.', 'It was released last spring.', 'Yes, I read the newspaper daily.'],
    optionsZh: ['沒問題，馬上把連結寄給我。', '它去年春天就發布了。', '是的，我每天看報紙。'],
    answer: 0,
    explanation: 'Could you...? 為請求句，(A) 爽快答應並說明下一步動作。'
  },
  {
    id: 'l2_24', tag: 'How often 頻率', accent: 'AU',
    question: 'How often do you audit the warehouse inventory?',
    questionZh: '你們多久盤點一次倉庫庫存？',
    options: ['Once at the end of every quarter.', 'About two thousand units in stock.', 'In the northern industrial park.'],
    optionsZh: ['每季結束時盤點一次。', '庫存大約兩千件。', '在北部工業園區。'],
    answer: 0,
    explanation: 'How often 問頻率，(A) Once at the end of every quarter（每季一次）精準對應。'
  },
  {
    id: 'l2_25', tag: 'How much 價格', accent: 'US',
    question: 'How much did the catering service charge for the seminar?',
    questionZh: '研討會的外燴服務收了多少錢？',
    options: ['You’ll have to check with Accounting.', 'Thirty guests signed up.', 'Yes, the sandwiches were delicious.'],
    optionsZh: ['你得問一下會計部才知道。', '有三十位賓客報名。', '是的，三明治很好吃。'],
    answer: 0,
    explanation: '轉介給相關部門／負責人（check with Accounting）是 Part 2 超經典間接正解。'
  },
  {
    id: 'l2_26', tag: '同音字陷阱', accent: 'UK',
    question: 'Did you hear whether our design proposal won the award?',
    questionZh: '你有聽說我們的設計提案有沒有得獎嗎？',
    options: ['The weather should clear up by noon.', 'They won’t announce the winners until Friday.', 'No, I haven’t worn that suit yet.'],
    optionsZh: ['天氣中午前應該會放晴。', '他們週五才會公布得獎名單。', '還沒，我還沒穿過那套西裝。'],
    answer: 1,
    explanation: '(A) weather 與 whether 同音干擾，(C) worn 與 won 音近干擾，只有 (B) 正確回應獎項尚未公布。'
  },
  {
    id: 'l2_27', tag: '反問確認', accent: 'CA',
    question: 'Are you taking the afternoon express train to Taichung?',
    questionZh: '你要搭下午的高鐵／快車去台中嗎？',
    options: ['Isn’t the highway faster today?', 'The training manual is on your desk.', 'I took two suitcases with me.'],
    optionsZh: ['今天開車走高速公路不是比較快嗎？', '訓練手冊在你桌上。', '我帶了兩個行李箱。'],
    answer: 0,
    explanation: '用反問句回應問句是 Part 2 高分常見招式；(B) training 干擾 train。'
  },
  {
    id: 'l2_28', tag: '直述句回應', accent: 'US',
    question: 'The copier on the fourth floor is out of toner again.',
    questionZh: '四樓的影印機又沒碳粉了。',
    options: ['There’s a spare cartridge in the supply closet.', 'Make twenty color copies, please.', 'It’s been four weeks already.'],
    optionsZh: ['儲藏室裡有一支備用碳粉匣。', '請幫我印二十份彩色的。', '已經過了四個禮拜了。'],
    answer: 0,
    explanation: '指出影印機缺碳粉，(A) 告知備品位置是最合理的職場對話。'
  }
);

// ===== Part 3 Expansion (+4 Conversations, 12 Qs: l3_05 - l3_08 -> Total 8 Sets) =====
window.TOEIC.LISTENING_PART3.push(
  {
    id: 'l3_05', title: '辦公室搬遷與網路安裝', accent: 'UK',
    lines: [
      { speaker: 'W', text: 'Hi Marcus, are we still on track to move the design team to the seventh floor this Friday?', zh: '嗨馬可仕，我們這週五還是照計畫把設計團隊搬到七樓嗎？' },
      { speaker: 'M', text: 'The desks and ergonomic chairs arrived yesterday, so the furniture is all set. However, the internet provider had to reschedule wiring the conference rooms until Monday morning.', zh: '辦公桌跟人體工學椅昨天就到了，家具都沒問題。但網路業者把會議室佈線改期到週一早上了。' },
      { speaker: 'W', text: 'Oh, that could disrupt our weekly client call. Should we have the team work remotely on Monday while the technicians finish up?', zh: '喔，那可能會影響我們每週的客戶視訊會議。我們要不要讓團隊週一先遠距辦公，等技師弄完？' },
      { speaker: 'M', text: 'Good idea. I’ll draft a quick email to everyone right now and confirm the Tuesday move-in time.', zh: '好主意。我現在就寫一封簡短電郵給大家，並確認週二正式進駐的時間。' }
    ],
    questions: [
      { stem: 'What is causing a delay in the office relocation?',
        options: ['Missing office furniture', 'A rescheduled internet installation', 'A building elevator outage', 'Delayed security badges'],
        answer: 1, explanation: '男士明確指出網路業者將會議室佈線（wiring）改期至週一早上，故選 (B)。' },
      { stem: 'What does the woman suggest for Monday?',
        options: ['Canceling the client call', 'Hiring a different provider', 'Letting staff work from home', 'Moving back to the sixth floor'],
        answer: 2, explanation: '女士提議「讓團隊週一遠距辦公（work remotely）」，等同 work from home。' },
      { stem: 'What will the man do next?',
        options: ['Order more chairs', 'Call the internet technicians', 'Send an announcement to the team', 'Book an external meeting room'],
        answer: 2, explanation: '最後一句男士說 I’ll draft a quick email to everyone right now，故選 (C)。' }
    ]
  },
  {
    id: 'l3_06', title: '餐廳訂位更改與過敏需求', accent: 'US',
    lines: [
      { speaker: 'M', text: 'Good afternoon, Harbor Grill. How may I help you?', zh: '午安，這裡是港灣燒烤餐廳，請問有什麼能為您服務？' },
      { speaker: 'W', text: 'Hi, I have a reservation for eight people under the name Rachel Chen this Thursday at 7:00 P.M. Two extra colleagues just confirmed, so could we bump it up to ten?', zh: '嗨，我用瑞秋陳的名字訂了本週四晚上七點八位。剛剛又有兩位同事確認出席，可以改成十位嗎？' },
      { speaker: 'M', text: 'Let me check our floor plan… Our main dining tables only seat up to eight, but our private patio room just opened up at 7:30. There’s no extra room fee if you order our group menu.', zh: '我查一下座位表…主餐區桌子最多坐八位，不過我們的私人露台包廂七點半剛好釋出。如果點團體套餐就不收包廂費。' },
      { speaker: 'W', text: '7:30 works great! Also, one guest has a severe peanut allergy, so could you note that for the kitchen?', zh: '七點半很棒！另外有一位賓客對花生嚴重過敏，可以幫我備註給廚房嗎？' }
    ],
    questions: [
      { stem: 'Why is the woman calling the restaurant?',
        options: ['To cancel a reservation', 'To increase her party size', 'To ask about parking validation', 'To complain about a bill'],
        answer: 1, explanation: '女士原本訂 8 位，因多了 2 位同事想增加人數到 10 位（bump it up to ten），故選 (B)。' },
      { stem: 'How can the woman avoid paying a private room fee?',
        options: ['By paying in cash', 'By arriving before 7:00 P.M.', 'By selecting the group menu', 'By joining the loyalty club'],
        answer: 2, explanation: '男士說 There’s no extra room fee if you order our group menu，故選 (C)。' },
      { stem: 'What special request does the woman make at the end?',
        options: ['A birthday cake', 'A vegetarian appetizer', 'A nut-free precaution for one guest', 'Separate checks for each colleague'],
        answer: 2, explanation: '最後一句提到一位賓客有嚴重花生過敏（peanut allergy），請廚房特別註記。' }
    ]
  },
  {
    id: 'l3_07', title: '客訴損壞包裹與急件補寄', accent: 'AU',
    lines: [
      { speaker: 'W', text: 'Hello, I received my online order of ceramic coffee mugs this morning, order number 4491, but two of the six mugs arrived cracked.', zh: '您好，我今天早上收到網購的陶瓷馬克杯，訂單編號 4491，但六個杯子裡有兩個破掉了。' },
      { speaker: 'M', text: 'I’m very sorry to hear that, Ms. Lin. You don’t need to mail the broken pieces back—just upload a quick photo through our returns link so we can file a claim with the courier.', zh: '非常抱歉，林小姐。您不需要把破掉的杯子寄回來，只要透過退貨連結上傳一張照片，方便我們向快遞申請理賠。' },
      { speaker: 'W', text: 'Sure, I can do that right now. I actually bought these as farewell gifts for a party this Saturday. Will replacements arrive in time?', zh: '好的，我現在就上傳。其實這是買來週六歡送派對的禮物，補寄來得及嗎？' },
      { speaker: 'M', text: 'Absolutely. I’ll upgrade your replacement shipment to complimentary overnight express so it reaches you by Thursday afternoon.', zh: '沒問題。我幫您的補寄包裹免費升級成隔夜快遞，週四下午就會送達。' }
    ],
    questions: [
      { stem: 'What problem does the woman report?',
        options: ['She received the wrong color.', 'Part of her order arrived damaged.', 'Her package was delivered to the wrong address.', 'She was billed twice for the same order.'],
        answer: 1, explanation: '女士說六個陶瓷杯中有兩個送達時已經裂開（two of the six mugs arrived cracked）。' },
      { stem: 'What does the man ask the woman to do?',
        options: ['Return the broken mugs by mail', 'Submit a photo online', 'Call the courier directly', 'Bring the receipt to a store'],
        answer: 1, explanation: '男士請她透過退貨連結上傳照片（upload a quick photo），不用寄回破損品。' },
      { stem: 'Why is the woman concerned about delivery speed?',
        options: ['She is moving overseas on Friday.', 'The mugs are needed for a Saturday event.', 'Her office closes for two weeks.', 'The discount expires tonight.'],
        answer: 1, explanation: '女士表示杯子是要當作本週六歡送派對（a party this Saturday）的禮物。' }
    ]
  },
  {
    id: 'l3_08', title: '軟體上線前壓力測試協調', accent: 'CA',
    lines: [
      { speaker: 'M', text: 'Hey Nina, did the QA team finish testing the new cloud sync feature?', zh: '嘿妮娜，品保團隊測完新的雲端同步功能了嗎？' },
      { speaker: 'W', text: 'Almost. Account login and progress sync worked smoothly on both iOS and Android, but we noticed a brief delay when loading offline flashcards on older phones.', zh: '快測完了。帳號登入跟進度同步在 iOS 和 Android 都很順，但我們發現在舊款手機離線載入單字卡時會有短暫延遲。' },
      { speaker: 'M', text: 'Good catch. I can compress the icon assets and switch the cache to load icons lazily—that should cut startup time in half.', zh: '抓得好。我可以壓縮圖示檔案並改成延遲快取載入，這樣應該能把啟動時間減半。' },
      { speaker: 'W', text: 'Awesome. Once you push that patch, let’s run one final check at 4:00 P.M. before announcing the release to users.', zh: '太棒了。你推完修補程式後，我們下午四點做最後一次複檢，再向用戶公布新版上線。' }
    ],
    questions: [
      { stem: 'What issue did the QA team discover?',
        options: ['Cloud login failed on Android', 'Offline flashcards loaded slowly on older phones', 'Audio playback stopped during mock tests', 'Dark mode text was unreadable'],
        answer: 1, explanation: '妮娜提到舊款手機離線載入單字卡時有短暫延遲（brief delay when loading offline flashcards on older phones）。' },
      { stem: 'How does the man plan to fix the problem?',
        options: ['By removing offline mode', 'By upgrading the cloud server', 'By optimizing asset compression and caching', 'By delaying the release by two weeks'],
        answer: 2, explanation: '男士說要壓縮圖示檔並優化快取載入（compress the icon assets and switch the cache）。' },
      { stem: 'What will happen at 4:00 P.M.?',
        options: ['A final quality check', 'A company-wide press conference', 'A meeting with new investors', 'Scheduled server downtime'],
        answer: 0, explanation: '最後一句女士說下午四點進行最後一次檢查（one final check at 4:00 P.M.）。' }
    ]
  }
);

// ===== Part 4 Expansion (+4 Talks, 12 Qs: l4_05 - l4_08 -> Total 8 Sets) =====
window.TOEIC.LISTENING_PART4.push(
  {
    id: 'l4_05', title: '機場登機門變更與延誤廣播', accent: 'US',
    lines: [
      { speaker: 'Announcer', text: 'May I have your attention, please? This is a gate change announcement for Pacific Air Flight 308 with nonstop service to Seoul.', zh: '各位旅客請注意，這是太平洋航空 308 號直飛首爾班機的登機門變更廣播。' },
      { speaker: 'Announcer', text: 'Due to a minor runway inspection, our departure has been moved from Gate A4 to Gate B9 in the adjacent concourse, and boarding will now begin at 3:45 P.M., twenty minutes later than scheduled.', zh: '因跑道例行檢查，本班機登機門由 A4 改至相鄰大廳的 B9，登機時間改為下午三點四十五分，較原定延後二十分鐘。' },
      { speaker: 'Announcer', text: 'As an apology for the inconvenience, complimentary beverage vouchers are available at the Gate B9 service desk upon showing your boarding pass.', zh: '為表歉意，旅客可憑登機證至 B9 登機門服務櫃檯領取免費飲料兌換券。' }
    ],
    questions: [
      { stem: 'Where should passengers for Flight 308 go now?',
        options: ['Gate A4', 'Gate B9', 'Baggage Claim 3', 'The main check-in hall'],
        answer: 1, explanation: '廣播明確宣布登機門已由 A4 改為 Gate B9。' },
      { stem: 'What was the original boarding time?',
        options: ['3:15 P.M.', '3:25 P.M.', '3:45 P.M.', '4:05 P.M.'],
        answer: 1, explanation: '新的登機時間為 3:45 P.M.，且說明「比原定晚了 20 分鐘」，倒推原定時間為 3:25 P.M.，這是多益 Part 4 經典時間推算題！' },
      { stem: 'What is being offered to passengers at the new gate?',
        options: ['Free seat upgrades', 'Meal discounts at duty-free shops', 'Complimentary drink vouchers', 'Hotel shuttle passes'],
        answer: 2, explanation: '最後一句提到在 B9 櫃檯憑登機證可領取免費飲料券（complimentary beverage vouchers）。' }
    ]
  },
  {
    id: 'l4_06', title: '牙醫診所預約提醒語音留言', accent: 'UK',
    lines: [
      { speaker: 'Voicemail', text: 'Hello Mr. Huang, this is Claire calling from Evergreen Dental Clinic to confirm your annual checkup and cleaning tomorrow, Tuesday, at 10:30 A.M.', zh: '黃先生您好，這裡是長青牙醫診所的克萊兒，來電確認您明天週二早上十點半的年度檢查與洗牙預約。' },
      { speaker: 'Voicemail', text: 'Please note that our clinic recently relocated to the second floor of the Maple Building, right across from City Park Station.', zh: '請留意我們診所最近剛搬到楓葉大樓二樓，就在城市公園站正對面。' },
      { speaker: 'Voicemail', text: 'If you need to reschedule, kindly call us back at 555-0192 before 6:00 P.M. today so we can avoid charging a late-cancellation fee. Thank you!', zh: '如果您需要改期，請於今天下午六點前致電 555-0192，以免產生臨時取消費用。謝謝您！' }
    ],
    questions: [
      { stem: 'What is the main purpose of the message?',
        options: ['To advertise a new teeth-whitening service', 'To confirm a scheduled appointment', 'To report lab test results', 'To request an overdue payment'],
        answer: 1, explanation: '開頭明確說明來電目的是確認明天的年度檢查與洗牙預約（confirm your annual checkup and cleaning）。' },
      { stem: 'What recent change does the speaker mention?',
        options: ['New weekend hours', 'A different dentist assigned', 'A new clinic address', 'Higher insurance co-pays'],
        answer: 2, explanation: '第二句提醒診所最近搬到楓葉大樓二樓（recently relocated），即地址變更。' },
      { stem: 'Why should Mr. Huang call before 6:00 P.M. if he cannot attend?',
        options: ['To keep his discount coupon', 'To avoid a cancellation fee', 'To pick up prescription medicine', 'To confirm parking availability'],
        answer: 1, explanation: '最後一句說明六點前回電可免收臨時取消費（avoid charging a late-cancellation fee）。' }
    ]
  },
  {
    id: 'l4_07', title: '企業永續獎頒獎典禮介紹詞', accent: 'AU',
    lines: [
      { speaker: 'Host', text: 'Good evening, everyone. It is my honor to introduce tonight’s recipient of the Asia Green Innovation Award, Dr. Kenji Takahashi.', zh: '各位晚安。我很榮幸為大家介紹今晚亞洲綠色創新獎的得主——高橋健二博士。' },
      { speaker: 'Host', text: 'Over the past decade, Dr. Takahashi’s lab developed biodegradable food packaging made entirely from recycled seaweed, which is now used by more than 300 supermarkets across Japan and Taiwan.', zh: '過去十年間，高橋博士的實驗室研發出完全由回收海藻製成的可分解食品包裝，目前已被台日超過三百家超市採用。' },
      { speaker: 'Host', text: 'After accepting the award, Dr. Takahashi will share a ten-minute keynote on scaling eco-friendly materials without raising retail prices. Please join me in welcoming him to the stage!', zh: '領獎後，高橋博士將進行十分鐘專題演講，分享如何在不提高零售價的前提下量產環保材料。讓我們掌聲歡迎他上台！' }
    ],
    questions: [
      { stem: 'What is Dr. Takahashi being honored for?',
        options: ['Designing electric delivery trucks', 'Creating seaweed-based eco-packaging', 'Opening 300 organic supermarkets', 'Writing a bestseller on corporate finance'],
        answer: 1, explanation: '介紹詞指出他的實驗室開發出由回收海藻製成的可分解食品包裝（biodegradable food packaging made from recycled seaweed）。' },
      { stem: 'What will Dr. Takahashi speak about after receiving the award?',
        options: ['Recruiting young marine biologists', 'Expanding sustainable materials affordably', 'Exporting seafood to Europe', 'Building solar-powered warehouses'],
        answer: 1, explanation: '他將分享如何在不提高零售價下擴大環保材料量產（scaling eco-friendly materials without raising retail prices）。' },
      { stem: 'Where is this speech most likely taking place?',
        options: ['At a university graduation', 'At an awards ceremony', 'During a factory tour', 'On a morning radio show'],
        answer: 1, explanation: '出現 tonight’s recipient of the Award、After accepting the award、welcoming him to the stage，明顯為頒獎典禮。' }
    ]
  },
  {
    id: 'l4_08', title: '科技博物館語音導覽開場', accent: 'CA',
    lines: [
      { speaker: 'Guide', text: 'Welcome to the Metro Science & Design Museum’s special exhibition, “Future Cities 2050.”', zh: '歡迎蒞臨都會科學與設計博物館「2050 未來城市」特展。' },
      { speaker: 'Guide', text: 'Your audio guide automatically plays commentary as you walk past each numbered display. If you wish to skip ahead, simply tap the number on your keypad.', zh: '當您經過每個編號展品時，語音導覽機將自動播放解說；若想跳轉，直接按鍵盤上的編號即可。' },
      { speaker: 'Guide', text: 'Please remember that flash photography is not permitted inside the hologram gallery, though regular photos without flash are welcome. Don’t miss our rooftop solar garden before closing at 6:00 P.M.!', zh: '請記得全息投影展間內禁止使用閃光燈拍照，但不開閃光燈的拍照是歡迎的。下午六點閉館前也別錯過頂樓的太陽能花園！' }
    ],
    questions: [
      { stem: 'How does the audio guide normally start playing?',
        options: ['By scanning a QR code', 'Automatically near numbered exhibits', 'By asking a museum volunteer', 'After paying an extra rental fee'],
        answer: 1, explanation: '導覽說明經過每個編號展品時會自動播放（automatically plays commentary as you walk past each numbered display）。' },
      { stem: 'What rule is mentioned about photography?',
        options: ['All cameras must be checked at the entrance.', 'Flash photography is prohibited in one gallery.', 'Only video recording is allowed.', 'Photos require written permission.'],
        answer: 1, explanation: '明確指出全息展間內禁止閃光燈拍照（flash photography is not permitted），但可不開閃光燈拍攝。' },
      { stem: 'What does the speaker recommend visiting before 6:00 P.M.?',
        options: ['The gift shop', 'The underground cafeteria', 'The rooftop solar garden', 'The children’s robotics lab'],
        answer: 2, explanation: '最後一句推薦在六點閉館前造訪頂樓太陽能花園（rooftop solar garden）。' }
    ]
  }
);
