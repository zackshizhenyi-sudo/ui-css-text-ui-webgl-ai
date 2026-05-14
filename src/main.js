import './style.css'
import worldMap from './assets/world-map.png'
import campScene from './assets/camp-scene.png'
import workshopScene from './assets/workshop-scene.png'
import boardScene from './assets/board-scene.png'
import shrineScene from './assets/shrine-scene.png'

const icons = {
  camp: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path class="icon-fill wood" d="M16 62 48 34l32 28v20H16z"/>
      <path class="icon-stroke" d="M11 61 48 28l37 33M28 82V61h40v21M42 82V66h12v16"/>
      <path class="icon-fill fire" d="M48 26c6 9-4 13 3 21 2-8 12-11 11-22 12 13 15 33-5 43-13 6-31-2-30-18 1-9 8-13 10-25 3 7 6 10 11 1z"/>
      <path class="icon-stroke ember" d="M34 74c7-5 20-5 28 0"/>
    </svg>`,
  workshop: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path class="icon-fill stone" d="M33 83h30l-5-57H38z"/>
      <path class="icon-stroke" d="M35 83h26M39 25h18l5 58H34zM30 31h36M32 48h32M35 65h26"/>
      <circle class="icon-fill rune" cx="48" cy="16" r="10"/>
      <path class="icon-stroke glowline" d="M48 6v-5M48 26v54M39 16h18M43 55h10"/>
    </svg>`,
  board: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path class="icon-fill wood" d="M18 25h60v42H18z"/>
      <path class="icon-stroke" d="M18 25h60v42H18zM28 67v18M68 67v18M13 33h70"/>
      <path class="paper" d="M30 34h18v23H30zM52 32h14v28H52z"/>
      <circle class="seal" cx="48" cy="58" r="6"/>
      <path class="icon-stroke" d="M33 40h10M33 47h8M55 39h7M55 47h7"/>
    </svg>`,
  shrine: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path class="icon-fill stone" d="M21 80V47c0-16 11-28 27-28s27 12 27 28v33H58V49c0-6-4-10-10-10s-10 4-10 10v31z"/>
      <path class="icon-stroke" d="M21 80V47c0-16 11-28 27-28s27 12 27 28v33M37 80V49c0-7 4-11 11-11s11 4 11 11v31M28 61h9M59 61h9"/>
      <path class="icon-stroke glowline" d="M48 24v8M42 29h12M48 45v23"/>
      <circle class="icon-fill rune" cx="48" cy="71" r="5"/>
    </svg>`
}

const scenes = {
  camp: {
    id: 'camp',
    title: '旅人营火档案',
    subtitle: 'CAMP LEDGER',
    promptLabel: '调查营地',
    backgroundAsset: campScene,
    hotspotPosition: { left: 23, top: 67 },
    icon: icons.camp,
    type: 'profile',
    contentBlocks: {
      stats: [
        ['冒险者', 'ZackShi'],
        ['职业', 'AI Product Manager / AI 产品炼金术士'],
        ['等级', 'LV.27'],
        ['所在地', '北京']
      ],
      motto: '在大模型的旷野上，把不确定性炼成产品。',
      intro:
        '聚焦 AI 产品 0→1、需求定义、用户场景拆解、Prompt / Agent 工作流、数据反馈和上线迭代。',
      contacts: ['邮箱 zack@example.com', '微信 zack-ai-pm'],
      quest: '寻找下一个有意思的 AI 0→1 机会。'
    }
  },
  workshop: {
    id: 'workshop',
    title: 'ANCIENT SLATE — RUNE LIBRARY',
    subtitle: '技能符文库',
    promptLabel: '进入古代工坊',
    backgroundAsset: workshopScene,
    hotspotPosition: { left: 72, top: 37 },
    icon: icons.workshop,
    type: 'skills',
    contentBlocks: [
      ['AI 产品能力', ['需求分析', '用户场景拆解', 'Prompt 设计', 'Agent 工作流', '模型能力边界验证', '上线迭代']],
      ['原型与协作', ['Axure', 'Figma', 'Notion', '飞书', '语雀']],
      ['数据与办公', ['Excel', 'Google Sheets', 'SQL 基础', '数据看板', '指标分析']],
      ['AI 工具库', ['ChatGPT', 'Claude', 'Cursor', 'Codex', 'Perplexity', 'Midjourney', '即梦']],
      ['内容与设计', ['Photoshop / Canva 基础', '剪映 / CapCut', '运营文案', '落地页结构']],
      ['技术理解', ['HTML / CSS / JavaScript 基础', 'API', 'Webhook', 'RAG', '埋点方案', '验收用例']]
    ]
  },
  board: {
    id: 'board',
    title: '驿站冒险委托',
    subtitle: 'QUEST NOTICE BOARD',
    promptLabel: '查看冒险委托',
    backgroundAsset: boardScene,
    hotspotPosition: { left: 78, top: 66 },
    icon: icons.board,
    type: 'projects',
    contentBlocks: [
      {
        name: 'AI Agent 客服工作流',
        difficulty: '★★★★☆',
        brief: '为高频售后场景设计多轮问答、工单分流和人工接管链路。',
        role: '定义意图分类、知识命中、兜底策略和质检指标，推进 Prompt 与流程验收。',
        reward: '首轮问题解决率提升 28%，人工转接量下降 19%。'
      },
      {
        name: '企业知识库 RAG 助手',
        difficulty: '★★★★★',
        brief: '把分散制度、FAQ 和业务文档转化为可追溯的内部问答助手。',
        role: '拆解检索场景、设计引用展示、制定幻觉检查与灰度上线策略。',
        reward: '试点团队资料查询耗时降低 42%，有效反馈闭环 120+ 条。'
      },
      {
        name: 'AI 内容生成工具',
        difficulty: '★★★☆☆',
        brief: '面向运营同学搭建批量标题、短文案和落地页结构生成能力。',
        role: '设计模板参数、风格约束、改写链路和人工审核工作台。',
        reward: '单条内容生产时间从 18 分钟降至 6 分钟。'
      },
      {
        name: 'AI 功能数据看板',
        difficulty: '★★★★☆',
        brief: '跟踪 AI 功能从调用、命中、采纳到留存的核心漏斗。',
        role: '定义埋点口径、看板指标、异常归因标签和周迭代复盘模板。',
        reward: '让模型效果、用户价值和成本变化可被同一张图解释。'
      }
    ]
  },
  shrine: {
    id: 'shrine',
    title: '试炼神庙 · 旅途记录',
    subtitle: 'TRIAL CHRONICLE',
    promptLabel: '翻阅旅途记录',
    backgroundAsset: shrineScene,
    hotspotPosition: { left: 48, top: 55 },
    icon: icons.shrine,
    type: 'career',
    contentBlocks: [
      {
        tier: '第三试炼 · 大师级',
        role: 'AI Product Manager',
        time: '2024–至今',
        company: '公司占位',
        focus: 'AI 助手类产品 0→1',
        outputs: ['定义 Agent 场景边界与 MVP 路线', '搭建效果评估和反馈闭环', '推进从内测到上线的迭代节奏']
      },
      {
        tier: '第二试炼 · 资深级',
        role: 'Product Manager',
        time: '2022–2024',
        company: '公司占位',
        focus: '数据看板、增长工具、用户反馈闭环',
        outputs: ['沉淀指标体系和分析看板', '设计增长实验与活动工具', '建立用户反馈分层处理机制']
      },
      {
        tier: '第一试炼 · 见习',
        role: 'Product Intern',
        time: '2021–2022',
        company: '公司占位',
        focus: 'PRD、竞品分析、测试验收、帮助文档',
        outputs: ['完成需求文档与原型说明', '输出竞品拆解和测试用例', '维护帮助中心和上线验收清单']
      }
    ]
  }
}

let activeScene = null
let lastVisited = null
let focusedHotspot = 'camp'
let introVisible = sessionStorage.getItem('zackshi-entered') !== '1'
let worldNotice = '选择地图地点，进入 ZackShi 的 AI 产品冒险档案。'

const app = document.querySelector('#app')

const decorZones = [
  {
    id: 'wildling',
    label: '荒野小怪营地',
    text: '危险区域 · 需求不清会召来混乱的小怪',
    left: 86,
    top: 76,
    kind: 'danger',
    glyph: '♨'
  },
  {
    id: 'beastlord',
    label: '雪岭兽王',
    text: '警告 · 高复杂度项目，需要足够的验证与耐心',
    left: 15,
    top: 38,
    kind: 'danger',
    glyph: '♞'
  },
  {
    id: 'leafling',
    label: '叶灵彩蛋',
    text: '叽！你发现了一个小洞察：好产品先解决一个真实场景。',
    left: 56,
    top: 70,
    kind: 'secret',
    glyph: '✣'
  }
]

function render() {
  app.innerHTML = `
    <main class="adventure-shell ${activeScene ? 'scene-open' : 'map-open'}">
      <div class="transition-veil" aria-hidden="true"></div>
      ${introVisible ? renderIntro() : ''}
      ${activeScene ? renderScene(scenes[activeScene]) : renderMap()}
    </main>
  `
  bindEvents()
}

function renderIntro() {
  return `
    <section class="intro-gate" aria-label="进入 ZackShi 的冒险地图">
      <div class="intro-bg"></div>
      <div class="intro-mark" aria-hidden="true">
        <span></span>
      </div>
      <p class="intro-kicker">AI PM OPEN WORLD</p>
      <h1>ZackShi</h1>
      <p class="intro-copy">在大模型的旷野上，把不确定性炼成产品。</p>
      <button class="intro-button" data-enter-world>
        <span>◆</span>
        睁开地图
      </button>
    </section>
  `
}

function renderMap() {
  const sceneEntries = Object.values(scenes)

  return `
    <section class="world-map" aria-label="ZackShi 的 AI PM 冒险大陆">
      <img class="world-art" src="${worldMap}" alt="原创开放世界大陆插画地图" />
      <div class="sky-drift drift-one"></div>
      <div class="sky-drift drift-two"></div>
      <div class="river-shine"></div>
      <div class="grass-wave"></div>
      <div class="map-vignette"></div>
      <div class="light-sweep"></div>
      <div class="map-noise"></div>
      <header class="hud-title">
        <span class="kicker">OPEN WORLD AI PM</span>
        <h1>ZackShi</h1>
        <p>AI Product Manager / AI 产品炼金术士</p>
      </header>
      <aside class="world-brief">
        <span>冒险日志</span>
        <strong>苍风大陆 · 产品远征</strong>
        <p>${worldNotice}</p>
        <div class="brief-meter" aria-hidden="true"><i></i><i></i><i></i></div>
      </aside>
      <div class="location-layer">
        ${sceneEntries.map(renderHotspot).join('')}
        ${decorZones.map(renderDecorZone).join('')}
      </div>
      <div class="map-route" aria-hidden="true"></div>
      <div class="compass-slate" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>
      <aside class="investigate-prompt" aria-live="polite">
        <span class="prompt-rune"></span>
        <strong>${scenes[focusedHotspot].promptLabel}</strong>
        <small>${scenes[focusedHotspot].title}</small>
      </aside>
      <nav class="mobile-pad" aria-label="移动端探索控制器">
        <button data-focus-hotspot="camp" aria-label="调查营地">⌂</button>
        <button data-focus-hotspot="workshop" aria-label="进入古代工坊">⌁</button>
        <button data-focus-hotspot="board" aria-label="查看冒险委托">✦</button>
        <button data-focus-hotspot="shrine" aria-label="翻阅旅途记录">◈</button>
      </nav>
    </section>
  `
}

function renderDecorZone(zone) {
  return `
    <button
      class="decor-zone ${zone.kind}"
      style="--x:${zone.left}%; --y:${zone.top}%"
      data-decor="${zone.id}"
      aria-label="${zone.label}"
    >
      <span class="decor-ring"></span>
      <span class="decor-glyph">${zone.glyph}</span>
      <span class="decor-label">${zone.label}</span>
    </button>
  `
}

function renderHotspot(scene) {
  const visited = lastVisited === scene.id ? 'visited' : ''

  return `
    <button
      class="map-hotspot ${scene.id} ${visited}"
      style="--x:${scene.hotspotPosition.left}%; --y:${scene.hotspotPosition.top}%"
      data-scene="${scene.id}"
      aria-label="${scene.promptLabel}"
    >
      <span class="hotspot-aura"></span>
      <span class="hotspot-particles"></span>
      <span class="hotspot-icon">${scene.icon}</span>
      <span class="hotspot-label">
        <b>${scene.promptLabel}</b>
        <small>${scene.title}</small>
      </span>
    </button>
  `
}

function renderScene(scene) {
  return `
    <section class="detail-scene ${scene.id}" aria-label="${scene.title}">
      <img class="scene-art" src="${scene.backgroundAsset}" alt="${scene.title} 插画场景" />
      <div class="scene-vignette"></div>
      <div class="scene-particles" aria-hidden="true"></div>
      <button class="return-button" data-return aria-label="返回大陆地图">
        <span class="return-glyph">◆</span>
        返回大陆地图
      </button>
      <div class="scene-panel ${scene.type}">
        <header class="scene-heading">
          <span>${scene.subtitle}</span>
          <h2>${scene.title}</h2>
        </header>
        <div class="scene-dock" aria-label="场景状态">
          <span>区域 ${scene.id.toUpperCase()}</span>
          <span>探索完成度 ${lastVisited === scene.id ? '100%' : 'NEW'}</span>
          <span>ZackShi / LV.27</span>
        </div>
        ${renderSceneContent(scene)}
      </div>
    </section>
  `
}

function renderSceneContent(scene) {
  if (scene.type === 'profile') return renderProfile(scene.contentBlocks)
  if (scene.type === 'skills') return renderSkills(scene.contentBlocks)
  if (scene.type === 'projects') return renderProjects(scene.contentBlocks)
  return renderCareer(scene.contentBlocks)
}

function renderProfile(content) {
  return `
    <div class="profile-layout">
      <div class="adventurer-crest" aria-hidden="true">
        <span>Z</span>
      </div>
      <dl class="profile-stats">
        ${content.stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
      </dl>
      <blockquote>${content.motto}</blockquote>
      <p>${content.intro}</p>
      <div class="contact-runes">
        ${content.contacts.map((item) => `<span>${item}</span>`).join('')}
      </div>
      <div class="current-quest">
        <small>当前任务</small>
        <strong>${content.quest}</strong>
      </div>
    </div>
  `
}

function renderSkills(groups) {
  return `
    <div class="skill-grid">
      ${groups.map(([title, items]) => `
        <article class="rune-slate">
          <span class="slate-orb"></span>
          <h3>${title}</h3>
          <p>${items.join(' · ')}</p>
        </article>
      `).join('')}
    </div>
  `
}

function renderProjects(projects) {
  return `
    <div class="quest-grid">
      ${projects.map((project) => `
        <article class="quest-scroll">
          <div class="wax-seal" aria-hidden="true"></div>
          <header>
            <span>${project.difficulty}</span>
            <h3>${project.name}</h3>
          </header>
          <p><b>任务描述</b>${project.brief}</p>
          <p><b>勇者之责</b>${project.role}</p>
          <p><b>获得奖励</b>${project.reward}</p>
        </article>
      `).join('')}
    </div>
  `
}

function renderCareer(entries) {
  return `
    <div class="trial-path">
      ${entries.map((entry, index) => `
        <article class="trial-tablet" style="--i:${index}">
          <span class="tablet-node"></span>
          <header>
            <small>${entry.tier}</small>
            <h3>${entry.role}</h3>
          </header>
          <p class="trial-meta">${entry.time} · ${entry.company}</p>
          <p>${entry.focus}</p>
          <ul>
            ${entry.outputs.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `).join('')}
    </div>
  `
}

function bindEvents() {
  document.querySelector('[data-enter-world]')?.addEventListener('click', () => {
    introVisible = false
    sessionStorage.setItem('zackshi-entered', '1')
    render()
    requestAnimationFrame(() => updateFocus(focusedHotspot))
  })

  document.querySelectorAll('[data-scene]').forEach((button) => {
    button.addEventListener('mouseenter', () => updateFocus(button.dataset.scene))
    button.addEventListener('focus', () => updateFocus(button.dataset.scene))
    button.addEventListener('click', () => openScene(button.dataset.scene))
  })

  document.querySelectorAll('[data-decor]').forEach((button) => {
    button.addEventListener('mouseenter', () => revealDecor(button.dataset.decor))
    button.addEventListener('focus', () => revealDecor(button.dataset.decor))
    button.addEventListener('click', () => revealDecor(button.dataset.decor, true))
  })

  document.querySelectorAll('[data-focus-hotspot]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.focusHotspot
      if (focusedHotspot === id) openScene(id)
      else updateFocus(id)
    })
  })

  document.querySelector('[data-return]')?.addEventListener('click', closeScene)
}

function updateFocus(id) {
  focusedHotspot = id
  worldNotice = scenes[id].promptLabel + '。' + scenes[id].title + '已被标记到冒险日志。'
  const prompt = document.querySelector('.investigate-prompt')
  if (prompt) {
    prompt.classList.remove('danger', 'secret')
    prompt.querySelector('strong').textContent = scenes[id].promptLabel
    prompt.querySelector('small').textContent = scenes[id].title
  }

  document.querySelectorAll('.map-hotspot').forEach((node) => {
    node.classList.toggle('focused', node.dataset.scene === id)
  })

  const brief = document.querySelector('.world-brief p')
  if (brief) brief.textContent = worldNotice
}

function revealDecor(id, sticky = false) {
  const zone = decorZones.find((item) => item.id === id)
  if (!zone) return
  const prompt = document.querySelector('.investigate-prompt')
  if (prompt) {
    prompt.classList.toggle('danger', zone.kind === 'danger')
    prompt.classList.toggle('secret', zone.kind === 'secret')
    prompt.querySelector('strong').textContent = zone.label
    prompt.querySelector('small').textContent = zone.text
  }
  const brief = document.querySelector('.world-brief p')
  if (brief) brief.textContent = zone.text
  if (sticky) {
    setTimeout(() => {
      updateFocus(focusedHotspot)
      document.querySelector('.investigate-prompt')?.classList.remove('danger', 'secret')
    }, 2200)
  }
}

function openScene(id) {
  activeScene = id
  lastVisited = id
  render()
}

function closeScene() {
  activeScene = null
  render()
  requestAnimationFrame(() => updateFocus(lastVisited || focusedHotspot))
}

window.addEventListener('keydown', (event) => {
  const ids = Object.keys(scenes)
  const index = ids.indexOf(focusedHotspot)

  if (event.key === 'Escape' && introVisible) {
    introVisible = false
    sessionStorage.setItem('zackshi-entered', '1')
    render()
    return
  }
  if (event.key === 'Escape' && activeScene) closeScene()
  if (introVisible && (event.key === 'Enter' || event.key === ' ')) {
    introVisible = false
    sessionStorage.setItem('zackshi-entered', '1')
    render()
    return
  }
  if (activeScene) return
  if (event.key === 'Enter') openScene(focusedHotspot)
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') updateFocus(ids[(index + 1) % ids.length])
  if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') updateFocus(ids[(index - 1 + ids.length) % ids.length])
})

render()
requestAnimationFrame(() => updateFocus(focusedHotspot))
