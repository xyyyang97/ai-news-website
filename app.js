const sourceNews = [
  {
    id: 1,
    title: 'Meta 发布新一代多模态模型，强化长上下文检索能力',
    desc: '新模型在长文档推理和图文联合分析上表现提升，支持更复杂的工作流自动化。',
    category: '模型',
    source: '科技日报',
    time: '刚刚',
    popularity: 129,
  },
  {
    id: 2,
    title: '国内云厂商联合发布企业级推理平台，强调安全与可追溯',
    desc: '平台新增审计日志、模型版本锁定和访问策略，面向行业客户提供更细粒度权限控制。',
    category: '产业',
    source: '36氪',
    time: '20 分钟前',
    popularity: 104,
  },
  {
    id: 3,
    title: '开源社区发布 3B 参数轻量级工具模型，支持本地私有部署',
    desc: '该模型定位在低算力场景，提供本地化微调接口和 API 兼容层，适合私有化落地。',
    category: '研究',
    source: '机器之心',
    time: '34 分钟前',
    popularity: 83,
  },
  {
    id: 4,
    title: '某头部应用上线 AI 助手重构入口，日活提升 12%',
    desc: '新版本增加任务串行、上下文延续和团队共享功能，重点改善中小团队协作体验。',
    category: '应用',
    source: '财经网',
    time: '1 小时前',
    popularity: 96,
  },
  {
    id: 5,
    title: '欧盟发布生成内容透明化草案，企业 API 合规要求更明确',
    desc: '新版政策强调模型输出来源标注，平台需增强模型决策可解释性与风险提示。',
    category: '政策',
    source: '界面新闻',
    time: '2 小时前',
    popularity: 76,
  },
  {
    id: 6,
    title: '大学实验室发布“可验证推理”框架，减少幻觉率',
    desc: '研究团队展示了一种基于检索与约束校验的推理闭环，显著降低关键任务失真。',
    category: '研究',
    source: '量子位',
    time: '3 小时前',
    popularity: 68,
  },
  {
    id: 7,
    title: 'AIGC 创作者平台新增作品版权分账与签约审核工作台',
    desc: '平台通过创作者身份认证和自动检测模型，缩短内容上架审核周期。',
    category: '应用',
    source: '少数派',
    time: '4 小时前',
    popularity: 64,
  },
  {
    id: 8,
    title: '硬件供应链发布 AI 芯片新路线图，聚焦边缘低功耗推理',
    desc: '厂商预计到年底发布面向车规与安防的新一代低功耗 AI 加速芯片。',
    category: '产业',
    source: 'IT之家',
    time: '5 小时前',
    popularity: 57,
  },
];

const newsState = {
  category: '全部',
  keyword: '',
  sort: 'latest',
};

const newsListEl = document.getElementById('newsList');
const countEl = document.getElementById('count');
const searchInput = document.getElementById('search');
const searchBtn = document.getElementById('searchBtn');
const sortRecent = document.getElementById('sortRecent');
const sortHot = document.getElementById('sortHot');

function formatDateLabel(item, index) {
  if (item.time.includes('小时前') || item.time.includes('分钟前') || item.time.includes('分')) {
    return item.time;
  }
  if (index < 2) {
    return '刚刚';
  }
  return item.time;
}

function render() {
  const key = newsState.keyword.trim().toLowerCase();
  const filtered = sourceNews
    .filter((item) => {
      const categoryMatch = newsState.category === '全部' || item.category === newsState.category;
      const keywordMatch =
        key.length === 0 ||
        item.title.toLowerCase().includes(key) ||
        item.desc.toLowerCase().includes(key) ||
        item.source.toLowerCase().includes(key);
      return categoryMatch && keywordMatch;
    })
    .sort((a, b) => {
      if (newsState.sort === 'hot') {
        return b.popularity - a.popularity;
      }
      return a.id - b.id;
    });

  newsListEl.innerHTML = '';
  countEl.textContent = `共 ${filtered.length} 条`;

  filtered.forEach((item, index) => {
    const article = document.createElement('article');
    article.className = 'news-card';

    article.innerHTML = `
      <p class="meta">
        <span>${item.source}</span>
        <span>•</span>
        <span>${formatDateLabel(item, index)}</span>
        <span class="tag">${item.category}</span>
      </p>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <a href="#">阅读全文</a>
    `;

    newsListEl.appendChild(article);
  });
}

function bindCategory() {
  const categoryButtons = document.querySelectorAll('.category');
  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach((node) => node.classList.remove('active'));
      btn.classList.add('active');
      newsState.category = btn.dataset.category;
      render();
    });
  });
}

function bindSearch() {
  searchBtn.addEventListener('click', () => {
    newsState.keyword = searchInput.value;
    render();
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      newsState.keyword = event.target.value;
      render();
    }
  });
}

function bindSort() {
  sortRecent.addEventListener('click', () => {
    sortRecent.classList.add('active');
    sortHot.classList.remove('active');
    newsState.sort = 'latest';
    render();
  });

  sortHot.addEventListener('click', () => {
    sortHot.classList.add('active');
    sortRecent.classList.remove('active');
    newsState.sort = 'hot';
    render();
  });
}

bindCategory();
bindSearch();
bindSort();
render();
