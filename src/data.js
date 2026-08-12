export const site = {
  title: '计算机专业学习路线',
  en: 'Computer Science Roadmap',
  tag: 'ROADMAP v1.0',
  desc: '一条面向本科生的循序渐进学习路径：从工具与环境，到编程、数学、核心专业课，再到实践与进阶。每步都附上精选的免费/经典资源。',
  author: 'SZhang0314',
}

export const phases = [
  { step: '00', title: '工具与环境', tagline: '先把生产力工具装好' },
  { step: '01', title: '编程入门', tagline: '会读写一段代码' },
  { step: '02', title: '数学基础', tagline: '计算机的地基' },
  { step: '03', title: '核心专业课', tagline: '科班四大件' },
  { step: '04', title: '实践与工程', tagline: '把代码变成作品' },
  { step: '05', title: '进阶方向', tagline: '找到热爱的领域' },
  { step: '06', title: '求职与深造', tagline: '走向下一站' },
]

export const stages = [
  {
    step: '00',
    title: '工具与环境',
    desc: '正式学习前，先把笔和枪备好：能在终端里敲命令、会用编辑器、了解 Linux 与 Git。这一步建立的工具思维会贯穿整个职业生涯。',
    milestone: '能用命令行完成文件管理，会用 VS Code 写代码并运行',
    tips: ['不要怕报错，把报错当作信息阅读', '记住一个原则：“自动化一切重复劳动”', '先装 Linux（WSL 或虚拟机）后，编程体验会好一大截'],
    resources: [
      { type: 'course', name: '计算机教育中缺失的一课（The Missing Semester）', desc: 'MIT 出品的实战课：终端、编辑器、Git、调试，中文翻译完整。', url: 'https://missing-semester-cn.github.io/' },
      { type: 'platform', name: 'CS自学指南（CSDIY）', desc: '覆盖主流 CS 课程的精选自学路线，选课之前先来这里看看。', url: 'https://csdiy.wiki/' },
      { type: 'tool', name: 'Visual Studio Code', desc: '最流行好用的代码编辑器，插件生态丰富。', url: 'https://code.visualstudio.com/' },
      { type: 'platform', name: '菜鸟教程 · Linux', desc: '中文入门 Linux 命令与常见操作，适合随时查阅。', url: 'https://www.runoob.com/linux/linux-tutorial.html' },
    ],
  },
  {
    step: '01',
    title: '编程入门',
    desc: '选择第一门语言把它学扎实。建议 C 或 Python 起步：C 让你理解内存与底层，Python 让你快速产出。同时修一门计算机导论累计全局观。',
    milestone: '独立完成一个 200 行以上的小项目（如学生成绩管理系统）',
    tips: ['动手敲 > 只看书，每天至少 20 行代码', '把练习题“稍作修改”再写一遍，往往收获最大', '养成搜索报错：把错误信息原样贴进搜索引擎'],
    resources: [
      { type: 'course', name: '翁恺 · C 语言程序设计', desc: '浙江大学公开课，B 站免费，公认最好的中文 C 语言入门。', url: 'https://www.bilibili.com/video/BV1bx411R7PC' },
      { type: 'book', name: '《C 程序设计语言》（K&R）', desc: 'C 语言作者亲著，薄薄一本，越读越有味道的“圣经”。' },
      { type: 'book', name: '《Python 编程：从入门到实践》', desc: 'Python 经典入门书，示例贴近实际，配合练习效果佳。' },
      { type: 'platform', name: '廖雪峰 · Python 教程', desc: '免费的知名中文 Python 入门教程，网页可直接阅读。', url: 'https://liaoxuefeng.com/books/python/python3/' },
      { type: 'course', name: '哈佛 CS50：计算机科学导论', desc: '全球口碑第一的入门课，英文带字幕，帮你建立完整计算机视野。', url: 'https://cs50.harvard.edu/x/' },
    ],
  },
  {
    step: '02',
    title: '数学基础',
    desc: '高等数学、线性代数、概率论与数理统计、离散数学，是理解算法复杂度、机器学习模型和数据结构的前提。不求渊博，但求“够用且能推导”。',
    milestone: '能随手推出矩阵乘法与贝叶斯公式，理解 O(n log n) 复杂度',
    tips: ['把数学题和代码对应起来：写个小脚本验证公式', '可视化资源（如 3Blue1Brown）能极大降低理解成本', '离散数学与算法课衔接最紧，务必学扎实'],
    resources: [
      { type: 'course', name: 'MIT 18.06 线性代数', desc: 'Gilbert Strang 的经典公开课，理论+应用结合得最好的一门线代。', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
      { type: 'course', name: '3Blue1Brown · 线性代数本质', desc: '用动画直观解释线性代数核心概念，B 站有官方中文翻译。', url: 'https://www.bilibili.com/video/BV1ys411472E' },
      { type: 'book', name: '《概率论与数理统计》（浙大版）', desc: '国内高校最通用的概率论教材，考研也用它。' },
      { type: 'book', name: '《离散数学及其应用》（Rosen）', desc: '离散数学经典教材，覆盖逻辑、集合、图论等核心内容。' },
      { type: 'platform', name: 'Khan Academy · 数学', desc: '从算术到微积分、概率，适合查漏补缺打基础。', url: 'https://www.khanacademy.org/' },
    ],
  },
  {
    step: '03',
    title: '核心专业课（科班“四大件”）',
    desc: '数据结构与算法、计算机组成原理、操作系统、计算机网络（加上数据库）构成了计算机专业的骨架。这是拉开差距的关键阶段，值得投入最多时间。',
    milestone: '能手撕常用数据结构和经典算法，画出并讲清一台计算机从启动到跑起进程的全过程',
    tips: ['每门课配一个“大作业”，比如自己写个简易 Shell', '多门课其实是同一套思想（如“缓存”），试着横向联系', '书坑很深，优先跟完一门成熟网课再回到经典教材精读'],
    resources: [
      { type: 'course', name: '中国大学 MOOC · 浙大数据结构', desc: '陈越、何钦铭主讲，国内最经典的数据结构公开课之一。', url: 'https://www.icourse163.org/course/ZJU-93001' },
      { type: 'book', name: '《算法导论》（CLRS）', desc: '算法领域的“教科书中的教科书”，按需精读重点章节即可。' },
      { type: 'course', name: 'CMU 15-213 / CSAPP', desc: '深入理解计算机系统配套课程，把程序、汇编、内存一次讲透。', url: 'http://csapp.cs.cmu.edu/' },
      { type: 'course', name: '巧妙之旅 OS（南大 jyy）', desc: '南京大学操作系统公开课，配合 xv6 实践，被公认“很硬核很爽”。', url: 'https://jyywiki.cn/OS/2024/' },
      { type: 'course', name: 'MIT 6.828 / xv6', desc: '动手实现一个迷你操作系统，操作系统的终极实习课。', url: 'https://pdos.csail.mit.edu/6.828/' },
      { type: 'course', name: '斯坦福 CS144：计算机网络', desc: '从实现 TCP 协议栈的角度理解网络，含完整 Lab。', url: 'https://cs144.github.io/' },
      { type: 'course', name: 'CMU 15-445：数据库系统', desc: '从零实现一个数据库引擎，数据库方向首选课。', url: 'https://15445.courses.cs.cmu.edu/' },
      { type: 'platform', name: 'OI-Wiki', desc: '免费的算法与数据结构竞赛知识库，中文、内容极全。', url: 'https://oi-wiki.org/' },
    ],
  },
  {
    step: '04',
    title: '实践与工程',
    desc: '把学过的东西放进真实项目：学 Git 做版本管理，参加竞赛与开源，动手造轮子。作品集是写在简历上最有力的证明。',
    milestone: '有一个自己的 GitHub 仓库：包含 2 个以上可运行的项目，README 规范',
    tips: ['选项目遵循“小而完整”：能跑、能看、能部署', '刷题贵在坚持：每天 1 道，比周末突击 20 道更有效', '多给开源项目提 issue / 读别人的优秀代码'],
    resources: [
      { type: 'tool', name: 'Pro Git（中文版）', desc: '官方 Git 权威教程，免费开源，中文翻译完整。', url: 'https://git-scm.com/book/zh/v2' },
      { type: 'platform', name: '廖雪峰 · Git 教程', desc: '中文 Git 快速入门，十几分钟就能上手常用操作。', url: 'https://liaoxuefeng.com/books/git/' },
      { type: 'platform', name: 'LeetCode 力扣', desc: '算法刷题第一站，面试笔试的高频考点都在这。', url: 'https://leetcode.cn/' },
      { type: 'platform', name: '洛谷', desc: '国内最活跃的 OJ，竞赛生入门必备，题解资源丰富。', url: 'https://www.luogu.com.cn/' },
      { type: 'platform', name: 'freeCodeCamp', desc: '免费学习 Web 开发并积累真实项目，可拿免费认证。', url: 'https://www.freecodecamp.org/' },
      { type: 'platform', name: 'GitHub', desc: '全球最大的代码托管平台，把每次练习都 push 上来。', url: 'https://github.com/' },
    ],
  },
  {
    step: '05',
    title: '进阶方向',
    desc: '基础打牢后选择一个方向深耕：人工智能、系统、安全、网络等。这里以 AI 方向为例，覆盖从机器学习到论文阅读的完整路径。',
    milestone: '能读懂一篇顶会论文的“方法”部分，并能跑通一个开源模型',
    tips: ['方向选择看兴趣×前景×师资，别只看哪个热门', '先广度后深度：方向简介都了解一遍再选突破口', '论文笔记用 Notion/Obsidian 坚持记录，厚积薄发'],
    resources: [
      { type: 'course', name: '吴恩达 · 机器学习（Coursera）', desc: '机器学习入门最经典课程，概念讲解清晰无代沟。', url: 'https://www.coursera.org/learn/machine-learning' },
      { type: 'book', name: '《动手学深度学习》（李沐）', desc: '理论与实践并重的中文深度学习教材, 代码可运行。', url: 'https://zh.d2l.ai/' },
      { type: 'course', name: '吴恩达 · 深度学习专项', desc: '从神经网络到序列模型五大专项，AI 求职标配。', url: 'https://www.coursera.org/specializations/deep-learning' },
      { type: 'platform', name: 'arXiv', desc: '论文预印本平台，AI 领域最新研究都先发这里。', url: 'https://arxiv.org/' },
      { type: 'tool', name: 'Google Scholar', desc: '学术搜索引擎，查论文、看引用、跟踪学者。', url: 'https://scholar.google.com/' },
    ],
  },
  {
    step: '06',
    title: '求职与深造',
    desc: '无论投实习还是升学，都需要系统准备：算法题保持手感、把常考基础整理成体系（“八股”）、打磨简历与作品集。',
    milestone: '简历上有 2+ 项目 + 1 段实习/科研，能流利讲清每个项目',
    tips: ['提前 1 个学期准备，不要秋招/复试前才冲刺', '面试是“讲出来”：找同学模拟面试，比背书有效', '尽早实习/联系导师，信息差往往比能力差更致命'],
    resources: [
      { type: 'platform', name: '牛客网', desc: '笔试/面试题库 + 校招信息，求职必备。', url: 'https://www.nowcoder.com/' },
      { type: 'book', name: '小林 coding', desc: '免费优质的中文“计算机八股”知识库，面试前系统过一遍。', url: 'https://xiaolincoding.com/' },
      { type: 'platform', name: 'LeetCode 力扣', desc: '继续刷题保持手感，Hot 100 优先。', url: 'https://leetcode.cn/' },
      { type: 'platform', name: 'LinkedIn / BOSS 直聘', desc: '建好专业档案，海内外实习机会都在这里流动。', url: 'https://www.linkedin.com/' },
    ],
  },
]

export const typeMeta = {
  book: { label: '教材 · 书籍', color: 'cyan' },
  course: { label: '公开课', color: 'purple' },
  platform: { label: '学习平台', color: 'magenta' },
  tool: { label: '工 具', color: 'green' },
}