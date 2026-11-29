import type { Translations } from './en';
import { en } from './en';

export const zh: Translations = {
  lang: 'zh',
  dir: 'ltr',
  // Site meta
  siteTitle: 'Time Series with PyTorch',
  siteDescription: 'Modern Deep Learning Toolkit for Real-World Forecasting Challenges.',

  // Navigation
  nav: {
    home: '首页',
    authors: '作者',
    erratum: '勘误',
    feedback: '反馈',
    workshop: '工作坊',
  },

  // Hero / Book intro
  hero: {
    badge: '现已上市',
    title: 'Time Series with PyTorch',
    subtitle:
      'Modern Deep Learning Toolkit for Real-World Forecasting Challenges.',
    buyNow: '立即购买',
    learnMore: '了解更多',
    publisherLabel: '出版社',
    publisher: 'Packt Publishing',
  },

  // Book description
  book: {
    sectionTitle: '关于本书',
    sectionSubtitle: '使用深度学习进行现代时间序列分析的实践之旅',
    description:
      '《Time Series with PyTorch》是您使用 PyTorch 构建强大预测和分析系统的权威指南。无论您是数据科学家、机器学习工程师还是研究人员，本书都提供了应对现实世界时间序列挑战所需的理论基础和实践技能。',
    description2:
      '本书从时间序列分析的基础知识入手，逐步介绍深度学习架构——从循环网络（RNN、LSTM）到基于 Transformer 的模型和神经常微分方程——为您提供现代时间序列工作的完整工具包。',
    features: [
      {
        icon: '📈',
        title: '经典与现代方法',
        desc: '从 ARIMA 和指数平滑到 Transformer 和神经 ODE。',
      },
      {
        icon: '🔥',
        title: '实战 PyTorch',
        desc: '所有示例均使用 PyTorch 实现，代码清晰、可复现。',
      },
      {
        icon: '🧠',
        title: '深度学习架构',
        desc: 'RNN、LSTM、GRU、时序 CNN、注意力机制和 Transformer 模型。',
      },
      {
        icon: '📊',
        title: '真实世界数据集',
        desc: '使用金融、能源、气象和传感器数据集进行实践。',
      },
      {
        icon: '⚙️',
        title: '生产就绪代码',
        desc: '学习部署时间序列模型的最佳实践。',
      },
      {
        icon: '🔬',
        title: '研究级技术',
        desc: '探索顶级研究论文中使用的前沿方法。',
      },
    ],
  },

  // Content map
  roadmap: {
    badge: '学习路径',
    sectionTitle: '内容可视化地图',
    sectionSubtitle: '不用读冗长目录，也能快速看清这本书讲什么',
    intro:
      '全书按实践路径展开：先打基础，再进入预测架构，再到泛化与表示学习，最后拓展到预测之外的任务。',
    outcomesLabel: '你将获得',
    stages: [
      {
        phase: '阶段 1',
        title: '时间序列基础',
        summary:
          '理解时间序列数据的本质、其内在挑战，以及在动手建模前如何构建可靠的评估体系。',
        chapters: ['第1章 · 时间序列入门', '第2章 · 时间序列的挑战', '第3章 · 评估时间序列模型'],
        outcomes: [
          '建立对时间结构、模式与时序数据独特陷阱的直觉认知',
          '理解分解、平稳性与多元预测的挑战',
          '在建立第一个模型前就构建可靠的训验划分与交叉验证方案',
          '针对具体问题选择并解读合适的评估指标（MAE、RMSE、MASE、分组指标）',
        ],
      },
      {
        phase: '阶段 2',
        title: 'PyTorch 与神经网络基础',
        summary:
          '从零学 PyTorch，构建并训练神经网络，深入理解支撑它们运作的优化机制。',
        chapters: ['第4章 · PyTorch 基础', '第5章 · 简单神经架构', '第6章 · 优化'],
        outcomes: [
          '流畅使用 PyTorch 张量、计算图与自动微分',
          '从零实现、训练并调试基于 PyTorch 模块的神经网络',
          '理解激活函数、损失函数与正则化技术',
          '应用梯度下降及其变体有效优化网络参数',
        ],
      },
      {
        phase: '阶段 3',
        title: 'Conformal 预测方法与神经预测架构',
        summary:
          '系统掌握主流神经预测架构，并将 Conformal 预测作为与模型无关的方法，为任意预测器生成经过校准的不确定性区间。',
        chapters: ['第7章 · Conformal 预测', '第8章 · 循环神经网络', '第9章 · Transformer', '第10章 · 其他神经结构'],
        outcomes: [
          '使用 Conformal 预测生成与分布无关的可靠预测区间',
          '用 RNN、LSTM、GRU 建模序列依赖关系',
          '实现并应用 Transformer 架构进行时序预测',
          '探索 MLP、图神经网络、KAN 与基础模型等备选方案',
          '根据数据结构与任务需求选择合适的架构类型',
        ],
      },
      {
        phase: '阶段 4',
        title: '全局模型、合成数据与概率预测',
        summary:
          '突破单序列建模的局限 — 跨序列集合训练全局模型，用 VAE 生成合成数据，并通过扩散模型输出完整的预测分布。',
        chapters: ['第11章 · 迁移学习与全局建模', '第12章 · 合成时间序列数据', '第13章 · 扩散模型'],
        outcomes: ['构建能在多条相关序列间泛化的全局预测模型', '生成逼真的合成时序数据，用于数据增强与测试', '将扩散模型作为概率预测方法，输出完整的预测分布而非单点预测'],
      },
      {
        phase: '阶段 5',
        title: '超越预测',
        summary:
          '将完整工具箱应用于分类、聚类、异常检测、嵌入表示与自监督表示学习。',
        chapters: ['第14章 · 时间序列分类', '第15章 · 时间序列聚类', '第16章 · 时序嵌入', '第17章 · 异常检测', '第18章 · 自监督学习'],
        outcomes: [
          '使用基于距离、基于特征与深度学习的方法对时间序列进行分类',
          '结合 TSCL 流程对时间序列进行聚类，并评估聚类质量',
          '学习并应用能捕捉时序动态特征的嵌入表示，支撑下游任务',
          '用监督与无监督方法检测异常，涵盖隔离森林、自适应阈值到“预测优先”异常检测等多种方法',
          '将自监督学习（对比预测编码）应用于构建无需标签的强大序列表示',
        ],
      },
    ],
  },

  // Purchase
  purchase: {
    sectionTitle: '购买本书',
    sectionSubtitle: '提供纸质版和数字版',
    options: [
      {
        name: 'Packt Publishing',
        description: '官方出版社 — 纸质书 & 电子书',
        icon: '📦',
        url: 'https://www.packtpub.com/en-de/product/time-series-with-pytorch-9781805120421',
        cta: '购买 / 访问',
        primary: true,
      },
      {
        name: 'Amazon.de',
        description: '德国站',
        icon: '🛒',
        url: 'https://amzn.eu/d/0gLhZ3LZ',
        cta: '购买',
        primary: false,
      },
      {
        name: 'Amazon.com',
        description: '美国站',
        icon: '🛒',
        url: 'https://a.co/d/03W7fd52',
        cta: '购买',
        primary: false,
      },
      {
        name: 'Amazon.co.uk',
        description: '英国站',
        icon: '🛒',
        url: 'https://amzn.eu/d/0eJoFEzT',
        cta: '购买',
        primary: false,
      },
      {
        name: "O'Reilly",
        description: 'O\'Reilly 在线数字版',
        icon: '📖',
        url: 'https://www.oreilly.com/library/view/time-series-with/9781805128182/',
        cta: '访问',
        primary: false,
      },
      {
        name: '代码仓库',
        description: 'Packt 官方配套代码仓库',
        icon: '💻',
        url: 'https://github.com/PacktPublishing/Time-Series-with-PyTorch',
        cta: '查看代码',
        primary: false,
      },
    ],
  },

  // Authors page
  authors: {
    sectionTitle: '作者介绍',
    sectionSubtitle: '认识本书背后的专家',
    expertiseLabel: '专业领域',
    learnMoreAbout: '了解更多关于作者',
    list: [
      {
        name: 'Graeme Davidson',
        title: 'Retail Express 首席数据科学家',
        bio: 'Graeme Davidson 是 Retail Express 的首席数据科学家，在那里他依据当代统计学习实践重新设计了公司的需求预测框架。他的经历横跨认知神经科学（研究内隐奖赏加工与人类决策）、广告分析，以及以研究为导向的需求预测。他活跃于多个数据科学 Slack 和 Discord 社区，偶尔参加预测竞赛。Packt 于 2022 年底联系他撰写这本书，这正是他当年一头扎进 ARIMA 的“兔子洞”时希望就存在的书，当时他在追寻超市究竟如何进行需求预测，以及量化研究者如何建模金融市场的答案。',
        expertise: ['时间序列预测', '生产级机器学习', '数据工程', 'PyTorch', '统计建模'],
        links: {
          github: 'https://github.com/AugustComte',
          linkedin: 'https://linkedin.com/in/graeme-r-davidson',
          website: '',
        },
        avatar: '👨‍🔬',
      },
      {
        name: '马磊（Lei Ma）',
        title: '由物理学家转型的时间序列数据科学家',
        bio: '马磊（Lei Ma）是一位由物理学家转型的数据科学家，专注于时间序列预测。他偏重理论研究，但也在住房、物流、电商和制造等多个行业应对过真实世界的预测挑战。马磊主导并交付了众多预测项目，将构建先进时间序列模型的深厚能力与面向业务全局洞察的战略方法相结合。他在线创作时间序列预测教程，并在 Graeme 邀请下加入本书合作。',
        expertise: ['深度学习', '时间序列分析', '神经 ODE', 'PyTorch', '科学机器学习'],
        links: {
          github: 'https://github.com/emptymalei',
          linkedin: 'https://linkedin.com/in/leima137',
          website: '',
        },
        avatar: '👨‍💻',
      },
    ],
  },

  // Erratum
  erratum: {
    sectionTitle: '勘误',
    sectionSubtitle: '已出版文本的更正和更新',
    intro:
      '我们努力确保所有内容的准确性。以下是已出版版本中已知的错误及其更正。如果您认为发现了未在此处列出的错误，请通过反馈页面告知我们。标记为已更正的条目已在 2026 年 6 月的电子书中更正；更早下载的版本和纸质书可能仍包含这些错误。',
    noErrors: '此版本尚未报告任何错误。',
    submitNote: '发现错误？请通过我们的',
    submitLink: '反馈页面',
    submitSuffix: '提交。',
    table: {
      edition: '版次',
      page: '页码',
      location: '位置',
      error: '错误',
      correction: '更正',
      reported: '报告日期',
      status: '状态',
    },
    status: {
      fixed: '当前电子书已更正',
      open: '未更正',
    },
    // Shares the English entries until translated.
    entries: en.erratum.entries,
  },

  // Feedback
  feedback: {
    sectionTitle: '反馈',
    sectionSubtitle: '我们期待听到您的声音',
    intro:
      '有问题、发现错误或想分享您对本书的体验？请通过以下任一渠道与我们联系。',
    channels: [
      {
        icon: '💬',
        title: '综合讨论',
        desc: '关于书中内容的问题、想法或综合讨论。',
        links: [
          { name: 'GitHub 讨论区', url: 'https://github.com/orgs/time-series-modeling/discussions' },
        ],
      },
      {
        icon: '🐙',
        title: '作者 GitHub 主页',
        desc: '可通过 GitHub 直接与作者联系。',
        links: [
          { name: 'Graeme (AugustComte)', url: 'https://github.com/AugustComte' },
          { name: 'Lei (emptymalei)', url: 'https://github.com/emptymalei' },
        ],
      },
      {
        icon: '💼',
        title: '作者 LinkedIn 主页',
        desc: '可通过 LinkedIn 与作者建立联系。',
        links: [
          { name: 'Graeme Davidson', url: 'https://linkedin.com/in/graeme-r-davidson' },
          { name: 'Lei Ma', url: 'https://linkedin.com/in/leima137' },
        ],
      },
    ],
    social: {
      title: '关注我们',
      links: [
        { name: 'GitHub', icon: '⚡', url: 'https://github.com/time-series-modeling' },
      ],
    },
  },

  // 工作坊
  workshop: {
    navTitle: '工作坊',
    title: 'Packt 2026 年 11 月 · 第二天：可视化讲解',
    subtitle:
      '零售需求预测中的神经网络、基础模型与进阶主题。Packt 预测训练营，2026 年 11 月 28–29 日。',
    intro:
      '配合第二天实验的短动画与交互式图表。所有数字均来自工作坊笔记本在完整数据集上的参考运行（全部 17,241 条合格序列）。',
    videosTitle: '动画',
    explore: '浏览交互式图表',
    back: '返回第二天概览',
    pages: {
      data: { title: '第二天 · 数据', lede: '一家零售商两年的周销量：17,241 条序列，附带价格、促销和五级商品层级。所有实验都使用全部序列。（图表说明为英文。）', card: '周总销量与训练 / 测试划分、每种需求类型的示例序列及真实预测、需求类型、销售速度分级与层级结构。' },
      methods: { title: '第二天 · 方法', lede: '每个组件讲一个概念。先拖动滑块，再读结论。这些组件使用模拟或简化数据。（图表说明为英文。）', card: '滚动起点评估、RMSSE、全局模型训练窗口、NHITS 分层、分位数损失、共形预测覆盖率上限、层级协调、Elo 评分与集成。' },
      models: { title: '第二天 · 模型', lede: '工作坊中每个模型如何工作，每个模型一个交互组件。尽量使用工作坊真实数据，示意图会注明。（图表说明为英文。）', card: 'Naive 与 SeasonalNaive、AutoETS、带单调约束的 LightGBM、N-BEATS、NHITS、DLinear、协变量如何输入，以及 Chronos-2 和 TimesFM。' },
      results: { title: '第二天 · 结果', lede: '工作坊笔记本参考运行（全部 17,241 条序列）的结果。除特别说明外为平均 RMSSE，越低越好；小于约 0.02 的差异在随机种子噪声范围内。（图表说明为英文。）', card: '最终排行榜、每个模型的全部评估指标、全天进展，以及每个实验一张图：训练成本、调参、促销、基础模型、层级协调、区间覆盖率与模型选择。' },
      rankings: { title: '第二天 · 两两对决', lede: '第二天幻灯片中 23 个模型的两两胜率，以及 Bradley–Terry 与 Elo 如何把 253 场对决变成每个模型的一个评分。随后是每个模型的说明、哪些模型打成平手、集成结果，以及与精度并列的价格响应。数据来自 notebook 10 的 2,000 条评估序列样本。（图表说明为英文。）', card: '选一个模型看它赢了谁，浏览完整的胜率矩阵，在真实的模型对上试用 Bradley–Terry 和 Elo 公式，并阅读最终排名：平手、集成与价格响应。' },
      embedding: { title: '第二天 · 附加：延迟嵌入', lede: '在全部 17,241 条工作坊序列上尝试 Takens 定理及相关工具（互信息、伪近邻、递归图、单纯形与 S-map 预测），并如实说明它们能看出什么、看不出什么。（图表说明为英文。）', card: '为真实序列构建延迟嵌入，选择 τ 和 m，阅读递归图，用替代数据检验非线性，并将基于嵌入的预测与工作坊模型比较。' },
    },
    footnote: '完整数据集（17,241 条序列）参考运行，2026 年 11 月 21 日：neuralforecast 3.2.2、mlforecast 1.1.0、statsforecast 2.1.1、hierarchicalforecast 1.5.3。实验 04（通过 timecopilot 运行的 Chronos-2，以及 TimesFM 2.5 200M）于同日在同一数据上以 CPU 运行。',
    videos: [
      { file: '01_dataset_tour.mp4', title: '数据集', desc: '整个门店（18,692 条序列，其中 17,241 条用于建模）两年的周销量、训练 / 验证 / 测试划分，以及每种需求类型的一条示例序列。' },
      { file: '03_nhits_stacks.mp4', title: 'NHITS：逐层叠加', desc: '第一层用少量点勾勒缓慢变化的形状，后续各层逐步补充细节，直到各层之和等于原序列。' },
      { file: '02_conformal_cap.mp4', title: '为什么逐序列共形预测的覆盖率上限约为 75 %', desc: '每条序列只有三个校准误差时，任何区间都无法保证 80 % 覆盖。增加校准分数或跨序列汇总即可解决。' },
      { file: '04_reconciliation.mp4', title: '层级协调', desc: '商品与总量预测不一致时，用三种方式使其相加一致：BottomUp、TopDown 与 MinTrace。' },
    ],
  },

  // Footer
  footer: {
    rights: '© 2026 Graeme Davidson & 马磊。保留所有权利。',
    builtWith: '使用',
    navigation: '导航',
  },
};
