window.TOEIC = window.TOEIC || {};
window.TOEIC.GRAMMAR_PART5 = window.TOEIC.GRAMMAR_PART5 || [];
window.TOEIC.GRAMMAR_PART6 = window.TOEIC.GRAMMAR_PART6 || [];

// ===== Part 5 Expansion: 54 Authentic TOEIC Questions (g037 - g090 -> Total 90) =====
window.TOEIC.GRAMMAR_PART5.push(
  // 詞性判斷 (+10)
  {
    id: 'g037', topic: '詞性判斷', level: 600,
    stem: 'Please double-check the shipping address to ensure _______ delivery.',
    options: ['accuracy', 'accurate', 'accurately', 'accurateness'],
    answer: 1,
    rule: '形容詞修飾名詞',
    explanation: '空格位於名詞 delivery 前方，需要形容詞 accurate（準確的）來修飾。',
    translation: '請再次確認收件地址，以確保準確送達。'
  },
  {
    id: 'g038', topic: '詞性判斷', level: 600,
    stem: 'The HR manager spoke _______ about the new hybrid-work benefits.',
    options: ['enthusiasm', 'enthusiastic', 'enthusiastically', 'enthusiast'],
    answer: 2,
    rule: '動詞 + 副詞修飾',
    explanation: '空格修飾前面的動詞 spoke，須填入副詞 enthusiastically（熱情地）。',
    translation: '人資經理熱情地介紹了新的混合辦公福利。'
  },
  {
    id: 'g039', topic: '詞性判斷', level: 600,
    stem: 'Customer _______ is our highest priority across all retail branches.',
    options: ['satisfy', 'satisfied', 'satisfactory', 'satisfaction'],
    answer: 3,
    rule: '複合名詞（作主詞）',
    explanation: '空格與 Customer 組成複合名詞作主詞，需要名詞 satisfaction（滿意度）。',
    translation: '顧客滿意度是我們所有零售門市的首要目標。'
  },
  {
    id: 'g040', topic: '詞性判斷', level: 600,
    stem: 'The newly hired receptionist greeted every visitor in a _______ manner.',
    options: ['profession', 'professional', 'professionally', 'professionalism'],
    answer: 1,
    rule: '冠詞 + 形容詞 + 名詞',
    explanation: '位於冠詞 a 與名詞 manner（態度）之間，須填入形容詞 professional（專業的）。',
    translation: '新進櫃檯接待員以專業的態度迎接每一位訪客。'
  },
  {
    id: 'g041', topic: '詞性判斷', level: 750,
    stem: 'The prototype performed _______ better than expected during stress testing.',
    options: ['consider', 'considerable', 'considerably', 'consideration'],
    answer: 2,
    rule: '副詞修飾比較級',
    explanation: '空格修飾後面的比較級副詞 better，應選副詞 considerably（相當地、大幅地）。',
    translation: '這台原型機在壓力測試中的表現比預期好上許多。'
  },
  {
    id: 'g042', topic: '詞性判斷', level: 750,
    stem: 'All laboratory equipment must be inspected for _______ before each shift.',
    options: ['safe', 'safely', 'safety', 'safer'],
    answer: 2,
    rule: '介系詞 + 名詞',
    explanation: '介系詞 for 後方須接名詞作受詞，故選 safety（安全性）。',
    translation: '所有實驗室設備在每班開工前都必須接受安全檢查。'
  },
  {
    id: 'g043', topic: '詞性判斷', level: 750,
    stem: 'Dr. Park is widely recognized as a _______ expert in renewable energy.',
    options: ['lead', 'leader', 'leading', 'leadership'],
    answer: 2,
    rule: '形容詞（現在分詞）修飾名詞',
    explanation: 'leading 作形容詞意為「首屈一指的、領先的」，修飾名詞 expert。',
    translation: '朴博士被公認為再生能源領域的頂尖專家。'
  },
  {
    id: 'g044', topic: '詞性判斷', level: 860,
    stem: 'The merger will create _______ cost savings across both supply chains.',
    options: ['substance', 'substantial', 'substantially', 'substantiate'],
    answer: 1,
    rule: '形容詞修飾複合名詞',
    explanation: '空格修飾後方的複合名詞 cost savings（成本節省），須用形容詞 substantial（可觀的、大幅的）。',
    translation: '這次併購將在雙方供應鏈上創造可觀的成本節省。'
  },
  {
    id: 'g045', topic: '詞性判斷', level: 750,
    stem: 'Passengers are advised to remain _______ until the seat-belt sign turns off.',
    options: ['seat', 'seated', 'seating', 'seats'],
    answer: 1,
    rule: '連綴動詞 remain + 形容詞',
    explanation: 'remain 後面接過去分詞形容詞 seated（就座的），為航空廣播高頻固定用法。',
    translation: '請旅客在安全帶指示燈熄滅前保持就座。'
  },
  {
    id: 'g046', topic: '詞性判斷', level: 860,
    stem: 'Any unauthorized _______ of confidential documents will result in dismissal.',
    options: ['disclose', 'disclosed', 'disclosing', 'disclosure'],
    answer: 3,
    rule: '形容詞 + 名詞 + of',
    explanation: '位於形容詞 unauthorized 與介系詞 of 之間，須填入名詞 disclosure（揭露、外洩）。',
    translation: '任何未經授權揭露機密文件的行為都將導致解僱。'
  },

  // 時態語態 (+8)
  {
    id: 'g047', topic: '時態語態', level: 600,
    stem: 'Our company _______ its Taipei flagship store in October 2021.',
    options: ['opens', 'opened', 'has opened', 'will open'],
    answer: 1,
    rule: '明確過去時間點 → 過去簡單式',
    explanation: '句尾有明確過去時間 in October 2021，動詞須用過去簡單式 opened。',
    translation: '本公司於 2021 年 10 月開設了台北旗艦店。'
  },
  {
    id: 'g048', topic: '時態語態', level: 600,
    stem: 'The quarterly newsletter _______ to all subscribers every Monday morning.',
    options: ['sends', 'is sent', 'sending', 'has sent'],
    answer: 1,
    rule: '主詞為物 + 規律習慣 → 現在簡單式被動',
    explanation: '電子報是「被寄送」，且有 every Monday morning 表示例行習慣，故選 is sent。',
    translation: '每週一早上都會將季度電子報寄給所有訂閱者。'
  },
  {
    id: 'g049', topic: '時態語態', level: 600,
    stem: 'By the time the CEO arrived, the committee _______ the final budget.',
    options: ['approves', 'will approve', 'had approved', 'is approving'],
    answer: 2,
    rule: 'By the time + 過去式 → 過去完成式',
    explanation: '「在執行長抵達（過去）之前，委員會已經核准（更早的過去）」，用過去完成式 had approved。',
    translation: '在執行長抵達時，委員會已經核准了最終預算。'
  },
  {
    id: 'g050', topic: '時態語態', level: 750,
    stem: 'Next month, Ms. Gomez _______ with our firm for exactly ten years.',
    options: ['worked', 'has worked', 'will have worked', 'is working'],
    answer: 2,
    rule: '未來時間點 + for 一段時間 → 未來完成式',
    explanation: 'Next month 搭配 for ten years 表示截至未來某時點已累積滿十年，選未來完成式 will have worked。',
    translation: '到下個月，戈梅茲女士就在本公司任職滿十年了。'
  },
  {
    id: 'g051', topic: '時態語態', level: 750,
    stem: 'The server room is currently _______ to accommodate additional cloud storage.',
    options: ['expand', 'expanded', 'being expanded', 'expanding'],
    answer: 2,
    rule: 'currently + 主詞為物 → 現在進行式被動',
    explanation: '機房「目前正被擴建」，須用現在進行被動式 is being expanded。',
    translation: '機房目前正在擴建中，以容納更多雲端儲存空間。'
  },
  {
    id: 'g052', topic: '時態語態', level: 600,
    stem: 'Since joining the marketing department, Leo _______ three award-winning campaigns.',
    options: ['leads', 'led', 'has led', 'will lead'],
    answer: 2,
    rule: 'Since + 過去事件 → 現在完成式',
    explanation: 'Since 表示「自從…以來直到現在」，主句須用現在完成式 has led。',
    translation: '自從加入行銷部以來，里歐已主導了三個獲獎行銷案。'
  },
  {
    id: 'g053', topic: '時態語態', level: 750,
    stem: 'Once the payment _______, your digital tickets will appear in the app.',
    options: ['processes', 'is processed', 'will process', 'will be processed'],
    answer: 1,
    rule: '時間副詞子句用現在式代替未來式（且為被動）',
    explanation: 'Once 引導的時間子句不可用 will，且款項是「被處理」，故選現在簡單被動 is processed。',
    translation: '款項一旦處理完成，您的電子票券就會出現在 App 中。'
  },
  {
    id: 'g054', topic: '時態語態', level: 860,
    stem: 'All damaged goods must _______ to the warehouse within seven business days.',
    options: ['return', 'be returned', 'have returned', 'returning'],
    answer: 1,
    rule: '助動詞 must + be + p.p.',
    explanation: '主詞 damaged goods 是「被退回」，助動詞 must 後接原形被動 be returned。',
    translation: '所有損壞商品必須於七個工作天內退回倉庫。'
  },

  // 連接詞與介系詞 (+9)
  {
    id: 'g055', topic: '連接詞與介系詞', level: 600,
    stem: '_______ the heavy rain, the outdoor product showcase attracted a large crowd.',
    options: ['Although', 'Despite', 'Even though', 'Whereas'],
    answer: 1,
    rule: '介系詞 + 名詞片語（Despite vs Although）',
    explanation: '空格後方為名詞片語 the heavy rain（無動詞），須選介系詞 Despite；Although / Even though / Whereas 皆為連接詞須接完整子句。',
    translation: '儘管下著大雨，戶外產品展示會仍吸引了大批人潮。'
  },
  {
    id: 'g056', topic: '連接詞與介系詞', level: 600,
    stem: 'The training workshop will be held _______ Wednesday afternoon at 2:00 P.M.',
    options: ['in', 'at', 'on', 'by'],
    answer: 2,
    rule: '特定日期的早午晚用介系詞 on',
    explanation: '單獨 afternoon 用 in，但加上特定星期幾（Wednesday afternoon）一律用介系詞 on。',
    translation: '這場培訓工作坊將於週三下午兩點舉行。'
  },
  {
    id: 'g057', topic: '連接詞與介系詞', level: 600,
    stem: 'Employees may choose _______ a transit pass or a monthly parking stipend.',
    options: ['both', 'neither', 'either', 'whether'],
    answer: 2,
    rule: '對等連接詞 either A or B',
    explanation: '後面有 or，搭配固定對等連接詞 either ... or ...（二選一）。',
    translation: '員工可在交通月票或每月停車津貼之間二選一。'
  },
  {
    id: 'g058', topic: '連接詞與介系詞', level: 750,
    stem: '_______ we received the spare parts late, the engineers still met the launch date.',
    options: ['Because of', 'Due to', 'Although', 'In spite of'],
    answer: 2,
    rule: '讓步連接詞 + 完整子句',
    explanation: '前後語意轉折且空格後為完整子句（we received...），故選連接詞 Although。',
    translation: '雖然我們較晚收到備用零件，工程師仍如期達成上市日期。'
  },
  {
    id: 'g059', topic: '連接詞與介系詞', level: 750,
    stem: 'The auditorium remained closed _______ the three-day audio system upgrade.',
    options: ['while', 'during', 'until', 'since'],
    answer: 1,
    rule: 'during + 名詞（在…期間）',
    explanation: '後方為名詞片語 the three-day audio system upgrade，表「在…期間」須用介系詞 during（while 為連接詞）。',
    translation: '在為期三天的音響系統升級期間，大禮堂維持關閉。'
  },
  {
    id: 'g060', topic: '連接詞與介系詞', level: 750,
    stem: 'Please submit your expense claim _______ Friday so accounting can process it.',
    options: ['until', 'by', 'along', 'among'],
    answer: 1,
    rule: 'by + 截止時間（不遲於）',
    explanation: 'submit（提交）為瞬間動作，搭配截止期限用 by Friday（週五前）；until 用於持續性動作。',
    translation: '請於週五前提交報銷申請，以便會計部處理。'
  },
  {
    id: 'g061', topic: '連接詞與介系詞', level: 750,
    stem: '_______ your inquiry about bulk pricing, please see the attached catalog.',
    options: ['Regarding', 'Regard', 'Regarded', 'Regardless'],
    answer: 0,
    rule: '介系詞 Regarding（關於）',
    explanation: 'Regarding 為多益商務書信超高頻介系詞，意為「關於…」，後接名詞片語。',
    translation: '關於您詢問的大宗採購報價，請參閱附件目錄。'
  },
  {
    id: 'g062', topic: '連接詞與介系詞', level: 860,
    stem: 'The software license covers all desktop computers _______ the branch offices.',
    options: ['throughout', 'between', 'onto', 'beside'],
    answer: 0,
    rule: 'throughout（遍及各處）',
    explanation: 'throughout the branch offices 意為「遍及所有分公司」，符合語意。',
    translation: '這份軟體授權涵蓋所有分公司的桌上型電腦。'
  },
  {
    id: 'g063', topic: '連接詞與介系詞', level: 860,
    stem: '_______ the contract states otherwise, invoices are payable within 30 days.',
    options: ['Unless', 'Without', 'Except', 'Despite'],
    answer: 0,
    rule: '條件連接詞 Unless（除非）',
    explanation: '後方為完整子句 the contract states otherwise，表「除非合約另有規定」，選連接詞 Unless。',
    translation: '除非合約另有規定，發票須於三十天內付款。'
  },

  // 分詞與子句 (+8)
  {
    id: 'g064', topic: '分詞與子句', level: 600,
    stem: 'The brochure _______ on the reception desk contains our updated price list.',
    options: ['place', 'placing', 'placed', 'places'],
    answer: 2,
    rule: '過去分詞片語後位修飾名詞（被動）',
    explanation: '手冊是「被放在」櫃檯上的（which is placed），簡化為過去分詞 placed。',
    translation: '放在接待櫃檯上的手冊裡有我們最新的價目表。'
  },
  {
    id: 'g065', topic: '分詞與子句', level: 600,
    stem: 'Employees _______ to attend the Excel workshop must register online.',
    options: ['wish', 'wishing', 'wished', 'wishes'],
    answer: 1,
    rule: '現在分詞片語後位修飾名詞（主動）',
    explanation: '「想要參加的員工」（who wish to attend）為主動語態，簡化為現在分詞 wishing。',
    translation: '想參加 Excel 工作坊的員工必須在線上報名。'
  },
  {
    id: 'g066', topic: '分詞與子句', level: 750,
    stem: 'Ms. Tanaka is the senior architect _______ designed our eco-friendly lobby.',
    options: ['which', 'who', 'whom', 'whose'],
    answer: 1,
    rule: '關係代名詞（指人作主詞 → who）',
    explanation: '先行詞為人（architect）且關係子句缺主詞，應選 who。',
    translation: '田中女士就是設計我們環保大廳的資深建築師。'
  },
  {
    id: 'g067', topic: '分詞與子句', level: 750,
    stem: 'We are looking for a logistics partner _______ warehouse is near the port.',
    options: ['who', 'which', 'whose', 'that'],
    answer: 2,
    rule: '所有格關係代名詞 whose + 名詞',
    explanation: '空格後接名詞 warehouse，表示「該合作夥伴的倉庫」，須用所有格關代 whose。',
    translation: '我們正在尋找倉庫位於港口附近的物流合作夥伴。'
  },
  {
    id: 'g068', topic: '分詞與子句', level: 750,
    stem: '_______ carefully by the legal team, the partnership agreement was finally signed.',
    options: ['Reviewing', 'Reviewed', 'Review', 'To review'],
    answer: 1,
    rule: '分詞構句（主詞為被動 → 過去分詞）',
    explanation: '主句主詞 the partnership agreement 是「被審查」的，分詞構句開頭用過去分詞 Reviewed。',
    translation: '經法務團隊仔細審查後，合作協議終於完成簽署。'
  },
  {
    id: 'g069', topic: '分詞與子句', level: 750,
    stem: 'Please let me know _______ the revised delivery schedule works for your team.',
    options: ['what', 'whether', 'which', 'that'],
    answer: 1,
    rule: '名詞子句引導詞 whether（是否）',
    explanation: '依語意「請告訴我修改後的配送時程『是否』適合貴團隊」，選 whether。',
    translation: '請告訴我修改後的配送時程是否適合貴團隊。'
  },
  {
    id: 'g070', topic: '分詞與子句', level: 860,
    stem: 'The hotel _______ we hosted last year’s gala has recently been renovated.',
    options: ['which', 'where', 'what', 'when'],
    answer: 1,
    rule: '關係副詞 where（表地點 + 完整子句）',
    explanation: '關係子句 we hosted last year’s gala 已有主詞與受詞（完整），修飾地點 hotel 須用關係副詞 where（= in which）。',
    translation: '我們去年舉辦晚宴的那家飯店最近剛翻新完工。'
  },
  {
    id: 'g071', topic: '分詞與子句', level: 860,
    stem: '_______ wins the regional design contest will receive a $5,000 grant.',
    options: ['Who', 'Whomever', 'Whoever', 'Whatever'],
    answer: 2,
    rule: '複合關係代名詞 Whoever（凡是…的人，作主詞）',
    explanation: '整個子句作主句主詞，且子句內缺指人的主詞，故選 Whoever（= Anyone who）。',
    translation: '凡是贏得區域設計大賽的人都將獲得五千美元獎助金。'
  },

  // 主詞動詞一致 (+6)
  {
    id: 'g072', topic: '主詞動詞一致', level: 600,
    stem: 'Each of the conference rooms _______ equipped with a 4K projector.',
    options: ['are', 'is', 'were', 'be'],
    answer: 1,
    rule: 'Each of + 複數名詞 → 單數動詞',
    explanation: '主詞核心為單數代名詞 Each，動詞必須用單數 is。',
    translation: '每間會議室都配備了 4K 投影機。'
  },
  {
    id: 'g073', topic: '主詞動詞一致', level: 600,
    stem: 'The list of approved travel vendors _______ updated at the start of every quarter.',
    options: ['is', 'are', 'have been', 'were'],
    answer: 0,
    rule: '主詞為單數 The list（不被 of 後複數干擾）',
    explanation: '真正的主詞是單數名詞 The list，不是 vendors，故選單數動詞 is。',
    translation: '核准差旅供應商清單於每季初更新。'
  },
  {
    id: 'g074', topic: '主詞動詞一致', level: 750,
    stem: 'Neither the branch manager nor the accountants _______ notified about the policy change.',
    options: ['was', 'were', 'is', 'has been'],
    answer: 1,
    rule: 'Neither A nor B → 動詞與較近的 B 一致',
    explanation: '較靠近動詞的主詞是複數 the accountants，因此動詞須用複數 were。',
    translation: '分公司經理和會計師們都沒有收到這項政策變動的通知。'
  },
  {
    id: 'g075', topic: '主詞動詞一致', level: 750,
    stem: 'A number of international buyers _______ already registered for the autumn expo.',
    options: ['has', 'have', 'is', 'was'],
    answer: 1,
    rule: 'A number of（許多）→ 複數動詞',
    explanation: 'A number of 意為「許多」，後接複數動詞 have；反之 The number of（…的數量）才用單數。',
    translation: '已有許多國際買家報名參加秋季商展。'
  },
  {
    id: 'g076', topic: '主詞動詞一致', level: 750,
    stem: 'The number of online orders _______ steadily over the past six months.',
    options: ['have risen', 'has risen', 'are rising', 'were rising'],
    answer: 1,
    rule: 'The number of（…的數量）→ 單數動詞',
    explanation: '主詞為單數 The number，搭配 over the past six months 用現在完成單數 has risen。',
    translation: '過去六個月以來，線上訂單的數量穩定攀升。'
  },
  {
    id: 'g077', topic: '主詞動詞一致', level: 860,
    stem: 'Ms. Patel, along with two senior engineers, _______ traveling to Berlin tonight.',
    options: ['are', 'is', 'were', 'have been'],
    answer: 1,
    rule: 'A, along with B → 動詞與 A 一致',
    explanation: 'along with 為介系詞片語插入語，主詞仍是單數 Ms. Patel，故選單數 is。',
    translation: '帕特爾女士與兩位資深工程師今晚將前往柏林出差。'
  },

  // 假設與倒裝 (+6)
  {
    id: 'g078', topic: '假設與倒裝', level: 750,
    stem: '_______ you have any questions about your invoice, please call our billing desk.',
    options: ['Should', 'Would', 'Had', 'Were'],
    answer: 0,
    rule: 'Should 倒裝取代 If（未來萬一）',
    explanation: '原句為 If you should have any questions...，省略 If 後將 Should 提前形成倒裝，為多益超高頻考題！',
    translation: '若您對發票有任何疑問，請致電我們的帳務服務台。'
  },
  {
    id: 'g079', topic: '假設與倒裝', level: 860,
    stem: '_______ the team ordered the components earlier, the shipment would not have been delayed.',
    options: ['Should', 'Were', 'Had', 'Did'],
    answer: 2,
    rule: '與過去事實相反假設倒裝（Had + S + p.p.）',
    explanation: '主句用 would not have been delayed（與過去相反），條件句省略 If 並將 Had 提前。',
    translation: '要是團隊當初早點訂購零件，這批貨就不會延誤了。'
  },
  {
    id: 'g080', topic: '假設與倒裝', level: 860,
    stem: 'Not only _______ our energy costs, but the new panels also boosted our brand image.',
    options: ['the solar system reduced', 'did the solar system reduce', 'reduced the solar system', 'has reduced the solar system'],
    answer: 1,
    rule: '否定副詞 Not only 置句首 → 助動詞倒裝',
    explanation: 'Not only 置於句首時須倒裝（助動詞 + 主詞 + 原形動詞），配合後句過去式 boosted，選 did the solar system reduce。',
    translation: '這套太陽能系統不僅降低了能源成本，還提升了我們的品牌形象。'
  },
  {
    id: 'g081', topic: '假設與倒裝', level: 750,
    stem: 'The safety inspector recommended that every technician _______ protective eyewear.',
    options: ['wears', 'wear', 'wore', 'wearing'],
    answer: 1,
    rule: '建議動詞 recommend + that + S + (should) + 原形動詞',
    explanation: 'recommend / suggest / require / insist 後接 that 子句時，省略 should，一律接原形動詞 wear。',
    translation: '安全稽核員建議每位技術人員都配戴護目鏡。'
  },
  {
    id: 'g082', topic: '假設與倒裝', level: 860,
    stem: 'Rarely _______ such strong demand for a first-generation product.',
    options: ['we have seen', 'have we seen', 'we saw', 'did we saw'],
    answer: 1,
    rule: '否定頻率副詞 Rarely 置句首 → 倒裝',
    explanation: 'Rarely（很少）放句首須倒裝，將助動詞 have 移到主詞 we 之前，選 have we seen。',
    translation: '我們很少見到第一代產品就有如此強勁的市場需求。'
  },
  {
    id: 'g083', topic: '假設與倒裝', level: 860,
    stem: 'It is essential that all expense reports _______ submitted before the fiscal year ends.',
    options: ['are', 'be', 'were', 'being'],
    answer: 1,
    rule: 'It is essential that + S + (should) + 原形動詞',
    explanation: '表示必要性的形容詞 essential / imperative / vital 後接 that 子句時，動詞用原形（被動即 be submitted）。',
    translation: '所有報銷單務必在會計年度結束前提交。'
  },

  // 商業片語搭配 (+7)
  {
    id: 'g084', topic: '商業片語搭配', level: 600,
    stem: 'We look forward to _______ with your design studio on next year’s catalog.',
    options: ['work', 'working', 'worked', 'works'],
    answer: 1,
    rule: 'look forward to + V-ing（to 為介系詞）',
    explanation: 'look forward to 的 to 是介系詞，後面必須接動名詞 V-ing（working），切勿選原形。',
    translation: '我們期待明年目錄案能與貴設計工作室合作。'
  },
  {
    id: 'g085', topic: '商業片語搭配', level: 600,
    stem: 'Ms. Cho is responsible _______ coordinating all overseas freight shipments.',
    options: ['to', 'with', 'for', 'at'],
    answer: 2,
    rule: 'be responsible for + N/V-ing（負責…）',
    explanation: '固定商業搭配 be responsible for 意為「負責…」。',
    translation: '趙小姐負責協調所有海外貨運出貨事宜。'
  },
  {
    id: 'g086', topic: '商業片語搭配', level: 600,
    stem: 'Customers are encouraged to take advantage _______ our early-bird membership discount.',
    options: ['in', 'of', 'for', 'to'],
    answer: 1,
    rule: 'take advantage of（善用、把握）',
    explanation: '固定片語 take advantage of 意為「善用／把握（優惠或機會）」。',
    translation: '我們鼓勵顧客把握早鳥會員折扣優惠。'
  },
  {
    id: 'g087', topic: '商業片語搭配', level: 750,
    stem: 'In addition _______ free breakfast, hotel guests receive complimentary gym access.',
    options: ['with', 'for', 'to', 'of'],
    answer: 2,
    rule: 'In addition to + N/V-ing（除了…之外）',
    explanation: '固定介系詞片語 In addition to（除了…之外還…）。',
    translation: '除了免費早餐外，飯店房客還可免費使用健身房。'
  },
  {
    id: 'g088', topic: '商業片語搭配', level: 750,
    stem: 'All manufacturing sites must operate in compliance _______ environmental guidelines.',
    options: ['to', 'with', 'by', 'for'],
    answer: 1,
    rule: 'in compliance with（符合、遵守）',
    explanation: '多益法務與製造高頻搭配 in compliance with（= comply with）。',
    translation: '所有製造廠區都必須遵守環保規範運作。'
  },
  {
    id: 'g089', topic: '商業片語搭配', level: 750,
    stem: 'The board decided to put _______ the product launch until quality checks are finished.',
    options: ['off', 'on', 'up', 'in'],
    answer: 0,
    rule: 'put off（延後 = postpone）',
    explanation: '片語動詞 put off 意為「延後、推遲」，等同 postpone。',
    translation: '董事會決定在品管檢驗完成前先延後產品上市。'
  },
  {
    id: 'g090', topic: '商業片語搭配', level: 860,
    stem: 'On _______ of the entire executive team, I want to thank you for your dedication.',
    options: ['part', 'behalf', 'side', 'favor'],
    answer: 1,
    rule: 'on behalf of（代表…）',
    explanation: '固定商務致詞與書信片語 on behalf of（代表某人或某團隊）。',
    translation: '我代表全體管理階層，感謝您的辛勤付出。'
  }
);

// ===== Part 6 Expansion: 3 New Authentic Business Passages (p6_04 - p6_06 -> Total 6 Passages, 24 Qs) =====
window.TOEIC.GRAMMAR_PART6.push(
  {
    id: 'p6_04',
    docType: 'INTERNAL MEMO',
    title: '辦公室新門禁卡系統啟用通知',
    meta: { To: 'All Staff', From: 'Facilities Management', Date: 'January 8' },
    paragraphs: [
      'Starting next Monday, January 12, our headquarters will transition to a new encrypted badge system to improve building [1].',
      'All employees must visit the Security Desk on the first floor before Friday afternoon to collect their updated access cards. [2]',
      'Your existing magnetic badge will remain active until Sunday at midnight, after [3] it will be automatically deactivated.',
      'If you lose your new card or experience trouble entering the parking garage, please contact Facilities [4] at extension 4100.'
    ],
    questions: [
      { blank: 1, options: ['secure', 'securely', 'security', 'secured'], answer: 2,
        explanation: '動詞 improve 後需要受詞，搭配 building 構成複合名詞 building security（大樓安全）。' },
      { blank: 2, options: [
          'The cafeteria menu will also change next spring.',
          'Please bring your employee ID for quick verification.',
          'Visitors no longer need to sign in at reception.',
          'Construction on the fourth floor has been canceled.'
        ], answer: 1,
        explanation: '插入句承接前句「領取新版門禁卡」，最合理的補充說明是「請攜帶員工證以便快速核對身分」。' },
      { blank: 3, options: ['that', 'what', 'which', 'whom'], answer: 2,
        explanation: '介系詞 after 後方接關係代名詞不可用 that，指代前面的時間點 Sunday at midnight 須選 which。' },
      { blank: 4, options: ['immediate', 'immediately', 'immediacy', 'intermediates'], answer: 1,
        explanation: '空格修飾動詞 contact，須填入副詞 immediately（立即）。' }
    ]
  },
  {
    id: 'p6_05',
    docType: 'CUSTOMER EMAIL',
    title: '雲端專案管理軟體續約優惠信',
    meta: { To: 'Valued Pro Member', From: 'FlowDesk Billing Team', Date: 'January 16' },
    paragraphs: [
      'Thank you for using FlowDesk Pro over the past year. Your annual subscription is scheduled to [1] on February 1.',
      'To thank you for your continued loyalty, we are pleased to offer a 20 percent discount if you renew [2] January 28.',
      'This year, we introduced real-time Gantt charts and automated budget alerts at no extra cost. [3]',
      'Should you wish to switch to our Enterprise tier or adjust your seat count, simply log in to your account dashboard [4] manage your plan.'
    ],
    questions: [
      { blank: 1, options: ['expire', 'expired', 'expiring', 'expiration'], answer: 0,
        explanation: 'be scheduled to 後面須接原形動詞 expire（到期）。' },
      { blank: 2, options: ['during', 'before', 'among', 'between'], answer: 1,
        explanation: '後方為單一截止日期 January 28，表「在 1 月 28 日之前續約」選 before。' },
      { blank: 3, options: [
          'Our support office will be relocated to London.',
          'These upgrades are already active in your workspace.',
          'Your password has been reset due to inactivity.',
          'Shipping fees vary depending on parcel weight.'
        ], answer: 1,
        explanation: '承接前句介紹今年免費新增的兩項功能，選「這些升級功能已在您的工作區啟用」最連貫。' },
      { blank: 4, options: ['so', 'and', 'but', 'nor'], answer: 1,
        explanation: '連接兩個平行祈使動詞 log in ... and manage ...，故選對等連接詞 and。' }
    ]
  },
  {
    id: 'p6_06',
    docType: 'PRESS RELEASE',
    title: '綠能單車共享品牌進軍高雄新聞稿',
    meta: { Source: 'AeroBike Mobility', Location: 'Kaohsiung', Date: 'January 19' },
    paragraphs: [
      'AeroBike Mobility announced today that it will deploy 1,500 electric commuter bikes across Kaohsiung [1] this March.',
      'Designed with lightweight aluminum frames and swappable batteries, the bikes make short urban trips both effortless and [2].',
      '[3] Riders can locate nearby stations, unlock a bicycle, and pay per minute directly through the AeroBike mobile app.',
      '“Our mission is to provide residents with a clean, [4] alternative to driving during peak hours,” said CEO Claire Hsu.'
    ],
    questions: [
      { blank: 1, options: ['begin', 'beginning', 'began', 'begun'], answer: 1,
        explanation: 'beginning this March（自今年三月起）為多益公告與新聞稿常用分詞片語。' },
      { blank: 2, options: ['afford', 'affordability', 'affordable', 'affordably'], answer: 2,
        explanation: 'both effortless and ... 須保持詞性對等，前後皆為形容詞，故選 affordable（平價的）。' },
      { blank: 3, options: [
          'Getting started takes less than two minutes.',
          'Heavy snow closed several mountain highways.',
          'The factory stopped producing leather saddles.',
          'Ticket prices for the ferry doubled last fall.'
        ], answer: 0,
        explanation: '後句說明打開 App 找車、解鎖、計費的簡單流程，開頭以「開始使用不到兩分鐘」引出最自然。' },
      { blank: 4, options: ['rely', 'reliable', 'reliably', 'reliability'], answer: 1,
        explanation: '位於冠詞 a 與名詞 alternative 之間，與 clean 並列修飾名詞，須用形容詞 reliable（可靠的）。' }
    ]
  }
);
