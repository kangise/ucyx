import { computed } from 'vue'
import { useLanguage } from './useLanguage'

export const CONTACT_EMAIL = 'services@ucyx.com'

const siteContent = {
  'zh-CN': {
    meta: {
      home: {
        title: 'UCYX | 中国品牌海外市场进入支持',
        description: 'UCYX 帮助中国品牌完成目标市场判断、进入方案设计、首轮执行与 ROI 复盘。'
      },
      services: {
        title: '服务路径 | UCYX',
        description: '从市场判断、进入设计、首轮执行到 ROI 复盘，了解 UCYX 的完整市场进入路径。'
      },
      company: {
        title: '公司 | UCYX',
        description: '了解 UCYX 如何组织市场判断、进入执行与结果复盘，以及项目中的责任边界。'
      },
      evidence: {
        title: '案例与工作证据 | UCYX',
        description: 'UCYX 使用可核验的起点、责任、交付物和结果记录市场进入项目。'
      },
      contact: {
        title: '联系 UCYX | 市场进入项目',
        description: '告诉 UCYX 你正在做出的市场进入决定，我们会先判断问题是否适合。'
      }
    },
    nav: {
      aria: '主导航',
      services: '服务路径',
      company: '公司',
      contact: '联系',
      language: '切换语言',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单'
    },
    common: {
      email: CONTACT_EMAIL,
      location: '中国大湾区',
      backToServices: '返回服务路径',
      discuss: '讨论这个项目'
    },
    home: {
      eyebrow: '中国品牌海外市场进入支持',
      title: '从判断市场，到跑通第一条进入路径。',
      intro: 'UCYX 帮助中国品牌完成目标市场判断、进入方案设计、首轮执行与 ROI 复盘，让每一步投入都有明确的继续、调整或停止依据。',
      primaryCta: '讨论你的目标市场',
      secondaryCta: '查看如何交付',
      pathEyebrow: '从问题开始',
      pathTitle: '四个决定，一条进入路径。',
      pathIntro: '客户不需要先理解我们的服务名称。先找到你正在做出的决定，再进入对应的工作阶段。',
      pathCta: '查看完整服务路径',
      deliverablesEyebrow: '交付',
      deliverablesTitle: '最终留下的是决策依据，不是服务清单。',
      deliverablesIntro: '每一阶段都对应一项可以被团队继续使用的成果。',
      deliverablePreviewLabel: '交付物结构示意，不代表客户结果',
      deliverables: [
        {
          label: '01',
          title: '市场进入判断',
          body: '明确目标市场、品类机会、关键假设，以及进入、暂缓或停止的依据。'
        },
        {
          label: '02',
          title: '首轮进入方案',
          body: '把产品、人群、价值主张、渠道和本地执行组织成一套可启动的计划。'
        },
        {
          label: '03',
          title: '下一步预算决策',
          body: '根据首轮执行结果和投入产出，决定扩大、调整或停止。'
        }
      ],
      contactTitle: '先从眼前的市场决定开始。',
      contactBody: '告诉我们目标市场、当前阶段和最难判断的问题。我们会先确认 UCYX 是否适合，再讨论范围。',
      contactCta: '联系 UCYX',
      contactNote: '通过邮箱直接联系。通常在一个工作日内首次回复。'
    },
    services: {
      eyebrow: '服务路径',
      title: '市场进入，是四个连续决策。',
      intro: 'UCYX 将现有能力放回客户的进入路径中。可以从一个阶段开始，也可以在每个决策门成立后继续推进。',
      decisionLabel: '关键决定',
      outputLabel: '核心交付',
      moduleLabel: '对应能力',
      stages: [
        {
          key: 'sense',
          number: '01',
          label: '判断',
          title: '先判断市场是否值得进入。',
          decision: '进入哪里，以及现在是否应该进入。',
          body: '比较候选市场、品类机会和概念方向，把早期不确定性转化为进入、暂缓或停止的依据。',
          output: '市场与概念判断，含优先级和 go / no-go 建议。',
          modules: [
            {
              name: 'NovoChoice',
              href: '/services/novochoice',
              officialHref: 'https://www.novochoice.com/',
              officialLabel: '官网'
            }
          ]
        },
        {
          key: 'design',
          number: '02',
          label: '设计',
          title: '把进入假设变成可验证的方案。',
          decision: '用什么产品、人群、主张和首次测试。',
          body: '将需求信号、产品方向、价值主张和首轮测试组织为明确的进入设计。',
          output: '进入方案、验证计划和首轮执行边界。',
          modules: [
            { name: 'GO', href: '/services/go' }
          ]
        },
        {
          key: 'enter',
          number: '03',
          label: '进入',
          title: '启动第一轮进入并搭起本地层。',
          decision: '在哪些渠道落地，以及由谁完成本地执行。',
          body: '围绕已确认的方案启动渠道、内容、人员与本地运营，不在进入阶段重新争论基础方向。',
          output: '首轮进入计划、渠道执行和本地运营安排。',
          modules: [
            { name: '新兴媒体渠道', href: '/services/emerging-media' },
            { name: '本地化', href: '/services/localization' }
          ]
        },
        {
          key: 'evaluate',
          number: '04',
          label: '复盘',
          title: '用结果决定下一笔预算。',
          decision: '扩大、调整还是停止。',
          body: '把渠道结果、销售表现和运营成本放在同一套判断中，形成可以解释的下一步预算建议。',
          output: '跨渠道 ROI 复盘与 scale / hold / cut 建议。',
          modules: [
            { name: 'MMM', href: '/services/mmm' }
          ]
        }
      ],
      startTitle: '从一个明确阶段开始。',
      startBody: '不需要一次购买所有能力。每次合作都应从当前决策开始，并在进入下一阶段前确认依据。',
      startCta: '讨论当前阶段',
      detail: {
        overview: '服务路径',
        stageLabel: '所属阶段',
        deliverablesTitle: '你会拿到什么',
        processTitle: '工作过程',
        fitTitle: '什么时候适合',
        noFitTitle: '什么时候不适合',
        faqTitle: '必要问题',
        relatedTitle: '相关服务',
        contactTitle: '从当前问题开始讨论',
        contactBody: '请在邮件中说明目标市场、当前阶段和最难判断的问题。',
        contactCta: '发送项目背景'
      },
      presentations: {
        novochoice: {
          stage: '判断与设计',
          title: '在投入预算前，验证市场与价值主张。',
          body: '对候选市场、产品概念、价值主张、价格与上市就绪度进行结构化验证。'
        },
        go: {
          stage: '设计与进入',
          title: '用真实需求信号设计第一轮进入。',
          body: '通过社区需求与共创过程验证产品方向，并把验证结果转化为首轮进入安排。'
        },
        emergingMedia: {
          stage: '进入',
          title: '在适合品类的新渠道启动首轮获客。',
          body: '选择与品类相符的新兴渠道，完成首轮投放、素材与本地化测试。'
        },
        localization: {
          stage: '进入',
          title: '建立首轮海外运营需要的本地层。',
          body: '围绕进入计划组织本地人员、用工、协作与运营责任，不提前堆叠固定成本。'
        },
        mmm: {
          stage: '复盘',
          title: '用跨渠道 ROI 决定下一笔预算。',
          body: '将渠道投入、销售结果和运营成本放进同一套模型，形成扩大、维持或停止的建议。'
        }
      }
    },
    company: {
      eyebrow: '公司',
      title: '把判断、执行和复盘组织在一起。',
      intro: 'UCYX 立足中国大湾区。我们从一个明确的市场进入决定出发，组织所需的方法、渠道与本地资源，并把责任写清楚。',
      contactCta: '联系 UCYX',
      modelEyebrow: '参与方式',
      modelTitle: '每一项能力都有清楚的责任关系。',
      model: [
        {
          label: 'UCYX 主导',
          title: '关键判断与项目路径',
          body: '定义决策问题、组织工作阶段，并在每个阶段给出继续、调整或停止的依据。'
        },
        {
          label: '联合交付',
          title: '渠道、技术与本地资源',
          body: '只有在服务当前进入路径时才引入，并在项目范围中明确实际提供方。'
        },
        {
          label: '客户负责',
          title: '业务事实与最终决策',
          body: '客户提供真实产品、成本、经营约束和内部负责人，并保留最终业务决定。'
        }
      ],
      rolesEyebrow: '项目责任',
      rolesTitle: '一次进入项目需要四类责任。',
      roles: [
        { label: '策略', body: '把出海目标转化为可判断的市场路径。' },
        { label: '进入执行', body: '把已确认的方案转化为渠道与市场动作。' },
        { label: '本地运营', body: '把计划转化为人员、合同和可运行的协作方式。' },
        { label: '衡量', body: '把执行结果转化为下一步预算依据。' }
      ],
      boundariesEyebrow: '边界',
      boundariesTitle: '明确不做什么。',
      boundariesIntro: '边界越清楚，客户越容易判断是否适合。',
      boundaries: [
        '不承接与市场进入决定无关的品牌视觉设计。',
        '不把成熟渠道的通用代投包装成市场进入服务。',
        '不运营海外仓储和实体履约。',
        '不在缺少明确决策问题时先行堆叠服务和预算。'
      ]
    },
    evidence: {
      eyebrow: '案例与工作证据',
      title: '证据必须让客户看清起点、责任、交付和结果。',
      intro: 'UCYX 不使用情境示例冒充客户结果。公开内容只采用经过授权并能够说明证据边界的项目。',
      standardsTitle: '一项可用的项目证据应回答四件事。',
      items: [
        { label: '01', title: '从哪里开始', body: '客户阶段、目标市场、原始约束和需要做出的决定。' },
        { label: '02', title: '谁负责什么', body: 'UCYX、客户与合作方的实际责任，不使用模糊的共同完成。' },
        { label: '03', title: '交付了什么', body: '可以被核验的判断、方案、执行记录或复盘成果。' },
        { label: '04', title: '结果说明什么', body: '观察窗口、业务变化、决策变化和不能直接归因的部分。' }
      ],
      primaryCta: '查看服务路径',
      secondaryCta: '讨论你的项目'
    },
    contact: {
      eyebrow: '联系',
      title: '先从眼前的市场决定开始。',
      intro: '不需要准备完整方案。请告诉我们目标市场、当前阶段和最难判断的问题，我们会先确认是否适合。',
      subject: 'UCYX 市场进入项目咨询',
      cta: '通过邮箱发送项目背景',
      emailLabel: '联系邮箱',
      responseLabel: '首次回复',
      response: '通常在一个工作日内',
      stepsTitle: '接下来会发生什么',
      steps: [
        { label: '01', title: '说明背景', body: '提供公司、产品、目标市场、当前阶段和关键问题。' },
        { label: '02', title: '判断是否适合', body: 'UCYX 会先判断问题是否属于我们的服务范围。' },
        { label: '03', title: '确认下一步', body: '适合时再确认参与者、所需资料、工作范围和交付方式。' }
      ],
      briefTitle: '一封有效的项目邮件只需要包含',
      brief: [
        '公司与产品',
        '目标市场',
        '当前所处阶段',
        '最需要做出的决定',
        '期望启动时间'
      ],
      privacy: '未经允许，我们不会公开项目内容。'
    },
    footer: {
      statement: '帮助中国品牌判断、验证并落地海外市场进入。',
      location: '中国大湾区',
      rights: '保留所有权利'
    }
  },
  'zh-TW': {
    meta: {
      home: {
        title: 'UCYX | 中國品牌海外市場進入支援',
        description: 'UCYX 協助中國品牌完成目標市場判斷、進入方案設計、首輪執行與 ROI 複盤。'
      },
      services: {
        title: '服務路徑 | UCYX',
        description: '從市場判斷、進入設計、首輪執行到 ROI 複盤，了解 UCYX 的完整市場進入路徑。'
      },
      company: {
        title: '公司 | UCYX',
        description: '了解 UCYX 如何組織市場判斷、進入執行與結果複盤，以及專案中的責任邊界。'
      },
      evidence: {
        title: '案例與工作證據 | UCYX',
        description: 'UCYX 使用可核驗的起點、責任、交付物和結果記錄市場進入專案。'
      },
      contact: {
        title: '聯絡 UCYX | 市場進入專案',
        description: '告訴 UCYX 你正在做出的市場進入決定，我們會先判斷問題是否適合。'
      }
    },
    nav: {
      aria: '主導覽',
      services: '服務路徑',
      company: '公司',
      contact: '聯絡',
      language: '切換語言',
      openMenu: '開啟選單',
      closeMenu: '關閉選單'
    },
    common: {
      email: CONTACT_EMAIL,
      location: '中國大灣區',
      backToServices: '返回服務路徑',
      discuss: '討論這個專案'
    },
    home: {
      eyebrow: '中國品牌海外市場進入支援',
      title: '從判斷市場，到跑通第一條進入路徑。',
      intro: 'UCYX 協助中國品牌完成目標市場判斷、進入方案設計、首輪執行與 ROI 複盤，讓每一步投入都有明確的繼續、調整或停止依據。',
      primaryCta: '討論你的目標市場',
      secondaryCta: '查看如何交付',
      pathEyebrow: '從問題開始',
      pathTitle: '四個決定，一條進入路徑。',
      pathIntro: '客戶不需要先理解我們的服務名稱。先找到你正在做出的決定，再進入對應的工作階段。',
      pathCta: '查看完整服務路徑',
      deliverablesEyebrow: '交付',
      deliverablesTitle: '最終留下的是決策依據，不是服務清單。',
      deliverablesIntro: '每一階段都對應一項可以被團隊繼續使用的成果。',
      deliverablePreviewLabel: '交付物結構示意，不代表客戶結果',
      deliverables: [
        { label: '01', title: '市場進入判斷', body: '明確目標市場、品類機會、關鍵假設，以及進入、暫緩或停止的依據。' },
        { label: '02', title: '首輪進入方案', body: '把產品、人群、價值主張、渠道和本地執行組織成一套可啟動的計畫。' },
        { label: '03', title: '下一步預算決策', body: '根據首輪執行結果和投入產出，決定擴大、調整或停止。' }
      ],
      contactTitle: '先從眼前的市場決定開始。',
      contactBody: '告訴我們目標市場、目前階段和最難判斷的問題。我們會先確認 UCYX 是否適合，再討論範圍。',
      contactCta: '聯絡 UCYX',
      contactNote: '透過電郵直接聯絡。通常在一個工作日內首次回覆。'
    },
    services: {
      eyebrow: '服務路徑',
      title: '市場進入，是四個連續決策。',
      intro: 'UCYX 將現有能力放回客戶的進入路徑中。可以從一個階段開始，也可以在每個決策門成立後繼續推進。',
      decisionLabel: '關鍵決定',
      outputLabel: '核心交付',
      moduleLabel: '對應能力',
      stages: [
        {
          key: 'sense', number: '01', label: '判斷', title: '先判斷市場是否值得進入。',
          decision: '進入哪裡，以及現在是否應該進入。',
          body: '比較候選市場、品類機會和概念方向，把早期不確定性轉化為進入、暫緩或停止的依據。',
          output: '市場與概念判斷，含優先級和 go / no-go 建議。',
          modules: [{ name: 'NovoChoice', href: '/services/novochoice', officialHref: 'https://www.novochoice.com/', officialLabel: '官網' }]
        },
        {
          key: 'design', number: '02', label: '設計', title: '把進入假設變成可驗證的方案。',
          decision: '用什麼產品、人群、主張和首次測試。',
          body: '將需求訊號、產品方向、價值主張和首輪測試組織為明確的進入設計。',
          output: '進入方案、驗證計畫和首輪執行邊界。',
          modules: [{ name: 'GO', href: '/services/go' }]
        },
        {
          key: 'enter', number: '03', label: '進入', title: '啟動第一輪進入並搭起本地層。',
          decision: '在哪些渠道落地，以及由誰完成本地執行。',
          body: '圍繞已確認的方案啟動渠道、內容、人員與本地營運，不在進入階段重新爭論基礎方向。',
          output: '首輪進入計畫、渠道執行和本地營運安排。',
          modules: [
            { name: '新興媒體渠道', href: '/services/emerging-media' },
            { name: '本地化', href: '/services/localization' }
          ]
        },
        {
          key: 'evaluate', number: '04', label: '複盤', title: '用結果決定下一筆預算。',
          decision: '擴大、調整還是停止。',
          body: '把渠道結果、銷售表現和營運成本放在同一套判斷中，形成可以解釋的下一步預算建議。',
          output: '跨渠道 ROI 複盤與 scale / hold / cut 建議。',
          modules: [{ name: 'MMM', href: '/services/mmm' }]
        }
      ],
      startTitle: '從一個明確階段開始。',
      startBody: '不需要一次購買所有能力。每次合作都應從目前決策開始，並在進入下一階段前確認依據。',
      startCta: '討論目前階段',
      detail: {
        overview: '服務路徑', stageLabel: '所屬階段', deliverablesTitle: '你會拿到什麼',
        processTitle: '工作過程', fitTitle: '什麼時候適合', noFitTitle: '什麼時候不適合',
        faqTitle: '必要問題', relatedTitle: '相關服務', contactTitle: '從目前問題開始討論',
        contactBody: '請在郵件中說明目標市場、目前階段和最難判斷的問題。', contactCta: '發送專案背景'
      },
      presentations: {
        novochoice: { stage: '判斷與設計', title: '在投入預算前，驗證市場與價值主張。', body: '對候選市場、產品概念、價值主張、價格與上市就緒度進行結構化驗證。' },
        go: { stage: '設計與進入', title: '用真實需求訊號設計第一輪進入。', body: '透過社群需求與共創過程驗證產品方向，並把驗證結果轉化為首輪進入安排。' },
        emergingMedia: { stage: '進入', title: '在適合品類的新渠道啟動首輪獲客。', body: '選擇與品類相符的新興渠道，完成首輪投放、素材與本地化測試。' },
        localization: { stage: '進入', title: '建立首輪海外營運需要的本地層。', body: '圍繞進入計畫組織本地人員、用工、協作與營運責任，不提前堆疊固定成本。' },
        mmm: { stage: '複盤', title: '用跨渠道 ROI 決定下一筆預算。', body: '將渠道投入、銷售結果和營運成本放進同一套模型，形成擴大、維持或停止的建議。' }
      }
    },
    company: {
      eyebrow: '公司',
      title: '把判斷、執行和複盤組織在一起。',
      intro: 'UCYX 立足中國大灣區。我們從一個明確的市場進入決定出發，組織所需的方法、渠道與本地資源，並把責任寫清楚。',
      contactCta: '聯絡 UCYX',
      modelEyebrow: '參與方式',
      modelTitle: '每一項能力都有清楚的責任關係。',
      model: [
        { label: 'UCYX 主導', title: '關鍵判斷與專案路徑', body: '定義決策問題、組織工作階段，並在每個階段給出繼續、調整或停止的依據。' },
        { label: '聯合交付', title: '渠道、技術與本地資源', body: '只有在服務目前進入路徑時才引入，並在專案範圍中明確實際提供方。' },
        { label: '客戶負責', title: '業務事實與最終決策', body: '客戶提供真實產品、成本、經營約束和內部負責人，並保留最終業務決定。' }
      ],
      rolesEyebrow: '專案責任',
      rolesTitle: '一次進入專案需要四類責任。',
      roles: [
        { label: '策略', body: '把出海目標轉化為可判斷的市場路徑。' },
        { label: '進入執行', body: '把已確認的方案轉化為渠道與市場動作。' },
        { label: '本地營運', body: '把計畫轉化為人員、合約和可運行的協作方式。' },
        { label: '衡量', body: '把執行結果轉化為下一步預算依據。' }
      ],
      boundariesEyebrow: '邊界',
      boundariesTitle: '明確不做什麼。',
      boundariesIntro: '邊界越清楚，客戶越容易判斷是否適合。',
      boundaries: [
        '不承接與市場進入決定無關的品牌視覺設計。',
        '不把成熟渠道的通用代投包裝成市場進入服務。',
        '不營運海外倉儲和實體履約。',
        '不在缺少明確決策問題時先行堆疊服務和預算。'
      ]
    },
    evidence: {
      eyebrow: '案例與工作證據',
      title: '證據必須讓客戶看清起點、責任、交付和結果。',
      intro: 'UCYX 不使用情境示例冒充客戶結果。公開內容只採用經過授權並能夠說明證據邊界的專案。',
      standardsTitle: '一項可用的專案證據應回答四件事。',
      items: [
        { label: '01', title: '從哪裡開始', body: '客戶階段、目標市場、原始約束和需要做出的決定。' },
        { label: '02', title: '誰負責什麼', body: 'UCYX、客戶與合作方的實際責任，不使用模糊的共同完成。' },
        { label: '03', title: '交付了什麼', body: '可以被核驗的判斷、方案、執行記錄或複盤成果。' },
        { label: '04', title: '結果說明什麼', body: '觀察窗口、業務變化、決策變化和不能直接歸因的部分。' }
      ],
      primaryCta: '查看服務路徑',
      secondaryCta: '討論你的專案'
    },
    contact: {
      eyebrow: '聯絡',
      title: '先從眼前的市場決定開始。',
      intro: '不需要準備完整方案。請告訴我們目標市場、目前階段和最難判斷的問題，我們會先確認是否適合。',
      subject: 'UCYX 市場進入專案諮詢',
      cta: '透過電郵發送專案背景',
      emailLabel: '聯絡電郵',
      responseLabel: '首次回覆',
      response: '通常在一個工作日內',
      stepsTitle: '接下來會發生什麼',
      steps: [
        { label: '01', title: '說明背景', body: '提供公司、產品、目標市場、目前階段和關鍵問題。' },
        { label: '02', title: '判斷是否適合', body: 'UCYX 會先判斷問題是否屬於我們的服務範圍。' },
        { label: '03', title: '確認下一步', body: '適合時再確認參與者、所需資料、工作範圍和交付方式。' }
      ],
      briefTitle: '一封有效的專案郵件只需要包含',
      brief: ['公司與產品', '目標市場', '目前所處階段', '最需要做出的決定', '期望啟動時間'],
      privacy: '未經允許，我們不會公開專案內容。'
    },
    footer: {
      statement: '協助中國品牌判斷、驗證並落地海外市場進入。',
      location: '中國大灣區',
      rights: '保留所有權利'
    }
  },
  en: {
    meta: {
      home: {
        title: 'UCYX | Market Entry Support for Chinese Brands',
        description: 'UCYX helps Chinese brands decide where to enter, design the first market move, coordinate delivery, and review ROI.'
      },
      services: {
        title: 'Market Entry Path | UCYX',
        description: 'See how UCYX connects market judgment, entry design, first execution, and ROI review into one path.'
      },
      company: {
        title: 'Company | UCYX',
        description: 'See how UCYX organizes market judgment, entry execution, measurement, and accountable delivery.'
      },
      evidence: {
        title: 'Case Evidence | UCYX',
        description: 'UCYX documents the starting point, responsibilities, deliverables, results, and evidence boundaries of market entry work.'
      },
      contact: {
        title: 'Contact UCYX | Market Entry',
        description: 'Tell UCYX which market entry decision you are facing. We will first confirm whether the problem fits.'
      }
    },
    nav: {
      aria: 'Primary navigation',
      services: 'Market entry path',
      company: 'Company',
      contact: 'Contact',
      language: 'Change language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    },
    common: {
      email: CONTACT_EMAIL,
      location: 'China Greater Bay Area',
      backToServices: 'Back to market entry path',
      discuss: 'Discuss this project'
    },
    home: {
      eyebrow: 'Market entry support for Chinese brands',
      title: 'From market decision to the first working entry path.',
      intro: 'UCYX helps Chinese brands choose a target market, design the entry, coordinate the first execution, and review ROI so each investment has a clear reason to continue, adjust, or stop.',
      primaryCta: 'Discuss your target market',
      secondaryCta: 'See how we deliver',
      pathEyebrow: 'Start with the decision',
      pathTitle: 'Four decisions. One market entry path.',
      pathIntro: 'Clients should not have to learn our service names first. Find the decision you are making, then enter the relevant stage.',
      pathCta: 'View the complete service path',
      deliverablesEyebrow: 'Deliverables',
      deliverablesTitle: 'The work leaves a decision trail, not a service list.',
      deliverablesIntro: 'Each stage produces something the client team can continue to use.',
      deliverablePreviewLabel: 'Deliverable structure illustration, not a client result',
      deliverables: [
        { label: '01', title: 'Market entry judgment', body: 'A clear view of priority markets, category opportunity, key assumptions, and the case to enter, wait, or stop.' },
        { label: '02', title: 'First entry plan', body: 'A launchable plan connecting product, audience, value proposition, channels, and local delivery.' },
        { label: '03', title: 'Next-budget decision', body: 'A decision to scale, adjust, or stop based on the first execution and its return.' }
      ],
      contactTitle: 'Start with the market decision in front of you.',
      contactBody: 'Tell us the target market, current stage, and hardest question. We will first confirm whether UCYX fits before discussing scope.',
      contactCta: 'Contact UCYX',
      contactNote: 'Contact us directly by email. Typical first reply within one working day.'
    },
    services: {
      eyebrow: 'Market entry path',
      title: 'Market entry is four connected decisions.',
      intro: 'UCYX places each capability inside the client journey. Start at one stage, then continue only when the next decision gate is supported.',
      decisionLabel: 'Decision',
      outputLabel: 'Core deliverable',
      moduleLabel: 'Capability',
      stages: [
        {
          key: 'sense', number: '01', label: 'Decide', title: 'Decide whether the market is worth entering.',
          decision: 'Where to enter, and whether now is the right time.',
          body: 'Compare candidate markets, category opportunity, and concept directions. Turn early uncertainty into a reason to enter, wait, or stop.',
          output: 'Market and concept read with priorities and a go / no-go recommendation.',
          modules: [{ name: 'NovoChoice', href: '/services/novochoice', officialHref: 'https://www.novochoice.com/', officialLabel: 'Official site' }]
        },
        {
          key: 'design', number: '02', label: 'Design', title: 'Turn the entry hypothesis into a testable plan.',
          decision: 'Which product, audience, proposition, and first test.',
          body: 'Organize demand signals, the product direction, value proposition, and first test into a clear entry design.',
          output: 'Entry design, validation plan, and boundaries for the first execution.',
          modules: [{ name: 'GO', href: '/services/go' }]
        },
        {
          key: 'enter', number: '03', label: 'Enter', title: 'Run the first entry and build the local layer.',
          decision: 'Which channels to use and who owns local delivery.',
          body: 'Launch channels, content, people, and local operations around the agreed plan instead of reopening the basic direction.',
          output: 'First-entry plan, channel execution, and local operating setup.',
          modules: [
            { name: 'Emerging Media', href: '/services/emerging-media' },
            { name: 'Localization', href: '/services/localization' }
          ]
        },
        {
          key: 'evaluate', number: '04', label: 'Review', title: 'Use results to decide the next budget.',
          decision: 'Scale, adjust, or stop.',
          body: 'Read channel results, sales performance, and operating cost together to produce an explainable next-budget recommendation.',
          output: 'Cross-channel ROI review with a scale / hold / cut recommendation.',
          modules: [{ name: 'MMM', href: '/services/mmm' }]
        }
      ],
      startTitle: 'Start from one clear stage.',
      startBody: 'You do not need to buy every capability. Each engagement starts with the current decision and moves forward only when the evidence supports it.',
      startCta: 'Discuss the current stage',
      detail: {
        overview: 'Market entry path', stageLabel: 'Stage', deliverablesTitle: 'What you receive',
        processTitle: 'How the work runs', fitTitle: 'When it fits', noFitTitle: 'When it does not fit',
        faqTitle: 'Essential questions', relatedTitle: 'Related services', contactTitle: 'Start from the current question',
        contactBody: 'In your email, include the target market, current stage, and hardest decision.', contactCta: 'Send project context'
      },
      presentations: {
        novochoice: { stage: 'Decide and Design', title: 'Validate the market and proposition before committing budget.', body: 'Test candidate markets, product concepts, value propositions, pricing, and launch readiness in a structured way.' },
        go: { stage: 'Design and Enter', title: 'Use real demand signals to design the first entry.', body: 'Use community demand and co-creation to validate the product direction and turn the signal into a first-entry plan.' },
        emergingMedia: { stage: 'Enter', title: 'Start first acquisition in channels that fit the category.', body: 'Select emerging channels that fit the category, then run the first media, creative, and localization tests.' },
        localization: { stage: 'Enter', title: 'Build the local layer required for the first entry.', body: 'Organize local people, employment, collaboration, and operating responsibility around the entry plan without premature fixed cost.' },
        mmm: { stage: 'Review', title: 'Use cross-channel ROI to decide the next budget.', body: 'Read channel spend, sales results, and operating cost in one model to recommend scale, hold, or cut.' }
      }
    },
    company: {
      eyebrow: 'Company',
      title: 'Market judgment, execution, and ROI review in one accountable path.',
      intro: 'UCYX is based in the China Greater Bay Area. We start from a specific market entry decision, organize the methods, channels, and local resources it requires, and make responsibility explicit.',
      contactCta: 'Contact UCYX',
      modelEyebrow: 'Operating model',
      modelTitle: 'Every capability has a clear responsibility model.',
      model: [
        { label: 'UCYX leads', title: 'The core decision and project path', body: 'Define the decision, organize the stages, and make the case to continue, adjust, or stop at each gate.' },
        { label: 'Joint delivery', title: 'Channels, technology, and local resources', body: 'Bring them in only when they serve the current path, with the actual provider named in the scope.' },
        { label: 'Client owns', title: 'Business facts and the final decision', body: 'Provide real product, cost, operating constraints, and an internal owner while retaining the final business decision.' }
      ],
      rolesEyebrow: 'Project ownership',
      rolesTitle: 'A market entry project needs four accountable roles.',
      roles: [
        { label: 'Strategy', body: 'Turn the overseas ambition into a market path the team can decide on.' },
        { label: 'Entry execution', body: 'Turn the agreed plan into channel and market actions.' },
        { label: 'Local operations', body: 'Turn the plan into people, contracts, and a working collaboration model.' },
        { label: 'Measurement', body: 'Turn execution results into the next-budget decision.' }
      ],
      boundariesEyebrow: 'Boundaries',
      boundariesTitle: 'What we do not do.',
      boundariesIntro: 'Clear boundaries make it easier to judge fit.',
      boundaries: [
        'Brand identity and visual design unrelated to a market entry decision.',
        'Commodity media buying on mature channels presented as market entry work.',
        'Overseas warehousing and physical fulfillment operations.',
        'Pre-funded service build-outs without a specific decision attached.'
      ]
    },
    evidence: {
      eyebrow: 'Cases and work evidence',
      title: 'Evidence should show the starting point, ownership, deliverables, and result.',
      intro: 'UCYX does not present scenarios as client outcomes. Public evidence is used only with authorization and a clear statement of its limits.',
      standardsTitle: 'Useful project evidence answers four questions.',
      items: [
        { label: '01', title: 'Where did it start?', body: 'The client stage, target market, original constraints, and decision in front of the team.' },
        { label: '02', title: 'Who owned what?', body: 'The actual responsibilities of UCYX, the client, and any delivery partner.' },
        { label: '03', title: 'What was delivered?', body: 'A verifiable judgment, plan, execution record, or review output.' },
        { label: '04', title: 'What does the result prove?', body: 'The observation window, business change, decision change, and limits of attribution.' }
      ],
      primaryCta: 'View the service path',
      secondaryCta: 'Discuss your project'
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Start with the market decision in front of you.',
      intro: 'You do not need a finished brief. Tell us the target market, current stage, and hardest question. We will first confirm whether the problem fits.',
      subject: 'UCYX market entry project',
      cta: 'Send project context by email',
      emailLabel: 'Email',
      responseLabel: 'First reply',
      response: 'Typically within one working day',
      stepsTitle: 'What happens next',
      steps: [
        { label: '01', title: 'Share the context', body: 'Include the company, product, target market, current stage, and key question.' },
        { label: '02', title: 'Confirm fit', body: 'UCYX first checks whether the question belongs within our service scope.' },
        { label: '03', title: 'Define the next step', body: 'If it fits, we confirm participants, inputs, scope, and the delivery model.' }
      ],
      briefTitle: 'A useful project email only needs',
      brief: ['Company and product', 'Target market', 'Current stage', 'The decision you need to make', 'Desired start timing'],
      privacy: 'We do not publish project information without permission.'
    },
    footer: {
      statement: 'Helping Chinese brands decide, validate, and deliver overseas market entry.',
      location: 'China Greater Bay Area',
      rights: 'All rights reserved'
    }
  }
}

export function useSiteContent() {
  const { currentLanguage } = useLanguage()
  const content = computed(() => siteContent[currentLanguage.value] || siteContent.en)

  return { content }
}
