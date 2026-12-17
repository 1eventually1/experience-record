'use strict'
const $ = (s) => document.querySelector(s),
  root = document.documentElement
const ic = (name, s = 20, w = 1.8) =>
  `<svg class="ic" aria-hidden="true" style="--s:${s}px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ''}</svg>`
const esc = (s) =>
  String(s ?? '').replace(
    /[<>&"']/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[c],
  )
const btn = (a, n, t, cl = 'bare', s = 18) =>
  `<button type="button" class="${cl}" data-a="${a}" title="${t}" aria-label="${t}">${ic(n, s)}</button>`
const tone = (c) => `style="--tone:var(--${c})"`
const tile = (i, c = 'blue', cl = 'tile') =>
  `<span class="${cl}" ${tone(c)}>${ic(i, cl === 'tile' ? 21 : 22)}</span>`
const logo = `<svg class="brandmark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
<defs><linearGradient id="ao" x1="0" y1="0" x2=".92" y2=".97"><stop stop-color="#b1faff"/><stop offset=".38" stop-color="#27aeff"/><stop offset=".75" stop-color="#005cf7"/><stop offset="1" stop-color="#7b75ff"/></linearGradient><linearGradient id="ag" x2=".2" y2="1"><stop stop-color="white" stop-opacity=".94"/><stop offset="1" stop-color="white" stop-opacity=".04"/></linearGradient></defs>
<rect x="1" y="1" width="46" height="46" rx="14" fill="url(#ao)" stroke="url(#ag)" stroke-width="1.8"/>
<path d="M2 24C12 35 27 34 45 12Q39 45 2 35Z" fill="#6bfff7" opacity=".34"/>
<path d="M5 32C20 41 40 17 44 15C37 30 17 44 5 32" fill="white" opacity=".85"/>
<path d="M25 5C23 18 22 20 9 23C21 24 22 26 24 39C26 26 27 24 39 22C27 20 26 19 25 5" fill="white"/>
<path d="M36 7L37 11L41 12L37 13L36 17L35 13L31 12L35 11Z" fill="#fff"/></svg>`
const tabs = [
  ['今天', 'calendar-days'],
  ['实验', 'flask-conical'],
  ['样品', 'layers'],
  ['数据', 'chart-no-axes-combined'],
  ['收件箱', 'inbox'],
]
const projects = [
  ['PAEK 高温储能', 'blue', 'flask-conical'],
  ['PVDF 水凝胶', 'purple', 'layers'],
  ['分子模拟', 'orange', 'atom'],
]
const kinds = [
  ['实验观察', 'camera', 'blue'],
  ['测试数据', 'chart-spline', 'purple'],
  ['实验操作', 'flask-conical', 'green'],
  ['实验笔记', 'notebook-pen', 'orange'],
  ['文件导入', 'file-archive', 'purple'],
]
const quicks = [
  ['拍照', 'camera', 'blue'],
  ['笔记', 'pen-line', 'orange'],
  ['数据', 'chart-no-axes-column-increasing', 'purple'],
  ['文件', 'paperclip', 'green'],
]
const files = [
  ['jyf1207.rar', '496.8 KB', '12 月 8 日'],
  ['1201jyf.rar', '458 KB', '12 月 1 日'],
]
const experiments = [
  ['BCF-PAEK 缩聚与成膜', 'BCF-07', 0, 'film', '成膜观察'],
  ['BHPF-PAEK 高温介电测试', 'BHPF-03', 0, '', '测试中'],
  ['ADM 共聚体系表征', 'ADM-02', 0, 'vials', '送测'],
  ['贴片黏附性对比', 'GEL-03', 1, '', '记录中'],
  ['主链构象计算', 'DFT-04', 2, '', '计算中'],
]
const samples = [
  ['BCF-07-F01', '透明薄膜', 0, '样品柜 A · 2 层', 'film'],
  ['BHPF-03-F02', '介电测试片', 1, '电学测试室', ''],
  ['ADM-02-S01', '聚合物溶液', 2, '样品柜 B · 1 层', 'vials'],
  ['GEL-03-S01', '水凝胶贴片', 3, '样品柜 C · 1 层', ''],
  ['BCF-07-S01', '纯化粉末', 0, '样品柜 A · 1 层', ''],
]
const today = '2026-12-17',
  pad = (n) => String(n).padStart(2, '0'),
  dayId = (d) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-'),
  asDate = (s) => new Date(s + 'T12:00:00')
const seed = (id, d, time, kind, si, title, text, pic = '', extra = {}) => ({
  id,
  date: '2026-12-' + pad(d),
  time,
  kind,
  si,
  ei: samples[si][2],
  title,
  text,
  pic,
  ...extra,
})
let logs = [
  seed(
    1,
    17,
    '16:42',
    0,
    0,
    'BCF-PAEK 薄膜外观观察',
    '薄膜呈浅琥珀色，表面平整，透光未见针孔。',
    'film',
  ),
  seed(2, 17, '14:20', 1, 1, '高温储能测试', '200 °C  ·  400 MV/m  ·  第 1 圈', '', { chart: true }),
  seed(
    3,
    17,
    '10:35',
    2,
    2,
    '溶液静置观察',
    '三组样品澄清，颜色由浅黄到琥珀色，瓶底未见沉淀。',
    'vials',
  ),
  seed(4, 17, '09:12', 3, 3, '贴片揭除记录', '揭下时有轻微拉丝，玻璃表面留有少量残胶。'),
  seed(12, 16, '17:20', 1, 1, '薄膜厚度 · 三点测量', '中心 8.4 µm　左侧 8.2 µm　右侧 8.6 µm', '', {
    indicator: '平均厚度',
    value: '8.4',
    unit: 'µm',
  }),
  seed(13, 14, '11:05', 1, 4, 'DSC 热分析', '第二次升温 · 氮气气氛', '', {
    indicator: '玻璃化转变温度',
    value: '257',
    unit: '°C',
  }),
  seed(14, 11, '09:50', 1, 2, 'GPC 分子量测试', '分散系数 Đ = 1.87', '', {
    indicator: '数均分子量 Mn',
    value: '35.2',
    unit: 'kDa',
  }),
  seed(5, 16, '15:25', 2, 4, '纯化粉末留样', '留样已封袋，记录存放位置。'),
  seed(6, 16, '11:20', 0, 2, '共聚溶液对照', '留取三份溶液，记录外观。', 'vials'),
  seed(7, 14, '13:55', 3, 1, '测试片编号', '试片已编号，待复核厚度。'),
  seed(8, 10, '09:30', 3, 3, '贴片初步观察', '按配方组别记录揭除情况。'),
  seed(9, 8, '16:25', 0, 2, '样品送测', '已记录送样编号，等待氢谱结果。', 'vials'),
  seed(10, 3, '10:13', 2, 4, '留样准备', '检查上一批次留样情况。'),
  {
    id: 11,
    date: '2026-12-11',
    time: '14:00',
    kind: 3,
    si: -1,
    ei: 4,
    title: '构象计算准备',
    text: '检查输入文件与候选结构编号。',
  },
]
let state = {
  tab: 0,
  date: today,
  month: today,
  filter: 0,
  project: -1,
  imported: [],
  picked: [],
  modal: '',
  mode: 0,
  localfile: null,
}
let seq = 20
let lastFocus
const sc = $('#scroll'),
  page = $('#page'),
  overlay = $('#overlay')
const go = (i) => {
  closeModal()
  state.tab = i
  state.filter = 0
  state.project = -1
  if (i === 0) state.date = state.month = today
  paint()
}
const dayLabel = (k) => {
  const d = asDate(k)
  return `${d.getMonth() + 1}月${d.getDate()}日${'\u2002'}星期${'日一二三四五六'[d.getDay()]}`
}
const forDay = () =>
  logs.filter((r) => r.date === state.date).sort((a, b) => b.time.localeCompare(a.time) || b.id - a.id)
const sampleName = (r) => samples[r.si]?.[0] || experiments[r.ei]?.[1] || '待整理'
const row = (a, lead, title, sub, right = ic('chevron-right', 16)) =>
  `<button type="button" class="row" data-a="${a}">${lead}<span class="grow"><strong class="trunc">${esc(title)}</strong><small class="trunc">${esc(sub)}</small></span><span class="right">${right}</span></button>`
function renderNav() {
  const counter = files.length - state.imported.length
  const nav = (mobile) =>
    tabs
      .map(
        ([t, i], n) =>
          `<button type="button" data-a="tab:${n}" class="${n === state.tab ? 'selected' : ''}" ${n === state.tab ? 'aria-current="page"' : ''}>${ic(i, mobile ? 21 : 19, n === state.tab ? 2.1 : 1.75)}<span>${t}</span>${n === 4 && counter ? `<i class="count">${mobile ? '' : counter}</i>` : ''}</button>`,
      )
      .join('')
  $('#side').innerHTML =
    `<div class="os"><div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>${btn('fold', 'panel-left', '收起侧栏', 'bare', 18)}</div>
 <div class="brand flex">${logo}Astra</div><nav class="nav" aria-label="主导航">${nav(false)}</nav>
 <div id="projects"><div class="sidecap">我的项目</div>${projects.map(([p, c], i) => `<button data-a="proj:${i}" class="project ${state.project === i ? 'selected' : ''}" ${tone(c)}>${ic('folder', 18)}<span class="trunc">${p}</span></button>`).join('')}</div>
 <div class="end"><button class="identity" data-a="settings"><span class="avatar">YF</span><span class="grow"><b>蒋一凡</b><small>个人演示空间</small></span>${ic('settings', 18)}</button></div>`
  $('#dock').innerHTML =
    `<nav class="dockbar" style="--tab:${state.tab}" aria-label="导航">${nav(true)}</nav>${btn('new', 'plus', '新记录', 'round fab', 26)}`
  let home = state.tab === 0
  const title =
    state.project >= 0
      ? projects[state.project][0]
      : home && state.date !== today
        ? '日记'
        : tabs[state.tab][0]
  $('#top').innerHTML =
    `<div class="flex grow">${root.classList.contains('folded') ? btn('fold', 'panel-left', '展开侧栏', 'round bigonly') : ''}<div class="heading flex"><h1>${title}</h1>${home ? `<button class="datebtn" data-a="calendar"><small>${dayLabel(state.date)}</small>${ic('chevron-down', 13)}</button>` : ''}</div></div>
 <div class="actions">
 <button class="capsule" data-a="search" aria-label="搜索">${ic('search', 17)}<span>搜索</span><kbd>⌘ K</kbd></button>
 ${btn('theme', root.classList.contains('dark') ? 'sun' : 'moon', '切换明暗', 'round', 18)}
 ${btn('phone', 'smartphone', '预览手机版', 'round bigonly', 18)}
 <button type="button" class="btn primary bigonly" data-a="new">${ic('plus', 18, 2.1)}新记录</button>
 ${btn('settings', 'settings-2', '个人设置', 'round smallonly', 18)}</div>`
}
function calendar() {
  const d = asDate(state.month),
    y = d.getFullYear(),
    m = d.getMonth(),
    first = new Date(y, m, 1),
    offset = (first.getDay() + 6) % 7,
    len = new Date(y, m + 1, 0).getDate()
  let str = ''
  for (let i = 0; i < Math.ceil((offset + len) / 7) * 7; i++) {
    const day = new Date(y, m, 1 + i - offset),
      key = dayId(day)
    str +=
      day.getMonth() !== m
        ? `<span>${day.getDate()}</span>`
        : `<button class="${logs.some((r) => r.date === key) ? 'dotday' : ''} ${key === state.date ? 'chosen' : ''}" data-a="day:${key}" aria-label="${dayLabel(key)}"><i class="daynum">${day.getDate()}</i></button>`
  }
  return `<div class="cal glass"><div class="spread"><h3>${y}年${m + 1}月</h3><div class="flex navmonth">${btn('prev', 'chevron-left', '上个月') + btn('next', 'chevron-right', '下个月')}</div></div><div class="week">${[...'一二三四五六日'].map((v) => '<span>' + v + '</span>').join('')}</div><div class="month">${str}</div></div>`
}
function mobileWeek() {
  let d = asDate(state.date),
    off = (d.getDay() + 6) % 7
  return `<div class="phone-week">${[...'一二三四五六日']
    .map((w, i) => {
      let dd = new Date(d)
      dd.setDate(dd.getDate() - off + i)
      let k = dayId(dd)
      return `<button data-a="day:${k}" class="${k === state.date ? 'chosen' : ''} ${logs.some((r) => r.date === k) ? 'dotday' : ''}"><em>${w}</em><i class="daynum">${dd.getDate()}</i></button>`
    })
    .join('')}</div>`
}
const quick = () =>
  `<div class="quick">${quicks.map(([name, icon, c], i) => `<button data-a="add:${i}">${tile(icon, c, 'gem')}${name}</button>`).join('')}</div>`
function trace(large = false, focus = 0) {
  const curves = [
    ['#03b7a2', 0.5],
    ['#8d5aef', 0.75],
    ['#0787ff', 1],
  ]
  const x = (v) => 176 + v * 140,
    y = (v) => 80 - v * 58
  const path = (r) => {
    let c = ''
    for (let a = 0; a < 2; a++)
      for (let i = 0; i <= 100; i++) {
        let t = (i / 50 - 1) * (a ? -1 : 1),
          d = 0.715 * t + 0.285 * t ** 3 + (a ? 1 : -1) * 0.116 * (1 - t * t)
        c += (c ? 'L' : 'M') + x(r * t).toFixed(1) + ' ' + y(Math.pow(r, 1.14) * d).toFixed(1)
      }
    return c + 'Z'
  }
  return `<svg viewBox="0 0 344 166" role="img" aria-label="模拟 D–E 回线，200、300 和 400 MV/m 三组场强"><g font-size="11.3" fill="var(--muted)">${[-1, -0.5, 0, 0.5, 1].map((v) => `<path d="M${x(v)} 17V142 M34 ${y(v)}H319" stroke="var(--line)" stroke-dasharray="${v ? '3 3' : 'none'}"/><text x="${x(v)}" y="155" text-anchor="middle">${v * 400}</text><text x="26" y="${y(v) + 3}" text-anchor="end">${v * 4}</text>`).join('')}
 <text x="8" y="10">D (µC/cm²)</text><text x="313" y="73" text-anchor="end">E (MV/m)</text></g>${curves.map(([c, r]) => `<path opacity="${!focus || r * 400 === focus ? 1 : 0.13}" d="${path(r)}" stroke="${c}" fill="${c}" fill-opacity=".065" stroke-width="1.9" stroke-linejoin="round"/>`).join('')}</svg>${large ? `<div class="leg">${curves.map(([c, r]) => `<button class="${focus === 400 * r ? 'chosenline' : ''}" aria-pressed="${focus === 400 * r}" data-a="curve:${400 * r}"><i style="background:${c}"></i>${400 * r} MV/m</button>`).join('')}</div>` : ''}`
}
const metrics = (field = 400) =>
  `<dl class="numbers"><div class="metric"><dt>放电能量密度</dt><dd>${{ 200: '1.28', 300: '2.94', 400: '5.40' }[field]}<span>J/cm³</span></dd></div><div class="metric"><dt>充放电效率</dt><dd>${{ 200: '96.3', 300: '94.2', 400: '90.0' }[field]}<span>%</span></dd></div></dl>`
function post(r, detail = false) {
  let [kind, i, c] = kinds[r.kind],
    pic = photos[r.pic] || r.image,
    tag = sampleName(r)
  return `<article class="${detail ? 'fullpost' : 'post glass'}">
 <div class="meta"><span class="kind" ${tone(c)}>${ic(i, 16, 2)}${kind}</span><i class="sep"></i><button type="button" class="trunc" data-a="${r.si >= 0 ? 'sample:' + r.si : r.ei >= 0 ? 'exp:' + r.ei : 'edit:' + r.id}">${esc(tag)}</button><time>${r.time}</time>${detail ? '' : btn('more:' + r.id, 'ellipsis', '更多操作', 'bare', 21)}</div>
 ${detail ? `<h2>${esc(r.title)}</h2>` : `<button class="headline" data-a="log:${r.id}">${esc(r.title)}</button>`}
 ${r.text && r.title !== r.text ? `<p>${esc(r.text)}</p>` : ''}
 ${pic ? `<button class="picture" data-a="zoom:${r.id}"><img src="${pic}" alt="${esc(r.title)}"><span class="zoom">${ic('expand', 16)}</span></button>` : ''}
 ${r.chart ? `<div class="chartbox"><${detail ? 'div' : 'button'} class="plot" ${detail ? '' : 'data-a="log:' + r.id + '"'}>${trace(detail)}</${detail ? 'div' : 'button'}>${metrics()}</div>` : ''}
 ${r.value ? `<div class="measurement">${esc(r.indicator)}　<b>${esc(r.value)} ${esc(r.unit)}</b></div>` : ''}
 ${r.filename ? `<div class="fileline">${ic('paperclip', 17)}${esc(r.filename)}</div>` : ''}
 </article>`
}
const blank = (text, icon = 'calendar-days', action = 'new', label = '添加记录') =>
  `<div class="glass blank">${tile(icon, 'blue', 'gem')}<h3>${text}</h3>${action ? `<button class="btn" data-a="${action}">${label}</button>` : ''}</div>`
function home() {
  let rows = forDay(),
    todo = files.map((_, i) => i).filter((i) => !state.imported.includes(i))
  return `${mobileWeek()}<div class="home"><div class="stack feed">${rows.length ? rows.map((r) => post(r)).join('') : blank('这一天还没有记录', 'calendar-days', state.date === today ? 'new' : 'day:' + today, state.date === today ? '添加记录' : '回到今天')}</div>
 <div class="stack rail">${calendar()}<section class="panel glass"><h3>快速记录</h3>${quick()}</section>
 <section class="panel glass"><div class="spread"><h3>待导入</h3><button data-a="tab:4" class="link">收件箱${ic('chevron-right', 14)}</button></div>
 ${todo.map((i) => row('file:' + i, tile('file-archive', 'orange'), files[i][0], files[i][1] + '  ·  ' + files[i][2], ic('arrow-down-to-line', 17))).join('') || '<p class="caption">示例文件已全部归档</p>'}</section></div></div>`
}
function listLog(r) {
  let [k, i, c] = kinds[r.kind]
  return row('log:' + r.id, tile(i, c), r.title, r.date + '  ·  ' + r.time + '  ·  ' + sampleName(r))
}
function library() {
  const si = state.tab === 2,
    items = si ? samples : experiments
  return `<div class="libgrid">${items
    .map((r, i) => {
      let [title, sub, ei, a, b] = r,
        img = si ? b : a,
        pi = si ? experiments[ei][2] : ei
      if (!si && state.project >= 0 && state.project !== pi) return ''
      let [pr, color, icon] = projects[pi],
        count = logs.filter((l) => (si ? l.si === i : l.ei === i)).length
      return `<button class="glass libitem" data-a="${si ? 'sample' : 'exp'}:${i}">
  <span class="libpic" ${tone(color)}>${img ? `<img src="${photos[img]}" alt="">` : ic(icon, 54, 1.05)}<span class="libtag">${esc(si ? sub : b)}</span></span>
  <span class="libbody"><small>${pr}</small><h3>${title}</h3><span class="spread"><small>${si ? a : sub} · ${count} 条记录</small>${ic('chevron-right', 17)}</span></span></button>`
    })
    .join('')}</div>`
}
function detailLibrary(si, i) {
  let r = si ? samples[i] : experiments[i],
    matched = logs
      .filter((l) => (si ? l.si === i : l.ei === i))
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  const children = samples
    .map((s, id) =>
      s[2] === i
        ? row('sample:' + id, tile('test-tube-diagonal', 'green'), s[0], s[1] + ' · ' + s[3])
        : '',
    )
    .join('')
  sheet(
    si ? '样品档案' : '实验档案',
    `<div class="flex">${tile(si ? 'layers' : 'flask-conical', 'blue', 'gem')}<div><h2>${r[0]}</h2><small>${r[1]} · ${si ? r[3] : r[4]}</small></div></div>
 ${si ? row('exp:' + r[2], tile('flask-conical', 'blue'), experiments[r[2]][0], '来源实验') : children ? `<h4>关联样品</h4>${children}` : ''}
 <h4>实验记录</h4>${matched.map(listLog).join('') || '<p class="caption">还没有关联记录</p>'}
 <button class="btn primary fill" data-a="addto:${si ? 's' : 'e'}${i}">${ic('plus', 17)}添加记录</button>`,
  )
}
function dataCenter() {
  let where = state.filter,
    visible = logs
      .filter((l) => (where === 0 ? [1, 4].includes(l.kind) : l.kind === (where === 1 ? 1 : 4)))
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  return `<div class="datalayout"><div class="stack"><div class="spread"><div class="seg">${['全部', '测试数据', '仪器文件'].map((t, i) => `<button data-a="filter:${i}" class="${where === i ? 'active' : ''}">${t}</button>`).join('')}</div>
 <button class="link" data-a="add:2">${ic('plus', 16)}录入</button></div>
 ${visible.map((r) => post(r)).join('') || blank('暂无已归档文件', 'folder', 'tab:4', '打开收件箱')}</div>
 <div class="stack rail"><section class="glass panel"><h3>导入数据</h3>${row('add:3', tile('file-up', 'blue'), '本机文件', '选择文件进行演示') + row('tab:4', tile('inbox', 'purple'), '网站收件箱', '查看群文件示例')}</section><section class="glass panel"><h3>字段与单位</h3><p class="caption" style="margin-top:10px">测量值与单位成对记录。测试结果保留试片编号、温度与场强。</p></section></div></div>`
}
function inbox() {
  let free = files.length - state.imported.length
  return `<div class="glass inbox"><div class="spread"><div class="flex">${tile('inbox', 'blue', 'gem')}<div><h2>文献小分队</h2><small>xjtu-jyf.cn · 群文件示例</small></div></div><span class="tag">本地预览</span></div>
 <div class="spread selectline"><h3>文件列表</h3><button class="link" data-a="all" ${free ? '' : 'disabled'}>${state.picked.length === free && free ? '取消全选' : '全选'}</button></div>
 ${files
   .map(([name, size, d], i) => {
     let done = state.imported.includes(i),
       picked = state.picked.includes(i)
     return `<div class="spread selectrow"><button class="choice ${picked ? 'picked' : ''}" role="checkbox" aria-checked="${picked}" aria-label="选择 ${name}" data-a="pick:${i}" ${done ? 'disabled' : ''}>${picked ? ic('check', 15) : ''}</button>${row('file:' + i, tile('file-archive', 'orange'), name, size + ' · ' + d, done ? '<small>已导入</small>' : ic('chevron-right', 17))}</div>`
   })
   .join('')}
 <div class="spread inboxbottom"><small>已选 ${state.picked.length} 项</small><button class="btn primary" data-a="import" ${state.picked.length ? '' : 'disabled'}>选择归属${ic('chevron-right', 16)}</button></div></div>
 <div class="inboxtext">此处仅演示选择和归档流程，不连接网站。原始文件未下载。</div>`
}
function paint(keep = false) {
  let y = sc.scrollTop
  renderNav()
  page.innerHTML =
    state.tab === 0 ? home() : state.tab < 3 ? library() : state.tab === 3 ? dataCenter() : inbox()
  sc.scrollTop = keep ? y : 0
  if (!keep && page.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches)
    page.animate(
      [
        { opacity: 0.42, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260, easing: 'ease-out' },
    )
}
function sheet(title, content, cl = '') {
  if (!overlay.innerHTML) lastFocus = document.activeElement
  state.modal = title
  overlay.innerHTML = `<div class="veil"><section role="dialog" aria-modal="true" aria-label="${esc(title)}" tabindex="-1" class="sheet ${cl}"><div class="spread sheethead"><h2>${title}</h2>${btn('close', 'x', '关闭', 'round', 18)}</div>${content}</section></div>`
  $('#window').inert = true
  ;(overlay.querySelector('[autofocus]') || overlay.querySelector('.sheet'))?.focus({
    preventScroll: true,
  })
}
function closeModal() {
  if (!state.modal) return
  state.modal = ''
  overlay.innerHTML = ''
  $('#window').inert = false
  lastFocus?.focus({ preventScroll: true })
}
function note(t) {
  let el = $('#toast')
  clearTimeout(note.timer)
  el.textContent = t
  el.classList.add('show')
  note.timer = setTimeout(() => el.classList.remove('show'), 2300)
}
function options(r) {
  return `<option value="u">稍后整理</option><optgroup label="样品">${samples.map(([id, desc], j) => `<option value="s${j}" ${r.si === j ? 'selected' : ''}>${id} · ${desc}</option>`).join('')}</optgroup><optgroup label="实验">${experiments.map(([name, id], j) => `<option value="e${j}" ${r.si < 0 && r.ei === j ? 'selected' : ''}>${id} · ${name}</option>`).join('')}</optgroup>`
}
function recordForm(mode = 1, r = null, where = null) {
  const edit = !!r
  let defaults = where || { si: -1, ei: -1 }
  let info = r || {
    ...defaults,
    date: state.tab === 0 ? state.date : today,
    time: new Date().toTimeString().slice(0, 5),
    kind: [0, 3, 1, 4][mode],
  }
  state.mode = mode
  state.localfile = null
  let [name, icon, color] = quicks[mode]
  let file = mode === 0 || mode === 3
  sheet(
    edit ? '编辑记录' : '新记录',
    `<form id="entry" data-id="${info.id || ''}">
 ${edit ? '' : `<div class="seg modes">${quicks.map(([t, k], i) => `<button type="button" class="${i === mode ? 'active' : ''}" data-a="mode:${i}">${ic(k, 16)}${t}</button>`).join('')}</div>`}
 ${file ? `<label class="upload">${ic(mode === 0 ? 'image-plus' : 'file-up', 23)}<span id="fname">${esc(info.filename || (mode === 0 ? '拍照或选择照片' : '选择本机文件'))}</span><input id="localfile" type="file" ${mode === 0 ? 'accept="image/*"' : ''}></label>` : ''}
 <label>标题<input type="text" name="title" placeholder="${['例如，薄膜外观', '记录此刻的发现', '例如，膜厚测试', '可使用原文件名'][mode]}" maxlength="75" value="${esc(info.title)}"></label>
 ${mode === 2 && !info.chart ? `<div class="vals"><label>指标<input name="indicator" placeholder="膜厚" required value="${esc(info.indicator)}"></label><label>数值<input name="value" type="number" step="any" required placeholder="8.5" value="${esc(info.value)}"></label><label>单位<input name="unit" placeholder="μm" value="${esc(info.unit)}"></label></div>` : ''}
 <label>备注<textarea rows="2" maxlength="1200" name="memo" placeholder="记录现象、条件或想法…">${esc(info.text)}</textarea></label>
 <label>归属<select name="where">${options(info)}</select></label>
 <div class="when"><label>日期<input name="date" type="date" value="${info.date}" required></label><label>发生时间<input name="time" type="time" value="${info.time}" required></label></div>
 <p class="hint" id="hint">仅供试用，记录和附件只在本次页面打开期间保留。</p><button class="btn primary fill" type="submit">${edit ? '更新记录' : '保存到演示'}</button></form>`,
  )
  let picker = $('#localfile')
  if (picker)
    picker.onchange = () => {
      state.localfile = picker.files[0]
      $('#fname').textContent = state.localfile?.name || '重新选择文件'
    }
  $('#entry').onsubmit = (e) => {
    e.preventDefault()
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    const f = state.localfile
    let title =
      fields.title.trim() || f?.name || fields.indicator?.trim() || fields.memo.trim().slice(0, 18)
    if (!title) {
      $('#hint').textContent = '添加照片、文件，或写一句记录。'
      return
    }
    let rec = {
      ...info,
      ...target(fields.where),
      id: info.id || seq++,
      date: fields.date,
      time: fields.time,
      title,
      text: fields.memo.trim(),
      indicator: fields.indicator,
      value: fields.value,
      unit: fields.unit,
    }
    if (f) {
      rec.filename = f.name
      rec.pic = ''
      rec.image = f.type.startsWith('image/') ? URL.createObjectURL(f) : ''
    }
    if (edit) logs = logs.map((l) => (l.id === info.id ? rec : l))
    else logs.unshift(rec)
    closeModal()
    state.date = state.month = fields.date
    state.project = -1
    state.tab = 0
    paint()
    note(edit ? '演示记录已更新' : '已加入演示时间线')
  }
}
function target(v) {
  let si = v[0] === 's' ? Number(v.slice(1)) : -1
  return { si, ei: si >= 0 ? samples[si][2] : v[0] === 'e' ? Number(v.slice(1)) : -1 }
}
function search() {
  sheet(
    '搜索实验本',
    `<div class="searchbar">${ic('search', 20)}<input autofocus type="search" placeholder="名称、样品号、观察或文件" aria-label="搜索内容"></div><section id="results"></section>`,
  )
  let input = $('.searchbar input')
  function refresh() {
    let term = input.value.trim().toLowerCase(),
      matches = (t) => t.toLowerCase().includes(term)
    let results = logs
      .filter((r) =>
        matches(
          [r.title, r.text, r.filename, sampleName(r), r.date, r.indicator, r.value, r.unit].join(' '),
        ),
      )
      .map(listLog)
    if (term) {
      samples.forEach((s, i) => {
        if (matches(s.join(' '))) results.push(row('sample:' + i, tile('layers', 'green'), s[0], s[1]))
      })
      experiments.forEach((s, i) => {
        if (matches(s.join(' ')))
          results.push(row('exp:' + i, tile('flask-conical', 'blue'), s[0], s[1]))
      })
      files.forEach((s, i) => {
        if (matches(s[0]))
          results.push(row('file:' + i, tile('file-archive', 'orange'), s[0], '收件箱 · 示例'))
      })
    }
    $('#results').innerHTML =
      '<h4>' +
      (term ? results.length + ' 项结果' : '最近记录') +
      '</h4>' +
      results.slice(0, term ? 100 : 5).join('')
  }
  input.oninput = refresh
  refresh()
}
function pickfile(i) {
  let [name, size, d] = files[i],
    done = state.imported.includes(i)
  sheet(
    '文件信息',
    `<div class="flex">${tile('file-archive', 'orange', 'gem')}<div><h3>${name}</h3><small>${size} · ${d}</small></div></div>
 <h4>来源</h4><p class="caption">xjtu-jyf.cn　/　文献小分队　/　群文件</p>
 <h4>RAR 压缩包</h4><p class="caption">仅展示文件信息。试用导入时只添加一条示例记录，网站原件不会被下载或修改。</p>
 <button class="btn primary fill" data-a="${done ? 'tab:3' : 'import:' + i}">${done ? '查看已导入数据' : '选择归属'}</button>`,
  )
}
function importSheet(ids) {
  sheet(
    '导入到实验本',
    `<form id="attach">${ids.map((i) => `<div class="fileline">${ic('file-archive', 17)}${files[i][0]}</div>`).join('')}
 <label>关联实验或样品<select name="where">${options({ si: -1, ei: -1 })}</select></label>
 <label>文件类别<select name="type"><option>¹H NMR 氢谱</option><option>GPC 分子量</option><option>DSC 热分析</option><option>其他原始数据</option></select></label><p class="hint">此操作只演示导入流程，不连接网站。</p>
 <button type="submit" class="btn primary fill">模拟导入 ${ids.length} 个文件</button></form>`,
  )
  $('#attach').onsubmit = (e) => {
    e.preventDefault()
    let f = new FormData(e.currentTarget)
    ids.forEach((i) => {
      if (state.imported.includes(i)) return
      state.imported.push(i)
      logs.unshift({
        id: seq++,
        date: today,
        time: new Date().toTimeString().slice(0, 5),
        kind: 4,
        ...target(f.get('where')),
        title: f.get('type'),
        text: '来自文献小分队 · 仅文件信息示例',
        filename: files[i][0],
      })
    })
    state.picked = state.picked.filter((i) => !ids.includes(i))
    go(3)
    state.filter = 2
    paint()
    note('已加入仪器文件示例')
  }
}
function settings() {
  sheet(
    '个人实验本',
    `<div class="flex">${logo}<div><h2>Astra</h2><small>蒋一凡 · 交互设计预览</small></div></div>
 <h4>外观</h4>${row('theme', tile('moon', 'blue'), '切换明暗', root.classList.contains('dark') ? '深色模式' : '浅色模式')}
 ${row('opaque', tile('layers', 'purple'), '降低透明度', root.classList.contains('opaque') ? '已开启' : '已关闭')}
 <h4>试用范围</h4><p class="caption">此原型使用模拟记录和生成的示意图片，不含实验实测结果。试填内容只在当前页面保留，关闭或刷新会重置。未连接相机服务、网站及同步服务器。</p>`,
  )
}
function phone() {
  root.classList.toggle('phone')
  closeModal()
  paint()
}
$('#return').onclick = phone

function action(a) {
  let [key, x] = a.split(':'),
    i = Number(x),
    r = logs.find((o) => o.id === i)
  switch (key) {
    case 'tab':
      go(i)
      break
    case 'fold':
      root.classList.toggle('folded')
      renderNav()
      break
    case 'proj':
      state.project = i
      state.tab = 1
      paint()
      break
    case 'exp':
    case 'sample':
      detailLibrary(key === 'sample', i)
      break
    case 'filter':
      state.filter = i
      paint()
      break
    case 'log':
      sheet(
        '记录详情',
        `<div class="detaillabel">${r.date} · 模拟记录</div>${post(r, true)}${r.chart ? '<p class="hint">点击场强对照对应回线，再点一次查看全部。曲线与数值为界面示例。</p>' : ''}<button class="btn fill" data-a="edit:${i}">${ic('pencil', 17)}编辑记录</button>`,
        'detail',
      )
      break
    case 'curve': {
      let focus = $('.leg .chosenline')?.dataset.a === a ? 0 : i
      $('.fullpost .plot').innerHTML = trace(true, focus)
      $('.fullpost .numbers').outerHTML = metrics(focus || 400)
      $('.fullpost p').textContent = '200 °C  ·  ' + (focus || 400) + ' MV/m  ·  第 1 圈'
      break
    }
    case 'zoom':
      sheet(
        '照片预览',
        `<img class="fullimg" src="${photos[r.pic] || r.image}" alt="${esc(r.title)}"><h3>${esc(r.title)}</h3><small>${r.date} · ${r.time} · ${sampleName(r)}${r.pic ? ' · 生成示意图' : ''}</small>`,
        'viewer',
      )
      break
    case 'more':
      sheet(
        '记录操作',
        row('log:' + i, tile('eye'), '查看详情', r.title) +
          row('edit:' + i, tile('pencil', 'green'), '编辑记录', '补充条件、备注或更正归属'),
      )
      break
    case 'calendar':
      state.month = state.date
      sheet(
        '选择日期',
        calendar() + `<button class="btn fill" data-a="day:${today}">回到今天</button>`,
        'dates',
      )
      break
    case 'prev':
    case 'next': {
      let d = asDate(state.month)
      d.setDate(1)
      d.setMonth(d.getMonth() + (key === 'next' ? 1 : -1))
      state.month = dayId(d)
      if (state.modal) $('#overlay .cal').outerHTML = calendar()
      else $('.rail .cal').outerHTML = calendar()
      break
    }
    case 'day':
      closeModal()
      state.month = state.date = x
      state.tab = 0
      paint()
      break
    case 'theme':
      root.classList.toggle('dark')
      renderNav()
      if (state.modal) settings()
      break
    case 'opaque':
      root.classList.toggle('opaque')
      settings()
      break
    case 'settings':
      settings()
      break
    case 'phone':
      phone()
      break
    case 'new':
      sheet('新记录', quick(), 'chooser')
      break
    case 'add':
      recordForm(
        i,
        null,
        state.project >= 0 ? { si: -1, ei: experiments.findIndex((e) => e[2] === state.project) } : null,
      )
      break
    case 'addto':
      recordForm(1, null, target(x))
      break
    case 'mode': {
      let old = Object.fromEntries(new FormData($('#entry')))
      if (i === state.mode) break
      recordForm(i, null, target(old.where))
      for (let k of ['title', 'memo', 'date', 'time']) $('#entry').elements[k].value = old[k]
      break
    }
    case 'edit':
      recordForm([0, 2, 1, 1, 3][r.kind], r)
      break
    case 'search':
      search()
      break
    case 'file':
      pickfile(i)
      break
    case 'pick':
      state.picked = state.picked.includes(i)
        ? state.picked.filter((n) => n !== i)
        : state.picked.concat(i)
      paint(true)
      break
    case 'all': {
      let free = files.map((_, i) => i).filter((n) => !state.imported.includes(n))
      state.picked = state.picked.length === free.length ? [] : free
      paint(true)
      break
    }
    case 'import':
      importSheet(x === undefined ? state.picked : [i])
      break
    case 'close':
      closeModal()
      break
  }
}
document.addEventListener('click', (e) => {
  let b = e.target.closest('[data-a]')
  if (b && !b.disabled) {
    e.preventDefault()
    action(b.dataset.a)
  } else if (e.target.classList.contains('veil')) closeModal()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.modal) closeModal()
    else if (root.classList.contains('phone')) phone()
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search()
  }
  if (e.key === 'Tab' && state.modal) {
    let list = [...overlay.querySelectorAll('button:not(:disabled),input,textarea,select')],
      first = list[0],
      last = list[list.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
})
let opts = new URLSearchParams(location.search)
if (opts.has('dark')) root.classList.add('dark')
if (opts.has('phone')) root.classList.add('phone')
if (opts.has('edge')) root.classList.add('edge')
if (['1', '2', '3', '4'].includes(opts.get('tab'))) state.tab = Number(opts.get('tab'))
paint()
if (opts.has('compose')) recordForm(2)
if (opts.has('showchart')) action('log:2')
