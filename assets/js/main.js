/* ============================================================
   NOVA.DEV — 交互脚本
   ============================================================ */

/* ---------- 内容数据（替换这里即可修改博客内容） ---------- */
const posts = [
  {
    tag: "前端开发",
    date: "2026.11.28",
    read: "8 分钟",
    icon: "⚛️",
    color: "linear-gradient(135deg, #0e2a4a, #14305c)",
    title: "从零构建一个属于自己的设计系统",
    desc: "设计系统不只是组件库，它是一套关于一致性、可维护性与团队协作的工程方法论。记录我从零搭建 Design Token 体系的全过程。",
    content: `
      <p>设计系统的核心价值在于把「重复决策」变成「一次定义、处处使用」。这篇文章记录了我在项目中从零建立设计系统的完整过程。</p>
      <h3>1. 从 Design Token 开始</h3>
      <p>颜色、间距、圆角、阴影、字体 —— 所有视觉决策都应该被抽象成 Token，而不是散落在代码里的魔法数字。</p>
      <pre><code>:root {
  --color-primary: #22e5ff;
  --space-4: 16px;
  --radius-md: 12px;
}</code></pre>
      <h3>2. 组件分层</h3>
      <p>基础原子组件 → 复合组件 → 业务组件，逐层抽象，保证灵活性与一致性的平衡。切忌一开始就想覆盖所有场景。</p>
      <h3>3. 文档与协作</h3>
      <p>再好的系统如果没有文档，最终也会走向腐化。把使用示例、设计决策原因一并写进文档，让团队真正用起来。</p>`
  },
  {
    tag: "AI 探索",
    date: "2026.11.12",
    read: "6 分钟",
    icon: "🤖",
    color: "linear-gradient(135deg, #2a1a4a, #3d205c)",
    title: "把 AI 融入日常开发工作流：我的实践清单",
    desc: "从代码补全到自动化测试，从文档生成到架构 brainstorming —— AI 真正提升效率的地方，可能和你想的不太一样。",
    content: `
      <p>AI 不是替代思考，而是把思考的时间从重复劳动中解放出来。经过半年实践，我总结出几条真正有效的用法。</p>
      <h3>高效场景</h3>
      <p>样板代码生成、正则表达式编写、测试用例补充、错误信息解读 —— 这些高频低价值任务最适合交给 AI。</p>
      <h3>低效场景</h3>
      <p>需求模糊时的架构决策、涉及业务上下文的复杂逻辑、需要精确性的安全相关代码 —— 这些仍需人类主导。</p>
      <pre><code>提示词 = 角色 + 上下文 + 明确目标 + 约束条件</code></pre>
      <p>把 AI 当作一位需要清晰指令的结对伙伴，而不是万能的答案机器。</p>`
  },
  {
    tag: "效率工具",
    date: "2026.10.30",
    read: "5 分钟",
    icon: "🚀",
    color: "linear-gradient(135deg, #123a2e, #1a5140)",
    title: "我的 2026 开发工具链：效率提升 300% 的秘密",
    desc: "终端、编辑器、自动化脚本、笔记系统 —— 一套打磨多年的工作流分享，附完整配置与踩坑记录。",
    content: `
      <p>工具的价值不在于多，而在于形成一套顺畅的工作流。这是我目前日常使用的核心工具组合。</p>
      <h3>编辑器与终端</h3>
      <p>VS Code + 一套克制的插件组合，配合 zsh、tmux 与 fzf，把上下文切换成本降到最低。</p>
      <h3>自动化</h3>
      <p>用脚本处理重复工作：项目初始化、提交信息规范检查、部署前检查清单。一次性投入，长期收益。</p>
      <pre><code># 快捷创建项目
alias newproj='npm create vite@latest'</code></pre>
      <p>记住：工具应该服务于思考，而不是成为折腾的目的本身。</p>`
  },
  {
    tag: "架构设计",
    date: "2026.10.08",
    read: "10 分钟",
    icon: "🧩",
    color: "linear-gradient(135deg, #3a2a12, #5c411a)",
    title: "微服务还是单体？一个后端开发者的冷静思考",
    desc: "没有银弹。从团队规模、业务复杂度、部署能力三个维度，聊聊如何做出更理性的架构选型。",
    content: `
      <p>架构选型最忌讳的是追新。微服务解决的问题是组织协作与独立部署，但它同时引入了分布式系统的所有复杂度。</p>
      <h3>什么时候用单体</h3>
      <p>团队小于 10 人、业务还在快速验证期、缺乏成熟的运维体系 —— 模块化单体几乎总是更好的选择。</p>
      <h3>什么时候拆微服务</h3>
      <p>团队规模扩大、不同模块有明显不同的扩缩容需求、具备完善的 CI/CD 与可观测性基础设施。</p>
      <pre><code>先模块化，再服务化。不要反过来。</code></pre>
      <p>好的架构是演进出来的，不是设计出来的。</p>`
  },
  {
    tag: "设计与体验",
    date: "2026.09.21",
    read: "7 分钟",
    icon: "🎨",
    color: "linear-gradient(135deg, #3a1430, #5c1e4a)",
    title: "让界面「活」起来：微交互设计的 7 个原则",
    desc: "好的动效不是装饰，而是反馈。聊聊如何用微交互提升产品的质感与可用性。",
    content: `
      <p>微交互是产品与用户之间的无声对话。它告诉用户「发生了什么」「正在发生什么」「接下来会发生什么」。</p>
      <h3>核心原则</h3>
      <p>及时反馈、自然过渡、保持克制、语义清晰、可中断、性能优先、尊重无障碍偏好。</p>
      <pre><code>@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}</code></pre>
      <p>动效的目标是降低认知负担，而不是炫技。当你犹豫要不要加动画时，答案通常是不加。</p>`
  },
  {
    tag: "随笔",
    date: "2026.08.15",
    read: "4 分钟",
    icon: "🌱",
    color: "linear-gradient(135deg, #1b2a4a, #2c3f66)",
    title: "写代码五年后，我重新理解了「长期主义」",
    desc: "关于技术成长、职业选择与保持热情的一些真诚想法。写给同样在路上的你。",
    content: `
      <p>五年里，我见过太多人追着框架跑，最后什么也没留下。技术会过时，但解决问题的能力不会。</p>
      <h3>扎实基础</h3>
      <p>操作系统、网络、数据结构、编译原理 —— 这些看似「没用」的知识，决定了你能走多远。</p>
      <h3>输出倒逼输入</h3>
      <p>写博客、做分享、参与开源。教会别人的过程，才是真正学懂的过程。</p>
      <p>保持好奇，保持耐心。种一棵树最好的时间是十年前，其次是现在。</p>`
  }
];

const projects = [
  {
    icon: "📊",
    name: "Nova Analytics",
    status: "● LIVE",
    desc: "一个轻量级的实时数据分析平台，支持可视化埋点、漏斗分析与实时看板，单体架构也能撑起百万级日活。",
    tech: ["React", "TypeScript", "Node.js", "ClickHouse"],
    links: [{ label: "查看演示 →", href: "#" }, { label: "源码 →", href: "https://github.com" }]
  },
  {
    icon: "🛠️",
    name: "Devkit CLI",
    status: "● OPEN SOURCE",
    desc: "开发者效率工具集：项目脚手架、Git 工作流助手、一键环境配置。把重复操作压缩成一行命令。",
    tech: ["Go", "CLI", "Shell"],
    links: [{ label: "GitHub →", href: "https://github.com" }, { label: "文档 →", href: "#" }]
  },
  {
    icon: "🎨",
    name: "Pixel Lab",
    status: "● IN PROGRESS",
    desc: "基于 WebGL 的创意视觉实验场，提供实时着色器编辑、粒子系统预设与生成艺术导出。",
    tech: ["WebGL", "Three.js", "GLSL", "Vite"],
    links: [{ label: "在线体验 →", href: "#" }]
  },
  {
    icon: "📝",
    name: "Markdown Flow",
    status: "● LIVE",
    desc: "专注写作的 Markdown 编辑器，支持实时预览、图床上传、多端同步与一键发布到静态站点。",
    tech: ["Vue 3", "Vite", "IndexedDB", "Cloud"],
    links: [{ label: "开始写作 →", href: "#" }, { label: "源码 →", href: "https://github.com" }]
  }
];

/* ---------- 渲染文章 ---------- */
const postGrid = document.getElementById('postGrid');
postGrid.innerHTML = posts.map((p, i) => `
  <article class="post-card reveal" style="--d:${(i % 3) * .08}s" data-index="${i}" tabindex="0" role="button" aria-label="阅读：${p.title}">
    <div class="post-thumb" style="background:${p.color}"><span class="post-icon">${p.icon}</span></div>
    <div class="post-body">
      <div class="post-meta"><span class="post-tag">${p.tag}</span><span>${p.date}</span></div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="post-footer"><span>${p.read}阅读</span><span class="post-read">阅读全文 →</span></div>
    </div>
  </article>
`).join('');

/* ---------- 渲染项目 ---------- */
document.getElementById('projectGrid').innerHTML = projects.map((p, i) => `
  <article class="project-card reveal" style="--d:${(i % 2) * .1}s">
    <div class="project-head">
      <span class="project-logo">${p.icon}</span>
      <div><h3>${p.name}</h3><span class="live">${p.status}</span></div>
    </div>
    <p>${p.desc}</p>
    <div class="tech-stack">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
    <div class="project-links">${p.links.map(l => `<a href="${l.href}" ${l.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${l.label}</a>`).join('')}</div>
  </article>
`).join('');

/* ---------- 文章弹窗 ---------- */
const modal = document.getElementById('articleModal');
function openArticle(index) {
  const p = posts[index];
  document.getElementById('articleContent').innerHTML = `
    <div class="article-cover" style="background:${p.color}">${p.icon}</div>
    <span class="post-tag">${p.tag}</span>
    <h2 style="margin-top:14px">${p.title}</h2>
    <div class="article-meta">${p.date} &nbsp;·&nbsp; 约 ${p.read}阅读</div>
    ${p.content}
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
function closeArticle() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
postGrid.addEventListener('click', e => {
  const card = e.target.closest('.post-card');
  if (card) openArticle(Number(card.dataset.index));
});
postGrid.addEventListener('keydown', e => {
  const card = e.target.closest('.post-card');
  if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openArticle(Number(card.dataset.index)); }
});
modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeArticle(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeArticle(); });

/* ---------- 打字机效果 ---------- */
const words = ["创意开发者", "全栈工程师", "设计爱好者", "终身学习者"];
let wordIndex = 0, charIndex = 0, deleting = false;
const typingEl = document.getElementById('typing');
function typeLoop() {
  const word = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typingEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 90 : 150;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 400; }
  setTimeout(typeLoop, delay);
}
typeLoop();

const cmdEl = document.getElementById('typeCmd');
const command = "npm run build -- --optimize";
let cmdIndex = 0;
function typeCmd() {
  if (cmdIndex <= command.length) { cmdEl.textContent = command.slice(0, cmdIndex++); setTimeout(typeCmd, 65); }
  else setTimeout(() => { cmdIndex = 0; typeCmd(); }, 3200);
}
setTimeout(typeCmd, 1200);

/* ---------- 数字滚动 ---------- */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const duration = 1400;
  const start = performance.now();
  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = target;
  }
  requestAnimationFrame(frame);
}

/* ---------- 滚动入场 / 导航高亮 ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in-view');
    entry.target.querySelectorAll?.('.skill-bar i').forEach(bar => bar.classList.add('in-view'));
    if (entry.target.classList.contains('hero-stats')) entry.target.querySelectorAll('[data-count]').forEach(animateCount);
    observer.unobserve(entry.target);
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal, .hero-stats').forEach(el => observer.observe(el));

const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('visible', window.scrollY > 500);
  const pos = window.scrollY + window.innerHeight * .35;
  let current = '';
  sections.forEach(s => { if (s.offsetTop <= pos) current = s.id; });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 移动端菜单 ---------- */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.classList.remove('open');
}));

/* ---------- 卡片鼠标跟随光晕 ---------- */
postGrid.addEventListener('mousemove', e => {
  const card = e.target.closest('.post-card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

/* ---------- 粒子背景 ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
function initParticles() {
  resizeCanvas();
  const count = Math.min(70, Math.floor(window.innerWidth / 18));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.4 + .3,
    vx: (Math.random() - .5) * .28,
    vy: (Math.random() - .5) * .28,
    a: Math.random() * .5 + .15
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(120, 200, 255, ${p.a})`;
    ctx.fill();
  });
  // 连线
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(100, 180, 255, ${.1 * (1 - dist / 110)})`;
        ctx.lineWidth = .6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
initParticles();
drawParticles();
window.addEventListener('resize', initParticles);

/* ---------- 年份 ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
