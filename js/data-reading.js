window.TOEIC = window.TOEIC || {};

// ===== PART 7: Reading Comprehension (5 authentic business sets, 18 questions) =====
window.TOEIC.READING_PART7 = [
  {
    id: 'r01',
    title: '商業電郵：新產品展示會行程與職責分工',
    badge: 'Single Passage · Email',
    documents: [
      {
        type: 'EMAIL',
        title: 'Subject: Final Preparations for Taipei Eco-Expo Booth',
        meta: {
          To: 'Marketing & Sales Team',
          From: 'Marcus Ho, Marketing Director',
          Date: 'January 14',
          Attachment: 'Booth_Floorplan_v3.pdf'
        },
        paragraphs: [
          'Hi everyone,',
          'With the Taipei Eco-Expo opening next Friday, January 23, I want to share a few final updates regarding our exhibition booth (Hall 1, Booth C-18).',
          'Setup will begin on Thursday, January 22, at 1:00 P.M. Because the convention center strictly enforces loading-dock schedules, our display stands and product samples must arrive no later than 12:30 P.M. Kevin from Logistics has already confirmed the freight truck.',
          'Please note a change to our staffing plan: Mei-Ling will now cover the Friday morning shift instead of Daniel, who is flying back from Singapore that morning and will join us at 2:00 P.M. All team members working the booth should wear our navy polo shirts and bring plenty of business cards.',
          'Finally, we have printed 1,500 QR-code flyers linking to our wholesale price list rather than distributing bulky paper catalogs. Please test the QR code on your phones during Thursday’s setup to ensure the download page loads smoothly.',
          'Best regards, Marcus'
        ]
      }
    ],
    questions: [
      {
        stem: 'When does the Taipei Eco-Expo officially open?',
        options: ['January 14', 'January 22', 'January 23', 'January 31'],
        answer: 2,
        explanation: '第一段明確提到 With the Taipei Eco-Expo opening next Friday, January 23（1/22 是佈展日），故選 (C)。'
      },
      {
        stem: 'Why was the Friday morning shift reassigned?',
        options: [
          'Mei-Ling requested a morning schedule.',
          'Daniel will be returning from an overseas trip.',
          'Kevin needs assistance at the loading dock.',
          'Marcus is attending a keynote speech.'
        ],
        answer: 1,
        explanation: '第三段指出 Daniel is flying back from Singapore that morning and will join us at 2:00 P.M.，故選 (B)。'
      },
      {
        stem: 'What will the company distribute instead of paper catalogs?',
        options: [
          'USB flash drives with product videos',
          'Free product samples in tote bags',
          'Flyers with a QR code to a digital price list',
          'Printed discount coupons for local stores'
        ],
        answer: 2,
        explanation: '最後一段提到 printed 1,500 QR-code flyers linking to our wholesale price list rather than distributing bulky paper catalogs，故選 (C)。'
      }
    ]
  },
  {
    id: 'r02',
    title: '即時訊息群組：專案交付前夕的緊急溝通',
    badge: 'Text Message Chain · Chat',
    documents: [
      {
        type: 'CHAT',
        title: 'Project Horizon — Internal Slack Channel',
        messages: [
          { sender: 'Chloe (PM)', time: '10:12 AM', text: 'Morning team! Just a heads-up that Crestview Bank wants to preview the redesigned dashboard at 3:00 PM today instead of tomorrow.' },
          { sender: 'Kenji (Frontend)', time: '10:14 AM', text: 'Whoa, that’s tight. The analytics charts are ready, but the dark-mode color contrast on the billing page still needs tweaking.' },
          { sender: 'Sofia (UX Designer)', time: '10:15 AM', text: 'I already updated the dark-mode palette in Figma ten minutes ago! Let me drop the CSS variables right here so you don’t have to hunt for them.' },
          { sender: 'Kenji (Frontend)', time: '10:17 AM', text: 'You’re a lifesaver, Sofia! With those codes I can push the fix to staging by 1:30 PM.' },
          { sender: 'Chloe (PM)', time: '10:19 AM', text: 'Awesome. Once it’s on staging, I’ll run a quick walkthrough at 2:00 PM before sending the preview link to the client.' }
        ]
      }
    ],
    questions: [
      {
        stem: 'Why did Chloe message the team?',
        options: [
          'To postpone a client meeting until next week',
          'To announce that a client preview was moved earlier',
          'To assign Kenji to a new banking client',
          'To ask Sofia to redesign the analytics charts'
        ],
        answer: 1,
        explanation: 'Chloe 一開始說 Crestview Bank wants to preview the redesigned dashboard at 3:00 PM today instead of tomorrow，即預覽提前，故選 (B)。'
      },
      {
        stem: 'At 10:17 AM, what does Kenji most likely mean when he writes, "You’re a lifesaver"?',
        options: [
          'He appreciates Sofia saving him significant time.',
          'He thinks Sofia should lead the 3:00 PM demo.',
          'He wants Sofia to fix the staging server.',
          'He believes the client will approve the budget.'
        ],
        answer: 0,
        explanation: '多益 Part 7 必考「語意推論題」！Sofia 直接提供已改好的色票變數讓 Kenji 不必自己找，讓他能如期完成，因此這句話表達「非常感謝幫了大忙、省下時間」，選 (A)。'
      },
      {
        stem: 'What will Chloe do at 2:00 PM?',
        options: [
          'Meet with Crestview Bank executives',
          'Update the color palette in Figma',
          'Test the dashboard on the staging site',
          'Deploy the final release to all bank customers'
        ],
        answer: 2,
        explanation: '最後一則訊息 Chloe 說 Once it’s on staging, I’ll run a quick walkthrough at 2:00 PM（在測試站快速檢查走過一遍），故選 (C)。'
      }
    ]
  },
  {
    id: 'r03',
    title: '客戶政策公告：航空公司行李與會員權益更新',
    badge: 'Single Passage · Notice',
    documents: [
      {
        type: 'NOTICE',
        title: 'Pacific Sky Airlines — Updated Baggage & Loyalty Policy',
        meta: {
          Effective: 'February 1',
          AppliesTo: 'All International Routes'
        },
        paragraphs: [
          'To streamline boarding and reduce overhead-bin congestion, Pacific Sky Airlines is updating its cabin baggage allowance effective February 1. Economy Class passengers may bring one carry-on bag weighing up to 7 kilograms plus one small personal item that fits under the seat in front of them.',
          'Checked baggage allowances remain generous: Standard Economy fares include one checked bag up to 23 kilograms at no extra cost. Passengers who purchase extra checked luggage online at least 24 hours prior to departure receive a 30 percent discount compared with airport counter rates.',
          'Good news for Silver and Gold SkyMiles members: in addition to priority boarding and lounge access, members will now enjoy complimentary seat selection on all fare classes, including Saver Economy tickets. Previously, Saver Economy travelers paid $25 per segment to choose a seat in advance.'
        ]
      }
    ],
    questions: [
      {
        stem: 'What is the main reason for updating the cabin baggage policy?',
        options: [
          'To lower aircraft fuel prices',
          'To speed up boarding and reduce overhead-bin crowding',
          'To match domestic train regulations',
          'To encourage travelers to buy Saver Economy fares'
        ],
        answer: 1,
        explanation: '第一句明確寫到 To streamline boarding and reduce overhead-bin congestion，同義替換為 (B)。'
      },
      {
        stem: 'How can passengers get a 30 percent discount on extra checked bags?',
        options: [
          'By checking in at the airport counter three hours early',
          'By paying for the extra bags online at least 24 hours before flying',
          'By traveling with only one personal item',
          'By upgrading to Business Class at the gate'
        ],
        answer: 1,
        explanation: '第二段指出 purchase extra checked luggage online at least 24 hours prior to departure receive a 30 percent discount，故選 (B)。'
      },
      {
        stem: 'What new benefit is being added for Silver and Gold SkyMiles members?',
        options: [
          'Access to airport lounges',
          'Priority boarding',
          'Free advance seat selection on all fare classes',
          'Two additional 23-kilogram checked bags'
        ],
        answer: 2,
        explanation: '第三段強調 in addition to priority boarding and lounge access（這兩項本來就有）, members will now enjoy complimentary seat selection on all fare classes，故新福利是 (C)。'
      }
    ]
  },
  {
    id: 'r04',
    title: '雙篇閱讀：企業採購訂單 + 供應商致歉電郵',
    badge: 'Double Passage · Order & Email',
    documents: [
      {
        type: 'ORDER',
        title: 'Purchase Order #PO-5519 — BrightSpace Interiors',
        meta: {
          Vendor: 'Nordic Woodcraft Co.',
          OrderDate: 'January 5',
          RequestedDelivery: 'January 20',
          ShipTo: 'BrightSpace Showroom, 88 Songren Rd, Taipei'
        },
        paragraphs: [
          '• 12 x Oak Standing Desks (Model NW-104) — $450 each — Subtotal: $5,400',
          '• 20 x Birch Conference Chairs (Model NW-210) — $180 each — Subtotal: $3,600',
          '• 4 x Acoustic Meeting Pods (Model NW-880) — $1,200 each — Subtotal: $4,800',
          'Order Total: $13,800 (10% corporate repeat-buyer discount applied on final invoice). Special Note: Must arrive before our client showroom grand reopening on January 24.'
        ]
      },
      {
        type: 'EMAIL',
        title: 'Subject: Partial Shipment Update — PO #5519',
        meta: {
          To: 'Purchasing Dept, BrightSpace Interiors',
          From: 'Erik Lindholm, Nordic Woodcraft Co.',
          Date: 'January 13'
        },
        paragraphs: [
          'Dear Purchasing Team,',
          'Thank you for your continued business with Nordic Woodcraft. I am writing regarding Purchase Order #5519.',
          'Your twelve standing desks and twenty conference chairs have passed final quality inspection and will be delivered right on schedule on January 20. Unfortunately, our acoustic fabric supplier experienced a minor factory delay, which means the four Acoustic Meeting Pods will not be ready until January 28.',
          'Because we know your showroom reopens on January 24, we would be happy to lend you two floor-model pods from our Taichung depot free of charge until your brand-new units arrive. We will also cover all split-delivery freight fees. Please let me know by Thursday if you would like us to arrange the loaner units.',
          'Warm regards, Erik Lindholm'
        ]
      }
    ],
    questions: [
      {
        stem: 'Which items from Purchase Order #5519 will be delivered late?',
        options: [
          'Model NW-104 standing desks',
          'Model NW-210 conference chairs',
          'Model NW-880 acoustic meeting pods',
          'All items on the order'
        ],
        answer: 2,
        explanation: '跨篇比對：電郵指出 the four Acoustic Meeting Pods will not be ready until January 28，對應訂單上的 Model NW-880，故選 (C)。'
      },
      {
        stem: 'How much did BrightSpace originally order in chairs (before discount)?',
        options: ['$1,200', '$3,600', '$4,800', '$5,400'],
        answer: 1,
        explanation: '訂單載明 20 x Birch Conference Chairs — $180 each — Subtotal: $3,600，故選 (B)。'
      },
      {
        stem: 'What does Mr. Lindholm offer to help with the January 24 reopening?',
        options: [
          'A 25 percent refund on the entire order',
          'Two temporary loaner pods at no cost',
          'Free assembly service for the standing desks',
          'Upgrading the chairs to solid oak'
        ],
        answer: 1,
        explanation: '電郵指出 happy to lend you two floor-model pods from our Taichung depot free of charge until your brand-new units arrive，故選 (B)。'
      },
      {
        stem: 'What is indicated about shipping fees for the second delivery?',
        options: [
          'BrightSpace must pay a rush fee.',
          'Nordic Woodcraft will pay the extra freight cost.',
          'The pods must be picked up in Taichung.',
          'The shipping cost will be split evenly.'
        ],
        answer: 1,
        explanation: '電郵最後說明 We will also cover all split-delivery freight fees（供應商全額吸收分批運費），故選 (B)。'
      }
    ]
  }
];
