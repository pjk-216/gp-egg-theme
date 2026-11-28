import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'


// 낮: 크림색 계란 껍데기, 밤: 갈색 계란 껍데기
// makeColors(make-colors.js)로 미리 계산한 크림/브라운 색. 원래 설정은 아래 주석 참고.
/*
export const { theme, problems } = makeColors({
  label: '계란 크림과 브라운',
  roles: { accent: '#d9930d', danger: '#b8432f', success: '#5f8a3a', warning: '#c27a12', pro: '#8a5a8c' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f4e9cc',
        'surface-1': '#f8f0da',
        'surface-2': '#fcf6e6',
        'text-primary': '#2b241c',
        'text-secondary': '#52473a',
        'text-muted': '#6b5f50',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2a1b10',
        'surface-1': '#352318',
        'surface-2': '#3f2a1d',
        'surface-3': '#463022',
        'text-primary': '#f7ead6',
        'text-secondary': '#dcc6a8',
        'text-muted': '#bea284',
      },
    },
  },
})
*/
const theme = {"v":1,"id":"mod-theme","label":"계란 크림과 브라운","inputs":{"light":{"gray-0":"#fcf6e6","gray-10":"#f8f0da","gray-20":"#f4e9cc","gray-30":"#f0e5c9","gray-40":"#ede1c5","gray-50":"#e8ddc1","gray-60":"#e4d9be","gray-70":"#e0d5ba","gray-80":"#ddd2b7","gray-90":"#d9ceb3","gray-100":"#d5cab0","gray-150":"#c3b79f","gray-200":"#b1a58f","gray-250":"#9f937e","gray-300":"#8d816e","gray-350":"#7b6f5f","gray-400":"#6b5f50","gray-450":"#65594a","gray-500":"#5e5345","gray-550":"#584d3f","gray-600":"#52473a","gray-650":"#4b4135","gray-700":"#453b30","gray-750":"#3e352b","gray-800":"#372f25","gray-810":"#362e25","gray-820":"#352d24","gray-830":"#342c23","gray-840":"#332b22","gray-850":"#312921","gray-860":"#302820","gray-870":"#2f271f","gray-880":"#2d261e","gray-890":"#2c251d","gray-900":"#2b241c","role-accent-50":"#fbeee1","role-accent-100":"#f6dcba","role-accent-250":"#e2a854","role-accent-300":"#dd9717","role-accent-400":"#b87e00","role-accent-450":"#a67300","role-accent-600":"#765300","role-accent-700":"#543b00","role-accent-800":"#342100","role-accent-850":"#231500","role-accent-fill":"#a67300","role-accent-fill-hover":"#956800","role-accent-on":"#000000","role-danger-100":"#f7d6d2","role-danger-250":"#ec978c","role-danger-300":"#e78073","role-danger-400":"#e05841","role-danger-450":"#d04e37","role-danger-600":"#9b3523","role-danger-700":"#6f2519","role-danger-800":"#43150e","role-danger-fill":"#bd4834","role-danger-fill-hover":"#ac3e2b","role-danger-on":"#fcf6e6","role-success-100":"#d8e7ce","role-success-250":"#9fc483","role-success-400":"#6f9e48","role-success-450":"#699444","role-success-600":"#44632a","role-success-700":"#31471f","role-success-800":"#1e2717","role-success-fill":"#699444","role-success-fill-hover":"#587f37","role-success-on":"#000000","role-warning-100":"#fedaa5","role-warning-200":"#ffb039","role-warning-250":"#f9a11b","role-warning-300":"#eb971c","role-warning-600":"#7c4a0c","role-warning-700":"#583106","role-warning-800":"#351c02","role-warning-fill":"#ffb039","role-warning-fill-hover":"#eb971c","role-warning-on":"#2b241c","role-pro-100":"#ecdee9","role-pro-250":"#caadc5","role-pro-300":"#bd9cb9","role-pro-400":"#a379a0","role-pro-450":"#966896","role-pro-600":"#6e456f","role-pro-700":"#4d2f4f","role-pro-800":"#2e1b2f","role-pro-fill":"#966896","role-pro-fill-hover":"#8a5a8c","role-pro-on":"#000000","role-tooltip-bg":"#2a1b10","role-tooltip-fg":"#fff7e9","fill-git-added":"#1a8633","fill-git-modified":"#8b751c","text-git-added":"#1e9e3c","text-git-removed":"#cd2054","text-git-modified":"#98801f","text-git-merged":"#8e6bd9","text-git-closed":"#ff3a30","text-git-conflicting":"#c5621b","text-git-draft":"#737373"},"dark":{"gray-0":"#fff7e9","gray-10":"#fef4e3","gray-20":"#fdf2e0","gray-30":"#fbefdd","gray-40":"#f9edda","gray-50":"#f7ead6","gray-60":"#f5e8d3","gray-70":"#f3e5d0","gray-80":"#f2e3cd","gray-90":"#f0e0ca","gray-100":"#eedec7","gray-150":"#e5d2b7","gray-200":"#dcc6a8","gray-250":"#d4bd9f","gray-300":"#cdb496","gray-350":"#c5ab8d","gray-400":"#bea284","gray-450":"#ae9377","gray-500":"#9e846a","gray-550":"#8f755d","gray-600":"#806751","gray-650":"#715845","gray-700":"#634b39","gray-750":"#543d2d","gray-800":"#463022","gray-810":"#442e20","gray-820":"#412c1f","gray-830":"#3f2a1d","gray-840":"#3b271b","gray-850":"#352318","gray-860":"#332116","gray-870":"#312015","gray-880":"#2e1e13","gray-890":"#2c1d12","gray-900":"#2a1b10","role-accent-50":"#fbeee1","role-accent-100":"#f6dcba","role-accent-250":"#e2a854","role-accent-300":"#dd9717","role-accent-400":"#b87e00","role-accent-450":"#a67300","role-accent-600":"#765300","role-accent-700":"#543b00","role-accent-800":"#342100","role-accent-850":"#231500","role-accent-fill":"#a67300","role-accent-fill-hover":"#956800","role-accent-on":"#000000","role-danger-100":"#f7d6d2","role-danger-250":"#ec978c","role-danger-300":"#e78073","role-danger-400":"#e05841","role-danger-450":"#d04e37","role-danger-600":"#9b3523","role-danger-700":"#6f2519","role-danger-800":"#43150e","role-danger-fill":"#d04e37","role-danger-fill-hover":"#bd4834","role-danger-on":"#000000","role-success-100":"#d8e7ce","role-success-250":"#9fc483","role-success-400":"#6f9e48","role-success-450":"#699444","role-success-600":"#44632a","role-success-700":"#31471f","role-success-800":"#1e2717","role-success-fill":"#699444","role-success-fill-hover":"#587f37","role-success-on":"#000000","role-warning-100":"#fedaa5","role-warning-200":"#ffb039","role-warning-250":"#f9a11b","role-warning-300":"#eb971c","role-warning-600":"#7c4a0c","role-warning-700":"#583106","role-warning-800":"#351c02","role-warning-fill":"#ffb039","role-warning-fill-hover":"#eb971c","role-warning-on":"#2a1b10","role-pro-100":"#ecdee9","role-pro-250":"#caadc5","role-pro-300":"#bd9cb9","role-pro-400":"#a379a0","role-pro-450":"#966896","role-pro-600":"#6e456f","role-pro-700":"#4d2f4f","role-pro-800":"#2e1b2f","role-pro-fill":"#966896","role-pro-fill-hover":"#8a5a8c","role-pro-on":"#000000","role-tooltip-bg":"#2a1b10","role-tooltip-fg":"#fff7e9","fill-git-added":"#32d74b","fill-git-modified":"#ffd014","text-git-added":"#32d74b","text-git-removed":"#ff2c56","text-git-modified":"#ffd014","text-git-merged":"#b796ff","text-git-closed":"#ff6159","text-git-conflicting":"#fa832e","text-git-draft":"#a6a6a6"}}} as ThemeSetArgs['colors']
const problems: string[] = []

const BASE: ThemeSetArgs = { colors: theme }

// 옛 윈도우 느낌: 각진 창, 입체 그림자, 단정한 고딕
const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 14, lineHeight: 22 },
    Heading: { fontFamily: ['sans'], fontWeight: 'bold' },
    UserMessage: {
      backgroundColor: 'surface-2',
      borderColor: '#7a4f2a',
      borderWidth: 2,
      radius: 0,
      shadow: { x: 3, y: 3, blur: 0, color: '#5c463299' },
      paddingX: 14,
      paddingY: 10,
    },
    AssistantMessage: { radius: 0 },
    ToolUse: { radius: 0 },
  },
}

const PANE = 'egg-gauge'
const TITLE = '계기판'
const KIND_LABEL: Record<string, string> = {
  five_hour: '현재 세션',
  seven_day: '이번 주',
  seven_day_opus: '주간 · Opus',
  seven_day_sonnet: '주간 · Sonnet',
  spend_limit: '지출 한도',
}
const DAYS = ['일', '월', '화', '수', '목', '금', '토']

// 계기판 색: 테마 글자색 + 노른자색 하나만
const C = {
  line: '#9c8462',
  dark: '#5c4632',
  light: '#fff8e6',
  title: '#7a4f2a',
  titleText: '#fff3d6',
  button: '#e9dcc0',
  buttonText: '#2b241c',
  yolk: '#d9930d',
  full: '#8a5a1e',
  spent: '#d9c4a0',
  danger: '#b8432f',
}

// 한도마다 다른 색·글자: 5시간은 노른자색 █, 주간은 갈색 ▓
const LOOK_OF: Record<string, { tag: string; color: string; glyph: string }> = {
  five_hour: { tag: '[5H]', color: '#d9930d', glyph: '█' },
  seven_day: { tag: '[7D]', color: '#a0673a', glyph: '▓' },
}
const lookOf = (kind: string) => LOOK_OF[kind] ?? { tag: '[--]', color: '#9c8462', glyph: '▒' }

// 날씨 (Open-Meteo, 키 없음)
type Day = { date: string; code: number; max: number; min: number; rain: number }
type Weather = {
  temp: number; code: number; max: number; min: number
  feels: number; humidity: number; wind: number
  sunrise: string; sunset: string; days: Day[]
  obs?: string
}
type City = { name: string; lat: number; lon: number }
// kma: 기상청 날씨누리 지역 코드 (현재 관측값을 여기서 읽음)
const CITIES: (City & { kma: string })[] = [
  { name: '안성 죽산', lat: 37.0756, lon: 127.4256, kma: '4155039000' },
  { name: '서울 쌍문', lat: 37.6486, lon: 127.027, kma: '1132052100' },
]
let weather: (Weather | null)[] = CITIES.map(() => null)
let weatherAt = 0
let weatherError = ''

const WMO: [number, string][] = [
  [0, '맑음'], [1, '대체로 맑음'], [2, '구름 조금'], [3, '흐림'], [48, '안개'],
  [57, '이슬비'], [67, '비'], [77, '눈'], [82, '소나기'], [86, '눈 소나기'], [99, '뇌우'],
]
const sky = (code: number) => (WMO.find(([max]) => code <= max) ?? [0, '-'])[1]

// 기상청 날씨누리 현재 관측값(기온·체감·습도·바람)으로 덮어쓰기. 실패하면 Open-Meteo 값 유지.
async function overlayKma($: EngineInterface) {
  for (let i = 0; i < CITIES.length; i++) {
    const c = CITIES[i]
    const w = weather[i]
    if (!c || !w) continue
    try {
      const url = `https://www.weather.go.kr/w/wnuri-fct2021/main/current-weather.do?code=${c.kma}&unit=m%2Fs&aws=N`
      const run = await $.process.run(['curl', '-sS', '--fail', '--max-time', '20', '-A', 'Mozilla/5.0', url])
      if (run.exitCode !== 0) continue
      const html = run.stdout
      const text = html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')
      const temp = /class="tmp">\s*(-?[\d.]+)/.exec(html)?.[1]
      if (temp === undefined) continue
      const feels = /체감\(\s*(-?[\d.]+)/.exec(text)?.[1]
      const hum = /습도\s*(\d+)\s*%/.exec(text)?.[1]
      const wind = /바람\s*\S*\s*([\d.]+)\s*m\/s/.exec(text)?.[1]
      const at = /(\d{1,2}:\d{2})\s*현재/.exec(text)?.[1]
      weather[i] = {
        ...w,
        temp: Number(temp),
        feels: feels !== undefined ? Number(feels) : w.feels,
        humidity: hum !== undefined ? Number(hum) : w.humidity,
        wind: wind !== undefined ? Number(wind) : w.wind,
        obs: at,
      }
    } catch (error) {
      $.ui.log(`kma: ${String(error)}`)
    }
  }
}

async function loadWeather($: EngineInterface) {
  const lat = CITIES.map(c => c.lat).join(',')
  const lon = CITIES.map(c => c.lon).join(',')
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
    + '&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,apparent_temperature'
    + '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max'
    + '&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=6'
  try {
    let text: string
    const run = await $.process.run(['curl', '-sS', '--fail', '--max-time', '20', url])
    if (run.exitCode === 0) {
      text = run.stdout
    } else {
      const res = await $.http.fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status} / curl: ${run.stderr.trim()}`)
      text = res.text
    }
    const body = JSON.parse(text) as unknown
    const list = (Array.isArray(body) ? body : [body]) as {
      current: {
        temperature_2m: number; weather_code: number; relative_humidity_2m: number
        wind_speed_10m: number; apparent_temperature: number
      }
      daily: {
        time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]
        sunrise: string[]; sunset: string[]; precipitation_probability_max: (number | null)[]
      }
    }[]
    weather = list.map(w => ({
      temp: w.current.temperature_2m,
      code: w.current.weather_code,
      max: w.daily.temperature_2m_max[0] ?? NaN,
      min: w.daily.temperature_2m_min[0] ?? NaN,
      feels: w.current.apparent_temperature,
      humidity: w.current.relative_humidity_2m,
      wind: w.current.wind_speed_10m,
      sunrise: (w.daily.sunrise[0] ?? '').slice(11, 16),
      sunset: (w.daily.sunset[0] ?? '').slice(11, 16),
      days: w.daily.time.map((date, i) => ({
        date,
        code: w.daily.weather_code[i] ?? 0,
        max: w.daily.temperature_2m_max[i] ?? NaN,
        min: w.daily.temperature_2m_min[i] ?? NaN,
        rain: w.daily.precipitation_probability_max[i] ?? 0,
      })),
    }))
    await overlayKma($)
    weatherAt = await $.clock.now()
    weatherError = ''
  } catch (error) {
    weatherError = '날씨 연결 실패 · 1분 뒤 다시 시도'
    $.ui.log(`weather: ${String(error)}`)
    $.clock.after(60000, () => void loadWeather($))
  }
  $.ui.invalidate('ui.render')
}

const pad = (n: number) => String(n).padStart(2, '0')

// 오늘 할 일 + 메모 (세션이 바뀌어도 남도록 저장)
type Todo = { id: string; text: string }
let todos: Todo[] = []
let doneDate = ''
let doneIds: string[] = []
let memo = ''
let isEditingMemo = false
const todayKey = (now: number) => {
  const d = new Date(now + 9 * 3600000)
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`
}

async function loadNotes($: EngineInterface) {
  const t = await $.store.get('todos')
  todos = Array.isArray(t) ? (t as Todo[]).filter(x => x && typeof x.text === 'string') : []
  const d = (await $.store.get('done')) as { date?: string; ids?: string[] } | undefined
  doneDate = d?.date ?? ''
  doneIds = Array.isArray(d?.ids) ? d.ids : []
  const m = await $.store.get('memo')
  memo = typeof m === 'string' ? m : ''
}
async function saveTodos($: EngineInterface) {
  await $.store.set('todos', todos)
  await $.store.set('done', { date: doneDate, ids: doneIds })
  $.ui.invalidate('ui.render')
}
const KST = 9 * 3600000

// 초기화 시각(한국 시간) + 지금부터 남은 시간: "오후 12:40에 초기화 · 2시간 55분 남음"
function remain(resetsAt: string | undefined, now: number): string {
  if (resetsAt === undefined) return ''
  const t = Date.parse(resetsAt)
  if (Number.isNaN(t)) return ''
  const r = new Date(t + KST)
  const n = new Date(now + KST)
  const dayDiff = Math.round(
    (Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), r.getUTCDate()) - Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate())) / 86400000,
  )
  const when = dayDiff === 0 ? '' : dayDiff === 1 ? '내일 ' : `${r.getUTCMonth() + 1}/${r.getUTCDate()}(${DAYS[r.getUTCDay()]}) `
  const h24 = r.getUTCHours()
  const clock = `${h24 < 12 ? '오전' : '오후'} ${h24 % 12 === 0 ? 12 : h24 % 12}:${pad(r.getUTCMinutes())}`
  const min = Math.max(0, Math.ceil((t - now) / 60000))
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  const left = d > 0 ? `${d}일 ${h}시간` : h > 0 ? `${h}시간 ${min % 60}분` : `${min}분`

  return `${when}${clock}에 초기화 · ${left} 남음`
}

// ── 계기판 그림(SVG) ─────────────────────────────
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// claude-opus-5-5 → Opus 5.5
const prettyModel = (id: string) => {
  const m = /claude-([a-z]+)-(\d+)-(\d+)/i.exec(id)
  if (!m) return id
  const [, name = '', major = '', minor = ''] = m

  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${major}.${minor}`
}

// 날씨 아이콘: 24×24 그림을 (x, y)에 k배로
function icon(code: number, x: number, y: number, k = 1): string {
  const ray = (cx: number, cy: number, r: number) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" class="sun"/>` +
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4
      const p = (d: number) => `${(cx + Math.cos(a) * d).toFixed(1)}`
      const q = (d: number) => `${(cy + Math.sin(a) * d).toFixed(1)}`
      return `<line x1="${p(r + 2.5)}" y1="${q(r + 2.5)}" x2="${p(r + 5)}" y2="${q(r + 5)}" class="ray"/>`
    }).join('')
  const cloud = (dx: number, dy: number) =>
    `<path d="M${dx + 4} ${dy + 18}h14a4.5 4.5 0 0 0 0-9a6 6 0 0 0-11.5 1.5a4 4 0 0 0-2.5 7.5z" class="cloud"/>`
  const drops = (cls: string) => [7, 12, 17].map(dx => `<line x1="${dx}" y1="19" x2="${dx - 1.5}" y2="23" class="${cls}"/>`).join('')
  let body: string
  if (code <= 1) body = ray(12, 12, 5)
  else if (code === 2) body = ray(8, 8, 4) + cloud(2, 3)
  else if (code <= 48) body = cloud(0, 1)
  else if (code <= 67 || (code >= 80 && code <= 82)) body = cloud(0, -3) + drops('rain')
  else if (code <= 77 || code === 85 || code === 86) body = cloud(0, -3) + drops('snow')
  else body = cloud(0, -3) + '<path d="M12 16l-3 5h3l-2 4" class="bolt"/>'

  return `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
}

type Gauge = {
  time: string; date: string; day: string; model: string
  limits: { kind: string; percentUsed: number; resetsAt?: string }[]
  now: number
}

const weekday = (iso: string) => {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay()
}
const dayName = (iso: string) => `${DAYS[weekday(iso)]}요일`
// 토요일 파랑, 일요일 빨강
const dayClass = (wd: number) => (wd === 6 ? ' sat' : wd === 0 ? ' sunday' : '')

function wrap(out: string[], W: number, H: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%">
<defs><linearGradient id="tb" x1="0" x2="1"><stop offset="0" stop-color="#6b4423"/><stop offset="1" stop-color="#a0673a"/></linearGradient></defs>
<style>
svg{--bg:#f8f0da;--b1:#fcf6e6;--b2:#f6ecd4;--r1:#efe1c2;--r2:#e8d6b2;--head:#d9c4a0;--ink:#2b241c;--sub:#6b5f50;--rule:#d9c4a0;--left:#7a4f2a;--spent:#e6d5b4;--sat:#4e6878;--sunday:#a8432f;--wr:#a8432f;--wb:#8a6f52;--wy:#c9953a;--tint:#7a4f2a12;--vr:#b89a72}
@media (prefers-color-scheme: dark){svg{--bg:#2a1b10;--b1:#3f2a1d;--b2:#352318;--r1:#463022;--r2:#3a281b;--head:#5a4330;--ink:#f7ead6;--sub:#bea284;--rule:#5a4330;--left:#e0a85a;--spent:#4a3424;--sat:#a9bccb;--sunday:#e8907a;--wr:#d9775c;--wb:#b8987a;--wy:#e0b25a;--tint:#ffffff0d;--vr:#6a5038}}
text{font-family:system-ui,-apple-system,"Segoe UI","Malgun Gothic",sans-serif;fill:var(--ink)}
.hd{font-size:17px;font-weight:800;fill:#fff3d6;letter-spacing:.5px}
.hs{font-size:12px;fill:#f0dcc0}
.ht{font-size:24px;font-weight:700;fill:#fff3d6;font-variant-numeric:tabular-nums}
.band1{fill:var(--b1)}.band2{fill:var(--b2)}
.row1{fill:var(--r1)}.row2{fill:var(--r2)}
.head{fill:var(--head)}
.tint{fill:var(--tint)}
.src{font-size:9px;fill:var(--sub);opacity:.8}
.memo{fill:var(--b1);stroke:var(--rule)}
.mt{font-size:13px}
.wd{font-size:12.5px;font-weight:800}.wd.sat{fill:var(--sat)}.wd.sunday{fill:var(--sunday)}
.wt{font-size:12.5px;font-weight:700}
.wr{fill:var(--wr)}.wb{fill:var(--wb)}.wy{fill:var(--wy)}
.vrule{stroke:var(--vr);stroke-width:1.5}
.city{font-size:14px;font-weight:800;letter-spacing:.5px}
.temp{font-size:28px;font-weight:800;font-variant-numeric:tabular-nums}
.cond{font-size:12.5px;fill:var(--sub)}
.det{font-size:10px;fill:var(--sub);font-variant-numeric:tabular-nums}
.th{font-size:11px;font-weight:700;fill:var(--ink);letter-spacing:1px}
.dn{font-size:13px;font-weight:800}
.dn.sat{fill:var(--sat)}.dn.sunday{fill:var(--sunday)}
.hsat{fill:#c9d3da}.hsun{fill:#f2c2ae}
.dt{font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
.lo2{font-weight:400;fill:var(--sub)}
.sub{font-size:11.5px;fill:var(--sub)}
.cap{font-size:11px;font-weight:700;fill:var(--sub);letter-spacing:1px}
.rule{stroke:var(--rule);stroke-width:1}
.lab{font-size:13.5px;font-weight:600}
.pct{font-size:12.5px;fill:var(--sub);font-variant-numeric:tabular-nums}
.pct.warn{fill:#b8432f;font-weight:700}
.left{fill:var(--left)}
.leftw{fill:#b8432f}
.spent{fill:var(--spent)}
.st{font-size:11px;fill:var(--sub)}
.sun{fill:#f0b030}
.ray{stroke:#f0b030;stroke-width:1.6;stroke-linecap:round}
.cloud{fill:#ece6da;stroke:#9c8c78;stroke-width:1}
.rain{stroke:#4a86c8;stroke-width:1.6;stroke-linecap:round}
.snow{stroke:#9ab6d0;stroke-width:2.2;stroke-linecap:round;stroke-dasharray:1 3}
.bolt{fill:none;stroke:#e0a020;stroke-width:1.8;stroke-linejoin:round}
</style>
<rect x="0" y="0" width="${W}" height="${H}" fill="var(--bg)"/>
${out.join('\n')}
</svg>`
}

// 사용량: 계기판 맨 아래 (진한 막대 = 남은 양, 왼쪽부터)
function usageSvg(g: Gauge): string {
  const W = 420
  const P = 14
  let y = 4
  const out: string[] = []
  y += 12
  out.push(`<text x="${P}" y="${y + 6}" class="cap">사용량</text>`)
  y += 14
  if (g.limits.length === 0) {
    out.push(`<text x="${P}" y="${y + 12}" class="sub">첫 응답이 끝나면 표시돼요</text>`)
    y += 24
  }
  for (const l of g.limits) {
    const used = Math.max(0, Math.min(100, Math.round(l.percentUsed)))
    const left = 100 - used
    const barW = W - P * 2
    const leftW = Math.round((barW * left) / 100)
    const warn = used >= 85
    out.push(`<text x="${P}" y="${y + 12}" class="lab">${esc(KIND_LABEL[l.kind] ?? l.kind)}</text>`)
    out.push(`<text x="${W - P}" y="${y + 12}" class="pct${warn ? ' warn' : ''}" text-anchor="end">${left}% 남음</text>`)
    out.push(`<rect x="${P}" y="${y + 18}" width="${barW}" height="12" rx="6" class="spent"/>`)
    if (leftW > 0) out.push(`<rect x="${P}" y="${y + 18}" width="${Math.max(12, leftW)}" height="12" rx="6" class="${warn ? 'leftw' : 'left'}"/>`)
    out.push(`<text x="${P}" y="${y + 44}" class="sub">${esc(remain(l.resetsAt, g.now))}</text>`)
    y += 52
  }

  y += 4
  const H = y
  return wrap(out, W, H)
}

// 저장한 메모: 테마 색 메모지 카드
function memoSvg(text: string): string {
  const W = 420
  const P = 14
  const out: string[] = []
  const lines: string[] = []
  for (const raw of text.split('\n')) {
    let line = ''
    let cols = 0
    for (const ch of raw) {
      const w = (ch.codePointAt(0) ?? 0) >= 0x1100 ? 2 : 1
      if (cols + w > 56) {
        lines.push(line)
        line = ''
        cols = 0
      }
      line += ch
      cols += w
    }
    lines.push(line)
  }
  const shown = lines.slice(0, 14)
  const H = 16 + shown.length * 19 + 4
  out.push(`<rect x="${P}" y="2" width="${W - P * 2}" height="${H - 4}" rx="6" class="memo"/>`)
  out.push(`<rect x="${P}" y="2" width="4" height="${H - 4}" class="wy"/>`)
  shown.forEach((l, i) => out.push(`<text x="${P + 16}" y="${22 + i * 19}" class="mt">${esc(l)}</text>`))
  if (lines.length > shown.length) out.push(`<text x="${W - P - 10}" y="${H - 10}" class="sub" text-anchor="end">…</text>`)

  return wrap(out, W, H)
}

// 이번 주 날씨 경고: 오늘부터 6일, 두 도시 중 더 심한 쪽 기준
function warnings(out: string[], y0: number, W: number, P: number): number {
  let y = y0
  const a = weather[0]
  const b = weather[1]
  out.push(`<rect x="0" y="${y}" width="${W}" height="22" class="head"/>`)
  out.push(`<text x="${P}" y="${y + 15}" class="th">이번 주 날씨 경고</text>`)
  y += 22
  if (!a || !b) {
    out.push(`<text x="${P}" y="${y + 18}" class="sub">날씨를 불러오면 표시돼요</text>`)
    return y + 26
  }
  type Warn = { day: string; wd: number; tag: string; tip: string; cls: string }
  const list: Warn[] = []
  const n = Math.min(a.days.length, b.days.length)
  for (let i = 0; i < n; i++) {
    const da = a.days[i]
    const db = b.days[i]
    if (!da || !db) continue
    const wd = weekday(da.date)
    const day = i === 0 ? '오늘' : i === 1 ? '내일' : dayName(da.date)
    const lo = Math.min(da.min, db.min)
    const hi = Math.max(da.max, db.max)
    const rain = Math.max(da.rain, db.rain)
    const codes = [da.code, db.code]
    const range = Math.max(da.max - da.min, db.max - db.min)
    if (codes.some(c => c >= 95)) list.push({ day, wd, tag: '뇌우', tip: '정전·설비 점검', cls: 'wr' })
    if (codes.some(c => (c >= 71 && c <= 77) || c === 85 || c === 86)) list.push({ day, wd, tag: '눈', tip: '출고 차량 미끄럼 주의', cls: 'wb' })
    else if (rain >= 60 || codes.some(c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82))) list.push({ day, wd, tag: `비 ${rain}%`, tip: '출고 차량 덮개 확인', cls: 'wb' })
    if (lo <= -5) list.push({ day, wd, tag: `한파 ${lo.toFixed(0)}°`, tip: '원란 동결·배관 주의', cls: 'wb' })
    else if (lo <= 0) list.push({ day, wd, tag: `영하 ${lo.toFixed(0)}°`, tip: '보관 온도 확인', cls: 'wb' })
    if (hi >= 30) list.push({ day, wd, tag: `폭염 ${hi.toFixed(0)}°`, tip: '냉장 보관·출고 시간 확인', cls: 'wr' })
    if (range >= 12) list.push({ day, wd, tag: `일교차 ${range.toFixed(0)}°`, tip: '결로(땀란) 주의', cls: 'wy' })
  }
  if (list.length === 0) {
    out.push(`<text x="${P}" y="${y + 18}" class="sub">이번 주는 특별한 날씨 경고가 없어요</text>`)
    return y + 26
  }
  for (const w of list.slice(0, 5)) {
    y += 4
    out.push(`<rect x="${P}" y="${y + 4}" width="4" height="16" rx="2" class="${w.cls}"/>`)
    out.push(`<text x="${P + 12}" y="${y + 17}" class="wd${dayClass(w.wd)}">${esc(w.day)}</text>`)
    out.push(`<text x="${P + 62}" y="${y + 17}" class="wt">${esc(w.tag)}</text>`)
    out.push(`<text x="${W - P}" y="${y + 17}" class="sub" text-anchor="end">${esc(w.tip)}</text>`)
    y += 22
  }
  if (list.length > 5) {
    out.push(`<text x="${P + 12}" y="${y + 14}" class="sub">외 ${list.length - 5}건</text>`)
    y += 18
  }
  return y + 4
}

function dashboard(g: Gauge): string {
  const W = 420
  const P = 14
  let y = 0
  const out: string[] = []
  const k = new Date(g.now + KST)

  // ① 머리: 요일 · 날짜 · 시간
  const today = k.getUTCDay()
  out.push(`<rect x="0" y="0" width="${W}" height="46" fill="url(#tb)"/>`)
  out.push(`<text x="${P}" y="22" class="hd${today === 6 ? ' hsat' : today === 0 ? ' hsun' : ''}">${g.day}</text>`)
  out.push(`<text x="${P}" y="38" class="hs">${k.getUTCMonth() + 1}월 ${k.getUTCDate()}일</text>`)
  out.push(`<text x="${W - P}" y="32" class="ht" text-anchor="end">${g.time}</text>`)
  y = 46

  // ② 도시별 현재 날씨: 두 칸 나란히
  const half = W / 2
  const cardH = 112
  CITIES.forEach((c, i) => {
    const w = weather[i]
    const x0 = i * half
    const x = x0 + P
    out.push(`<rect x="${x0}" y="${y}" width="${half}" height="${cardH}" class="${i % 2 ? 'band2' : 'band1'}"/>`)
    out.push(`<text x="${x}" y="${y + 20}" class="city">${esc(c.name)}</text>`)
    if (w?.obs) out.push(`<text x="${x0 + half - P}" y="${y + 104}" class="src" text-anchor="end">기상청 ${w.obs}</text>`)
    if (w) {
      out.push(`<text x="${x}" y="${y + 52}" class="temp">${w.temp.toFixed(0)}°C</text>`)
      out.push(icon(w.code, x0 + half - P - 44, y + 12, 1.85))
      out.push(`<text x="${x}" y="${y + 69}" class="cond">${esc(sky(w.code))} · 체감 ${w.feels.toFixed(0)}°</text>`)
      out.push(`<line x1="${x}" y1="${y + 77}" x2="${x0 + half - P}" y2="${y + 77}" class="rule"/>`)
      out.push(`<text x="${x}" y="${y + 91}" class="det">↑${w.max.toFixed(0)}° ↓${w.min.toFixed(0)}° · 습도 ${w.humidity}% · ${w.wind.toFixed(1)}m/s</text>`)
      out.push(`<text x="${x}" y="${y + 104}" class="det">일출 ${w.sunrise} · 일몰 ${w.sunset}</text>`)
    } else {
      out.push(`<text x="${x}" y="${y + 56}" class="cond">${esc(weatherError || '불러오는 중…')}</text>`)
    }
  })
  y += cardH

  // ③ 요일별 예보 (내일부터 5일): 요일 | 안성 칸 | 서울 칸, 세로선으로 구분
  const a = weather[0]
  const b = weather[1]
  if (a && b) {
    const c1 = 112
    const c2 = c1 + (W - c1) / 2
    const colW = (W - c1) / 2
    const rows = Math.min(a.days.length, b.days.length) - 1
    const top = y
    out.push(`<rect x="0" y="${y}" width="${W}" height="22" class="head"/>`)
    out.push(`<text x="${P}" y="${y + 15}" class="th">예보</text>`)
    out.push(`<text x="${c1 + colW / 2}" y="${y + 15}" class="th" text-anchor="middle">${esc(CITIES[0]?.name ?? '')}</text>`)
    out.push(`<text x="${c2 + colW / 2}" y="${y + 15}" class="th" text-anchor="middle">${esc(CITIES[1]?.name ?? '')}</text>`)
    y += 22
    for (let i = 1; i <= rows; i++) {
      const da = a.days[i]
      const db = b.days[i]
      if (!da || !db) continue
      out.push(`<rect x="0" y="${y}" width="${W}" height="27" class="${i % 2 ? 'row1' : 'row2'}"/>`)
      out.push(`<rect x="${c2}" y="${y}" width="${colW}" height="27" class="tint"/>`)
      out.push(`<text x="${P}" y="${y + 18}" class="dn${dayClass(weekday(da.date))}">${dayName(da.date)}</text>`)
      ;[[da, c1], [db, c2]].forEach(([d, cx]) => {
        const day = d as Day
        const x = cx as number
        out.push(icon(day.code, x + 14, y + 3.5, 0.85))
        out.push(`<text x="${x + colW - P}" y="${y + 18}" class="dt" text-anchor="end">${day.max.toFixed(0)}° <tspan class="lo2">${day.min.toFixed(0)}°</tspan></text>`)
      })
      y += 27
    }
    out.push(`<line x1="${c1}" y1="${top}" x2="${c1}" y2="${y}" class="vrule"/>`)
    out.push(`<line x1="${c2}" y1="${top}" x2="${c2}" y2="${y}" class="vrule"/>`)
  }

  // ④ 이번 주 날씨 경고
  y = warnings(out, y, W, P)
  y += 6
  const H = y

  return wrap(out, W, H)
}

// 테마 적용: 세션 시작 때는 앱 화면이 아직 안 붙어 있을 수 있어서, 붙을 때 다시 적용
let isLookDrawn = false
async function applyLook($: EngineInterface) {
  let set
  try {
    set = await $.theme.set(LOOK)
  } catch (error) {
    $.ui.log(String(error))
    set = await $.theme.set(BASE)
  }
  isLookDrawn = set.isDrawn
}

export const register: Register = on => {
  on('session.attach', async ($, e, next) => {
    await applyLook($)

    return next(e)
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    await applyLook($)
    // 앱 화면이 늦게 붙어도 테마가 칠해질 때까지 다시 시도
    $.clock.every(15000, () => { if (!isLookDrawn) void applyLook($) })

    await $.command.register({ name: 'gauge', description: '계기판 창 열기' })
    void $.ui.open({ id: PANE, title: TITLE })
    $.clock.every(10000, () => $.ui.invalidate('ui.render'))
    await loadNotes($)
    void loadWeather($)
    $.clock.every(15 * 60000, () => void loadWeather($))

    return next(e)
  })

  on('command.run', { command: 'gauge' }, async $ => {
    await $.ui.open({ id: PANE, title: TITLE })

    return { text: '계기판을 열었어요.' }
  })

  on('session.measure', ($, e, next) => {
    $.ui.invalidate('ui.render')

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const now = await $.clock.now()
    const k = new Date(now + 9 * 3600000)
    const time = `${pad(k.getUTCHours())}:${pad(k.getUTCMinutes())}`
    const date = `${k.getUTCFullYear()}.${pad(k.getUTCMonth() + 1)}.${pad(k.getUTCDate())}`
    const day = `${DAYS[k.getUTCDay()]}요일`
    const usage = await $.session.usage()
    const model = await $.session.model()
    const { Box, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'
    const isSmall = e.props.placement === 'widget'

    if (isTerminal) {
      return (
        <Box flexDirection="column">
          <Text bold>{`${time}  ${date} ${day}`}</Text>
          <Text dimColor>{model}</Text>
          {CITIES.map((c, i) => {
            const w = weather[i]

            return <Text>{w ? `${c.name} ${w.temp.toFixed(0)}° ${sky(w.code)}` : `${c.name} -`}</Text>
          })}
          {usage.rateLimits.map(l => <Text>{`${KIND_LABEL[l.kind] ?? l.kind} ${Math.max(0, 100 - Math.round(l.percentUsed))}% 남음`}</Text>)}
        </Box>
      )
    }

    // 작은 위젯: 시간 · 요일 · 날씨만 크게
    if (isSmall) {
      return (
        <Box flexDirection="column" gap="xs" padding="md" borderStyle="single" borderColor={C.line}>
          <Box flexDirection="row" justifyContent="space-between" alignItems="flex-end">
            <Text size="title" weight="bold" mono tabular color={C.yolk}>{time}</Text>
            <Text weight="semibold">{day}</Text>
          </Box>
          {CITIES.map((c, i) => {
            const w = weather[i]

            return (
              <Text mono>{w ? `${c.name} ${w.temp.toFixed(0)}° ${sky(w.code)}` : `${c.name} --`}</Text>
            )
          })}
          {usage.rateLimits.slice(0, 2).map(l => {
            const left = Math.max(0, Math.round(100 - l.percentUsed))

            return <Text mono dimColor>{`${KIND_LABEL[l.kind] ?? l.kind} ${Math.max(0, 100 - Math.round(l.percentUsed))}% 남음`}</Text>
          })}
        </Box>
      )
    }

    if (e.surface === 'vscode') {
      const { Text } = $.ui.resolve(e)

      return <Text>{`${time} ${day}`}</Text>
    }
    const { Svg, Button, Input } = $.ui.resolve(e)
    const g = { time, date, day, model, limits: usage.rateLimits, now }
    const today = todayKey(now)
    const done = doneDate === today ? doneIds : []
    const doneCount = todos.filter(t => done.includes(t.id)).length

    const toggle = async (id: string) => {
      if (doneDate !== today) {
        doneDate = today
        doneIds = []
      }
      doneIds = doneIds.includes(id) ? doneIds.filter(x => x !== id) : [...doneIds, id]
      await saveTodos($)
    }
    const remove = async (id: string) => {
      todos = todos.filter(t => t.id !== id)
      doneIds = doneIds.filter(x => x !== id)
      await saveTodos($)
    }
    const add = async (text: string) => {
      const v = text.trim()
      if (v === '') return
      todos = [...todos, { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, text: v.slice(0, 80) }]
      await saveTodos($)
    }

    return (
      <Box flexDirection="column" width="100%">
        <Svg source={dashboard(g)} alt={`계기판: ${time} ${day}, 날씨와 이번 주 날씨 경고`} />

        <Box flexDirection="column" gap="sm" paddingX="md" paddingY="md">
          <Text size="footnote" weight="bold" dimColor>
            {todos.length === 0 ? '오늘 할 일' : `오늘 할 일 · ${doneCount}/${todos.length} 완료`}
          </Text>
          {todos.length === 0 ? <Text size="footnote" dimColor>아래 칸에 매일 할 일을 추가하세요. 체크는 날짜가 바뀌면 초기화돼요.</Text> : ''}
          {todos.map(t => {
            const isDone = done.includes(t.id)

            return (
              <Box key={`t-${t.id}`} flexDirection="row" justifyContent="space-between" alignItems="center">
                <Button key={`tg-${t.id}`} plain label={`${isDone ? '☑' : '☐'}  ${t.text}`} dimColor={isDone} onPress={() => toggle(t.id)} />
                <Button key={`rm-${t.id}`} plain dimColor label="✕" onPress={() => remove(t.id)} />
              </Box>
            )
          })}
          <Input key="todo-add" placeholder="할 일 추가 (예: 원란 입고 확인)" submitLabel="추가" onSubmit={v => void add(v)} />
        </Box>

        <Box flexDirection="column" gap="sm" paddingX="md" paddingBottom="md">
          <Box flexDirection="row" justifyContent="space-between" alignItems="center">
            <Text size="footnote" weight="bold" dimColor>메모장</Text>
            {memo !== '' && !isEditingMemo
              ? <Button key="memo-edit" plain dimColor label="수정" onPress={() => { isEditingMemo = true; $.ui.invalidate('ui.render') }} />
              : ''}
          </Box>
        </Box>
        {memo !== '' && !isEditingMemo
          ? <Svg source={memoSvg(memo)} alt={`메모: ${memo.slice(0, 200)}`} />
          : (
            <Box flexDirection="column" paddingX="md" paddingBottom="md">
              <Input
                key="memo"
                rows={4}
                value={memo}
                placeholder="메모를 적고 저장을 누르세요"
                submitLabel="저장"
                onSubmit={async v => {
                  memo = v.slice(0, 2000)
                  isEditingMemo = false
                  await $.store.set('memo', memo)
                  $.ui.toast('메모를 저장했어요')
                  $.ui.invalidate('ui.render')
                }}
              />
            </Box>
          )}

        <Svg source={usageSvg(g)} alt="사용량: 남은 양과 초기화 시각" />
      </Box>
    )
  })
}
