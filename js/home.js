/* ==========================================================================
   MaterialAnan · Homepage Interactive Logic (Material Design 3)
   Complete ZH/EN bilingual support across Hero, 4-Tab Showcase, 6-Dimension
   Live Report Deck, 8 Flagship Company Hubs, M3 Divider Specs Studio,
   Newsletter, Snackbar & Theme Sync.
   ========================================================================== */
(function () {
  function safeGet(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  function t(val, isEn) {
    if (val && typeof val === 'object' && ('zh' in val || 'en' in val)) {
      return isEn ? (val.en || val.zh) : (val.zh || val.en);
    }
    return val || '';
  }

  const SHOWCASE = {
    company: {
      badge: 'GOOGL',
      reportUrl: './reports/drv_google_09.html',
      libraryUrl: './google-executives.html?company=google',
      pillTitle: { zh: 'Alphabet & Google 全线 12 款核心产品商业中枢', en: 'Alphabet & Google 12 Flagship Products Hub' },
      pillSub: { zh: 'Search · YouTube · Ads · Cloud · Gemini · Waymo 一站式交互研报', en: 'Search · YouTube · Ads · Cloud · Gemini · Waymo Interactive Hub' },
      ctaLabel: { zh: '阅读研报 · GOOGL', en: 'Open Report · GOOGL' },
      profile: {
        av: 'GG',
        avBg: '#0b57d0',
        name: { zh: 'Google 12 大产品中枢', en: 'Google 12 Products Hub' },
        sub: 'Alphabet Inc. · GOOGL'
      },
      metrics: [
        { label: { zh: 'Q3 搜索营收', en: 'Q3 Search Revenue' }, val: { zh: '$63.35B (+12%)', en: '$63.35B (+12%)' } },
        { label: { zh: '传统搜索份额', en: 'Search Share' }, val: { zh: '91.05%', en: '91.05%' } },
        { label: { zh: 'AI Overviews', en: 'AI Overviews MAU' }, val: { zh: '2.5B+ 月活', en: '2.5B+ MAU' } }
      ],
      actionAdd: { zh: '打开 12 款产品中枢', en: 'Open 12 Products Hub' },
      actionLib: { zh: '查看谷歌全集 (10 篇)', en: 'All Google Reports (10)' },
      progress: {
        code: 'HUB',
        title: 'Google_12_Products_Hub.html',
        pctLabel: '12/12',
        pct: 86,
        sub: {
          zh: '年化 $2,534B 搜索现金牛 · 85.4% 交易意图垄断份额',
          en: '$253B+ annualized Search cash engine · 85.4% commercial query share'
        }
      },
      list: {
        title: { zh: 'Google 12 款核心产品矩阵', en: 'Google 12 Core Products Matrix' },
        sub: { zh: '涵盖搜索、视频、广告、云服务与端侧生态', en: 'Spanning Search, Video, Ads, Cloud & Device Ecosystem' },
        rows: [
          {
            av: 'SR', avBg: '#d3e3fd', avColor: '#041e49',
            name: { zh: 'Google Search & AI Mode', en: 'Google Search & AI Mode' },
            sub: { zh: '单季 $63.35B (+12.0%) · 91.05% 份额', en: '$63.35B/qtr (+12.0%) · 91.05% share' },
            role: { zh: '搜索中枢', en: 'Search Core' }
          },
          {
            av: 'YT', avBg: '#ffdad6', avColor: '#410002',
            name: { zh: 'YouTube 视频帝国', en: 'YouTube Video Empire' },
            sub: { zh: '年化 $60B+ · 客厅 CTV 绝对第一', en: '$60B+ run rate · #1 Living Room CTV' },
            role: { zh: '视频生态', en: 'Video' }
          },
          {
            av: 'GC', avBg: '#c4eed0', avColor: '#072711',
            name: { zh: 'Google Cloud & Gemini', en: 'Google Cloud & Gemini' },
            sub: { zh: '年化 $38.7B+ · 自研 TPU 成本壁垒', en: '$38.7B+ run rate · Custom TPU moat' },
            role: { zh: '算力云', en: 'AI Cloud' }
          }
        ]
      },
      summaryCard: {
        title: { zh: '搜索印钞机的自我革命', en: 'Reinvention of the Search Engine' },
        sub: { zh: 'Query Fan-Out × 实时购物图谱混合引擎', en: 'Query Fan-Out × Real-Time Shopping Graph Architecture' },
        path: 'reports/drv_google_09.html',
        tags: {
          zh: ['Search $253B', 'AIO 2.5B', 'YouTube', 'TPU 算力'],
          en: ['Search $253B', 'AIO 2.5B', 'YouTube', 'TPU Silicon']
        }
      }
    },
    executive: {
      badge: 'SPCX',
      reportUrl: './reports/drv_spcx_06.html',
      libraryUrl: './google-executives.html?company=spcx',
      pillTitle: { zh: 'SpaceX (SPCX) 20 大核心高管与董事会全景中枢', en: 'SpaceX 20 Senior Executives & Board Hub' },
      pillSub: { zh: 'Musk · Shotwell · Johnsen · Hughes · Edwards 等 20 位领袖深度解构', en: 'Deep dive into Musk, Shotwell, Johnsen & 20 core leaders' },
      ctaLabel: { zh: '阅读研报 · SPCX', en: 'Open Report · SPCX' },
      profile: {
        av: 'EM',
        avBg: '#263141',
        name: { zh: 'Elon Musk · SpaceX', en: 'Elon Musk · SpaceX' },
        sub: { zh: '20 大核心高管与董事会', en: '20 Senior Executives & Board' }
      },
      metrics: [
        { label: { zh: '三栖帝国估值', en: 'Implied Valuation' }, val: { zh: '$1.77T', en: '$1.77T' } },
        { label: { zh: '组织团队规模', en: 'Team Headcount' }, val: { zh: '2.26 万人', en: '22,600 Staff' } },
        { label: { zh: '高管档案覆盖', en: 'Executive Coverage' }, val: { zh: '20 位核心领袖', en: '20 Core Leaders' } }
      ],
      actionAdd: { zh: '打开 20 大高管中枢', en: 'Open 20 Execs Hub' },
      actionLib: { zh: '查看 SpaceX 全集 (6 篇)', en: 'All SpaceX Reports (6)' },
      progress: {
        code: 'EXEC',
        title: 'SpaceX_20_Executives_Hub.html',
        pctLabel: '20/20',
        pct: 92,
        sub: {
          zh: '从百万美元火箭赌注到「航天+连接+超级智能」三栖架构',
          en: 'From orbital launch bet to Space + Connectivity + AI triad'
        }
      },
      list: {
        title: { zh: 'SpaceX 核心高管与董事会图谱', en: 'SpaceX Executive & Board Power Map' },
        sub: { zh: '无中间官僚层级 · 第一性原理与高频执行梯队', en: 'Flat engineering org · First-principles execution bench' },
        rows: [
          {
            av: 'EM', avBg: '#d7e3f7', avColor: '#0c1d36',
            name: { zh: '埃隆·马斯克 (Elon Musk)', en: 'Elon Musk' },
            sub: { zh: 'CEO & 首席工程师 · 战略与资本统筹', en: 'CEO & Chief Engineer · Strategy & Capital' },
            role: { zh: '一号位', en: 'Founder' }
          },
          {
            av: 'GS', avBg: '#cee5ff', avColor: '#001d32',
            name: { zh: '格温·肖特韦尔 (Shotwell)', en: 'Gwynne Shotwell' },
            sub: { zh: '总裁 & COO · Falcon/Starlink 商业落地', en: 'President & COO · Falcon & Starlink ops' },
            role: { zh: '核心二号', en: 'COO' }
          },
          {
            av: 'BJ', avBg: '#ffdbd0', avColor: '#390c00',
            name: { zh: 'Bret Johnsen & 工程梯队', en: 'Bret Johnsen & Engineering Bench' },
            sub: { zh: 'CFO 与星舰/星链/龙飞船一线领袖', en: 'CFO & Starship / Starlink / Dragon leads' },
            role: { zh: '高管团队', en: 'Exec Team' }
          }
        ]
      },
      summaryCard: {
        title: { zh: '三栖帝国的权力枢纽', en: 'Command Hub of the Triad' },
        sub: { zh: '用高频现金牛反哺极限前沿的组织范式', en: 'Funding frontier engineering with repeatable cash engines' },
        path: 'reports/drv_spcx_06.html',
        tags: {
          zh: ['Elon Musk', 'Shotwell', '第一性原理', 'Starlink'],
          en: ['Elon Musk', 'Shotwell', 'First Principles', 'Starlink']
        }
      }
    },
    culture: {
      badge: 'BRK',
      reportUrl: './reports/drv_brk_02.html',
      libraryUrl: './google-executives.html?company=brk',
      pillTitle: { zh: '巴菲特 48 家投资公司全景深度研报中枢', en: 'Warren Buffett 48 Holdings Interactive Hub' },
      pillSub: { zh: '苹果 · 运通 · 谷歌 · 可口可乐 · 日本五大商社 · 喜诗糖果全覆盖', en: 'Apple, AmEx, Coca-Cola, Japanese Trading Houses & See\'s Candies' },
      ctaLabel: { zh: '阅读研报 · BRK', en: 'Open Report · BRK' },
      profile: {
        av: 'WB',
        avBg: '#146c2e',
        name: { zh: '巴菲特 48 家公司中枢', en: 'Buffett 48 Holdings Hub' },
        sub: 'Berkshire Hathaway · BRK'
      },
      metrics: [
        { label: { zh: '第一重仓苹果', en: 'Top Holding (AAPL)' }, val: { zh: '$75.9B (25%)', en: '$75.9B (25%)' } },
        { label: { zh: '苹果 FY25 营收', en: 'Apple FY25 Revenue' }, val: { zh: '$416.2B', en: '$416.2B' } },
        { label: { zh: '标的中枢覆盖', en: 'Companies Covered' }, val: { zh: '48 家经典企业', en: '48 Iconic Businesses' } }
      ],
      actionAdd: { zh: '打开 48 家公司中枢', en: 'Open 48 Companies Hub' },
      actionLib: { zh: '查看伯克希尔档案', en: 'Berkshire Archive' },
      progress: {
        code: '13F',
        title: 'Buffett_48_Companies_Hub.html',
        pctLabel: '48/48',
        pct: 95,
        sub: {
          zh: '护城河 × 资本配置双维审视 · 内置股东盈余复利推演器',
          en: 'Moat × Capital allocation ledger with owner-earnings simulator'
        }
      },
      list: {
        title: { zh: '巴菲特 48 家核心持仓公司矩阵', en: 'Buffett 48 Core Holdings Matrix' },
        sub: { zh: '跨越半个世纪的超级消费品、金融与能源复利版图', en: 'Five decades of consumer franchises, financials & energy compounders' },
        rows: [
          {
            av: 'AP', avBg: '#e0e3eb', avColor: '#1a1c20',
            name: { zh: '苹果公司 Apple (AAPL)', en: 'Apple Inc. (AAPL)' },
            sub: { zh: '$75.90B 持仓 · 史上最大单笔美元盈利', en: '$75.90B stake · Largest single dollar gain' },
            role: { zh: '第一重仓', en: '#1 Stake' }
          },
          {
            av: 'KO', avBg: '#ffdad6', avColor: '#410002',
            name: { zh: '可口可乐 & 美国运通', en: 'Coca-Cola & American Express' },
            sub: { zh: '超级消费心智垄断与永续特许经营权', en: 'Global mindshare & perpetual franchise moats' },
            role: { zh: '永续持有', en: 'Forever' }
          },
          {
            av: 'JP', avBg: '#c4eed0', avColor: '#072711',
            name: { zh: '日本五大商社 & 喜诗糖果', en: 'Japan Trading Houses & See\'s' },
            sub: { zh: '日元低息融资套利与极高 ROIC 典范', en: 'Low-rate yen funding & ultra-high ROIC' },
            role: { zh: '经典战役', en: 'Classic' }
          }
        ]
      },
      summaryCard: {
        title: { zh: '护城河 × 资本配置纪律', en: 'Moats × Capital Discipline' },
        sub: { zh: '时间如何长期奖励具备定价权的好生意', en: 'How time rewards durable pricing power and honest capital allocation' },
        path: 'reports/drv_brk_02.html',
        tags: {
          zh: ['BRK 48家', 'Apple $75.9B', '经济商誉', '回购复利'],
          en: ['48 Holdings', 'Apple $75.9B', 'Goodwill', 'Buybacks']
        }
      }
    },
    framework: {
      badge: 'JOBS',
      reportUrl: './reports/drv_apple_01.html',
      libraryUrl: './google-executives.html?company=jobs',
      pillTitle: { zh: '乔布斯经典语录 · 第一卷（人生哲学与产品审美）', en: 'Steve Jobs Archive · Vol. 1 (Design & Focus)' },
      pillSub: { zh: '16 条权威原话 · 创造哲学五阶沙盘 · 打造伟大产品 8 项自检清单', en: '16 primary quotes, 5-stage creation model & 8-point checklist' },
      ctaLabel: { zh: '阅读专论 · JOBS', en: 'Open Monograph · JOBS' },
      profile: {
        av: 'SJ',
        avBg: '#44474e',
        name: { zh: '史蒂夫·乔布斯 · 卷一', en: 'Steve Jobs · Vol. 01' },
        sub: 'Apple · NeXT · Pixar'
      },
      metrics: [
        { label: { zh: '本卷权威原话', en: 'Primary Quotes' }, val: { zh: '16 条典藏原话', en: '16 Verified Quotes' } },
        { label: { zh: '创造哲学沙盘', en: 'Creation Framework' }, val: { zh: '5 阶完整闭环', en: '5-Stage Loop' } },
        { label: { zh: '伟大产品自检', en: 'Product Checklist' }, val: { zh: '8 项核查清单', en: '8-Point Audit' } }
      ],
      actionAdd: { zh: '打开乔布斯语录卷一', en: 'Open Jobs Vol. 1' },
      actionLib: { zh: '查看乔布斯全部档案', en: 'All Jobs Archives' },
      progress: {
        code: 'VOL',
        title: 'Steve_Jobs_Quotes_Vol01.html',
        pctLabel: '16/16',
        pct: 100,
        sub: {
          zh: '设计是产品如何运作 · 专注是对一千个好点子说「不」',
          en: 'Design is how it works · Focus means saying no to a thousand good ideas'
        }
      },
      list: {
        title: { zh: '乔布斯创造哲学与核心研究模块', en: 'Steve Jobs Creation Philosophy Modules' },
        sub: { zh: '从内心热爱、审美洁癖到极简交付的底层产品心法', en: 'Craftsmanship, radical simplicity, and whole-widget product discipline' },
        rows: [
          {
            av: '01', avBg: '#e0e3eb', avColor: '#1a1c20',
            name: { zh: '设计是产品如何运作', en: 'Design Is How It Works' },
            sub: { zh: '产品审美与四层底层护城河深度对照', en: 'Product aesthetics mapped to 4-layer moats' },
            role: { zh: '产品哲学', en: 'Design' }
          },
          {
            av: '02', avBg: '#ffdbd0', avColor: '#390c00',
            name: { zh: '专注就是对好点子说「不」', en: 'Focus Means Saying No' },
            sub: { zh: '极简减法艺术与 8 项伟大产品自检清单', en: 'Art of subtraction & 8-point product audit' },
            role: { zh: '专注极简', en: 'Focus' }
          },
          {
            av: '03', avBg: '#d3e3fd', avColor: '#041e49',
            name: { zh: 'Stay Hungry, Stay Foolish', en: 'Stay Hungry, Stay Foolish' },
            sub: { zh: '16 条权威原话精粹与三大认知误区压测', en: '16 curated quotes & 3 cognitive stress tests' },
            role: { zh: '原话典藏', en: 'Archive' }
          }
        ]
      },
      summaryCard: {
        title: { zh: '伟大产品的底层法则', en: 'First Principles of Great Products' },
        sub: { zh: '唯有热爱与极简专注，才能成就伟大作品', en: 'Only deep craft and ruthless focus yield enduring products' },
        path: 'reports/drv_apple_01.html',
        tags: {
          zh: ['Steve Jobs', '产品设计', '专注减法', '16 条原话'],
          en: ['Steve Jobs', 'Product Design', 'Subtraction', '16 Quotes']
        }
      }
    }
  };

  const DECK_COMPANIES = {
    biz: {
      name: '商业模式', enName: 'Business Model', catUrl: './blocks.html?cat=biz',
      pages: [
        { short: '谷歌商业模式', enShort: 'Google Model', title: '谷歌 Alphabet 商业模式架构深度拆解', enTitle: 'Alphabet Business Model Architecture', desc: '搜索现金牛、自研 TPU 算力成本壁垒与云服务 AI 商业闭环全景拆解。', enDesc: 'Search cash cow, custom TPU cost moat, and full-stack AI cloud economics.', url: './reports/drv_google_03.html' },
        { short: '昂跑商业模式', enShort: 'On Holding Model', title: '昂跑 On Holding 商业模式架构深度拆解', enTitle: 'On Holding Business Model Breakdown', desc: '66.9% 行业顶尖毛利率背后的全价率纪律、批发准入与 DTC 直营双引擎。', enDesc: 'How full-price discipline and DTC mix lift gross margin to 66.9%.', url: './reports/drv_on_04.html' },
        { short: '谷歌十年战略', enShort: 'Google 2026–32', title: '谷歌未来十年（2026–2032）战略图谱', enTitle: 'Google 2026–2032 Strategic Roadmap', desc: '跨越算力基础设施周期，透视 Gemini、Waymo 与下一代增长曲线布局。', enDesc: 'Navigating AI capex cycles across Gemini, Cloud, and Waymo.', url: './reports/drv_google_04.html' }
      ]
    },
    prod: {
      name: '产品与服务', enName: 'Products & Services', catUrl: './blocks.html?cat=prod',
      pages: [
        { short: '谷歌 12 款产品', enShort: 'Google 12 Hub', title: 'Alphabet & Google 全线 12 款核心产品商业中枢', enTitle: 'Google 12 Core Products Commercial Hub', desc: 'Search、YouTube、Ads、Cloud、Gemini 等 12 大核心产品交互式深度研报中枢。', enDesc: 'Interactive 12-product commercial hub covering Search, YouTube, Cloud & Gemini.', url: './reports/drv_google_09.html' },
        { short: '昂跑 11 大爆款', enShort: 'On 11 SKUs', title: '昂跑 On Holding 11 大核心爆款产品深度研报', enTitle: 'On Holding 11 Blockbuster Products', desc: '从 Cloud 6 常青宇宙到 LightSpray 自动化喷织，完整拆解单品商业经济学。', enDesc: 'Cloud 6 evergreen universe to LightSpray racing unit economics.', url: './reports/On_11_Blockbuster_Products.html' },
        { short: '奥驰亚 10 大产品', enShort: 'Altria 10 Hub', title: '奥驰亚 Altria 10 大爆款产品矩阵深度商业中枢', enTitle: 'Altria 10-Product Commercial Hub', desc: 'Marlboro 强定价权现金牛底座与 on! / NJOY 无烟双轨转型全景拆解。', enDesc: 'Marlboro pricing power paired with on! and NJOY smoke-free portfolio.', url: './reports/drv_altria_01.html' }
      ]
    },
    exec: {
      name: '高管与董事', enName: 'Executives & Board', catUrl: './blocks.html?cat=exec',
      pages: [
        { short: '谷歌 20 大高管', enShort: 'Google 20 Execs', title: 'Alphabet & Google 20 大核心高管全景深度研报', enTitle: 'Google 20 Senior Executives Dossier', desc: '不设 COO 架构下的 20 位核心业务掌门人权力版图、薪酬激励与资本配置。', enDesc: 'Flat non-COO org chart, 20 core leaders, TSR incentives & AI capex.', url: './reports/Google_20_Senior_Executives.single.html' },
        { short: 'Costco 24 高管', enShort: 'Costco 24 Execs', title: 'Costco Wholesale 24 位核心高管团队全景中枢', enTitle: 'Costco 24 Core Executives Hub', desc: 'Vachris、Millerchip 领衔的内部晋升管理梯队与极低流失率治理密码。', enDesc: 'Vachris, Millerchip & 24 internal-promotion leaders powering Costco.', url: './reports/drv_cost_02.html' },
        { short: '昂跑 18 大高管', enShort: 'On 18 Execs', title: '昂跑 On Running 18 大核心高管与董事会全景中枢', enTitle: 'On Holding 18 Executives & Board Hub', desc: '创始人联席共治架构与全球鞋服零售执行梯队深度履历拆解。', enDesc: 'Co-founder governance and global retail leadership dossier.', url: './reports/drv_on_05.html' }
      ]
    },
    culture: {
      name: '企业文化', enName: 'Corporate Culture', catUrl: './blocks.html?cat=culture',
      pages: [
        { short: '奥驰亚企业文化', enShort: 'Altria Culture', title: '奥驰亚集团 Altria 企业文化与组织架构深度研报', enTitle: 'Altria Corporate Culture & Organization', desc: '5,900 人极简控股中台、人均创收 $3.41M 与连续 57 年加息组织纪律。', enDesc: '5,900-staff lean hub, $3.41M rev/employee & 57-year dividend streak.', url: './reports/Altria_Corporate_Culture_Analysis.html' },
        { short: '谷歌组织图谱', enShort: 'Google Culture', title: '谷歌企业文化与组织操作系统图谱', enTitle: 'Google Culture & Org Operating System', desc: '控股伞隔离、AI 大一统重组与实证人才科学背后的组织进化逻辑。', enDesc: 'Alphabet holding structure, unified AI org & empirical talent science.', url: './reports/drv_google_02.html' },
        { short: '昂跑组织文化', enShort: 'On Culture', title: '昂跑企业文化与组织操作系统图谱', enTitle: 'On Holding Culture & Operating System', desc: '椋鸟群智协同、全价北极星指标与创始人联席共治的文化底层。', enDesc: 'Murmuration culture, full-price north star & co-founder alignment.', url: './reports/drv_on_02.html' }
      ]
    },
    fin: {
      name: '财报分析', enName: 'Financial Analysis', catUrl: './blocks.html?cat=fin',
      pages: [
        { short: 'Costco 财报', enShort: 'Costco FY26', title: 'Costco 好市多 FY2026 $303.15B 12 大板块全景拆解', enTitle: 'Costco FY2026 $303.15B Financial Hub', desc: '92.9% 续费率会员费纯利结构、极简 SKU 库存周转与 12 大业务财报拆解。', enDesc: '$303.15B revenue, membership fee pure-profit engine & 12-segment model.', url: './reports/drv_cost_01.html' },
        { short: 'H&H 26Q3 持仓', enShort: 'H&H 2026Q3', title: '段永平 (H&H) 2026Q3 持仓全景深度研报', enTitle: 'Duan Yongping H&H 2026Q3 Portfolio', desc: '基于最新 13F 披露深度还原苹果、伯克希尔、谷歌等核心重仓股配置逻辑。', enDesc: 'Latest 13F breakdown of Apple, Berkshire, Google & core holdings.', url: './reports/drv_duan_34.html' },
        { short: '巴菲特财报洞察', enShort: 'Buffett Fin', title: '巴菲特 · 财报洞察、债务杠杆与商业周期', enTitle: 'Buffett Financial Insights & Cycles', desc: '自由现金流折现、浮存金杠杆纪律与安全边际估值核心框架精要。', enDesc: 'Owner earnings, float leverage discipline & margin of safety.', url: './reports/drv_buffett_10.html' }
      ]
    },
    investor: {
      name: '知名投资人', enName: 'Famous Investors', catUrl: './blocks.html?cat=investor',
      pages: [
        { short: '史蒂夫·乔布斯', enShort: 'Steve Jobs', title: '史蒂夫·乔布斯 (1955–2011) 深度商业研究报告', enTitle: 'Steve Jobs (1955–2011) Monograph', desc: 'Apple 2×2 救亡四宫格、2.2% 极简研发杠杆与全栈闭环商业逆转复盘。', enDesc: 'Apple 2×2 turnaround, 2.2% R&D leverage & whole-widget moat.', url: './reports/steve_jobs_1955_2011_15.html' },
        { short: '段永平第27卷', enShort: 'Duan Vol.27', title: '段永平经典语录 · 第 27 卷（清仓神华换泡泡与高球观）', enTitle: 'Duan Yongping Archive · Vol. 27', desc: '2026 理性换仓律、反透支加班企业文化与高尔夫概率思维深度实录。', enDesc: '2026 portfolio rotation, anti-overtime culture & probability odds.', url: './reports/duan_vol_27.html' },
        { short: '查理·芒格第11卷', enShort: 'Munger Vol.11', title: '查理·芒格经典语录 · 第十一卷（潮汐游泳与组织文化）', enTitle: 'Charlie Munger Archive · Vol. 11', desc: '多元思维模型、品牌定价权与长期主义组织文化的典藏复盘。', enDesc: 'Latticework of mental models, pricing power & enduring culture.', url: './reports/munger_vol_11.html' }
      ]
    }
  };

  const REPORT_URLS = {
    'google-20-executives': './reports/Google_20_Senior_Executives.single.html',
    'google-12-products': './reports/drv_google_09.html',
    'spcx-20-executives': './reports/drv_spcx_06.html',
    'brk-48-companies': './reports/drv_brk_02.html',
    'jobs-quotes-vol1': './reports/drv_apple_01.html',
    'costco-12-segments': './reports/drv_cost_01.html',
    'framework-fcf-compounding': './reports/drv_buffett_10.html'
  };

  const FEATURED_COMPANY_BLOCKS = [
    { id: 'google', zh: '谷歌 · Google', en: 'Google · Alphabet', ticker: 'GOOGL', kind: 'google' },
    { id: 'amzn', zh: '亚马逊 · Amazon', en: 'Amazon', ticker: 'AMZN', kind: 'amzn' },
    { id: 'brk', zh: '伯克希尔 · BRK', en: 'Berkshire Hathaway', ticker: 'BRK', kind: 'brk' },
    { id: 'spcx', zh: 'SpaceX', en: 'SpaceX', ticker: 'SPCX', kind: 'spcx' },
    { id: 'ant', zh: 'Anthropic', en: 'Anthropic', ticker: 'ANT', kind: 'ant' },
    { id: 'ko', zh: '可口可乐 · KO', en: 'Coca-Cola', ticker: 'KO', kind: 'ko' },
    { id: 'dis', zh: '迪士尼 · Disney', en: 'Disney', ticker: 'DIS', kind: 'dis' },
    { id: 'buffett', zh: '沃伦·巴菲特', en: 'Warren Buffett', ticker: 'WEB', kind: 'buffett' }
  ];

  const I18N = {
    zh: {
      pageTitle: '王安安数据中心 · Anan Research — Material Design 3 价值投资研究档案库',
      annText: '最新全景研报：Alphabet & Google 20 大核心高管深度解构',
      annCta: '立即阅读 →',
      heroTrust: '<strong>王安安数据中心</strong> · Material Design 3 价值投资研究档案库',
      heroLine2: '终将精准对齐',
      heroSubShort: '深度公司拆解、高管权力图谱、企业文化基因与自由现金流估值框架。全站采用 Material Design 3 色彩角色、表面层级与精准分割线体系构建。',
      heroCtaMain: '开始阅读研报库',
      heroCtaStudio: 'M3 主题与 Divider 规范',
      statReports: '交互式深度研报',
      statEntities: '公司与投资大师档案',
      statDims: '核心基本面研究维度',
      statM3: '双语与动态配色体系',
      ddCompanyT: '公司产品拆解', ddCompanyD: 'Google 12 款核心产品商业中枢',
      ddExecT: '高管全景图谱', ddExecD: 'SpaceX 20 位核心高管与董事会',
      ddCultureT: '企业文化与组织', ddCultureD: '巴菲特 48 家投资公司全景中枢',
      ddFrameT: '领袖专论与框架', ddFrameD: '乔布斯经典语录与产品哲学档案',
      coveragePill: '深度研究专题库',
      deckHeading: '多维度实时交互<br/>深度研究覆盖库',
      deckSub: '使用下方 Material 3 筛选标签切换六大研究维度，即时预览真实交互研报页面。',
      catBiz: '商业模式', catProd: '产品与服务', catExec: '高管与董事', catCulture: '企业文化', catFin: '财报分析', catInvestor: '知名投资人',
      prinPill: '公司与投资人档案',
      prinTitle: '深度追踪全球顶级企业与传奇投资人',
      prinSub: '覆盖 <strong>8 大核心旗舰专题页</strong>与全站 <strong>87 个公司/人物档案</strong>，直达高管图谱、企业文化、核心产品与商业模式全集。',
      cbBrowseAll: '浏览全部 87 个档案',
      custPill: 'Material Design 3 · Divider Specs & Studio',
      custTitle: 'M3 分割线规范、动态主题<br/>与季度备忘录订阅',
      custSub: '遵循 <strong>m3.material.io/components/divider/specs</strong> 规范，实时预览全宽 / 16dp 缩进 / 双向缩进分割线，并自由切换动态配色、阅读肤色与圆角层级。',
      skinAccentTitle: '动态配色 (Seed)', skinSurfaceTitle: '表面主题 (Surface)', radiusTitle: '形状尺度 (Shape)',
      skinLight: '纯白', skinPaper: '暖纸', skinDark: '暗夜',
      subTitle: '订阅季度研究备忘录', subDesc: '输入邮箱，新研报发布时第一时间同步送达。',
      emailLabel: '电子邮箱地址', subBtn: '免费订阅备忘录',
      subAlt: '想直接交流或查看作者信息？', copyEmailBtn: '复制主理人联系邮箱',
      readerClose: '← 返回首页'
    },
    en: {
      pageTitle: 'Anan Research · Material Design 3 Value Investing Archive',
      annText: 'New Deep-Dive Monograph: Alphabet & Google 20 Senior Executives Breakdown',
      annCta: 'Read now →',
      heroTrust: '<strong>Anan Research</strong> · Material Design 3 Value Investing Archive',
      heroLine2: 'perfectly aligned',
      heroSubShort: 'Company breakdowns, executive power maps, corporate culture, and FCF valuation — rebuilt from the ground up with Material Design 3 color roles, tonal surfaces, and Divider specs.',
      heroCtaMain: 'Explore Research Library',
      heroCtaStudio: 'M3 Studio & Divider Specs',
      statReports: 'Interactive Reports',
      statEntities: 'Companies & Masters',
      statDims: 'Research Dimensions',
      statM3: 'Bilingual & Dynamic Color',
      ddCompanyT: 'Product Breakdown', ddCompanyD: 'Google 12 flagship products hub',
      ddExecT: 'Executive Profiles', ddExecD: 'SpaceX 20 senior executives & board',
      ddCultureT: 'Culture & Holdings', ddCultureD: 'Buffett 48 investment companies hub',
      ddFrameT: 'Founders & Quotes', ddFrameD: 'Steve Jobs Vol.1 design & focus archive',
      coveragePill: 'Sector-specific Research',
      deckHeading: 'Multi-dimension live<br/>interactive research flows',
      deckSub: 'Use Material 3 Filter Chips below to switch across 6 dimensions and preview live HTML reports.',
      catBiz: 'Business Model', catProd: 'Products & Services', catExec: 'Executives & Board', catCulture: 'Corporate Culture', catFin: 'Financial Analysis', catInvestor: 'Famous Investors',
      prinPill: 'Company & Investor Archives',
      prinTitle: 'Flagship companies & legendary investors',
      prinSub: 'Explore <strong>8 flagship hubs</strong> across <strong>87 companies & investors</strong> covering leadership, culture, products & moats.',
      cbBrowseAll: 'Browse all 87 archives',
      custPill: 'Material Design 3 · Divider Specs & Studio',
      custTitle: 'M3 Divider Specs, Dynamic Color<br/>& Quarterly Memos',
      custSub: 'Implements <strong>m3.material.io/components/divider/specs</strong> live alongside interactive M3 Dynamic Color seeds, tonal surfaces, and shape scales.',
      skinAccentTitle: 'Dynamic Seed', skinSurfaceTitle: 'Surface Theme', radiusTitle: 'Shape Scale',
      skinLight: 'Light', skinPaper: 'Paper', skinDark: 'Dark',
      subTitle: 'Quarterly Research Memos', subDesc: 'Get notified whenever a new company or executive monograph is published.',
      emailLabel: 'Email Address', subBtn: 'Subscribe for Free',
      subAlt: 'Prefer direct contact or archive access?', copyEmailBtn: 'Copy Author Email',
      readerClose: '← Back to Home'
    }
  };

  const HERO_PHRASES = {
    zh: ['价格与价值', '公司与高管', '文化与护城河', '时间与复利'],
    en: ['Price & Value', 'Moat & Leaders', 'Culture & Cash', 'Time & Compounding']
  };

  const urlParams = new URLSearchParams(window.location.search || '');
  const state = {
    lang: urlParams.get('lang') || safeGet('anan_lang', 'zh'),
    theme: urlParams.get('theme') || safeGet('anan_theme', 'light'),
    accent: urlParams.get('accent') || safeGet('anan_accent', 'blue'),
    radius: urlParams.get('radius') || safeGet('anan_radius', 'medium'),
    activeTab: 'company',
    deckCompany: 'biz',
    deckPageIdx: 0,
    codeTab: 'divider'
  };

  function showSnackbar(msg) {
    const host = document.getElementById('snackbar-host');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'md-snackbar';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 180ms, transform 180ms';
      setTimeout(() => el.remove(), 200);
    }, 2800);
  }

  /* ── Rock-Steady Typewriter Hero (Zero Vertical Jump) ── */
  let heroTimer = null;
  function startTypewriter() {
    if (heroTimer) clearTimeout(heroTimer);
    const el = document.getElementById('hero-type-text');
    if (!el) return;
    const phrases = HERO_PHRASES[state.lang] || HERO_PHRASES.zh;
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = false;
    el.textContent = phrases[0];

    function tick() {
      const word = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = word.slice(0, cIdx) || '\u200B';
        if (cIdx >= word.length) {
          deleting = true;
          heroTimer = setTimeout(tick, 2200);
          return;
        }
        heroTimer = setTimeout(tick, 95);
      } else {
        cIdx--;
        el.textContent = word.slice(0, cIdx) || '\u200B';
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          heroTimer = setTimeout(tick, 320);
          return;
        }
        heroTimer = setTimeout(tick, 50);
      }
    }
    heroTimer = setTimeout(() => { deleting = true; tick(); }, 2200);
  }

  function syncCatalogStats() {
    const cat = window.ANAN_REPORTS_CATALOG;
    if (!cat) return;
    const repEl = document.getElementById('stat-reports-count');
    const entEl = document.getElementById('stat-entities-count');
    if (repEl && Array.isArray(cat.reports)) repEl.textContent = cat.reports.length;
    if (entEl && Array.isArray(cat.entities)) entEl.textContent = cat.entities.length;
  }

  /* ── Render Showcase Bento Stage (100% Bilingual ZH/EN) ── */
  function renderShowcase(tabKey) {
    state.activeTab = tabKey;
    const d = SHOWCASE[tabKey] || SHOWCASE.company;
    const isEn = state.lang === 'en';
    const dict = I18N[state.lang] || I18N.zh;

    document.querySelectorAll('.md-showcase-tab').forEach(btn => {
      const act = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    const tabMeta = {
      company: { t: dict.ddCompanyT, d: dict.ddCompanyD, b: 'GOOGL' },
      executive: { t: dict.ddExecT, d: dict.ddExecD, b: 'SPCX' },
      culture: { t: dict.ddCultureT, d: dict.ddCultureD, b: 'BRK' },
      framework: { t: dict.ddFrameT, d: dict.ddFrameD, b: 'JOBS' }
    }[tabKey];
    if (tabMeta) {
      const smcT = document.getElementById('smc-title');
      const smcB = document.getElementById('smc-badge');
      const smcD = document.getElementById('smc-desc');
      if (smcT) smcT.textContent = tabMeta.t;
      if (smcB) smcB.textContent = tabMeta.b;
      if (smcD) smcD.textContent = tabMeta.d;
    }

    const tags = isEn ? d.summaryCard.tags.en : d.summaryCard.tags.zh;
    const mount = document.getElementById('showcase-stage-mount');
    if (mount) {
      mount.innerHTML = `
        <div class="md-showcase-grid">
          <div class="md-bento-card">
            <div class="md-bento-profile">
              <span class="md-bento-avatar" style="background:${d.profile.avBg};">${d.profile.av}</span>
              <div style="min-width:0;flex:1;">
                <div class="md-title-medium">${t(d.profile.name, isEn)}</div>
                <div class="md-body-small font-mono">${t(d.profile.sub, isEn)}</div>
              </div>
              <span class="md-badge md-badge-primary font-mono">${d.badge}</span>
            </div>

            <hr class="md-divider md-divider--full" />

            <div class="md-bento-metric-list">
              ${d.metrics.map(m => `
                <div class="md-bento-metric-row">
                  <span class="md-body-small">${t(m.label, isEn)}</span>
                  <span class="md-label-large font-mono tabular-nums" style="color:var(--md-sys-color-on-surface);">${t(m.val, isEn)}</span>
                </div>`).join('')}
            </div>

            <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;">
              <a href="${d.reportUrl}" class="md-btn md-btn-filled md-btn-sm" style="width:100%;">${t(d.actionAdd, isEn)}</a>
              <a href="${d.libraryUrl}" class="md-btn md-btn-tonal md-btn-sm" style="width:100%;">${t(d.actionLib, isEn)}</a>
            </div>
          </div>

          <div class="md-bento-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <span class="md-title-medium">${t(d.list.title, isEn)}</span>
                <span class="md-badge md-badge-secondary font-mono">${d.progress.pctLabel}</span>
              </div>
              <p class="md-body-small" style="margin-bottom:10px;">${t(d.progress.sub, isEn)}</p>
              <div class="md-linear-progress" aria-label="Coverage progress">
                <div class="md-linear-progress-bar" style="width:${d.progress.pct}%;"></div>
              </div>
            </div>

            <div class="md-divider-subheader-block" style="margin-bottom:0;">
              <hr class="md-divider md-divider--full" />
              <span class="md-divider-subheader" style="padding-left:0;">${t(d.list.sub, isEn)}</span>
            </div>

            <div class="md-bento-list">
              ${d.list.rows.map(r => `
                <div class="md-bento-list-row">
                  <span class="md-row-avatar" style="background:${r.avBg};color:${r.avColor};">${r.av}</span>
                  <div style="min-width:0;flex:1;">
                    <div class="md-title-small">${t(r.name, isEn)}</div>
                    <div class="md-body-small">${t(r.sub, isEn)}</div>
                  </div>
                  <span class="md-badge md-badge-surface">${t(r.role, isEn)}</span>
                </div>`).join('')}
            </div>
          </div>

          <div class="md-bento-card">
            <span class="md-badge md-badge-tertiary font-mono" style="align-self:flex-start;">${d.progress.code} · M3</span>
            <div>
              <div class="md-title-large" style="margin-bottom:6px;">${t(d.summaryCard.title, isEn)}</div>
              <p class="md-body-medium">${t(d.summaryCard.sub, isEn)}</p>
            </div>

            <hr class="md-divider md-divider--middle-inset" />

            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${tags.map(tag => `<span class="md-badge md-badge-secondary">${tag}</span>`).join('')}
            </div>

            <div style="margin-top:auto;padding:12px 14px;border-radius:12px;background:var(--md-sys-color-surface-container-low);border:1px solid var(--md-sys-color-outline-variant);">
              <div class="md-label-small" style="color:var(--md-sys-color-on-surface-variant);margin-bottom:4px;">${isEn ? 'Direct HTML Path' : '交互研报直达路径'}</div>
              <div class="font-mono" style="font-size:0.76rem;color:var(--md-sys-color-primary);word-break:break-all;">${d.summaryCard.path}</div>
            </div>
          </div>
        </div>`;
    }

    const pt = document.getElementById('pill-title');
    const ps = document.getElementById('pill-sub');
    const pc = document.getElementById('pill-cta-label');
    const pl = document.getElementById('pill-lib-btn');
    const pb = document.getElementById('pill-cta-btn');
    if (pt) pt.textContent = t(d.pillTitle, isEn);
    if (ps) ps.textContent = t(d.pillSub, isEn);
    if (pc) pc.textContent = t(d.ctaLabel, isEn);
    if (pl) {
      pl.href = d.libraryUrl;
      pl.textContent = t(d.actionLib, isEn);
    }
    if (pb) pb.onclick = () => { window.location.href = d.reportUrl; };
  }

  function fitDeckIframeScale() {
    const vp = document.getElementById('deck-live-viewport');
    const iframe = document.getElementById('deck-live-iframe');
    if (!vp || !iframe) return;
    const w = vp.clientWidth || 960;
    const scale = Math.min(1, w / 1280);
    iframe.style.transform = `scale(${scale})`;
    iframe.style.height = `${Math.ceil((vp.clientHeight || 540) / scale)}px`;
  }

  function renderStackedDeck() {
    const comp = DECK_COMPANIES[state.deckCompany] || DECK_COMPANIES.biz;
    const isEn = state.lang === 'en';
    const pages = comp.pages;
    const idx = state.deckPageIdx % pages.length;
    const page = pages[idx];

    document.querySelectorAll('[data-deck-company]').forEach(btn => {
      const act = btn.dataset.deckCompany === state.deckCompany;
      btn.classList.toggle('is-selected', act);
      btn.setAttribute('aria-selected', String(act));
    });

    const mount = document.getElementById('stacked-deck-mount');
    if (!mount) return;

    const previewUrl = `${page.url}?preview=1&theme=${encodeURIComponent(state.theme)}&accent=${encodeURIComponent(state.accent)}&lang=${encodeURIComponent(state.lang)}`;

    mount.innerHTML = `
      <div class="md-deck-window">
        <div class="md-deck-toolbar">
          <div class="md-segmented" role="tablist">
            ${pages.map((p, i) => `
              <button type="button" class="md-segmented-btn${i === idx ? ' is-active' : ''}" data-deck-page="${i}" role="tab" aria-selected="${i === idx}">
                ${i === idx ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                <span>${isEn ? p.enShort : p.short}</span>
              </button>`).join('')}
          </div>
          <a href="${comp.catUrl}" class="md-btn md-btn-text md-btn-sm">
            <span>${isEn ? `All ${comp.enName} Reports →` : `查看全部「${comp.name}」研报 →`}</span>
          </a>
        </div>

        <div class="md-deck-viewport" id="deck-live-viewport">
          <div class="md-deck-loader" id="deck-loader">
            <span>${isEn ? 'Loading interactive report preview…' : '正在加载交互式研报实时预览…'}</span>
          </div>
          <iframe class="md-deck-iframe" id="deck-live-iframe" src="${previewUrl}" title="${isEn ? page.enTitle : page.title}" loading="lazy"></iframe>
        </div>

        <div class="md-deck-foot">
          <div style="min-width:0;flex:1;">
            <div class="md-title-medium">${isEn ? page.enTitle : page.title}</div>
            <div class="md-body-small" style="margin-top:2px;">${isEn ? page.enDesc : page.desc}</div>
          </div>
          <a href="${page.url}" class="md-btn md-btn-filled md-btn-sm">
            <span>${isEn ? 'Open Full Report' : '打开完整研报'}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </a>
        </div>
      </div>`;

    const iframe = document.getElementById('deck-live-iframe');
    const loader = document.getElementById('deck-loader');
    fitDeckIframeScale();
    if (iframe) {
      iframe.addEventListener('load', () => {
        if (loader) loader.classList.add('is-hidden');
        try {
          iframe.contentWindow.postMessage({
            type: 'anan-sync',
            theme: state.theme,
            accent: state.accent,
            radius: state.radius,
            lang: state.lang
          }, '*');
        } catch (e) {}
      }, { once: true });
    }
  }

  function buildCompanyVisual(kind) {
    const map = {
      google: '<svg viewBox="0 0 48 48" width="46" height="46"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.01 24.01 0 0 0 0 21.56l7.98-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
      amzn: '<svg viewBox="0 0 64 48" width="60" height="44"><text x="32" y="29" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="700" font-size="22" fill="currentColor">amazon</text><path d="M12 36 Q32 45 52 35" fill="none" stroke="#ff9900" stroke-width="3" stroke-linecap="round"/><path d="M48 33 L53 35 L50 40" fill="none" stroke="#ff9900" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      brk: '<span style="width:52px;height:52px;border-radius:16px;background:#1e3a5f;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:1.35rem;font-weight:700;letter-spacing:0.04em;">BRK</span>',
      spcx: '<span style="font-family:Plus Jakarta Sans,sans-serif;font-weight:700;font-size:1.25rem;letter-spacing:0.14em;color:var(--md-sys-color-on-surface);">SPACE<span style="color:var(--md-sys-color-primary);">X</span></span>',
      ant: '<span style="width:52px;height:52px;border-radius:16px;background:#d97757;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-family:Plus Jakarta Sans,sans-serif;font-size:1.4rem;font-weight:700;">A\\</span>',
      ko: '<span style="width:52px;height:52px;border-radius:50%;background:#e41c24;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-style:italic;font-size:1.2rem;font-weight:700;">Cola</span>',
      dis: '<span style="width:52px;height:52px;border-radius:16px;background:#0a2463;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-style:italic;font-size:1.15rem;font-weight:700;">DIS</span>',
      buffett: '<span style="width:52px;height:52px;border-radius:50%;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:inline-flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:1.2rem;font-weight:700;">WB</span>'
    };
    return map[kind] || '';
  }

  function renderCompanyBlocks() {
    const grid = document.getElementById('company-blocks-grid');
    if (!grid) return;
    const isEn = state.lang === 'en';
    const cat = window.ANAN_REPORTS_CATALOG;
    const reports = (cat && cat.reports) || [];

    grid.innerHTML = FEATURED_COMPANY_BLOCKS.map(item => {
      const cnt = reports.filter(r => r.entity === item.id).length || 1;
      const title = isEn ? item.en : item.zh;
      const cntLabel = isEn ? `${cnt} ${cnt === 1 ? 'Report' : 'Reports'}` : `${cnt} 份研报`;
      return `
        <a class="md-company-card" href="./google-executives.html?company=${encodeURIComponent(item.id)}">
          <div class="md-company-visual">${buildCompanyVisual(item.kind)}</div>
          <hr class="md-divider md-divider--middle-inset" />
          <div class="md-company-card-body">
            <div>
              <div class="md-company-title">${title}</div>
              <div class="md-company-ticker">${item.ticker}</div>
            </div>
            <span class="md-badge md-badge-secondary font-mono">${cntLabel}</span>
          </div>
        </a>`;
    }).join('');
  }

  function renderLiveStudio() {
    const pane = document.getElementById('live-code-pane');
    if (!pane) return;
    const isEn = state.lang === 'en';

    document.querySelectorAll('[data-code-tab]').forEach(btn => {
      const act = btn.dataset.codeTab === state.codeTab;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    if (state.codeTab === 'divider') {
      pane.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
          <span class="md-title-small">${isEn ? 'Live M3 Divider Specimens' : 'Material Design 3 Divider 实时规范标本'}</span>
          <a href="https://m3.material.io/components/divider/specs" target="_blank" rel="noopener" class="md-label-small" style="color:var(--md-sys-color-primary);">m3.material.io/components/divider/specs ↗</a>
        </div>

        <div class="md-spec-demo-box">
          <div class="md-spec-demo-row">
            <span>${isEn ? 'Full-width divider (100%)' : '全宽分割线 · Full-width'}</span>
            <span class="font-mono md-body-small">100% · 1dp</span>
          </div>
          <hr class="md-divider md-divider--full" />

          <div class="md-spec-demo-row">
            <span>${isEn ? 'Inset divider (16dp left / 0dp right)' : '单侧缩进分割线 · Inset'}</span>
            <span class="font-mono md-body-small">L:16dp / R:0dp</span>
          </div>
          <hr class="md-divider md-divider--inset" />

          <div class="md-spec-demo-row">
            <span>${isEn ? 'Middle-inset divider (16dp / 16dp)' : '双向缩进分割线 · Middle-inset'}</span>
            <span class="font-mono md-body-small">L:16dp / R:16dp</span>
          </div>
          <hr class="md-divider md-divider--middle-inset" />

          <div class="md-divider-subheader-block" style="margin-top:8px;margin-bottom:4px;">
            <span class="md-divider-subheader">${isEn ? 'Subheader supporting text (4dp gap · 8dp bottom)' : '子标题辅助文本（间距 4dp · 底部外边距 8dp）'}</span>
          </div>
        </div>

        <table class="md-spec-table">
          <thead>
            <tr>
              <th>${isEn ? 'M3 Divider Attribute' : 'M3 分割线规范属性'}</th>
              <th>${isEn ? 'Token / Value' : '规范值 / 角色'}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Color Role</td><td class="font-mono">outline-variant</td></tr>
            <tr><td>Thickness</td><td class="font-mono">1dp (1px)</td></tr>
            <tr><td>Divider full-width</td><td class="font-mono">100%</td></tr>
            <tr><td>Divider inset left / right margin</td><td class="font-mono">16dp / 0dp</td></tr>
            <tr><td>Divider middle-inset left / right</td><td class="font-mono">16dp / 16dp</td></tr>
            <tr><td>Space between divider &amp; supporting-text</td><td class="font-mono">4dp</td></tr>
            <tr><td>Divider right / bottom margin</td><td class="font-mono">8dp / 8dp</td></tr>
          </tbody>
        </table>`;
      return;
    }

    const cs = window.getComputedStyle(document.documentElement);
    const prim = cs.getPropertyValue('--md-sys-color-primary').trim() || '#0b57d0';
    const surf = cs.getPropertyValue('--md-sys-color-surface').trim() || '#f8f9fc';
    const outv = cs.getPropertyValue('--md-sys-color-outline-variant').trim() || '#c4c6d0';
    const cardRad = cs.getPropertyValue('--md-shape-card').trim() || '16px';

    if (state.codeTab === 'globals') {
      pane.innerHTML = `<pre class="md-code-pre">/* Active Material Design 3 System Tokens */
:root[data-theme="${state.theme}"][data-accent="${state.accent}"][data-radius="${state.radius}"] {
  /* Color Roles */
  --md-sys-color-primary: ${prim};
  --md-sys-color-surface: ${surf};
  --md-sys-color-outline-variant: ${outv};

  /* M3 Divider Component Tokens */
  --md-comp-divider-color: var(--md-sys-color-outline-variant);
  --md-comp-divider-thickness: 1px;
  --md-comp-divider-inset-left: 16px;
  --md-comp-divider-middle-inset-left: 16px;
  --md-comp-divider-middle-inset-right: 16px;
  --md-comp-divider-subheader-gap: 4px;

  /* M3 Shape Scale */
  --md-shape-card: ${cardRad};
}</pre>`;
      return;
    }

    pane.innerHTML = `<pre class="md-code-pre">&lt;!-- Material Design 3 Divider &amp; Card Markup --&gt;
&lt;article class="md-card md-card-outlined"&gt;
  &lt;div class="md-list-item"&gt;Google 12 Core Products Hub&lt;/div&gt;
  &lt;hr class="md-divider md-divider--inset" /&gt;
  &lt;div class="md-list-item"&gt;Alphabet 20 Senior Executives&lt;/div&gt;
  &lt;hr class="md-divider md-divider--middle-inset" /&gt;
  &lt;div class="md-divider-subheader-block"&gt;
    &lt;span class="md-divider-subheader"&gt;Quarterly Memo&lt;/span&gt;
    &lt;button class="md-btn md-btn-filled"&gt;Subscribe&lt;/button&gt;
  &lt;/div&gt;
&lt;/article&gt;</pre>`;
  }

  function applyAppearance() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-accent', state.accent);
    document.documentElement.setAttribute('data-radius', state.radius);
    safeSet('anan_theme', state.theme);
    safeSet('anan_accent', state.accent);
    safeSet('anan_radius', state.radius);

    document.querySelectorAll('[data-set-theme]').forEach(b => b.classList.toggle('is-active', b.dataset.setTheme === state.theme));
    document.querySelectorAll('[data-set-accent]').forEach(b => b.classList.toggle('is-active', b.dataset.setAccent === state.accent));
    document.querySelectorAll('[data-set-radius]').forEach(b => b.classList.toggle('is-active', b.dataset.setRadius === state.radius));

    renderLiveStudio();
    const iframe = document.getElementById('deck-live-iframe');
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage({
          type: 'anan-sync',
          theme: state.theme,
          accent: state.accent,
          radius: state.radius,
          lang: state.lang
        }, '*');
      } catch (e) {}
    }
  }

  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.zh;
    document.documentElement.setAttribute('lang', state.lang === 'en' ? 'en' : 'zh-CN');
    document.documentElement.setAttribute('data-lang', state.lang);
    safeSet('anan_lang', state.lang);
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    const rc = document.getElementById('btn-reader-close');
    if (rc) rc.textContent = dict.readerClose;

    startTypewriter();
    renderShowcase(state.activeTab);
    renderStackedDeck();
    renderCompanyBlocks();
    renderLiveStudio();
  }

  document.addEventListener('click', e => {
    const openTrigger = e.target.closest('[data-open]');
    if (openTrigger) {
      const url = REPORT_URLS[openTrigger.dataset.open];
      if (url) window.location.href = url;
      return;
    }

    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      renderShowcase(tabBtn.dataset.tab);
      return;
    }

    const deckComp = e.target.closest('[data-deck-company]');
    if (deckComp) {
      state.deckCompany = deckComp.dataset.deckCompany;
      state.deckPageIdx = 0;
      renderStackedDeck();
      return;
    }

    const deckPage = e.target.closest('[data-deck-page]');
    if (deckPage) {
      state.deckPageIdx = parseInt(deckPage.dataset.deckPage, 10) || 0;
      renderStackedDeck();
      return;
    }

    const codeTab = e.target.closest('[data-code-tab]');
    if (codeTab) {
      state.codeTab = codeTab.dataset.codeTab;
      renderLiveStudio();
      return;
    }

    const accentBtn = e.target.closest('[data-set-accent]');
    if (accentBtn) {
      state.accent = accentBtn.dataset.setAccent;
      applyAppearance();
      return;
    }

    const themeBtn = e.target.closest('[data-set-theme]');
    if (themeBtn) {
      state.theme = themeBtn.dataset.setTheme;
      applyAppearance();
      return;
    }

    const radiusBtn = e.target.closest('[data-set-radius]');
    if (radiusBtn) {
      state.radius = radiusBtn.dataset.setRadius;
      applyAppearance();
      return;
    }
  });

  const tabOrder = ['company', 'executive', 'culture', 'framework'];
  const prevBtn = document.getElementById('btn-showcase-prev');
  const nextBtn = document.getElementById('btn-showcase-next');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    const i = tabOrder.indexOf(state.activeTab);
    renderShowcase(tabOrder[(i - 1 + tabOrder.length) % tabOrder.length]);
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const i = tabOrder.indexOf(state.activeTab);
    renderShowcase(tabOrder[(i + 1) % tabOrder.length]);
  });

  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('newsletter-email');
      const val = (inp && inp.value || '').trim();
      if (!val || val.indexOf('@') === -1) {
        showSnackbar(state.lang === 'en' ? 'Please enter a valid email address.' : '请输入有效的电子邮箱地址。');
        if (inp) inp.focus();
        return;
      }
      if (inp) inp.value = '';
      showSnackbar(state.lang === 'en' ? 'Subscribed! Quarterly research memos will be sent to your inbox.' : '订阅成功！新研报与季度备忘录将第一时间送达。');
    });
  }

  const copyBtn = document.getElementById('btn-copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = 'hello@anan.research';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      showSnackbar(state.lang === 'en' ? `Copied: ${email}` : `已复制联系邮箱：${email}`);
    });
  }

  window.addEventListener('anan:langchange', e => {
    state.lang = (e.detail && e.detail.lang) || 'zh';
    applyLanguage();
  });
  window.addEventListener('anan:themechange', e => {
    state.theme = (e.detail && e.detail.theme) || 'light';
    applyAppearance();
  });
  window.addEventListener('resize', fitDeckIframeScale, { passive: true });

  syncCatalogStats();
  applyAppearance();
  applyLanguage();
})();
