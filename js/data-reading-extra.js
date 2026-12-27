window.TOEIC = window.TOEIC || {};
window.TOEIC.READING_PART7 = window.TOEIC.READING_PART7 || [];

// ===== Part 7 Expansion: 4 New Authentic Business Reading Sets (r05 - r08, 16 Qs -> Total 8 Sets, 29 Qs) =====
window.TOEIC.READING_PART7.push(
  {
    id: 'r05',
    title: '企業公告：健身房開幕與會員方案',
    badge: 'Single Passage · Notice',
    documents: [
      {
        type: 'NOTICE',
        title: 'New On-Site Wellness Center Opening February 2',
        meta: {
          Location: 'Basement Level B1, North Tower',
          Hours: 'Mon–Fri 6:30 A.M. – 9:30 P.M. | Sat 8:00 A.M. – 5:00 P.M.'
        },
        paragraphs: [
          'We are delighted to announce that our newly renovated employee Wellness Center will officially open on Monday, February 2. The facility features twenty cardio machines, free weights, locker rooms with showers, and a dedicated yoga studio.',
          'Access is complimentary for all full-time staff upon activating your regular building ID badge at the B1 reception desk. Contractors and interns may also join for a nominal monthly fee of $15.',
          'Group classes—including lunchtime stretching, spin cycling, and evening Pilates—are capped at 16 participants per session and must be booked through the HR portal at least two hours in advance. Please note that towel service is complimentary, but members must bring their own indoor athletic shoes and reusable water bottles.',
          'To celebrate the opening, certified trainers will offer free 20-minute posture and fitness assessments throughout the first week of February.'
        ]
      }
    ],
    questions: [
      {
        stem: 'Who is eligible for free access to the Wellness Center?',
        options: ['All neighborhood residents', 'Full-time employees', 'Summer interns only', 'External contractors'],
        answer: 1,
        explanation: '第二段明確指出 Access is complimentary for all full-time staff（全職員工免費），實習生與約聘人員每月收 15 美元。'
      },
      {
        stem: 'What must members do to attend a group yoga or Pilates class?',
        options: ['Pay $15 per session', 'Reserve a spot online at least two hours ahead', 'Bring their own bath towels', 'Submit a doctor’s certificate'],
        answer: 1,
        explanation: '第三段說明團體課程必須至少提前兩小時透過 HR 入口網站預約（booked through the HR portal at least two hours in advance）。'
      },
      {
        stem: 'Which item is NOT provided free of charge by the facility?',
        options: ['Towels', 'Locker rooms', 'Indoor athletic shoes', 'Opening-week posture assessments'],
        answer: 2,
        explanation: '第三段寫明 towel service is complimentary，但會員必須自備室內運動鞋與水壺（must bring their own indoor athletic shoes）。'
      },
      {
        stem: 'When is the Wellness Center closed?',
        options: ['Saturday mornings', 'Weekday evenings', 'Sundays', 'February 2'],
        answer: 2,
        explanation: '開放時間僅列出週一至週五及週六，並未包含週日（Sundays）。'
      }
    ]
  },
  {
    id: 'r06',
    title: '即時訊息：咖啡展攤位緊急調度',
    badge: 'Single Passage · Text Chain',
    documents: [
      {
        type: 'CHAT',
        title: 'Group Chat: Taipei Coffee Festival Crew (Jan 18)',
        messages: [
          { sender: 'Owen (Store Manager)', time: '09:12 AM', text: 'Morning team! Quick check-in before doors open at 10:00. Are both espresso machines heated up?' },
          { sender: 'Maya (Head Barista)', time: '09:14 AM', text: 'Machine #1 is ready, but Machine #2 is showing a water-pressure warning. I already called our technician, Sam—he’s 20 minutes away.' },
          { sender: 'Owen (Store Manager)', time: '09:15 AM', text: 'Got it. Let’s switch our tasting station to cold brew and pour-over only until Sam clears Machine #2 so we don’t build up a long queue.' },
          { sender: 'Ken (Marketing)', time: '09:17 AM', text: 'Smart call. Also, the tote bags for the first 100 buyers just arrived at the south loading bay. Can someone help me wheel them over?' },
          { sender: 'Maya (Head Barista)', time: '09:18 AM', text: 'On my way! Give me two minutes to wipe down the counter first.' }
        ]
      }
    ],
    questions: [
      {
        stem: 'What problem does Maya report at 9:14 A.M.?',
        options: ['The booth ran out of coffee beans.', 'One espresso machine has a pressure error.', 'Doors opened later than scheduled.', 'The cold brew shipment was lost.'],
        answer: 1,
        explanation: 'Maya 回報第二台義式咖啡機顯示水壓警告（showing a water-pressure warning）。'
      },
      {
        stem: 'What does Owen decide to do while waiting for the technician?',
        options: ['Close the booth until noon', 'Serve only cold brew and pour-over tastings', 'Borrow a machine from a neighboring booth', 'Give out free tote bags to everyone'],
        answer: 1,
        explanation: 'Owen 決定在技師修好前，試喝站暫時只提供冷萃與手沖咖啡（cold brew and pour-over only）以免大排長龍。'
      },
      {
        stem: 'At 9:18 A.M., what does Maya mean when she writes "On my way!"?',
        options: ['She is leaving the festival early.', 'She is going to help Ken move the tote bags.', 'She is driving to pick up Sam.', 'She is opening the main doors at 10:00.'],
        answer: 1,
        explanation: '承接 Ken 問誰能幫忙把南側卸貨區的托特包推過來，Maya 回「馬上過去！（我先擦一下櫃檯）」即答應去幫忙搬運。'
      },
      {
        stem: 'Who will receive the tote bags?',
        options: ['All festival staff', 'The first 100 paying customers', 'Anyone who downloads the app', 'Technicians who visit the booth'],
        answer: 1,
        explanation: 'Ken 明確寫道 the tote bags for the first 100 buyers（前 100 位購買顧客）。'
      }
    ]
  },
  {
    id: 'r07',
    title: '雙篇閱讀：徵才啟事 + 求職者回信',
    badge: 'Double Passage · Job Ad + Email',
    documents: [
      {
        type: 'JOB POSTING',
        title: 'Bilingual Product Support Specialist — NovaCloud Asia (Taipei)',
        meta: {
          Type: 'Full-Time · Hybrid (3 days in office)',
          ApplicationDeadline: 'January 25',
          Contact: 'careers@novacloud.example'
        },
        paragraphs: [
          'NovaCloud Asia is seeking a detail-oriented Bilingual Product Support Specialist to assist corporate clients across Taiwan and Japan. Responsibilities include troubleshooting SaaS onboarding issues, hosting live product walkthroughs, and relaying user feedback to our engineering team.',
          'Requirements: At least two years of experience in technical support or customer success; strong spoken and written English (TOEIC 800+ preferred) and Mandarin; Japanese proficiency is a plus.',
          'To apply, please email your resume and a brief note explaining a complex customer issue you resolved to careers@novacloud.example by January 25. Interviews will be conducted in early February.'
        ]
      },
      {
        type: 'EMAIL',
        title: 'Subject: Application — Bilingual Product Support Specialist (Jason Hsu)',
        meta: {
          To: 'careers@novacloud.example',
          From: 'Jason Hsu <jason.hsu@mail.example>',
          Date: 'January 21',
          Attachment: 'Jason_Hsu_Resume.pdf'
        },
        paragraphs: [
          'Dear Hiring Team,',
          'I am excited to apply for the Bilingual Product Support Specialist role at NovaCloud Asia. For the past three years, I have worked as a Customer Success Associate at CloudBridge, where I reduced average ticket resolution time by 35 percent by creating bilingual troubleshooting videos.',
          'I recently scored 875 on the TOEIC test and also completed intermediate Japanese coursework last year. In addition, I am comfortable with the three-day hybrid schedule at your Taipei office.',
          'Last autumn, one of our key enterprise accounts faced a sudden data-sync error right before a quarterly audit. I coordinated directly with our backend engineers over a weekend to deploy a hotfix within six hours, retaining a $120,000 annual contract.',
          'Thank you for your time and consideration. I would welcome the opportunity to discuss how my background aligns with NovaCloud Asia.',
          'Sincerely, Jason Hsu'
        ]
      }
    ],
    questions: [
      {
        stem: 'Which qualification mentioned in the job posting is optional ("a plus")?',
        options: ['Two years of support experience', 'Mandarin fluency', 'Japanese language ability', 'Strong written English'],
        answer: 2,
        explanation: '第一篇第二段寫明 Japanese proficiency is a plus（懂日文為加分項，非硬性必備）。'
      },
      {
        stem: 'Based on both documents, how does Jason meet the application instructions?',
        options: ['He applied before the January 25 deadline and described a solved client issue.', 'He visited the Taipei office in person.', 'He attached a video walkthrough of NovaCloud.', 'He requested an interview in January.'],
        answer: 0,
        explanation: '跨篇比對：徵才啟事要求 1/25 前寄履歷並簡述解決過的複雜客訴；Jason 在 1/21 寄信、附履歷並分享週末協助企業排除同步異常的案例，完全符合要求。'
      },
      {
        stem: 'What did Jason achieve at CloudBridge?',
        options: ['He built a new Japanese branch.', 'He cut average ticket resolution time by 35%.', 'He redesigned the company website.', 'He hired three backend engineers.'],
        answer: 1,
        explanation: '第二篇第二段提到 reduced average ticket resolution time by 35 percent。'
      },
      {
        stem: 'When is Jason most likely to be interviewed if shortlisted?',
        options: ['January 21', 'January 25', 'Early February', 'Next autumn'],
        answer: 2,
        explanation: '第一篇最後一句說明 Interviews will be conducted in early February（二月初進行面試）。'
      }
    ]
  },
  {
    id: 'r08',
    title: '雙篇閱讀：研討會議程 + 參加者回饋信',
    badge: 'Double Passage · Schedule + Email',
    documents: [
      {
        type: 'SCHEDULE',
        title: '2027 FinTech Summit — Afternoon Breakout Tracks (January 20)',
        meta: {
          Venue: 'Grand Horizon Convention Center',
          CheckIn: 'Level 2 Foyer'
        },
        paragraphs: [
          '1:30 P.M. – 2:30 P.M. | Room 201: AI Fraud Detection in Digital Banking (Speaker: Elena Rossi)',
          '1:30 P.M. – 2:30 P.M. | Room 204: Cross-Border Payment Regulations (Speaker: David Lin)',
          '2:45 P.M. – 3:45 P.M. | Room 201: Designing Frictionless Mobile Wallets (Speaker: Priya Nair)',
          '4:00 P.M. – 5:00 P.M. | Main Hall: Closing Panel & Networking Mixer (Light refreshments served)'
        ]
      },
      {
        type: 'EMAIL',
        title: 'Subject: Thank You & Slide Deck Request — 2027 FinTech Summit',
        meta: {
          To: 'events@fintechsummit.example',
          From: 'Sophia Wu <sophia@metrobank.example>',
          Date: 'January 21'
        },
        paragraphs: [
          'Hello Summit Organizers,',
          'Thank you for hosting such a well-organized event yesterday! I especially enjoyed Ms. Nair’s session on mobile user experience—her case studies on reducing checkout drop-off gave our product team several practical ideas.',
          'Unfortunately, I had to attend the regulatory session at 1:30 P.M. and missed the simultaneous talk on AI fraud detection. Will video recordings or slide decks from Room 201 be shared with ticket holders?',
          'One small suggestion for next year: the Level 2 hallway became quite congested during the 15-minute break before the 2:45 P.M. talk, so adding a second coffee station near Room 204 would really help.',
          'Best regards, Sophia Wu'
        ]
      }
    ],
    questions: [
      {
        stem: 'Which speaker’s talk did Sophia attend at 1:30 P.M.?',
        options: ['Elena Rossi', 'David Lin', 'Priya Nair', 'The Closing Panel'],
        answer: 1,
        explanation: '跨篇比對：Sophia 說她在 1:30 參加了法規場次（regulatory session），對照議程 1:30 Room 204 Cross-Border Payment Regulations 的講者為 David Lin！'
      },
      {
        stem: 'In which room did Sophia hear Priya Nair speak?',
        options: ['Room 201', 'Room 204', 'Level 2 Foyer', 'Main Hall'],
        answer: 0,
        explanation: '跨篇比對：議程中 Priya Nair（2:45 P.M. Mobile Wallets）的場地是 Room 201。'
      },
      {
        stem: 'What does Sophia request in her email?',
        options: ['A partial ticket refund', 'Access to slides or recordings from Elena Rossi’s talk', 'David Lin’s personal phone number', 'An exhibition booth for MetroBank'],
        answer: 1,
        explanation: '第三段她詢問錯過的那場 Room 201 AI Fraud Detection（Elena Rossi 主講）是否會提供錄影或投影片（video recordings or slide decks）。'
      },
      {
        stem: 'What improvement does Sophia suggest for next year’s summit?',
        options: ['Longer afternoon breaks', 'A larger Main Hall', 'An additional coffee station near Room 204', 'Moving the summit to February'],
        answer: 2,
        explanation: '最後一段建議在 Room 204 附近增設第二個咖啡吧台（adding a second coffee station near Room 204）以舒緩休息時間走廊擁擠。'
      }
    ]
  }
);
