window.TOEIC = window.TOEIC || {};

// ===== PART 1: Photo Description (6 scenes x 4 spoken statements) =====
window.TOEIC.LISTENING_PART1 = [
  {
    id: 'l1_01',
    scene: 'meeting',
    accent: 'US',
    options: [
      'A presenter is pointing at a chart on a whiteboard.',
      'Everyone in the room is standing around the table.',
      'A woman is erasing numbers from a glass wall.',
      'All of the chairs have been stacked in a corner.'
    ],
    optionsZh: [
      '一位簡報者正在指著白板上的圖表。',
      '房間裡每個人都站在桌子周圍。',
      '一位女士正在擦掉玻璃牆上的數字。',
      '所有的椅子都被堆疊在角落裡。'
    ],
    answer: 0,
    explanation: '畫面中簡報者站著用指揮棒指向白板上的長條圖，其他同事坐在會議桌前，故 (A) 正確。(B) 並非所有人都站著；(C)(D) 畫面中均無出現。'
  },
  {
    id: 'l1_02',
    scene: 'warehouse',
    accent: 'UK',
    options: [
      'A worker is driving a forklift down an aisle.',
      'Cardboard boxes are stacked on metal shelves.',
      'A man is sealing envelopes at a wooden desk.',
      'The shelves have been completely emptied.'
    ],
    optionsZh: [
      '一名工人正開著堆高機經過走道。',
      '紙箱整齊地堆放在金屬貨架上。',
      '一名男子正在木桌旁封口信封。',
      '貨架已經完全清空了。'
    ],
    answer: 1,
    explanation: '圖中可見許多紙箱堆放在金屬層架上，且工人拿著寫字板檢查，故 (B) 正確。多益 Part 1 常考「物品狀態」的被動句（are stacked on）。'
  },
  {
    id: 'l1_03',
    scene: 'cafe',
    accent: 'AU',
    options: [
      'Two customers are seated across from each other at a round table.',
      'A waiter is pouring coffee into a tall glass.',
      'People are lining up outside a bakery.',
      'A plant is hanging from the ceiling.'
    ],
    optionsZh: [
      '兩位顧客面對面坐在一張圓桌旁。',
      '一名服務生正在把咖啡倒進高腳杯。',
      '人們正在麵包店外排隊。',
      '一株盆栽懸掛在天花板上。'
    ],
    answer: 0,
    explanation: '畫面中兩個人坐在咖啡廳圓桌兩側交談，桌上有咖啡杯與筆電，故 (A) 正確。盆栽在地上而非懸掛。'
  },
  {
    id: 'l1_04',
    scene: 'airport',
    accent: 'CA',
    options: [
      'Passengers are boarding a train on a platform.',
      'A traveler is pulling a wheeled suitcase near a departure gate.',
      'Luggage is being loaded into the trunk of a taxi.',
      'All of the seats in the waiting area are occupied.'
    ],
    optionsZh: [
      '旅客正在月台上搭乘火車。',
      '一位旅客正在登機門附近拉著輪式行李箱。',
      '行李正被放進計程車後車廂。',
      '候機區的所有座位都坐滿了人。'
    ],
    answer: 1,
    explanation: '畫面顯示 GATE B12、窗外有飛機、旅客正拉著紅色行李箱，且候機椅是空的，故 (B) 正確。'
  },
  {
    id: 'l1_05',
    scene: 'printer',
    accent: 'US',
    options: [
      'Someone is operating an office copying machine.',
      'A technician is repairing a broken computer screen.',
      'Boxes of paper are scattered across the floor.',
      'Two colleagues are shaking hands near a window.'
    ],
    optionsZh: [
      '有人正在操作一台辦公室影印機。',
      '技術人員正在修理故障的電腦螢幕。',
      '一箱箱紙張散落在地板上。',
      '兩位同事正在窗邊握手。'
    ],
    answer: 0,
    explanation: '圖中一人站在影印機旁伸手操作機器，旁有檔案櫃，故 (A) 正確。'
  },
  {
    id: 'l1_06',
    scene: 'hotel',
    accent: 'UK',
    options: [
      'A guest is checking in at a hotel reception desk.',
      'A chef is arranging plates on a buffet table.',
      'Workers are painting the walls of a lobby.',
      'A bellhop is carrying luggage up a staircase.'
    ],
    optionsZh: [
      '一位房客正在飯店接待櫃檯辦理入住。',
      '一名主廚正在自助餐桌上擺放盤子。',
      '工人正在粉刷大廳的牆壁。',
      '門童正提著行李走上樓梯。'
    ],
    answer: 0,
    explanation: '畫面有 RECEPTION 招牌、櫃檯接待員與帶著行李箱的旅客，故 (A) 正確。'
  }
];

// ===== PART 2: Question-Response (16 classic TOEIC items with traps) =====
window.TOEIC.LISTENING_PART2 = [
  {
    id: 'l2_01', accent: 'US', tag: 'When 問句 + 間接回答',
    question: 'When is the quarterly budget report due?',
    questionZh: '季度預算報告什麼時候截止？',
    options: [
      'Ms. Patel hasn’t set the final deadline yet.',
      'It’s in the third-floor conference room.',
      'Yes, I already read the report.'
    ],
    optionsZh: [
      '帕特爾女士還沒決定最終截止日。',
      '它在三樓會議室。',
      '是的，我已經讀過報告了。'
    ],
    answer: 0,
    explanation: '多益 Part 2 經典「間接回應」：問時間 When，回答「還沒確定截止日」合理。(B) 答地點、(C) 是 Yes/No 陷阱（Wh-問句不能用 Yes/No 回答）。'
  },
  {
    id: 'l2_02', accent: 'UK', tag: 'Who 問句 + 職稱/部門回答',
    question: 'Who is in charge of ordering new office supplies?',
    questionZh: '誰負責訂購新的辦公用品？',
    options: [
      'About two hundred dollars.',
      'That would be the administrative assistant.',
      'No, we didn’t order any chairs.'
    ],
    optionsZh: [
      '大約兩百美元。',
      '應該是行政助理負責的。',
      '不，我們沒有訂椅子。'
    ],
    answer: 1,
    explanation: 'Who 問句不一定要回答人名，常以職稱（administrative assistant）或部門名稱作答。'
  },
  {
    id: 'l2_03', accent: 'AU', tag: '類似音陷阱',
    question: 'Where should I store the extra promotional brochures?',
    questionZh: '我應該把多餘的宣傳手冊存放在哪裡？',
    options: [
      'The department store closes at nine.',
      'On the top shelf of the supply closet.',
      'We printed five hundred copies.'
    ],
    optionsZh: [
      '百貨公司九點關門。',
      '在儲藏室最上層的架子上。',
      '我們印了五百份。'
    ],
    answer: 1,
    explanation: '陷阱分析：題目中的 store（存放，動詞）被 (A) 的 department store（百貨公司）做成同字異義陷阱！正確回答地點的只有 (B)。'
  },
  {
    id: 'l2_04', accent: 'US', tag: '選擇問句 A or B',
    question: 'Would you prefer to fly to Osaka on Monday morning or Sunday evening?',
    questionZh: '您比較想週一早上還是週日晚上飛大阪？',
    options: [
      'Yes, I prefer flying.',
      'Sunday evening gives me time to rest before the meeting.',
      'At Terminal Two.'
    ],
    optionsZh: [
      '是的，我比較喜歡搭飛機。',
      '週日晚上可以讓我在開會前有時間休息。',
      '在第二航廈。'
    ],
    answer: 1,
    explanation: 'A or B 選擇問句不可用 Yes/No 回答，直接選出其中一個選項並補充理由的 (B) 最標準。'
  },
  {
    id: 'l2_05', accent: 'CA', tag: '附加問句',
    question: 'The client presentation went really well, didn’t it?',
    questionZh: '客戶簡報進行得非常順利，不是嗎？',
    options: [
      'Yes, they seemed very impressed with our timeline.',
      'The present is wrapped in blue paper.',
      'At two o’clock sharp.'
    ],
    optionsZh: [
      '是的，他們似乎對我們的時程表印象深刻。',
      '禮物用藍色紙包裝著。',
      '兩點整。'
    ],
    answer: 0,
    explanation: '(B) 利用 presentation 與 present 相似音設下陷阱；(A) 正面呼應簡報成果，正確。'
  },
  {
    id: 'l2_06', accent: 'UK', tag: 'Why 問句 + 省略 Because',
    question: 'Why was the downtown shuttle bus delayed this morning?',
    questionZh: '今早開往市中心的接駁車為什麼延誤了？',
    options: [
      'Road construction blocked two lanes on Main Street.',
      'Every twenty minutes.',
      'I’ll take the subway instead.'
    ],
    optionsZh: [
      '主街的道路施工封閉了兩個車道。',
      '每二十分鐘一班。',
      '我改搭地鐵好了。'
    ],
    answer: 0,
    explanation: 'Why 問句的正確回答經常「不加 Because」，直接陳述原因，故選 (A)。'
  },
  {
    id: 'l2_07', accent: 'US', tag: '否定疑問句',
    question: 'Didn’t you receive the revised seating chart I sent yesterday?',
    questionZh: '你沒有收到我昨天寄的修訂版座位表嗎？',
    options: [
      'Let me check my spam folder right now.',
      'The seats near the stage are comfortable.',
      'Yes, I’ll send it tomorrow.'
    ],
    optionsZh: [
      '我現在馬上檢查我的垃圾郵件夾。',
      '舞台附近的座位很舒適。',
      '是的，我明天會寄。'
    ],
    answer: 0,
    explanation: '對方確認有沒有收到信，回答「我馬上檢查垃圾信件夾」是極自然的高頻間接回應。(C) 時態與主客體錯誤。'
  },
  {
    id: 'l2_08', accent: 'AU', tag: '直述句回應 (Statement)',
    question: 'I’m having trouble connecting my laptop to the office projector.',
    questionZh: '我的筆電沒辦法連接辦公室的投影機。',
    options: [
      'The project deadline is next Friday.',
      'You might need the adapter sitting on my desk.',
      'I bought this laptop last autumn.'
    ],
    optionsZh: [
      '專案截止日是下週五。',
      '你可能需要我桌上那個轉接頭。',
      '這台筆電是我去年秋天買的。'
    ],
    answer: 1,
    explanation: '直述句表達困境時，正確答案常是「提出解決方案或協助」。(A) 用 projector/project 相似音干擾。'
  },
  {
    id: 'l2_09', accent: 'US', tag: 'How long 問期間',
    question: 'How long will the elevator maintenance take?',
    questionZh: '電梯維護要花多久時間？',
    options: [
      'About three meters long.',
      'The technicians expect to finish by noon.',
      'Take the stairs to the fourth floor.'
    ],
    optionsZh: [
      '大約三公尺長。',
      '技術人員預計中午之前完成。',
      '走樓梯到四樓。'
    ],
    answer: 1,
    explanation: '(A) 是把 How long（多久）誤解為「長度」的經典陷阱！(B) 回答預計完成的時間點，正確。'
  },
  {
    id: 'l2_10', accent: 'UK', tag: '請求與提議',
    question: 'Could you review my slides before I email them to the board?',
    questionZh: '在我把簡報寄給董事會之前，你能幫我審閱一下嗎？',
    options: [
      'Sure, share the link with me after lunch.',
      'I went aboard the ship in June.',
      'The boardroom is fully booked.'
    ],
    optionsZh: [
      '當然，午餐後把連結分享給我。',
      '我六月上船了。',
      '董事會會議室全訂滿了。'
    ],
    answer: 0,
    explanation: '答應請求並約定時間的 (A) 為正解。(B) 用 board/aboard 相似音干擾；(C) 用 board/boardroom 重複字干擾。'
  },
  {
    id: 'l2_11', accent: 'CA', tag: 'How often 問頻率',
    question: 'How often do we back up the customer database?',
    questionZh: '我們多久備份一次客戶資料庫？',
    options: [
      'In the back of the building.',
      'Automatically every night at midnight.',
      'Over ten thousand active accounts.'
    ],
    optionsZh: [
      '在大樓後方。',
      '每天午夜自動備份。',
      '超過一萬個活躍帳戶。'
    ],
    answer: 1,
    explanation: 'How often 詢問頻率，(B) every night 明確回答頻率。(A) 用 back up / back 設陷阱。'
  },
  {
    id: 'l2_12', accent: 'US', tag: '直述句 + 反問回應',
    question: 'We’re running low on toner cartridges for the color printer.',
    questionZh: '彩色印表機的碳粉匣快用完了。',
    options: [
      'Didn’t Kevin place an order earlier this week?',
      'Please print it in black and white.',
      'The corridor is quite narrow.'
    ],
    optionsZh: [
      '凱文這週稍早不是已經下單了嗎？',
      '請印成黑白的。',
      '走廊相當狹窄。'
    ],
    answer: 0,
    explanation: '新制多益 Part 2 很常出現「以問句回答」的選項！(A) 反問凱文是否已經訂購，完美銜接缺貨情境。'
  }
];

// ===== PART 3: Short Conversations (4 realistic multi-turn dialogues, 12 questions) =====
window.TOEIC.LISTENING_PART3 = [
  {
    id: 'l3_01',
    title: '對話 1：研討會場地與餐點協調',
    accent: 'US',
    lines: [
      { speaker: 'W', text: 'Hi David, have you heard back from the Grand Harbor Hotel about our sales conference next month?', zh: '嗨 David，大港飯店回覆我們下個月業務研討會的事了嗎？' },
      { speaker: 'M', text: 'Yes, they confirmed the main ballroom for February 18. However, their catering manager said our original lunch menu will cost fifteen percent more than quoted because of seasonal seafood prices.', zh: '回覆了，他們確認 2 月 18 日可使用大宴會廳。但餐飲經理說因為季節海鮮價格上漲，原訂午餐菜單會比報價貴 15%。' },
      { speaker: 'W', text: 'Oh, our budget is already tight. Did they suggest an alternative?', zh: '喔，我們預算已經很緊了。他們有建議替代方案嗎？' },
      { speaker: 'M', text: 'They offered a Mediterranean buffet option that stays within our budget and includes vegetarian dishes. I’ll forward you the revised proposal this afternoon so you can sign off on it.', zh: '他們提供地中海自助餐方案，符合預算且包含素食餐點。我今天下午把修訂報價轉寄給你簽核。' }
    ],
    questions: [
      {
        stem: 'What problem does the man mention?',
        options: [
          'The hotel ballroom is unavailable on February 18.',
          'The cost of the originally planned lunch has increased.',
          'Too few salespeople registered for the conference.',
          'The hotel does not offer vegetarian meals.'
        ],
        answer: 1,
        explanation: '男士提到 original lunch menu will cost fifteen percent more than quoted，即原訂午餐費用上漲，故選 (B)。'
      },
      {
        stem: 'What solution did the hotel suggest?',
        options: [
          'Moving the event to a smaller room',
          'Shortening the conference by one day',
          'Switching to a Mediterranean buffet',
          'Hiring an outside catering company'
        ],
        answer: 2,
        explanation: '男士說 They offered a Mediterranean buffet option that stays within our budget，故選 (C)。'
      },
      {
        stem: 'What will the man do this afternoon?',
        options: [
          'Visit the hotel kitchen',
          'Email an updated document to the woman',
          'Cancel the hotel reservation',
          'Contact the accounting department'
        ],
        answer: 1,
        explanation: '男士最後說 I’ll forward you the revised proposal this afternoon，對應 (B) 寄送更新後的文件給女士。'
      }
    ]
  },
  {
    id: 'l3_02',
    title: '對話 2：客戶包裹寄錯品項處理',
    accent: 'UK',
    lines: [
      { speaker: 'M', text: 'Good morning, Apex Office Furniture customer service. How may I help you?', zh: '早安，Apex 辦公家具客服部，請問有什麼能幫您？' },
      { speaker: 'W', text: 'Hi, I received my order this morning, order number 7740, for six ergonomic desk chairs. The packing slip says six gray chairs, but the boxes contain navy blue ones instead.', zh: '你好，我今早收到訂單編號 7740 的六張人體工學椅。裝箱單寫六張灰色椅子，但箱子裡裝的卻是深藍色的。' },
      { speaker: 'M', text: 'I’m terribly sorry about the mix-up, Ms. Lin. Let me check our warehouse inventory right now... Good news: we do have the gray model in stock. I can dispatch the replacement chairs via express courier tomorrow morning at no extra charge.', zh: '林小姐，對於出錯我非常抱歉。我馬上查一下倉庫庫存……好消息：我們灰色款有現貨。我明早可以免費以快遞寄出替換椅子。' },
      { speaker: 'W', text: 'That would be great. Should I bring the blue boxes to a post office?', zh: '那太好了。我需要把藍色椅子的箱子拿到郵局嗎？' },
      { speaker: 'M', text: 'Not at all. The same driver who delivers your gray chairs will collect the blue ones directly from your reception desk.', zh: '完全不用。明天送灰色椅子去的同一位司機會直接從您櫃檯收回藍色椅子。' }
    ],
    questions: [
      {
        stem: 'Why is the woman calling?',
        options: [
          'To track a delayed shipment',
          'To report receiving the wrong color of items',
          'To request a discount on a bulk order',
          'To change her office delivery address'
        ],
        answer: 1,
        explanation: '女士訂的是灰色椅子卻收到深藍色椅子（contain navy blue ones instead），故選 (B)。'
      },
      {
        stem: 'What does the man say about the replacement chairs?',
        options: [
          'They are currently on backorder.',
          'They will arrive next Monday.',
          'They will be sent by express courier tomorrow.',
          'They require an additional shipping fee.'
        ],
        answer: 2,
        explanation: '男士說 dispatch the replacement chairs via express courier tomorrow morning at no extra charge，故選 (C)。'
      },
      {
        stem: 'How will the incorrect items be returned?',
        options: [
          'The woman will drop them off at a post office.',
          'The delivery driver will pick them up from the woman’s office.',
          'A store manager will come inspect them next week.',
          'The woman has been allowed to keep them.'
        ],
        answer: 1,
        explanation: '男士說 The same driver ... will collect the blue ones directly from your reception desk，故選 (B)。'
      }
    ]
  },
  {
    id: 'l3_03',
    title: '對話 3：新 App 上線測試與時程調整',
    accent: 'AU',
    lines: [
      { speaker: 'W', text: 'Liam, do you have a minute? QA just finished testing version 2.4 of our mobile banking app.', zh: 'Liam，你有空嗎？品保團隊剛測完我們行動銀行 App 2.4 版。' },
      { speaker: 'M', text: 'Sure, come on in. Did everything pass so we can release on Thursday as planned?', zh: '有啊，請進。全都通過、可以按計畫週四上線嗎？' },
      { speaker: 'W', text: 'Almost. The fingerprint login works smoothly on both iOS and Android, but users on older tablets experienced a freeze when downloading monthly PDF statements.', zh: '差一點。指紋登入在 iOS 和 Android 都很順暢，但使用舊款平板的使用者在下載每月 PDF 對帳單時會當機。' },
      { speaker: 'M', text: 'We definitely can’t ship with that bug. How long will your engineers need to patch it?', zh: '我們絕對不能帶著那個錯誤上線。你的工程師需要多久修補？' },
      { speaker: 'W', text: 'About twenty-four hours to fix and retest. If we push the release to Monday morning, marketing can also finish translating the release notes into Japanese.', zh: '修復加複測大約二十四小時。如果我們把上線推遲到週一早上，行銷部也剛好能把更新日誌翻譯成日文。' }
    ],
    questions: [
      {
        stem: 'What issue did the QA team discover?',
        options: [
          'Fingerprint login failed on Android phones.',
          'Older tablets froze while downloading statements.',
          'The app crashed during user registration.',
          'Japanese text did not display properly.'
        ],
        answer: 1,
        explanation: '女士提到 users on older tablets experienced a freeze when downloading monthly PDF statements，故選 (B)。'
      },
      {
        stem: 'When does the woman suggest releasing the update?',
        options: ['Tonight', 'Thursday', 'Friday afternoon', 'Monday morning'],
        answer: 3,
        explanation: '女士提議 push the release to Monday morning，故選 (D)。'
      },
      {
        stem: 'What extra benefit of delaying the launch does the woman mention?',
        options: [
          'Lower server hosting costs',
          'Time to translate release notes into Japanese',
          'More budget for online advertising',
          'Availability of a new senior engineer'
        ],
        answer: 1,
        explanation: '女士最後提到 marketing can also finish translating the release notes into Japanese，故選 (B)。'
      }
    ]
  },
  {
    id: 'l3_04',
    title: '對話 4：機場轉機與會議改期',
    accent: 'CA',
    lines: [
      { speaker: 'M', text: 'Hi Elena, I’m calling from Vancouver Airport. Due to heavy snow, my connecting flight to Toronto has been pushed back by three hours.', zh: '嗨 Elena，我從溫哥華機場打來。因為大雪，我飛往多倫多的轉機班機延誤三小時。' },
      { speaker: 'W', text: 'Oh no! That means you won’t make the 2:00 P.M. kickoff meeting with NorthStar Retail.', zh: '天啊！那代表你趕不上兩點跟 NorthStar 零售的啟動會議了。' },
      { speaker: 'M', text: 'Right, I won’t land until 4:30. Could you lead the first half of the presentation? All of my slides and speaker notes are already uploaded to the shared drive.', zh: '沒錯，我四點半才會降落。你可以先主持簡報的前半段嗎？我的投影片跟講稿都已經上傳到共用雲端了。' },
      { speaker: 'W', text: 'No problem at all. I’ll review your slides now, and I’ll also set up a video link just in case you want to dial in from the airport lounge.', zh: '完全沒問題。我現在就看你的投影片，我也會開一個視訊連結，以防你想在機場貴賓室連線加入。' }
    ],
    questions: [
      {
        stem: 'Why is the man’s flight delayed?',
        options: [
          'A mechanical issue with the plane',
          'Severe winter weather',
          'Air traffic controller strikes',
          'A missing boarding pass'
        ],
        answer: 1,
        explanation: '男士說 Due to heavy snow（因大雪），同義改寫為 (B) Severe winter weather。'
      },
      {
        stem: 'What does the man ask the woman to do?',
        options: [
          'Reschedule his hotel booking',
          'Pick him up at Toronto Airport',
          'Lead part of the client presentation',
          'Upload his slides to the shared drive'
        ],
        answer: 2,
        explanation: '男士請求 Could you lead the first half of the presentation?，對應 (C)。'
      },
      {
        stem: 'What does the woman offer to arrange?',
        options: [
          'A taxi voucher',
          'A video conference link',
          'A printed handout for the client',
          'A dinner reservation for tonight'
        ],
        answer: 1,
        explanation: '女士說 I’ll also set up a video link，故選 (B)。'
      }
    ]
  }
];

// ===== PART 4: Short Talks (4 realistic talks, 12 questions) =====
window.TOEIC.LISTENING_PART4 = [
  {
    id: 'l4_01',
    title: '獨白 1：企業大樓停電檢修廣播',
    accent: 'US',
    category: '公告廣播',
    lines: [
      { speaker: 'Announcer', text: 'Attention, all employees on floors five through eight. This is Facilities Management with an important reminder about this Saturday’s electrical inspection.', zh: '五樓至八樓全體員工請注意。這裡是設施管理部，提醒您本週六的電力檢修事宜。' },
      { speaker: 'Announcer', text: 'Power to your floors will be shut off from 8:00 A.M. until 1:00 P.M. while technicians upgrade the main circuit breakers. Please save all files and completely shut down your desktop computers before leaving on Friday evening.', zh: '技術人員更換主斷路器期間，上午八點至下午一點將停止供電。請在週五下班前儲存所有檔案並將桌上型電腦完全關機。' },
      { speaker: 'Announcer', text: 'Staff who need to work on Saturday morning may reserve temporary desks in the third-floor lounge, which will remain fully powered. Thank you for your cooperation.', zh: '週六早上需要加班的同仁，可預約三樓交誼廳的臨時座位，該樓層將維持正常供電。感謝您的配合。' }
    ],
    questions: [
      {
        stem: 'Who is this announcement mainly intended for?',
        options: [
          'Visitors in the main lobby',
          'Employees working on floors five through eight',
          'Technicians inspecting the elevators',
          'Security guards on the night shift'
        ],
        answer: 1,
        explanation: '開頭即表明 Attention, all employees on floors five through eight，故選 (B)。'
      },
      {
        stem: 'What are listeners instructed to do before leaving on Friday?',
        options: [
          'Remove personal items from the cafeteria fridge',
          'Turn off their desktop computers completely',
          'Return their security badges to reception',
          'Lock all filing cabinets'
        ],
        answer: 1,
        explanation: '廣播要求 completely shut down your desktop computers before leaving on Friday evening，故選 (B)。'
      },
      {
        stem: 'Where can employees work on Saturday morning if necessary?',
        options: [
          'In the basement parking office',
          'At a nearby coworking café',
          'In the third-floor lounge',
          'In the rooftop conference room'
        ],
        answer: 2,
        explanation: '廣播說明 may reserve temporary desks in the third-floor lounge，故選 (C)。'
      }
    ]
  },
  {
    id: 'l4_02',
    title: '獨白 2：牙科診所語音留言',
    accent: 'UK',
    category: '電話語音留言',
    lines: [
      { speaker: 'Voicemail', text: 'Hello Mr. Chang, this is Hannah calling from Riverside Dental Clinic. I’m calling to confirm your routine cleaning appointment with Dr. Patel this Wednesday, January 21, at 10:30 A.M.', zh: '張先生您好，我是河畔牙科診所的 Hannah。致電是為了確認您本週三 1 月 21 日上午 10:30 與帕特爾醫師的例行洗牙預約。' },
      { speaker: 'Voicemail', text: 'Because we recently moved into our renovated suite on the fourth floor, please allow an extra ten minutes for parking and check-in. Don’t forget to bring your updated insurance card.', zh: '由於我們最近搬到四樓翻新後的診間，請多預留十分鐘停車與報到，並請記得攜帶您最新的健保/保險卡。' },
      { speaker: 'Voicemail', text: 'If you need to reschedule, please call us back at 555-0194 at least twenty-four hours ahead so we can waive the cancellation fee. Have a wonderful day!', zh: '若需改期，請至少提前二十四小時回電 555-0194，我們即可免除取消費。祝您有美好的一天！' }
    ],
    questions: [
      {
        stem: 'What is the purpose of the message?',
        options: [
          'To advertise a teeth-whitening discount',
          'To confirm an upcoming dental appointment',
          'To inform a patient of test results',
          'To cancel a Wednesday consultation'
        ],
        answer: 1,
        explanation: '開頭表明 calling to confirm your routine cleaning appointment，故選 (B)。'
      },
      {
        stem: 'Why should Mr. Chang arrive ten minutes early?',
        options: [
          'Dr. Patel has a tight afternoon schedule.',
          'The clinic relocated to a newly renovated floor.',
          'The main street outside is under construction.',
          'New patients must fill out a long medical form.'
        ],
        answer: 1,
        explanation: '留言說明 Because we recently moved into our renovated suite on the fourth floor，故選 (B)。'
      },
      {
        stem: 'How can Mr. Chang avoid a cancellation fee if he reschedules?',
        options: [
          'By emailing Dr. Patel directly',
          'By calling at least 24 hours in advance',
          'By paying through the mobile portal',
          'By scheduling within the same month'
        ],
        answer: 1,
        explanation: '最後提到 call us back ... at least twenty-four hours ahead so we can waive the cancellation fee，故選 (B)。'
      }
    ]
  },
  {
    id: 'l4_03',
    title: '獨白 3：廣播廣告（健身中心開幕優惠）',
    accent: 'AU',
    category: '電台廣告',
    lines: [
      { speaker: 'Host', text: 'Looking to kickstart your fitness goals this winter? Visit Pulse Athletics, now open right next to Central Station!', zh: '想在這個冬天啟動您的健身目標嗎？快來造訪就在中央車站旁全新開幕的 Pulse 運動中心！' },
      { speaker: 'Host', text: 'Unlike crowded gyms with limited hours, Pulse Athletics is open twenty-four hours a day and features brand-new cardio equipment, an indoor lap pool, and over forty weekly yoga and cycling classes.', zh: '不同於擁擠且營業時間受限的健身房，Pulse 24 小時全年無休，配有全新有氧器材、室內泳池，以及每週超過四十堂瑜珈與飛輪課程。' },
      { speaker: 'Host', text: 'Sign up before January 31 and we’ll waive the entire ninety-dollar enrollment fee—plus give you two complimentary sessions with a certified personal trainer. Visit pulseathletics.com today to book your free tour!', zh: '在 1 月 31 日前加入，我們免除全額九十美元入會費，還加贈兩堂認證私人教練免費課程。今天就上 pulseathletics.com 預約免費參觀！' }
    ],
    questions: [
      {
        stem: 'What is being advertised?',
        options: [
          'A sporting goods store',
          'A 24-hour fitness center',
          'A nutrition coaching app',
          'A marathon registration'
        ],
        answer: 1,
        explanation: '廣告宣傳 Pulse Athletics is open twenty-four hours a day 且配有泳池與健身器材，故為 (B) 24 小時健身中心。'
      },
      {
        stem: 'What promotion is offered until January 31?',
        options: [
          'Half-price monthly membership for a year',
          'No enrollment fee and two free personal training sessions',
          'A free athletic duffel bag and water bottle',
          'Unlimited guest passes for friends'
        ],
        answer: 1,
        explanation: '廣告提到 waive the entire ninety-dollar enrollment fee—plus give you two complimentary sessions with a certified personal trainer，故選 (B)。'
      },
      {
        stem: 'What are listeners encouraged to do on the website?',
        options: [
          'Download a workout calendar',
          'Watch a virtual yoga class',
          'Schedule a free facility tour',
          'Apply for a trainer position'
        ],
        answer: 2,
        explanation: '結尾說 Visit pulseathletics.com today to book your free tour，同義改寫為 (C) Schedule a free facility tour。'
      }
    ]
  },
  {
    id: 'l4_04',
    title: '獨白 4：博物館導覽員開場介紹',
    accent: 'CA',
    category: '導覽與演說',
    lines: [
      { speaker: 'Guide', text: 'Welcome everyone to the National Maritime Museum. My name is Claire, and I’ll be your guide for this afternoon’s ninety-minute highlights tour.', zh: '歡迎各位來到國家海事博物館。我是 Claire，將擔任今天下午九十分鐘精選導覽的解說員。' },
      { speaker: 'Guide', text: 'Before we enter the Navigation Gallery, please note that flash photography is not permitted inside the exhibit halls to protect our centuries-old maps. Regular photos without flash are completely fine.', zh: '在進入航海藝廊前，請注意展廳內禁止使用閃光燈拍照以保護數百年歷史的古地圖。不開閃光燈的一般拍照完全可以。' },
      { speaker: 'Guide', text: 'Our tour concludes at 3:30 P.M. in the Harbor View Atrium, where your admission ticket also grants you a ten percent discount at the museum gift shop. Now, let’s head through the glass doors on your left.', zh: '導覽將於下午三點半在海景中庭結束，憑您的入場門票在博物館禮品店還可享九折優惠。現在請跟我從左側玻璃門進入。' }
    ],
    questions: [
      {
        stem: 'What rule does the speaker remind visitors about?',
        options: [
          'No backpacks are allowed in the museum.',
          'Flash photography is prohibited in exhibit halls.',
          'Video recording requires a media permit.',
          'Food and drinks must stay in lockers.'
        ],
        answer: 1,
        explanation: '導覽員說明 flash photography is not permitted inside the exhibit halls，對應 (B)。'
      },
      {
        stem: 'What benefit does the admission ticket provide?',
        options: [
          'Free audio-guide rental',
          'Priority boarding on a harbor ferry',
          'A ten percent discount at the gift shop',
          'A complimentary coffee in the atrium'
        ],
        answer: 2,
        explanation: '導覽員提到 your admission ticket also grants you a ten percent discount at the museum gift shop，故選 (C)。'
      },
      {
        stem: 'What will the group most likely do next?',
        options: [
          'Watch a short introductory film',
          'Enter the Navigation Gallery',
          'Visit the museum gift shop',
          'Take a group photo outside'
        ],
        answer: 1,
        explanation: '導覽員說 Before we enter the Navigation Gallery... Now, let’s head through the glass doors on your left，故下一步就是進入航海藝廊 (B)。'
      }
    ]
  }
];
