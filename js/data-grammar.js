window.TOEIC = window.TOEIC || {};

window.TOEIC.GRAMMAR_TOPICS = [
  '全部',
  '詞性判斷',
  '時態語態',
  '連接詞與介系詞',
  '分詞與子句',
  '主詞動詞一致',
  '假設與倒裝',
  '商業片語搭配'
];

// ===== Part 5: 36 High-Yield Authentic TOEIC Sentences =====
window.TOEIC.GRAMMAR_PART5 = [
  {
    id: 'g001', topic: '詞性判斷', level: 600,
    stem: 'The marketing team worked _______ to ensure the product launch stayed on schedule.',
    options: ['diligent', 'diligence', 'diligently', 'diligences'],
    answer: 2,
    rule: '動詞 + 副詞修飾',
    explanation: '空格修飾前面的不及物動詞 worked，因此需要副詞 diligently（勤奮地）。diligent 為形容詞，diligence 為名詞。',
    translation: '行銷團隊勤奮地工作，以確保產品上市維持在進度上。'
  },
  {
    id: 'g002', topic: '詞性判斷', level: 600,
    stem: 'Ms. Chen received a bonus in recognition of her _______ contribution to the merger.',
    options: ['signify', 'significant', 'significantly', 'significance'],
    answer: 1,
    rule: '所有格 + 形容詞 + 名詞',
    explanation: '空格位於所有格 her 與名詞 contribution 之間，應填入形容詞 significant（重大的）。',
    translation: '陳小姐因對此次併購案有重大貢獻而獲得獎金表揚。'
  },
  {
    id: 'g003', topic: '詞性判斷', level: 750,
    stem: 'All travel expense reports require managerial _______ before reimbursement can be issued.',
    options: ['approve', 'approved', 'approving', 'approval'],
    answer: 3,
    rule: '形容詞 + 名詞（作受詞）',
    explanation: '動詞 require 後面需要受詞，且空格前有形容詞 managerial（管理階層的），故選名詞 approval（核准）。',
    translation: '所有差旅費報銷單在核發款項前都必須取得主管核准。'
  },
  {
    id: 'g004', topic: '詞性判斷', level: 750,
    stem: 'The newly installed solar panels are _______ more efficient than the previous generation.',
    options: ['consider', 'considerable', 'considerably', 'consideration'],
    answer: 2,
    rule: '副詞修飾比較級',
    explanation: '修飾比較級 more efficient 需使用副詞 considerably（相當大地；顯著地）。多益高頻比較級修飾副詞：much, far, significantly, considerably。',
    translation: '新安裝的太陽能板比上一代顯著更有效率。'
  },
  {
    id: 'g005', topic: '詞性判斷', level: 860,
    stem: 'Please verify the _______ of the shipping address before finalizing your online order.',
    options: ['accurate', 'accurately', 'accuracy', 'accuracies'],
    answer: 2,
    rule: 'the + 不可數名詞 + of',
    explanation: 'the ___ of 結構中應填入名詞，accuracy（準確性）為不可數名詞，故選 (C)。',
    translation: '在完成線上訂單前，請先確認寄送地址的準確性。'
  },
  {
    id: 'g006', topic: '詞性判斷', level: 750,
    stem: 'Our customer service representatives are trained to respond _______ to urgent inquiries.',
    options: ['prompt', 'promptly', 'promptness', 'prompted'],
    answer: 1,
    rule: '不及物動詞 + 副詞',
    explanation: 'respond 為不及物動詞，空格修飾 respond 表示「迅速地回應」，應選副詞 promptly。',
    translation: '我們的客服代表受過訓練，能迅速回應緊急詢問。'
  },
  {
    id: 'g007', topic: '時態語態', level: 600,
    stem: 'By the time the CEO arrives from Seoul, the quarterly financial summary _______ completed.',
    options: ['is', 'was', 'will have been', 'has been'],
    answer: 2,
    rule: 'By the time + 現在式，主句用未來完成式',
    explanation: 'By the time + 現在簡單式（表未來時間點），主句常搭配未來完成式 will have + p.p.；又因 summary 是「被完成」，故用被動未來完成式 will have been completed。',
    translation: '等到執行長從首爾抵達時，季度財務摘要將會已經完成。'
  },
  {
    id: 'g008', topic: '時態語態', level: 600,
    stem: 'Over the past five years, GreenTech _______ its workforce from 80 to more than 400 employees.',
    options: ['expands', 'expanded', 'has expanded', 'will expand'],
    answer: 2,
    rule: 'Over the past + 一段時間 → 現在完成式',
    explanation: '看到 Over the past / In the last + 一段時間，為多益經典「現在完成式」訊號詞，選 has expanded。',
    translation: '過去五年來，GreenTech 已將員工數從 80 人擴編至 400 多人。'
  },
  {
    id: 'g009', topic: '時態語態', level: 750,
    stem: 'The downtown auditorium _______ for electrical upgrades throughout the month of February.',
    options: ['is closing', 'will be closed', 'has closed', 'closes'],
    answer: 1,
    rule: '受詞當主詞 → 被動語態',
    explanation: '主詞 auditorium（演講廳）是「被關閉」進行升級，且時間為整個二月，故選被動語態 will be closed。',
    translation: '市中心演講廳將在整個二月因電力升級工程而關閉。'
  },
  {
    id: 'g010', topic: '時態語態', level: 750,
    stem: 'Ms. Tanaka _______ as regional director for six years before she founded her own consulting firm.',
    options: ['serves', 'has served', 'had served', 'will serve'],
    answer: 2,
    rule: '過去的過去 → 過去完成式',
    explanation: 'before 子句用過去簡單式 founded（創立），在創立之前已經擔任總監六年，屬於「過去的過去」，故用過去完成式 had served。',
    translation: '田中女士在創立自己的顧問公司之前，曾擔任區域總監六年。'
  },
  {
    id: 'g011', topic: '時態語態', level: 600,
    stem: 'The revised employee handbook _______ to every staff member via email next Monday.',
    options: ['distributes', 'distributed', 'will be distributed', 'is distributing'],
    answer: 2,
    rule: '未來時間 + 被動語態',
    explanation: '主詞 handbook（手冊）是被發送，且時間點為 next Monday，故選未來被動 will be distributed。',
    translation: '修訂後的員工手冊將於下週一透過電子郵件發送給每位員工。'
  },
  {
    id: 'g012', topic: '連接詞與介系詞', level: 600,
    stem: '_______ the heavy rainstorm, the outdoor charity concert attracted over two thousand attendees.',
    options: ['Although', 'Despite', 'Even though', 'However'],
    answer: 1,
    rule: '介系詞 + 名詞片語 vs 連接詞 + 子句',
    explanation: '空格後為名詞片語 the heavy rainstorm（沒有動詞），必須使用介系詞 Despite（儘管）。Although 與 Even though 為從屬連接詞，後須接完整子句；However 為副詞。',
    translation: '儘管下著大暴雨，這場戶外慈善音樂會仍吸引了超過兩千名參加者。'
  },
  {
    id: 'g013', topic: '連接詞與介系詞', level: 600,
    stem: 'The manufacturing plant had to suspend operations temporarily _______ a shortage of microchips.',
    options: ['because', 'due to', 'since', 'while'],
    answer: 1,
    rule: 'due to + 名詞片語',
    explanation: 'a shortage of microchips 為名詞片語，故選介系詞片語 due to（由於）。because、since、while 後皆須接子句。',
    translation: '由於微晶片短缺，這座製造工廠不得不暫時停工。'
  },
  {
    id: 'g014', topic: '連接詞與介系詞', level: 750,
    stem: 'Guests are kindly asked to silence their mobile phones _______ the keynote speech.',
    options: ['while', 'during', 'when', 'until'],
    answer: 1,
    rule: 'during + 名詞 vs while + 子句/V-ing',
    explanation: 'the keynote speech 為名詞片語，表示「在…期間」須用介系詞 during。while 與 when 後須接子句或分詞。',
    translation: '敬請賓客在主題演講期間將手機調為靜音。'
  },
  {
    id: 'g015', topic: '連接詞與介系詞', level: 750,
    stem: '_______ you submit your registration by Friday, you will receive the early-bird discount.',
    options: ['Provided that', 'In addition to', 'Regardless of', 'Except for'],
    answer: 0,
    rule: 'Provided that = If（只要；倘若）',
    explanation: '空格後接完整子句 you submit...，需要表條件的連接詞 Provided that（只要…）。其餘三項均為介系詞片語，後只能接名詞。',
    translation: '只要您在週五前提交報名，就能享有早鳥優惠。'
  },
  {
    id: 'g016', topic: '連接詞與介系詞', level: 860,
    stem: 'The courier arrived forty minutes early; _______, the reception desk was not yet open.',
    options: ['although', 'therefore', 'however', 'whereas'],
    answer: 2,
    rule: '分號 + 轉折副詞 + 逗號',
    explanation: '前後兩句為轉折語意（提早四十分鐘到，但櫃檯還沒開），且空格位於分號與逗號之間，需選連接副詞 however（然而）。although 與 whereas 不可這樣與分號逗號連用。',
    translation: '快遞提早了四十分鐘抵達；然而，接待櫃檯當時尚未開放。'
  },
  {
    id: 'g017', topic: '連接詞與介系詞', level: 750,
    stem: 'We will proceed with the software migration _______ the final security check is approved.',
    options: ['as soon as', 'because of', 'prior to', 'in spite of'],
    answer: 0,
    rule: '時間從屬連接詞 + 子句',
    explanation: '空格後有完整子句 the final security check is approved，需選連接詞 as soon as（一…就…）。其餘三個皆為介系詞片語。',
    translation: '一旦最終安全檢查獲准，我們就會立即進行軟體移轉。'
  },
  {
    id: 'g018', topic: '分詞與子句', level: 750,
    stem: 'All documents _______ after the 5:00 P.M. deadline will be processed on the following business day.',
    options: ['submit', 'submitting', 'submitted', 'submission'],
    answer: 2,
    rule: '過去分詞作後位修飾（被動）',
    explanation: '本句已有主要動詞 will be processed，空格修飾 documents 且文件是「被提交」，故用過去分詞 submitted（= which are submitted）。',
    translation: '所有在下午五點截止時間後提交的文件，將於下一個營業日處理。'
  },
  {
    id: 'g019', topic: '分詞與子句', level: 750,
    stem: 'Employees _______ to apply for the overseas transfer must have at least two years of service.',
    options: ['wish', 'wishing', 'wished', 'wishes'],
    answer: 1,
    rule: '現在分詞作後位修飾（主動）',
    explanation: '主要動詞為 must have，員工「主動希望」申請外派，因此用現在分詞 wishing（= who wish）。',
    translation: '希望申請海外調任的員工必須至少具備兩年年資。'
  },
  {
    id: 'g020', topic: '分詞與子句', level: 860,
    stem: '_______ with the high cost of downtown rent, the startup decided to adopt a remote-first model.',
    options: ['Facing', 'Faced', 'To face', 'Having face'],
    answer: 1,
    rule: '分詞構句：be faced with → Faced with',
    explanation: '固定片語 be faced with（面對…），省略主詞與 be 動詞後留下過去分詞 Faced with。注意若用主動則不加 with（Facing the high cost）。',
    translation: '面對市中心高昂的租金成本，這家新創公司決定採用遠距優先模式。'
  },
  {
    id: 'g021', topic: '分詞與子句', level: 750,
    stem: 'The architect _______ designs won the urban renewal competition will speak at tonight’s gala.',
    options: ['who', 'whom', 'whose', 'which'],
    answer: 2,
    rule: '所有格關係代名詞 whose + 名詞',
    explanation: '空格後接名詞 designs（設計作品），表示「這位建築師的設計」，需使用所有格關係代名詞 whose。',
    translation: '其設計贏得都市更新競賽的那位建築師將在今晚的晚宴上發表演說。'
  },
  {
    id: 'g022', topic: '分詞與子句', level: 860,
    stem: 'The conference room _______ we held last year’s summit is currently undergoing renovation.',
    options: ['which', 'where', 'what', 'whose'],
    answer: 1,
    rule: '關係副詞 where + 完整子句',
    explanation: '後方子句 we held last year’s summit 主詞、動詞、受詞俱全（不缺名詞），缺的是地點副詞 in which，故選關係副詞 where。',
    translation: '我們去年舉辦高峰會的那間會議室目前正在翻修。'
  },
  {
    id: 'g023', topic: '分詞與子句', level: 750,
    stem: 'Please contact anyone _______ name does not appear on the updated security roster.',
    options: ['who', 'that', 'whose', 'which'],
    answer: 2,
    rule: 'whose + 名詞',
    explanation: '空格後接名詞 name，表達「名字沒有出現在名單上的人」，所有格關代用 whose。',
    translation: '請聯繫任何名字未出現在最新安全名單上的人員。'
  },
  {
    id: 'g024', topic: '主詞動詞一致', level: 600,
    stem: 'A detailed list of all conference speakers and session times _______ posted on the intranet.',
    options: ['are', 'were', 'has been', 'have been'],
    answer: 2,
    rule: 'A list of + 複數名詞 → 單數動詞',
    explanation: '真正主詞是單數名詞 A detailed list（而非介系詞片語裡的 speakers and times），故須搭配單數動詞 has been。',
    translation: '所有研討會講者與場次時間的詳細清單已張貼在內部網站上。'
  },
  {
    id: 'g025', topic: '主詞動詞一致', level: 750,
    stem: 'Neither the branch manager nor the regional supervisors _______ informed of the policy change.',
    options: ['was', 'were', 'is', 'has been'],
    answer: 1,
    rule: 'Neither A nor B → 動詞與靠近的 B 一致',
    explanation: 'Neither A nor B 連接主詞時，動詞單複數取決於較靠近的 B（the regional supervisors，複數），故選 were。',
    translation: '分公司經理與區域主管雙方都沒有被告知這項政策變更。'
  },
  {
    id: 'g026', topic: '主詞動詞一致', level: 750,
    stem: 'The number of international visitors attending the trade expo _______ increased steadily since 2023.',
    options: ['have', 'has', 'are', 'were'],
    answer: 1,
    rule: 'The number of + 複數名詞 → 單數動詞',
    explanation: 'The number of 指「…的數量」，作主詞時永遠配單數動詞 has（相對地，A number of = 許多，配複數動詞）。',
    translation: '參加這場貿易博覽會的國際訪客數量自 2023 年以來穩定成長。'
  },
  {
    id: 'g027', topic: '主詞動詞一致', level: 750,
    stem: 'Each of the newly hired sales associates _______ paired with a senior mentor during the first month.',
    options: ['are', 'is', 'were', 'have been'],
    answer: 1,
    rule: 'Each of + 複數名詞 → 單數動詞',
    explanation: 'Each of 後接複數名詞，但主詞核心為單數的 Each，因此動詞選單數 is。',
    translation: '每位新進業務專員在第一個月都會配對一位資深導師。'
  },
  {
    id: 'g028', topic: '假設與倒裝', level: 860,
    stem: '_______ you have any questions regarding your invoice, please contact our billing office directly.',
    options: ['If', 'Should', 'Were', 'Had'],
    answer: 1,
    rule: 'Should + S + V（省略 if 的假設倒裝）',
    explanation: '原句為 If you should have any questions...，省略 If 後將助動詞 Should 移至句首形成倒裝，是多益 Part 5 超級必考題！',
    translation: '若您對帳單有任何疑問，請直接聯繫我們的帳務部門。'
  },
  {
    id: 'g029', topic: '假設與倒裝', level: 860,
    stem: '_______ the shipment arrived on schedule, we would not have missed the retail launch.',
    options: ['If', 'Should', 'Had', 'Were'],
    answer: 2,
    rule: 'Had + S + p.p.（與過去事實相反倒裝）',
    explanation: '主句為 would not have missed（與過去事實相反），條件子句原為 If the shipment had arrived...，省略 If 後將 Had 倒裝至句首。',
    translation: '倘若貨物當初準時抵達，我們就不會錯過零售上市檔期了。'
  },
  {
    id: 'g030', topic: '假設與倒裝', level: 860,
    stem: 'The safety inspector recommended that every fire extinguisher _______ checked at least twice a year.',
    options: ['is', 'be', 'was', 'being'],
    answer: 1,
    rule: '建議/要求動詞 + that + S + (should) + 原形動詞',
    explanation: 'recommend, suggest, insist, demand, require 等動詞後的 that 子句使用假設語氣，省略 should 保留原形動詞 be。',
    translation: '安全檢查員建議每支滅火器每年至少檢查兩次。'
  },
  {
    id: 'g031', topic: '假設與倒裝', level: 860,
    stem: 'Not only _______ the new warehouse cut delivery times, but it also lowered storage fees.',
    options: ['did', 'has', 'was', 'does'],
    answer: 0,
    rule: 'Not only 放句首 → 助動詞倒裝',
    explanation: '否定副詞片語 Not only 置於句首需倒裝；後半句動詞為過去式 lowered，且本句動詞 cut 為原形（過去式搭配助動詞），故選 did。',
    translation: '新倉庫不僅縮短了交貨時間，還降低了倉儲費用。'
  },
  {
    id: 'g032', topic: '商業片語搭配', level: 600,
    stem: 'All contractors must comply _______ the building’s strict safety guidelines at all times.',
    options: ['to', 'with', 'for', 'about'],
    answer: 1,
    rule: 'comply with（遵守）',
    explanation: '多益必考介系詞搭配：comply with = abide by = adhere to（遵守）。',
    translation: '所有承包商隨時都必須遵守大樓嚴格的安全規範。'
  },
  {
    id: 'g033', topic: '商業片語搭配', level: 600,
    stem: 'We look forward to _______ your revised proposal early next week.',
    options: ['review', 'reviewed', 'reviewing', 'reviews'],
    answer: 2,
    rule: 'look forward to + V-ing / N',
    explanation: 'look forward to 中的 to 是「介系詞」，後面必須接動名詞 V-ing 或名詞，故選 reviewing。',
    translation: '我們期待下週初審閱您修訂後的提案。'
  },
  {
    id: 'g034', topic: '商業片語搭配', level: 750,
    stem: 'In _______ to our telephone conversation this morning, I have attached the updated quote.',
    options: ['reference', 'addition', 'contrast', 'spite'],
    answer: 0,
    rule: 'in reference to（關於；提及）',
    explanation: '商業書信常見開頭片語 in reference to / with regard to（關於…），符合句意「關於今早的電話交談」。',
    translation: '關於我們今早的電話洽談，我已隨信附上更新後的報價單。'
  },
  {
    id: 'g035', topic: '商業片語搭配', level: 750,
    stem: 'Ms. Morales is responsible _______ overseeing all logistics operations in Southeast Asia.',
    options: ['to', 'at', 'for', 'with'],
    answer: 2,
    rule: 'be responsible for + V-ing / N',
    explanation: 'be responsible for（負責…）為多益高頻片語，後方接動名詞 overseeing。',
    translation: '莫拉萊斯女士負責督導東南亞地區所有的物流營運。'
  },
  {
    id: 'g036', topic: '商業片語搭配', level: 860,
    stem: 'Full-time staff members are entitled _______ an annual professional development allowance of $1,000.',
    options: ['for', 'to', 'with', 'in'],
    answer: 1,
    rule: 'be entitled to + N（享有…的權利）',
    explanation: '固定搭配 be entitled to + 名詞（有權享有…），注意與 be eligible for（符合…資格）區分。',
    translation: '全職員工有權享有每年一千美元的專業進修補助。'
  }
];

// ===== Part 6: 3 Realistic Multi-Blank Passages (12 Questions) =====
window.TOEIC.GRAMMAR_PART6 = [
  {
    id: 'p6_01',
    title: '內部公告：辦公室門禁系統升級',
    docType: 'MEMO',
    meta: { To: 'All Staff', From: 'Facilities Management', Date: 'January 12', Subject: 'Security Badge System Upgrade' },
    paragraphs: [
      'Starting next Monday, January 19, Apex Consulting will transition to a new contactless security badge system across all floors. The upgrade is designed to enhance workplace safety and [1] entry during peak morning hours.',
      'All employees must visit the Security Desk on the first floor before Friday at 4:00 P.M. to pick up their new badges. [2] Please bring your current ID card so that it can be deactivated immediately upon exchange.',
      'Once the new system goes live, older magnetic badges will no longer grant access to the elevators or parking garage. [3], any visitor entering the building will need to be pre-registered through the online reception portal.',
      'We appreciate your [4] during this transition. If you experience any technical difficulties with your new badge, please email facilities@apexconsult.com.'
    ],
    questions: [
      {
        blank: 1,
        options: ['expedite', 'expedited', 'expedition', 'expediting'],
        answer: 0,
        explanation: 'and 連接兩個對等不定詞 to enhance ... and (to) expedite ...，故選原形動詞 expedite（加速通行）。'
      },
      {
        blank: 2,
        options: [
          'The cafeteria will also introduce a new winter menu next week.',
          'Failure to do so may result in delays entering the building on Monday.',
          'Parking rates in the underground garage will remain unchanged.',
          'The annual company retreat has been moved to March.'
        ],
        answer: 1,
        explanation: '插入句題：前句提醒週五四點前領取新門禁卡，接「若未領取可能導致週一進大樓延誤」最連貫。'
      },
      {
        blank: 3,
        options: ['However', 'In addition', 'Otherwise', 'Instead'],
        answer: 1,
        explanation: '前後兩句為補充說明新系統上線後的另一項規定（訪客須線上預先登記），故選轉承語 In addition（此外）。'
      },
      {
        blank: 4,
        options: ['cooperate', 'cooperative', 'cooperatively', 'cooperation'],
        answer: 3,
        explanation: '所有格 your 後須接名詞，選 cooperation（配合；合作）。'
      }
    ]
  },
  {
    id: 'p6_02',
    title: '客戶通知信：訂單配送延誤致歉',
    docType: 'EMAIL',
    meta: { To: 'd.wu@harborcafe.com', From: 'orders@artisanroasters.com', Date: 'January 8', Subject: 'Update on Order #AR-9042' },
    paragraphs: [
      'Dear Mr. Wu,',
      'Thank you for your recent order of forty kilograms of single-origin espresso beans. We are writing to inform you that your shipment will be delayed by two business days [1] severe winter weather affecting our regional distribution hub.',
      'Our logistics team is working closely with the freight carrier to prioritize perishable deliveries. [2] You will receive an automated tracking link by email as soon as the pallets leave our warehouse.',
      'To apologize for any inconvenience this may cause your café, we have applied a 15 percent credit toward your next [3]. We value your ongoing partnership and remain [4] to delivering the highest-quality coffee.',
      'Sincerely, Clara Mendoza, Client Relations Manager'
    ],
    questions: [
      {
        blank: 1,
        options: ['because', 'due to', 'although', 'unless'],
        answer: 1,
        explanation: '空格後為名詞片語 severe winter weather...，需使用介系詞片語 due to（因為）。'
      },
      {
        blank: 2,
        options: [
          'Your order is now scheduled to arrive no later than Thursday morning.',
          'We have permanently discontinued our espresso blend.',
          'Please remember to submit your tax forms by April.',
          'Our flagship café in Seattle recently expanded its seating area.'
        ],
        answer: 0,
        explanation: '插入句題：前文提到物流團隊正優先處理配送，接著說明「您的訂單預計最晚週四早上送達」，與下句提供追蹤連結完美銜接。'
      },
      {
        blank: 3,
        options: ['purchase', 'purchasing', 'purchased', 'purchaser'],
        answer: 0,
        explanation: 'your next 後面需要名詞指「下一次採購」，選 purchase。'
      },
      {
        blank: 4,
        options: ['commit', 'committing', 'committed', 'commitment'],
        answer: 2,
        explanation: '固定搭配 remain/be committed to + V-ing（持續致力於…），故選過去分詞形容詞 committed。'
      }
    ]
  },
  {
    id: 'p6_03',
    title: '商務公告：春季新創科技論壇',
    docType: 'NOTICE',
    meta: { Event: 'Asia-Pacific Tech Innovation Forum', Venue: 'Taipei International Convention Center', Date: 'March 14–15' },
    paragraphs: [
      'Registration is now open for the annual Asia-Pacific Tech Innovation Forum, bringing together over 1,200 executives, engineers, and investors. This year’s program will feature interactive workshops [1] by industry pioneers in artificial intelligence and green energy.',
      'Attendees who register before January 31 are [2] for a discounted pass at $280, which includes admission to all keynote sessions and networking luncheons. [3]',
      'Companies wishing to reserve an exhibition booth should contact our sponsorship office promptly, as spaces are assigned on a first-come, first-served basis. Detailed floor plans and exhibitor guidelines can be [4] directly from our official website.'
    ],
    questions: [
      {
        blank: 1,
        options: ['lead', 'leading', 'led', 'leader'],
        answer: 2,
        explanation: 'workshops（工作坊）是「由業界先驅帶領」，用過去分詞 led 作後位修飾（= which are led by...）。'
      },
      {
        blank: 2,
        options: ['eligible', 'capable', 'familiar', 'accustomed'],
        answer: 0,
        explanation: '固定搭配 be eligible for（符合…資格），表示符合早鳥優惠資格。'
      },
      {
        blank: 3,
        options: [
          'After that date, standard registration will increase to $360.',
          'Last year’s forum was canceled due to a typhoon.',
          'Parking passes are only valid for employees of the venue.',
          'All speakers must submit their slides in printed form.'
        ],
        answer: 0,
        explanation: '插入句題：前句提到 1/31 前報名享 $280 優惠，接「在該日期之後，標準報名費將調回 $360」最合理。'
      },
      {
        blank: 4,
        options: ['download', 'downloaded', 'downloading', 'downloadable'],
        answer: 1,
        explanation: 'can be + p.p. 被動語態，表示平面圖與參展指南「可以被下載」，故選 downloaded。'
      }
    ]
  }
];
