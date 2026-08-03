export interface StartupCase {
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  industry: string;
  founded: string;
  died: string;
  funding: string;
  stage: string;
  location: string;
  failureReasons: string[];
  riskScore: number; // 1-10
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  summary: string;
  fullStory: string[];
  lessons: string[];
  sources: string[];
}

export const cases: StartupCase[] = [
  {
    slug: "ofo",
    name: "OFO小黄车",
    nameEn: "OFO",
    tagline: "曾经的共享单车独角兽，押金之殇",
    industry: "共享经济",
    founded: "2014",
    died: "2018（资金链断裂）",
    funding: "超22亿美元",
    stage: "独角兽",
    location: "中国·北京",
    failureReasons: ["资金链断裂", "盲目扩张", "押金挤兑"],
    riskScore: 10,
    rarity: "legendary",
    summary: "OFO曾是全球最大的共享单车平台之一，估值一度超过30亿美元。然而，过度扩张、与摩拜的烧钱大战、以及挪用用户押金最终导致资金链断裂，创始人戴威被列为失信人。",
    fullStory: [
      "2014年，戴威与北大校友创立OFO，提出\"共享单车\"概念。",
      "2016-2017年，OFO与摩拜展开激烈补贴大战，烧掉数十亿资金。",
      "2017年底，OFO账面资金紧张，开始挪用用户押金维持运营。",
      "2018年底，OFO全面溃败，千万用户押金无法退还，戴威被限制高消费。"
    ],
    lessons: [
      "不要把用户资金当运营资金",
      "烧钱补贴不可持续，需有清晰盈利路径",
      "扩张速度必须与现金流匹配"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "wework",
    name: "WeWork",
    nameEn: "WeWork",
    tagline: "470亿美元估值一夜归零的神话",
    industry: "联合办公",
    founded: "2010",
    died: "2019（IPO失败）",
    funding: "超200亿美元",
    stage: "Pre-IPO",
    location: "美国·纽约",
    failureReasons: ["估值泡沫", "创始人治理问题", "盈利模式不清晰"],
    riskScore: 10,
    rarity: "legendary",
    summary: "WeWork曾是全球估值最高的创业公司之一，估值达470亿美元。但2019年IPO招股书暴露了其巨额亏损、关联交易和创始人 Adam Neumann 的怪异管理风格，估值瞬间崩塌至80亿。",
    fullStory: [
      "2010年，Adam Neumann 在纽约创立 WeWork，将联合办公包装成\"空间即服务\"。",
      "2017-2019年，软银愿景基金疯狂注资，推高估值至470亿美元。",
      "2019年8月，WeWork递交IPO招股书，暴露巨额亏损（半年亏9亿美元）和大量关联交易。",
      "2019年9月，Adam Neumann 被迫辞职，IPO取消，估值暴跌至80亿。"
    ],
    lessons: [
      "高估值不等于高价值，需有基本面支撑",
      "创始人个人行为与公司治理必须切割",
      "长期租赁模式在经济下行时风险极高"
    ],
    sources: ["CB Insights", "TechCrunch"]
  },
  {
    slug: "theranos",
    name: "Theranos",
    nameEn: "Theranos",
    tagline: "一滴血骗局的世纪骗局",
    industry: "医疗健康",
    founded: "2003",
    died: "2018（解散）",
    funding: "超7亿美元",
    stage: "独角兽",
    location: "美国·硅谷",
    failureReasons: ["技术造假", "欺诈", "监管违规"],
    riskScore: 10,
    rarity: "legendary",
    summary: "Theranos声称能用一滴血完成200多项检测，估值达90亿美元，创始人Elizabeth Holmes一度被奉为\"女版乔布斯\"。后被《华尔街日报》揭露技术完全造假，Holmes被判欺诈罪入狱。",
    fullStory: [
      "2003年，19岁的Elizabeth Holmes从斯坦福退学创立Theranos。",
      "2014年，公司估值达90亿美元，董事会包括美国前国务卿等政要。",
      "2015年，《华尔街日报》调查记者John Carreyrou揭露其技术完全无法工作。",
      "2018年，公司解散；2022年，Holmes被判欺诈罪，获刑11年。"
    ],
    lessons: [
      "不能为了融资而伪造数据",
      "医疗行业的监管红线不可触碰",
      "天才叙事不能替代产品验证"
    ],
    sources: ["TechCrunch", "The Wall Street Journal"]
  },
  {
    slug: "didi-food",
    name: "滴滴外卖",
    nameEn: "DiDi Food",
    tagline: "从全面进攻到悄然撤退",
    industry: "本地生活",
    founded: "2018",
    died: "2019（业务关停）",
    funding: "集团内部资源",
    stage: "探索期",
    location: "中国·多城市",
    failureReasons: ["竞争激烈", "资源分散", "战略失误"],
    riskScore: 7,
    rarity: "epic",
    summary: "滴滴在2018年高调进军外卖市场，投入数亿补贴与美团、饿了么正面竞争。然而，外卖是一个需要长期投入的重运营业务，滴滴缺乏地推和商家资源，一年后黯然退出。",
    fullStory: [
      "2018年4月，滴滴在无锡上线外卖业务，首日订单量突破33万单。",
      "滴滴采取\"烧钱补贴\"策略，每单补贴高达数十元。",
      "面对美团和饿了么的激烈反击，滴滴在外卖领域缺乏核心竞争力。",
      "2019年，滴滴外卖逐步收缩，最终关停国内业务。"
    ],
    lessons: [
      "不要贸然进入已红海化且缺乏核心优势的市场",
      "烧钱可以快速起量，但无法建立长期壁垒",
      "多元化需要与主业产生协同，而非盲目扩张"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "bodega",
    name: "Bodega",
    nameEn: "Bodega",
    tagline: "用无人货柜替代便利店，却侮辱了社区文化",
    industry: "新零售",
    founded: "2017",
    died: "2018（倒闭）",
    funding: "250万美元",
    stage: "种子轮",
    location: "美国·旧金山",
    failureReasons: ["产品定位错误", "公关危机", "市场需求不足"],
    riskScore: 6,
    rarity: "rare",
    summary: "Bodega想用无人货柜取代街角的社区便利店\"Bodega\"。公司名字本身就引发了拉美社区的愤怒（Bodega是拉美移民社区的标志性小店），产品也从未找到真正的市场需求。",
    fullStory: [
      "2017年，两位前Google员工创立Bodega，投放无人售货柜到公寓大堂。",
      "产品发布当天，因名字\"Bodega\"涉嫌文化挪用遭到社交媒体猛烈抨击。",
      "无人货柜的SKU有限，无法与亚马逊Prime和便利店竞争。",
      "2018年，公司悄无声息地关闭。"
    ],
    lessons: [
      "品牌命名要尊重文化和社区",
      "解决\"伪需求\"的产品注定失败",
      "公关灾难可以在几小时内摧毁一家公司"
    ],
    sources: ["TechCrunch", "Failory"]
  },
  {
    slug: "homejoy",
    name: "Homejoy",
    nameEn: "Homejoy",
    tagline: "家政O2O先驱，死于劳动者分类争议",
    industry: "O2O",
    founded: "2012",
    died: "2015（关闭）",
    funding: "4000万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["用工模式风险", "补贴依赖", "服务质量不稳定"],
    riskScore: 7,
    rarity: "epic",
    summary: "Homejoy是家政O2O的先驱，由Y Combinator孵化。但公司将清洁工定义为\"独立承包商\"以节省成本，面临大量诉讼。同时，低价策略导致服务质量参差，用户留存率极低。",
    fullStory: [
      "2012年，Adora和Aaron Cheung姐弟创立Homejoy，获Y Combinator孵化。",
      "平台以每小时19美元的低价切入市场，但大量依赖补贴。",
      "清洁工人被归类为独立承包商，引发多起劳动诉讼。",
      "2015年，公司因诉讼压力和资金耗尽宣布关闭。"
    ],
    lessons: [
      "劳动密集型业务的用工合规是生死线",
      "低价获客如果不能转化为留存，就是慢性自杀",
      "政府监管（劳动分类）可以一夜摧毁一个商业模式"
    ],
    sources: ["TechCrunch", "Failory"]
  },
  {
    slug: "better-place",
    name: "Better Place",
    nameEn: "Better Place",
    tagline: "换电模式的先驱，比特斯拉早十年",
    industry: "新能源汽车",
    founded: "2007",
    died: "2013（破产）",
    funding: "超8亿美元",
    stage: "C轮+",
    location: "以色列/美国",
    failureReasons: ["模式超前", "重资产", "技术标准不统一"],
    riskScore: 8,
    rarity: "epic",
    summary: "Better Place提出电动汽车换电模式，获8.5亿美元融资，以色列政府全力支持。但换电站建设成本极高，且各大车企不愿统一电池标准。最终，先驱成了先烈。",
    fullStory: [
      "2007年，Shai Agassi创立Better Place，愿景是\"让石油成为历史\"。",
      "获8.5亿美元融资，在以色列、丹麦建设换电站网络。",
      "雷诺是唯一愿意配合的车企，但销量远低于预期。",
      "2013年，公司申请破产，累计亏损超20亿美元。"
    ],
    lessons: [
      "基础设施型创新需要产业链配合，单打独斗不可行",
      "模式超前于时代是一种风险，不是优势",
      "重资产扩张必须与需求增长严格匹配"
    ],
    sources: ["TechCrunch", "CB Insights"]
  },
  {
    slug: "jucheng",
    name: "聚美优品",
    nameEn: "Jumei",
    tagline: "从纽交所明星到市值蒸发95%",
    industry: "电商",
    founded: "2010",
    died: "2020（私有化退市）",
    funding: "IPO",
    stage: "上市公司",
    location: "中国·北京",
    failureReasons: ["假货危机", "品类单一", "管理层动荡"],
    riskScore: 8,
    rarity: "epic",
    summary: "聚美优品曾是垂直美妆电商的代表，2014年纽交所上市，市值一度超过35亿美元。但假货丑闻、跨境业务受挫、以及陈欧的\"我为自己代言\"热度消退后，公司逐渐边缘化。",
    fullStory: [
      "2010年，陈欧创立聚美优品，以\"正品美妆\"切入市场。",
      "2014年，聚美在纽交所上市，31岁的陈欧成为纽交所最年轻的中国CEO。",
      "2015年，第三方商家售假丑闻爆发，聚美股价暴跌。",
      "2020年，聚美以远低于IPO的价格私有化退市。"
    ],
    lessons: [
      "垂直电商的护城河比想象中薄",
      "假货问题对信任消费品牌是致命打击",
      "创始人个人IP不能替代公司核心竞争力"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "color-labs",
    name: "Color Labs",
    nameEn: "Color Labs",
    tagline: "4100万美元融资，零用户的社交应用",
    industry: "社交",
    founded: "2011",
    died: "2012（被苹果收购）",
    funding: "4100万美元",
    stage: "A轮",
    location: "美国·硅谷",
    failureReasons: ["产品无需求", "过度融资", "定位混乱"],
    riskScore: 7,
    rarity: "rare",
    summary: "Color Labs在未发布任何产品前就获得4100万美元融资。推出的\"基于位置的社交照片分享\"应用完全没有用户愿意用。创始人Bill Nguyen此前做过Lala（卖给苹果），所以再次获苹果收购，但产品本身彻底失败。",
    fullStory: [
      "2011年，Bill Nguyen创立Color Labs，获红杉、 Bain等4100万美元A轮。",
      "产品上线后，用户完全不理解\"与周围陌生人分享照片\"的使用场景。",
      "App Store评分极低，下载量惨淡。",
      "2012年，公司被苹果以\"人才收购\"形式低价收购。"
    ],
    lessons: [
      "没产品就融大钱，反而会给团队错误的信号",
      "\"社交\"不能解决一切，必须找到真实的用户痛点",
      "连续成功创业者的光环不能替代产品验证"
    ],
    sources: ["TechCrunch", "Failory"]
  },
  {
    slug: "zenefits",
    name: "Zenefits",
    nameEn: "Zenefits",
    tagline: "HR独角兽的合规爆雷",
    industry: "SaaS/企业软件",
    founded: "2013",
    died: "2016（创始人被辞，估值腰斩）",
    funding: "5.84亿美元",
    stage: "独角兽",
    location: "美国·旧金山",
    failureReasons: ["合规违规", "销售造假", "监管介入"],
    riskScore: 8,
    rarity: "epic",
    summary: "Zenefits是一家HR SaaS独角兽，估值曾达45亿美元。但公司被发现允许销售人员绕过保险执照要求，用自动化脚本完成本应人工操作的合规培训。创始人Parker Conrad被迫辞职，估值大幅下调。",
    fullStory: [
      "2013年，Parker Conrad创立Zenefits，将HR、薪酬、保险整合在一个平台。",
      "2015年，公司估值达45亿美元，成为最快达到独角兽的SaaS公司之一。",
      "2016年，BuzzFeed揭露公司存在系统性合规违规，包括无执照销售保险。",
      "创始人被迫辞职，公司支付巨额罚款，估值大幅削减。"
    ],
    lessons: [
      "在监管严格的行业（保险、金融），合规是底线不是成本",
      "\"Growth at all costs\"文化会在合规领域反噬",
      "技术不能用来绕过法律要求"
    ],
    sources: ["TechCrunch", "BuzzFeed"]
  },
  {
    slug: "quibi",
    name: "Quibi",
    nameEn: "Quibi",
    tagline: "17.5亿美元烧出的\"短视频Netflix\"",
    industry: "流媒体",
    founded: "2018",
    died: "2020（关闭）",
    funding: "17.5亿美元",
    stage: "独角兽",
    location: "美国·洛杉矶",
    failureReasons: ["产品定位错误", "时机不对", "疫情反噬"],
    riskScore: 9,
    rarity: "legendary",
    summary: "Quibi由好莱坞巨头Meg Whitman和Jeffrey Katzenberg创立，融资17.5亿美元，推出\"仅限手机竖屏观看\"的短视频流媒体。但用户完全不理解为什么要为5分钟视频付费。上线6个月即倒闭。",
    fullStory: [
      "2018年，Jeffrey Katzenberg（前迪士尼 chairman）和Meg Whitman（前eBay/HP CEO）创立Quibi。",
      "获好莱坞各大制片厂投资17.5亿美元，制作大量明星参演的短剧。",
      "2020年4月上线，正值疫情期间，人们反而在家用大屏幕观看长视频。",
      "\"仅限手机\"的设定与疫情期间的观看习惯完全相反。"
    ],
    lessons: [
      "巨头背景和巨额资金不能替代产品-市场匹配",
      "\"仅手机\"是一种自我设限，不是创新",
      "时机可以成就你，也可以毁灭你"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "luckin-coffee-scandal",
    name: "瑞幸咖啡（造假版）",
    nameEn: "Luckin Coffee",
    tagline: "22亿虚假交易，中概股信任危机",
    industry: "新零售/餐饮",
    founded: "2017",
    died: "2020（退市）",
    funding: "IPO + 可转债",
    stage: "上市公司",
    location: "中国·厦门",
    failureReasons: ["财务造假", "管理层诚信", "退市"],
    riskScore: 9,
    rarity: "legendary",
    summary: "瑞幸咖啡曾是中国最快上市的公司（18个月），市值一度超120亿美元。2020年被做空机构浑水揭露财务造假22亿元人民币。公司从纳斯达克退市，支付1.8亿美元罚金，创始团队出局。",
    fullStory: [
      "2017年，陆正耀、钱治亚创立瑞幸，以补贴+外卖模式快速扩张。",
      "2019年5月，瑞幸在纳斯达克上市，创下中概股最快上市纪录。",
      "2020年1月，浑水发布做空报告，指控瑞幸虚增22亿元收入。",
      "2020年6月，瑞幸从纳斯达克退市，支付SEC 1.8亿美元和解金。"
    ],
    lessons: [
      "财务造假不是\"管理手段\"，是犯罪",
      "快上市的代价可能是更快地退市",
      "做空机制是市场的重要清道夫"
    ],
    sources: ["36氪", "Financial Times"]
  },
  {
    slug: "toys-r-us",
    name: "玩具反斗城",
    nameEn: "Toys \"R\" Us",
    tagline: "被私募股权榨干的零售巨头",
    industry: "零售",
    founded: "1948",
    died: "2017（破产）",
    funding: "LBO杠杆收购",
    stage: "上市公司→私有化",
    location: "美国·新泽西",
    failureReasons: ["杠杆收购", "电商冲击", "债务压顶"],
    riskScore: 8,
    rarity: "epic",
    summary: "玩具反斗城曾是全球最大的玩具零售商，2005年被KKR等PE以66亿美元LBO收购，背负50亿美元债务。每年仅利息就达4亿美元，无力投资电商和门店升级。最终在亚马逊和沃尔玛夹击下破产。",
    fullStory: [
      "1948年创立，2005年被KKR、Bain Capital等以杠杆收购私有化。",
      "收购后公司承担50亿美元债务，每年利息支出吞噬利润。",
      "未能及时应对亚马逊的电商冲击和沃尔玛的价格战。",
      "2017年申请破产保护，关闭了全球超过700家门店。"
    ],
    lessons: [
      "过高的杠杆可以压垮任何好公司",
      "PE的短期利益可能与企业的长期健康冲突",
      "不投资数字化等于慢性自杀"
    ],
    sources: ["Fortune", "The Wall Street Journal"]
  },
  {
    slug: "sidecar",
    name: "Sidecar",
    nameEn: "Sidecar",
    tagline: "网约车的发明者，被Uber和Lyft抄走了一切",
    industry: "出行",
    founded: "2011",
    died: "2015（关闭）",
    funding: "3500万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["竞争碾压", "资金不足", "先发劣势"],
    riskScore: 7,
    rarity: "rare",
    summary: "Sidecar是第一家真正的网约车公司（P2P拼车），比Uber还早。但Uber和Lyft以更多融资、更激进的扩张和更低的价格将其碾压。Sidecar曾发明\"共享乘车\"（shared rides）和\"匹配路线\"，都被竞品学走。",
    fullStory: [
      "2011年，Sunil Paul创立Sidecar，推出P2P拼车服务。",
      "2012年，Uber推出UberX（低价打车），Lyft进入市场。",
      "Uber和Lyft累计融资超200亿美元，Sidecar仅3500万。",
      "2015年，Sidecar关闭，CEO表示\"资金不足无法与巨头竞争\"。"
    ],
    lessons: [
      "发明一个品类不等于能守住它",
      "在资本密集型行业，融资能力是核心竞争力",
      "当巨头入场时，差异化或出售是更现实的选择"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "yik-yak",
    name: "Yik Yak",
    nameEn: "Yik Yak",
    tagline: "匿名社交的短暂高光",
    industry: "社交",
    founded: "2013",
    died: "2017（关闭）",
    funding: "7300万美元",
    stage: "B轮",
    location: "美国·亚特兰大",
    failureReasons: ["网络霸凌", "内容失控", "用户流失"],
    riskScore: 7,
    rarity: "rare",
    summary: "Yik Yak是一款基于位置的匿名社交App，曾在大学校园爆红，估值达4亿美元。但匿名性导致大量网络霸凌、仇恨言论和校园威胁。App Store评分暴跌，用户大量流失。",
    fullStory: [
      "2013年，两位 Furman 大学毕业生创立Yik Yak，主打校园匿名社交。",
      "2014年，App登上App Store榜首，估值达4亿美元。",
      "匿名社区迅速演变为霸凌、威胁和仇恨言论的温床。",
      "2017年，公司以300万美元的低价出售，随后关闭。"
    ],
    lessons: [
      "匿名社交的\"人性暗面\"是结构性问题，不是运营能解决的",
      "没有内容审核机制的社交平台是定时炸弹",
      "校园市场看似集中，但用户生命周期短"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "pebble",
    name: "Pebble",
    nameEn: "Pebble",
    tagline: "智能手表众筹之王，被Apple Watch碾碎",
    industry: "硬件",
    founded: "2012",
    died: "2016（被Fitbit收购）",
    funding: "4600万美元（众筹+VC）",
    stage: "B轮",
    location: "美国·硅谷",
    failureReasons: ["巨头入场", "资金不足", "生态壁垒"],
    riskScore: 7,
    rarity: "epic",
    summary: "Pebble是Kickstarter众筹之王，共筹得超4000万美元，开创了智能手表品类。但Apple Watch发布后，Pebble在资金、生态、品牌上全面落后。最终以低价卖给Fitbit，产品终止。",
    fullStory: [
      "2012年，Eric Migicovsky在Kickstarter上为Pebble众筹，创纪录筹得1000万美元。",
      "2015年，Pebble Time再次众筹，筹得2000万美元。",
      "2015年4月，Apple Watch发布，定义了智能手表的标准。",
      "2016年，Pebble资金耗尽，以约4000万美元卖给Fitbit（远低于估值）。"
    ],
    lessons: [
      "众筹可以验证需求，但不能与巨头的生态系统竞争",
      "硬件创业的资金门槛远超软件",
      "当苹果决定进入一个品类时，独立玩家很难生存"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "path",
    name: "Path",
    nameEn: "Path",
    tagline: "限制50好友的社交网络，死于Facebook阴影",
    industry: "社交",
    founded: "2010",
    died: "2018（关闭）",
    funding: "超7700万美元",
    stage: "C轮",
    location: "美国·旧金山",
    failureReasons: ["Facebook竞争", "用户增长停滞", "变现困难"],
    riskScore: 7,
    rarity: "epic",
    summary: "Path由Facebook前高管Dave Morin创立，定位\"私密社交网络\"（限制50个好友）。获Google和Kleiner Perkins投资。但Facebook通过算法调整和推出竞品功能，一步步扼杀Path的增长空间。",
    fullStory: [
      "2010年，Dave Morin离开Facebook创立Path，主打\"与真正在乎的人分享\"。",
      "获Kleiner Perkins、Google等投资，估值一度达5亿美元。",
      "Facebook推出Timeline、算法排序，并收购Instagram，挤压Path空间。",
      "2018年，Path宣布关闭。"
    ],
    lessons: [
      "在巨头的赛道上创业，必须有\"非对称优势\"",
      "\"反Facebook\"的定位不足以构成护城河",
      "社交网络的网络效应一旦落后，很难追赶"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "groupon-china",
    name: "高朋网（Groupon中国）",
    nameEn: "Groupon China",
    tagline: "全球团购之王的中国滑铁卢",
    industry: "团购",
    founded: "2011",
    died: "2012（被腾讯收购整合）",
    funding: "Groupon总部投入+腾讯",
    stage: "合资",
    location: "中国·北京",
    failureReasons: ["本土化失败", "团队内斗", "竞争激烈"],
    riskScore: 7,
    rarity: "rare",
    summary: "Groupon与腾讯合资成立高朋网进军中国，但Groupon总部坚持\"全球统一模式\"，拒绝根据中国市场的激烈竞争（千团大战）调整策略。中外团队内斗不断，最终被腾讯收购整合。",
    fullStory: [
      "2011年，Groupon与腾讯合资成立高朋网，Groupon持股49%。",
      "Groupon总部坚持海外派遣管理层，与中国团队的本土化思路冲突。",
      "中国团购市场进入\"千团大战\"，美团、拉手、糯米疯狂烧钱。",
      "高朋因内部混乱和策略僵化迅速掉队，最终被腾讯收购。"
    ],
    lessons: [
      "跨国合资公司必须解决好决策权和本土化问题",
      "总部对海外市场的\"微管理\"通常是灾难性的",
      "中国市场的竞争强度和美国完全不在一个维度"
    ],
    sources: ["36氪", "TechCrunch"]
  },
  {
    slug: "sprig",
    name: "Sprig",
    nameEn: "Sprig",
    tagline: "15分钟送达的精致餐饮，单位经济模型崩塌",
    industry: "O2O/餐饮",
    founded: "2013",
    died: "2017（关闭）",
    funding: "5670万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["单位经济模型差", "运营成本高", "竞争"],
    riskScore: 7,
    rarity: "rare",
    summary: "Sprig提供\"高品质外卖\"，承诺15分钟送达，自建厨房和配送团队。但每单的履约成本（食材+厨房+配送）远超客单价，单位经济模型从未跑通。融资烧完后迅速倒闭。",
    fullStory: [
      "2013年，Gagan Biyani创立Sprig，主打\"比餐厅更好吃、比外卖更快\"。",
      "自建中央厨房，雇佣全职厨师和配送员，保证品质和速度。",
      "每单成本约15-20美元，客单价仅10-12美元，每单亏损严重。",
      "2017年，公司因资金耗尽关闭。"
    ],
    lessons: [
      "在O2O领域，单位经济模型（UE）必须在早期验证",
      "\"全链条自建\"听起来好，但成本结构可能致命",
      "高品质+低价格+快速度=不可能三角"
    ],
    sources: ["TechCrunch", "Failory"]
  },
  {
    slug: "leeco",
    name: "乐视（LeEco）",
    nameEn: "LeEco",
    tagline: "生态化反的终极泡沫",
    industry: "互联网/硬件",
    founded: "2004",
    died: "2017（资金链断裂，贾跃亭出走）",
    funding: "IPO + 大量融资",
    stage: "上市公司",
    location: "中国·北京",
    failureReasons: ["盲目扩张", "资金链断裂", "关联交易", "管理层诚信"],
    riskScore: 10,
    rarity: "legendary",
    summary: "乐视从视频网站起步，贾跃亭提出\"生态化反\"，同时进军电视、手机、汽车、体育、金融等七大生态。靠关联交易和股权质押维持现金流，最终资金链断裂，贾跃亭出走美国，留下数百亿债务。",
    fullStory: [
      "2004年，贾跃亭创立乐视网，2010年创业板上市。",
      "2013-2016年，乐视疯狂扩张至七大子生态，全球员工超5000人。",
      "大量业务通过关联交易输血，贾跃亭持续质押股权套现。",
      "2017年，资金链断裂，供应商围堵总部，贾跃亭出走美国至今未归。"
    ],
    lessons: [
      "\"生态化反\"不是战略，是资本游戏的遮羞布",
      "同时做7个行业=同时失败7次",
      "股权质押+关联交易是危险的财务游戏"
    ],
    sources: ["36氪", "财新"]
  },
  {
    slug: "secret",
    name: "Secret",
    nameEn: "Secret",
    tagline: "匿名分享应用，3个月从爆红到死亡",
    industry: "社交",
    founded: "2014",
    died: "2015（关闭）",
    funding: "3500万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["网络霸凌", "内容失控", "用户流失"],
    riskScore: 6,
    rarity: "rare",
    summary: "Secret是一款匿名社交App，用户可以在朋友圈匿名分享秘密。上线后迅速爆红，但很快变成网络霸凌和谣言传播的工具。创始人David Byttow在拿到B轮仅3个月后宣布关闭公司，退还剩余资金。",
    fullStory: [
      "2014年，David Byttow和Chrys Bader创立Secret。",
      "上线后迅速风靡硅谷，获Google Ventures等投资3500万美元。",
      "匿名机制导致大量人身攻击、谣言和霸凌内容。",
      "2015年4月，Byttow宣布关闭Secret，称\"匿名导致了我所见过的最糟糕的网络行为\"。"
    ],
    lessons: [
      "创始人能认识到错误并主动止损，是负责任的做法",
      "匿名社交几乎必然走向负面",
      "快速拿钱不一定是好事，可能让你更难掉头"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "maple",
    name: "Maple",
    nameEn: "Maple",
    tagline: "米其林大厨做的外卖，成本结构不成立",
    industry: "O2O/餐饮",
    founded: "2015",
    died: "2017（关闭）",
    funding: "2900万美元",
    stage: "A轮",
    location: "美国·纽约",
    failureReasons: ["成本结构差", "规模不足", "竞争"],
    riskScore: 6,
    rarity: "rare",
    summary: "Maple由Momofuku创始人David Chang背书，提供由米其林水准厨师制作的午餐外卖。但高品质意味着高成本，加上纽约市昂贵的配送费用，每单都在亏钱。最终未能达到可持续的规模。",
    fullStory: [
      "2015年，Maple在纽约上线，主打\"餐厅品质的外卖\"。",
      "获David Chang和顶级VC投资2900万美元。",
      "自建厨房、雇佣高薪厨师、自有配送团队，成本极高。",
      "2017年，公司关闭，部分资产被英国外卖公司Deliveroo收购。"
    ],
    lessons: [
      "\"高品质\"在快消品领域不是差异化，是成本负担",
      "餐饮外卖的UE模型必须在单城验证",
      "明星背书不能解决经济模型问题"
    ],
    sources: ["TechCrunch", "Eater"]
  },
  {
    slug: "nokelock",
    name: "ofo小黄车（另案：悟空单车/小蓝车）",
    nameEn: "Bluegogo",
    tagline: "小蓝车：最好的产品，最惨的结局",
    industry: "共享经济",
    founded: "2016",
    died: "2017（破产）",
    funding: "约4亿人民币",
    stage: "B轮",
    location: "中国·天津",
    failureReasons: ["资金链断裂", "竞争碾压", "政策风险"],
    riskScore: 8,
    rarity: "epic",
    summary: "小蓝车（Bluegogo）的产品体验被用户公认为最好（轻便、好骑、解锁快），但在ofo和摩拜的烧钱大战中，小蓝车融资能力远逊于巨头。2017年资金链断裂，成为行业洗牌中的牺牲品。",
    fullStory: [
      "2016年，天津鹿鼎科技推出小蓝车，产品口碑极佳。",
      "在ofo和摩拜的巨额补贴面前，小蓝车的产品优势无法转化为市场份额。",
      "2017年10月，小蓝车宣布解散，大量用户押金无法退还。",
      "后由滴滴接盘部分资产，但品牌已无法恢复。"
    ],
    lessons: [
      "产品好≠能赢，融资能力和运营效率同样关键",
      "在巨头火拼的行业，腰部玩家最先出局",
      "押金模式放大了失败对用户的影响"
    ],
    sources: ["36氪", "钛媒体"]
  },
  {
    slug: "beepi",
    name: "Beepi",
    nameEn: "Beepi",
    tagline: "C2C二手车独角兽，死于烧光3亿美元",
    industry: "电商/汽车",
    founded: "2013",
    died: "2017（破产）",
    funding: "超1.5亿美元",
    stage: "C轮",
    location: "美国·硅谷",
    failureReasons: ["烧钱过快", "运营成本", "管理失控"],
    riskScore: 8,
    rarity: "epic",
    summary: "Beepi想打造\"二手车界的Carvana\"，省去中间商直接连接买卖双方。但公司疯狂烧钱：给每位员工配MacBook、在办公室举办豪华派对、创始人之间内斗。最终3亿美元烧光后破产。",
    fullStory: [
      "2013年，Ale Resnik和Owen Savir创立Beepi，C2C二手车交易平台。",
      "获Y Combinator孵化，融资超1.5亿美元，估值一度达5.6亿美元。",
      "公司管理极度奢侈，办公室月租高昂，内部政治斗争不断。",
      "2017年，资金耗尽，公司被迫以低价将资产卖给竞争对手。"
    ],
    lessons: [
      "创业公司的文化从花钱方式就能看出来",
      "创始人内斗是消耗现金的加速器",
      "\"去中介化\"在低频高客单价交易中极难实现"
    ],
    sources: ["TechCrunch", "The Information"]
  },
  {
    slug: "honest-company-failures",
    name: "诚品生活电商（模仿者）",
    nameEn: "Various Copycats",
    tagline: "模仿诚品书店的电商们",
    industry: "电商/文化",
    founded: "2014-2016",
    died: "2017-2019",
    funding: "不等",
    stage: "天使-A轮",
    location: "中国·多地",
    failureReasons: ["无差异化", "模式不可复制", "流量成本高"],
    riskScore: 5,
    rarity: "common",
    summary: "多家创业公司试图复制台湾诚品书店的\"生活方式电商\"模式，但忽视了诚品的核心竞争力是30年的品牌积累和线下空间运营。纯线上\"生活方式电商\"在流量成本高企的中国几乎没有存活空间。",
    fullStory: [
      "2014年后，大量\"生活方式电商\"涌现，模仿诚品选品逻辑。",
      "但没有线下体验支撑，纯电商的\"生活方式\"难以建立用户信任。",
      "获客成本极高，用户复购率低。",
      "2017-2019年间，大部分此类项目陆续关闭。"
    ],
    lessons: [
      "不能只看成功者的表面模式，要看底层能力",
      "\"生活方式\"不是品类，是信任积累的结果",
      "高客单价低频次的电商需要极高的品牌信任"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "doppler-labs",
    name: "Doppler Labs",
    nameEn: "Doppler Labs",
    tagline: "智能耳机先驱，被AirPods终结",
    industry: "硬件/音频",
    founded: "2013",
    died: "2017（关闭）",
    funding: "5000万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["巨头入场", "生态壁垒", "资金不足"],
    riskScore: 7,
    rarity: "rare",
    summary: "Doppler Labs推出Here One智能耳机，可以实时过滤环境音、增强特定频率。但AirPods发布后，苹果的生态优势和W1芯片让独立耳机厂商失去竞争力。Doppler在AirPods发布后一年关闭。",
    fullStory: [
      "2013年，Fritz Lanman和Noah Kraft创立Doppler Labs。",
      "2016年推出Here One，获Bose、Universal Music等投资5000万美元。",
      "2016年9月，苹果发布AirPods，内置W1芯片，与iPhone无缝连接。",
      "2017年，Doppler Labs宣布关闭Here One业务。"
    ],
    lessons: [
      "硬件创业必须考虑巨头的入场时间表",
      "生态壁垒（苹果W1芯片）是独立硬件厂商的噩梦",
      "音频硬件的门槛正在从声学转向软件和生态"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "homejoy-again",
    name: "e代驾（盛极而衰）",
    nameEn: "eDaijia",
    tagline: "代驾一哥，被滴滴代驾一夜颠覆",
    industry: "O2O/出行",
    founded: "2011",
    died: "2016（被收购）",
    funding: "超1亿美元",
    stage: "C轮",
    location: "中国·北京",
    failureReasons: ["巨头入场", "资金不足", "模式壁垒低"],
    riskScore: 7,
    rarity: "epic",
    summary: "e代驾曾是中国代驾市场的绝对第一，市场份额超70%。但2015年滴滴推出\"滴滴代驾\"，凭借巨大的司机和用户基础，仅用3个月就超越e代驾。e代驾被迫接受58同城的投资，从此边缘化。",
    fullStory: [
      "2011年，杨家军创立e代驾，开创中国代驾市场。",
      "2014年，e代驾市占率超70%，完成C轮融资。",
      "2015年7月，滴滴上线滴滴代驾，利用现有司机网络快速扩张。",
      "3个月后，滴滴代驾订单量超过e代驾。e代驾被迫接受58投资。"
    ],
    lessons: [
      "先发优势在平台型业务中非常脆弱",
      "当拥有网络效应的巨头横向扩张时，独立玩家很难防守",
      "在O2O领域，\"用户+司机\"双边网络就是一切"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "fab",
    name: "Fab.com",
    nameEn: "Fab.com",
    tagline: "闪购电商的过山车",
    industry: "电商",
    founded: "2010",
    died: "2015（被收购后关闭）",
    funding: "3.36亿美元",
    stage: "D轮",
    location: "美国·纽约",
    failureReasons: ["战略摇摆", "烧钱", "转型失败"],
    riskScore: 8,
    rarity: "epic",
    summary: "Fab.com是设计品闪购电商，曾被称为\"设计界的Amazon\"。3年融资3.36亿美元，估值达10亿。但创始人Jason Goldberg多次战略摇摆（从社交到闪购到自营），加之疯狂烧钱，最终资产被贱卖。",
    fullStory: [
      "2010年，Jason Goldberg创立Fabulis（同性恋社交网站），后转型为Fab.com（设计品闪购）。",
      "2011-2013年，Fab爆发式增长，融资3.36亿美元。",
      "Goldberg不断改变战略：闪购→自营→全球化→再转回闪购。",
      "2015年，公司以约1500万美元的价格将资产卖给PCH International。"
    ],
    lessons: [
      "创始人频繁战略摇摆会耗尽团队信任和资金",
      "闪购模式没有长期用户留存，需要不断买流量",
      "3亿美元融资如果方向错了，烧得比300万还快"
    ],
    sources: ["TechCrunch", "Business Insider"]
  },
  {
    slug: "gilt-groupe",
    name: "Gilt Groupe",
    nameEn: "Gilt Groupe",
    tagline: "会员制奢侈品闪购鼻祖，被时代抛弃",
    industry: "电商",
    founded: "2007",
    died: "2016（被收购）",
    funding: "2.86亿美元",
    stage: "D轮",
    location: "美国·纽约",
    failureReasons: ["模式过时", "库存风险", "竞争"],
    riskScore: 7,
    rarity: "epic",
    summary: "Gilt Groupe开创了会员制奢侈品闪购模式，估值一度达10亿美元。但随着品牌开始自己做线上直销，闪购模式的价值消失。同时，库存风险和低复购率让公司难以盈利。最终被Hudson's Bay以2.5亿收购。",
    fullStory: [
      "2007年，Kevin Ryan等创立Gilt，每天中午12点限时闪购奢侈品。",
      "2011年，公司估值达10亿美元，会员超500万。",
      "品牌方逐渐建立自己的电商渠道，不再需要闪购清库存。",
      "2016年，以约2.5亿美元卖给Hudson's Bay，远低于估值。"
    ],
    lessons: [
      "建立在\"信息不对称\"上的商业模式会被数字化瓦解",
      "闪购模式的复购率和利润率天然较低",
      "当供应商开始直连消费者时，中间商价值消失"
    ],
    sources: ["TechCrunch", "Forbes"]
  },
  {
    slug: "tuandai",
    name: "团贷网",
    nameEn: "Tuandai",
    tagline: "P2P爆雷潮的缩影",
    industry: "金融科技",
    founded: "2012",
    died: "2019（被立案）",
    funding: "多轮融资",
    stage: "D轮",
    location: "中国·东莞",
    failureReasons: ["非法集资", "自融", "庞氏骗局"],
    riskScore: 9,
    rarity: "legendary",
    summary: "团贷网曾是广东最大的P2P平台之一，累计交易额超1300亿元。2019年被公安机关立案侦查，创始人唐军自首。平台存在大量自融、假标和资金池操作，涉及非法集资。",
    fullStory: [
      "2012年，唐军创立团贷网，以P2P网贷模式快速扩张。",
      "2015年，公司获得B轮2亿元融资，估值数十亿。",
      "平台通过高收益标的吸引投资人，但大量资金流向关联企业和自融项目。",
      "2019年3月，团贷网被东莞市公安局立案侦查，唐军投案自首。"
    ],
    lessons: [
      "P2P行业的\"高收益\"背后往往是资金池和自融",
      "监管风暴来临时，不合规的平台无路可逃",
      "创始人背景包装（\"史玉柱弟子\"）不能替代合规经营"
    ],
    sources: ["财新", "36氪"]
  },
  {
    slug: "femg-shibing",
    name: "凡客诚品",
    nameEn: "VANCL",
    tagline: "陈年和他的\"快时尚\"梦想",
    industry: "电商/服装",
    founded: "2007",
    died: "2014（大规模收缩）",
    funding: "多轮",
    stage: "C轮+",
    location: "中国·北京",
    failureReasons: ["库存危机", "过度扩张", "品牌定位模糊"],
    riskScore: 8,
    rarity: "epic",
    summary: "凡客诚品曾是中国最具话题性的电商品牌，\"凡客体\"营销红极一时。2011年销售额达40亿，但疯狂扩张品类（从T恤到电饭煲）、巨大的库存压力、和\"不做牛仔裤的Levi's\"等错误定位让公司迅速衰落。",
    fullStory: [
      "2007年，陈年创立凡客诚品，以\"互联网快时尚\"定位切入。",
      "2010年，\"凡客体\"营销爆红，销售额突破20亿。",
      "2011年，陈年提出\"2015年销售额1000亿\"的目标，疯狂扩品类和备货。",
      "2012-2013年，库存积压超20亿，供应商欠款，大规模裁员。"
    ],
    lessons: [
      "营销热度不能掩盖供应链和库存管理问题",
      "\"1000亿\"这种口号式目标会毁掉一家公司",
      "服装电商的库存是生死线"
    ],
    sources: ["36氪", "虎嗅"]
  },
  {
    slug: "hailo",
    name: "Hailo",
    nameEn: "Hailo",
    tagline: "伦敦的\"Uber\"，被Uber伦敦打败",
    industry: "出行",
    founded: "2011",
    died: "2016（被收购）",
    funding: "超1亿美元",
    stage: "C轮",
    location: "英国·伦敦",
    failureReasons: ["巨头入场", "本地化壁垒", "资金不足"],
    riskScore: 6,
    rarity: "rare",
    summary: "Hailo是伦敦的黑的士打车App，比Uber更早进入市场。但Uber进入伦敦后，以更低的价格和更好的用户体验迅速碾压Hailo。Hailo试图转型做快递，但为时已晚，最终被Daimler收购。",
    fullStory: [
      "2011年，三位创业者在伦敦创立Hailo，对接传统黑出租车。",
      "2012年，Uber进入伦敦市场，开始与Hailo正面竞争。",
      "Uber的低价策略和私家车模式迅速吸引用户，Hailo受限于高价的黑出租车。",
      "2016年，Hailo将资产出售给Daimler（MyTaxi）。"
    ],
    lessons: [
      "在成熟市场中，\"合规\"（用黑出租车）反而是竞争劣势",
      "Uber的\"先上车后补票\"策略在全球都奏效",
      "转型要趁早，不能等核心业务完全崩溃"
    ],
    sources: ["TechCrunch", "The Guardian"]
  },
  {
    slug: "rdio",
    name: "Rdio",
    nameEn: "Rdio",
    tagline: "最美音乐流媒体，被Spotify碾压",
    industry: "流媒体/音乐",
    founded: "2010",
    died: "2015（被Pandora收购）",
    funding: "1.25亿美元",
    stage: "C轮",
    location: "美国·旧金山",
    failureReasons: ["巨头竞争", "版权成本", "免费模式"],
    riskScore: 7,
    rarity: "rare",
    summary: "Rdio由Skype创始人Niklas Zennström投资，以极致的UI设计著称，被誉为\"最美的音乐App\"。但Spotify的免费增值模式（freemium）吸引了大量用户，Rdio坚持纯付费订阅，增长停滞。最终因版权成本压力和用户流失被Pandora收购。",
    fullStory: [
      "2010年，Skype创始人团队投资创立Rdio，主打优质设计和高音质。",
      "Rdio的UI设计被公认为行业最佳，但仅提供付费订阅（无免费版）。",
      "Spotify推出免费增值模式，迅速积累数亿用户。",
      "Rdio因无法承受版权成本和用户流失，2015年资产被Pandora收购。"
    ],
    lessons: [
      "在音乐流媒体，版权成本是生死线，规模是唯一护城河",
      "\"纯付费\"模式在获客阶段是巨大劣势",
      " beautiful UI 不能替代商业模式的可行性"
    ],
    sources: ["TechCrunch", "The Verge"]
  },
  {
    slug: "juicero",
    name: "Juicero",
    nameEn: "Juicero",
    tagline: "400美元的榨汁机，用手也能挤",
    industry: "硬件/消费",
    founded: "2013",
    died: "2017（关闭）",
    funding: "1.2亿美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["产品伪需求", "定价过高", "公关灾难"],
    riskScore: 8,
    rarity: "epic",
    summary: "Juicero推出售价400美元的智能榨汁机，必须使用该公司售价5-8美元的果汁包。Bloomberg记者发现用手挤压果汁包也能出汁，甚至更快。视频 viral 后成为硅谷最出名的荒诞产品，公司迅速倒闭。",
    fullStory: [
      "2013年，Doug Evans创立Juicero，获Google等投资1.2亿美元。",
      "产品售价400美元，只能使用公司专有的果汁包（订阅制）。",
      "2017年4月，Bloomberg发布视频显示：用手挤压果汁包比机器更快、出汁更多。",
      "公司被迫将售价降至200美元，但声誉已毁，数月后关闭。"
    ],
    lessons: [
      "\"智能\"不能为了智能而智能，必须解决真实问题",
      "过度设计（WiFi、压力传感器）在简单需求上是浪费",
      "硅谷有时会用\"改变世界\"包装一个荒谬的产品"
    ],
    sources: ["Bloomberg", "TechCrunch"]
  },
  {
    slug: "nootrobox",
    name: "Nootrobox / HVMN",
    nameEn: "HVMN",
    tagline: "硅谷\"生物黑客\"的智商税",
    industry: "消费/健康",
    founded: "2014",
    died: "2022（转型存活）",
    funding: "数千万美元",
    stage: "B轮",
    location: "美国·旧金山",
    failureReasons: ["伪科学", "监管风险", "市场教育成本"],
    riskScore: 6,
    rarity: "common",
    summary: "Nootrobox（后改名HVMN）推出\"智能药物\"（nootropics），声称能提升认知能力。产品本质上是咖啡因+普通补剂的混合物，但被包装成硅谷精英的\"生物黑客\"生活方式。FDA不认可其功效声明，市场始终小众。",
    fullStory: [
      "2014年，两位斯坦福毕业生创立Nootrobox，主打\"认知增强\"补剂。",
      "获Andreessen Horowitz等投资，包装成\"生物黑客\"文化。",
      "FDA对其功效声明多次发出警告，媒体开始质疑其科学性。",
      "后转型为HVMN，主推生酮产品和真正有效的补剂。"
    ],
    lessons: [
      "\"硅谷文化\"不能替代临床验证",
      "健康产品的功效声明是监管雷区",
      "创始人的名校背景不能给伪科学背书"
    ],
    sources: ["TechCrunch", "Vox"]
  }
];

export const industries = Array.from(new Set(cases.map(c => c.industry)));
export const failureReasons = Array.from(new Set(cases.flatMap(c => c.failureReasons)));
export const locations = Array.from(new Set(cases.map(c => c.location)));

export function getCaseBySlug(slug: string): StartupCase | undefined {
  return cases.find(c => c.slug === slug);
}

export function getRelatedCases(currentSlug: string, limit = 3): StartupCase[] {
  const current = getCaseBySlug(currentSlug);
  if (!current) return [];
  return cases
    .filter(c => c.slug !== currentSlug)
    .filter(c => 
      c.industry === current.industry || 
      c.failureReasons.some(r => current.failureReasons.includes(r))
    )
    .slice(0, limit);
}
