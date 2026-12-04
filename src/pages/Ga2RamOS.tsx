import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ga2ramos.css'
import {
  AGENTS_DO, BUY_INSTEAD, DAY_ZERO, ENGINES, FAILOVER_STEPS, FALLBACK, IMPACT, INCIDENTS, I_DO, LAYERS, NIGHT, PRODUCT_CALLS, QUESTIONS,
  ROLES, RULES, SCORE, STACK, STAFF, TIMELINE, daysSince,
} from '../data/ga2ramos'
import type { EngineKey } from '../data/ga2ramos'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const SECTIONS = [
  ['story', 'The story'], ['staff', 'The staff'], ['impact', 'What it changed'], ['try', 'Try one'], ['what', 'What it is'], ['data', 'Whose data'], ['night', 'Overnight'],
  ['models', 'Any model'], ['broke', 'What broke'], ['product', 'Product calls'], ['method', 'How I work'], ['timeline', 'Timeline'],
  ['today', 'Where it stands'],
] as const

export default function Ga2RamOS() {
  const days = daysSince(DAY_ZERO)
  return (
    <article className="g2">
      <header className="g-hero">
        <p className="g-kicker">Ga2RamOS · our household operating system</p>
        <h1>Rich people have staff.<br /><em>I built mine.</em></h1>
        <p className="g-lede">
          Ga2RamOS is software on three computers in our house that keeps dozens of AI agents on the job.{' '}
          <b>Each agent has one role, like a member of staff.</b> One researches what we buy, one looks after the house
          and its bills, one gets us ready for doctor visits, one plans our evenings, and one is chief of staff over the
          rest. They work from files on our own disks and hand off to
          each other every night. I designed it, I direct it and I test it every day. The agents write the code.
        </p>
        <div className="g-strip">
          <div><b>{days.toLocaleString()}</b><span>days since the first commit, on June 7, 2026</span></div>
          <div><b>3</b><span>AI companies' models it can run on</span></div>
          <div><b>12,740</b><span>tests in the running code</span></div>
          <div><b>10</b><span>house laws every agent answers to</span></div>
        </div>
      </header>

      <nav className="g-jump" aria-label="On this page">
        {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section className="g-sec" id="story">
        <span className="g-num">01 · The story</span>
        <h2>How it got here</h2>
        <div className="g-story">
          <p>
            The idea started while I was building small games with AI agents. I was managing a team of builders, and I
            learned two things about them. They are as good as what they know and how they are guided. And there is a
            limit to how much they can hold at once.
          </p>
          <p>
            In June we had a big housing decision to make and a baby on the way. I started keeping written notes for an
            agent to read before it advised me: who we are, what we care about, the numbers. It stopped starting from
            zero, and the advice got better.
          </p>
          <p>
            By August I wanted that for the whole household. One agent per job, each with its own folder of notes and
            its own chat room, organised like staff. The first version went live on August 18, just before the baby
            arrived.
          </p>
          <p>
            September was rough. One day 134 agents ran at once. One posted as me. One night an expired login took down
            most of the handoffs. I told the agents the system was costing me 500 times more time than doing the tasks
            myself, and some weeks that was true.
          </p>
          <p>
            So I did what I would do with a team that was failing. I wrote down what broke, made rules, and had the
            agents check each other. Ten house laws came out of that autumn.
          </p>
          <p>
            Now my wife and I use it every day, for decisions, bills, appointments, purchases and the baby's care. It
            isn't finished. I'm rebuilding it with less machinery.
          </p>
        </div>
      </section>

      <section className="g-sec" id="staff">
        <span className="g-num">02 · The staff</span>
        <h2>Why staff, and who is on it</h2>
        <div className="g-why">
          <blockquote>
              What separates rich from poor? I believe money buys time, by allowing the wealthy to do the things they enjoy
              and offload the rest, while staying on top of their obligations and continuously improving. This most often
              comes in the form of staff. All of these staff report in some sort of hierarchy and learn over time how to
              make each of their roles personalized to exactly what the principals want. This OS was intended to help us
              close that gap by doing as much as we can with software and agents.
              <footer>What I wrote in November 2026 to an agent I had brought in to audit the whole thing</footer>
            </blockquote>
          <div>
            <p style={{ marginTop: 0 }}>
              That is the test I hold it to. A good member of staff knows the context and hands you what you need before
              you ask.
            </p>
            <p>
              So I started from that staff list and asked how much of each role software could do. Each role below is a
              room on our chat server and a folder on our disk. Pick one.
            </p>
          </div>
        </div>
        <Staff />
      </section>

      <section className="g-sec" id="impact">
        <span className="g-num">03 · What it changed</span>
        <h2>Is our life better? What I can count</h2>
        <p className="g-sub">
          Staff are worth it if you get time and attention back. These numbers come from the chat history of 35 rooms
          between August 18 and December 4, 2026.
        </p>
        <div className="g-impact">
          {IMPACT.map(x => (
            <div key={x.life}>
              <h3>{x.life}</h3>
              <b>{x.n}</b>
              <span>{x.unit}</span>
              <p>{x.how}</p>
            </div>
          ))}
        </div>
        <p className="g-note">
          I don't have an honest number for hours saved, so I don't give one. In September it cost me more time than it
          gave back.
        </p>
      </section>

      <section className="g-sec" id="try">
        <span className="g-num">04 · Try one</span>
        <h2>One role you can try from here</h2>
        <p className="g-sub">
          Most of what the staff does is research, paperwork and reminders, and that doesn't fit in a demo. The baby log
          does. One of us types a word into a chat room, the agent writes the care record, and the kitchen display
          updates.
        </p>
        <p className="g-note g-lead">
          What it gives us: neither of us keeps the count in our head, and neither of us needs a handover. When she
          cries, the wall already says it has been over two hours since a diaper, about three since a feed, or
          seventeen since a poop.
        </p>
        <Demo />
      </section>

      <section className="g-sec" id="what">
        <span className="g-num">05 · What it is</span>
        <h2>Four layers, and only one of them is an AI model.</h2>
        <p className="g-sub">"AI agents run my house" sounds like a chat window. A member of this staff is four things, and the model is the one I can swap.</p>
        <div className="g-layers">
          {LAYERS.map((l, i) => (
            <div key={l.name}><i>{String(i + 1).padStart(2, '0')}</i><h3>{l.name}</h3><p>{l.body}</p></div>
          ))}
        </div>
        <div className="g-stack" aria-label="What it is built with">{STACK.map(x => <span key={x}>{x}</span>)}</div>
        <div className="g-qa">
          {QUESTIONS.map(x => <div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>)}
        </div>
        <h3 style={{ marginTop: 48, fontSize: 24 }}>The rest of what you can buy</h3>
        <table className="g-cmp">
          <tbody>{BUY_INSTEAD.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="g-sec" id="data">
        <span className="g-num">06 · Whose data</span>
        <h2>The files stay in our house</h2>
        <p className="g-sub">Staff see everything about a household. I wanted to own that record, instead of paying companies for access to my own life "in a cloud".</p>
        <div className="g-house">
          <div className="g-box">
            <h3>Inside the house</h3>
            <ul>
              <li>Every agent's folder, notes and history</li>
              <li>The baby's care record</li>
              <li>Our photo library</li>
              <li>The chat server everyone talks in</li>
              <li>Recipes, shopping, the task board</li>
              <li>Versioned backups, checksummed daily</li>
            </ul>
          </div>
          <div className="g-pipe">one model call at a time</div>
          <div className="g-box out">
            <h3>Outside</h3>
            <ul>
              <li>A model sees only what a given call sends it</li>
              <li>No agent has a mail tool. The tool list enforces that</li>
              <li>We reach the house from our phones over a private network</li>
            </ul>
          </div>
        </div>
        <p style={{ marginTop: 30 }}>
          The first plan was local models, so questions about medical and tax files never left the house. I tried it on
          our hardware and gave up on purpose. The models that fit weren't good enough to trust. I'll try again when they
          are.
        </p>
      </section>

      <section className="g-sec" id="night">
        <span className="g-num">07 · Overnight</span>
        <h2>What happens while we sleep</h2>
        <p className="g-sub">Human staff brief each other at shift change. Ours do it at 4am, and it needs neither of us. Step through one night.</p>
        <Night />
      </section>

      <section className="g-sec" id="models">
        <span className="g-num">08 · Any model</span>
        <h2>Any agent can run on any model</h2>
        <p className="g-sub">I didn't want the staff to stop working when one AI company has a bad day. Each model choice is a named role in one config file. Click Claude to take it down.</p>
        <Models />
      </section>

      <section className="g-sec" id="broke">
        <span className="g-num">09 · What broke</span>
        <h2>Eight things that broke</h2>
        <p className="g-sub">A new team shows you where it fails. Most of what I know about running agents came from these. Open one.</p>
        <div className="g-cards">
          {INCIDENTS.map(x => (
            <details className="g-inc" key={x.t}>
              <summary><time>{x.d}</time><b>{x.t}</b></summary>
              <div className="g-body"><p>{x.a}</p><p>{x.b}</p><div className="g-law">{x.law}</div></div>
            </details>
          ))}
        </div>
      </section>

      <section className="g-sec" id="product">
        <span className="g-num">10 · Product calls</span>
        <h2>Eight product decisions, with dates</h2>
        <p className="g-sub">
          Staff need tools, and the tools are products I own. The clearest one is the wall display and the baby
          tracker behind it. It has two users, my wife and me. I decide what gets built, what gets cut and what counts
          as done.
        </p>
        <div className="g-cards">
          {PRODUCT_CALLS.map(x => (
            <details className="g-inc" key={x.t}>
              <summary><time>{x.d}</time><b>{x.t}</b></summary>
              <div className="g-body"><p>{x.a}</p><p>{x.b}</p><div className="g-law">{x.law}</div></div>
            </details>
          ))}
        </div>
      </section>

      <section className="g-sec" id="method">
        <span className="g-num">11 · How I work</span>
        <h2>I manage agents the way I would manage a team</h2>
        <p className="g-sub">
          In August I posted this: "AI isn't another piece of software. Think of it as a workforce you manage." I studied
          engineering, then spent fifteen years building and running teams. This uses both.
        </p>
        <div className="g-split">
          <div><h3>What I do</h3><ul>{I_DO.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>What the agents do</h3><ul>{AGENTS_DO.map(x => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <div className="g-rules">
          {RULES.map(r => (
            <div className="g-rule" key={r.h}>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
              <p className="g-said"><b>What I typed</b>{r.q}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="g-sec" id="timeline">
        <span className="g-num">12 · Timeline</span>
        <h2>{days.toLocaleString()} days, one piece at a time</h2>
        <p className="g-sub">June 7 is day zero. We built from there piece by piece, each one on top of the last. Every line has a commit, a log entry or a message behind it.</p>
        <ol className="g-tl">
          {TIMELINE.map(([d, t, src]) => (
            <li key={d + t}><time>{d}</time><div>{t}<small>source: {src}</small></div></li>
          ))}
        </ol>
      </section>

      <section className="g-sec" id="today">
        <span className="g-num">13 · Where it stands</span>
        <h2>Where it stands today</h2>
        <p className="g-sub">In September I told the agents this system was costing me 500 times more time than doing the tasks myself. Some weeks that was true.</p>
        <div className="g-score">
          <div><h3>Earning its keep</h3><ul>{SCORE.working.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>Half there</h3><ul>{SCORE.half.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>Did not work</h3><ul>{SCORE.no.map(x => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <p className="g-pull">
          "As little machinery as possible to still achieve the rigor we require."
          <small>My instruction for the rebuild, November 2026</small>
        </p>
      </section>

      <footer className="g-end">
        <h2>I'm rebuilding it now with less machinery.</h2>
        <p>If you run agents as a team too, let's compare notes.</p>
        <p className="g-links">
          <a href="https://www.linkedin.com/in/ramvijay" target="_blank" rel="noopener noreferrer">Find me on LinkedIn</a>
          <Link to="/projects">See the other projects</Link>
        </p>
      </footer>
    </article>
  )
}

function Staff() {
  const [i, setI] = useState(0)
  const s = STAFF[i]
  return (
    <div className="g-staff">
      <div className="g-grid">
        {STAFF.map((r, j) => (
          <button type="button" key={r.name} className="g-tile" aria-pressed={j === i} onClick={() => setI(j)}>
            <small>{r.hire}</small><b>{r.name}{r.locked ? ' 🔒' : ''}</b>
          </button>
        ))}
      </div>
      <aside className="g-detail" aria-live="polite">
        <p className="g-label">A wealthy household pays a</p>
        <h3>{s.hire}</h3>
        <p className="g-label" style={{ marginTop: 14 }}>Ours is</p>
        <h3 style={{ fontSize: 27 }}>{s.name}</h3>
        <div className="g-room">{s.room}</div>
        <p>{s.what}</p>
        {s.ex && <div className="g-ex">{s.ex}</div>}
      </aside>
    </div>
  )
}

function Night() {
  const [i, setI] = useState(0)
  const d = NIGHT[i]
  return (
    <div className="g-day">
      <ul className="g-times" role="tablist" aria-label="One night">
        {NIGHT.map((n, j) => (
          <li key={n.label}>
            <button type="button" role="tab" aria-selected={j === i} onClick={() => setI(j)}><b>{n.t}</b><span>{n.label}</span></button>
          </li>
        ))}
      </ul>
      <div className="g-scene" role="tabpanel" aria-live="polite">
        <h3>{d.h}</h3>
        <p>{d.p}</p>
        {d.r && <pre className="g-receipt">{d.r}</pre>}
      </div>
    </div>
  )
}

type Msg = { who: 'me' | 'bot' | 'svc'; text: string }
type Wall = 'a' | 'b' | 'c'
const CHIPS = ['diaper', 'fed 3 oz', "what's 2:10am to 5:45am?"]
const WALL_TAG: Record<Wall, string> = {
  a: 'Made-up data',
  b: 'Made-up data · one diaper change later',
  c: 'Made-up data · one bottle later',
}

function clock(d = new Date()) {
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function Demo() {
  const [msgs, setMsgs] = useState<Msg[]>([{ who: 'bot', text: 'Baby log is awake. One word is enough.' }])
  const [wall, setWall] = useState<Wall>('a')
  const [text, setText] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight }, [msgs])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const later = (ms: number, add: Msg[], next?: Wall) => {
    timers.current.push(window.setTimeout(() => {
      setMsgs(m => [...m, ...add])
      if (next) setWall(next)
    }, ms))
  }

  function send(raw: string) {
    const q = raw.trim()
    if (!q) return
    setMsgs(m => [...m, { who: 'me', text: q }])
    const s = q.toLowerCase()
    const amount = s.match(/(\d{1,3})\s*(ml|oz)/)
    if (/^(diaper|change|pee|poop)/.test(s)) {
      later(450, [{ who: 'bot', text: `Logged a diaper change at ${clock()}.` }, { who: 'svc', text: '📒 care ledger +1 · wall updated' }], 'b')
    } else if (amount && /fed|feed|bottle|ate/.test(s)) {
      const ml = amount[2] === 'oz' ? Math.round(Number(amount[1]) * 29.57) : Number(amount[1])
      const out: Msg[] = [{ who: 'bot', text: `Logged a bottle, ${ml} mL, at ${clock()}.` }]
      if (amount[2] === 'oz') out.push({ who: 'svc', text: `🧮 ${amount[1]} × 29.57 = ${ml} mL` })
      out.push({ who: 'svc', text: '📒 care ledger +1 · wall updated' })
      later(450, out, 'c')
    } else if (/2:10/.test(s) && /5:45/.test(s)) {
      later(450, [{ who: 'bot', text: '3 hours 35 minutes.' }, { who: 'svc', text: '🧮 05:45 − 02:10 = 3h 35m' }])
    } else if (s === '/status') {
      later(300, [{ who: 'svc', text: 'status · claude / opus / medium · session awake 41 min · answers through the night' }])
    } else if (s === '/rest' || s === 'rest' || s === 'sleep') {
      later(300, [{ who: 'svc', text: '⏳ rest accepted, sweeping' }])
      later(1500, [{ who: 'svc', text: '🛌 rested · notes written · the next message wakes a fresh session' }])
    } else {
      later(400, [{ who: 'bot', text: 'This demo only knows a few things. Try one of the buttons below.' }])
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    send(text)
    setText('')
  }

  return (
    <div className="g-demo">
      <div className="g-wall">
        {(['a', 'b', 'c'] as Wall[]).map(w => (
          <img key={w} src={asset(`ga2ramos/wall-${w}.jpg`)} alt={w === wall ? 'The kitchen wall dashboard, showing made-up baby care data' : ''} className={w === wall ? 'on' : ''} />
        ))}
      </div>
      <p className="g-tag" aria-live="polite">{WALL_TAG[wall]}</p>
      <div className="g-below">
      <div className="g-chat">
        <header>#baby-log <span>demo</span></header>
        <div className="g-log" ref={log}>
          {msgs.map((m, k) => <div key={k} className={`g-msg ${m.who}`}>{m.text}</div>)}
        </div>
        <div className="g-quick">
          {CHIPS.map(c => <button type="button" key={c} onClick={() => send(c)}>{c}</button>)}
        </div>
        <form onSubmit={onSubmit}>
          <input value={text} onChange={e => setText(e.target.value)} autoComplete="off" placeholder="Type here, or tap a button" aria-label="Message the baby-log room" />
          <button type="submit">Send</button>
        </form>
      </div>
      <div>
        <p style={{ marginTop: 0 }}>
          The wall is our real dashboard code on made-up data. The baby in it is called Mango. Tap{' '}
          <span className="g-code">diaper</span> and the yellow timer tile resets. Tap <span className="g-code">fed 3 oz</span>{' '}
          and the feed timer, totals and milk shelf change.
        </p>
        <p>
          Then try <span className="g-code">what's 2:10am to 5:45am?</span> Agents aren't allowed to do arithmetic. A
          calculator service does it and shows its work under the answer.
        </p>
        <p className="g-fine">
          The dashboard is plain code. It draws the care record the baby-log agent keeps.
        </p>
      </div>
      </div>
    </div>
  )
}

function Models() {
  const [down, setDown] = useState<EngineKey | null>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    setStep(0)
    if (!down || !FALLBACK[down]) return
    const ids = FAILOVER_STEPS.map((_, k) => window.setTimeout(() => setStep(k + 1), 250 + k * 650))
    return () => ids.forEach(clearTimeout)
  }, [down])

  const brandFor = (b: EngineKey): EngineKey => (down === b && FALLBACK[b] ? FALLBACK[b]! : b)

  return (
    <div className="g-models">
      <div>
        <div className="g-engines">
          {(Object.keys(ENGINES) as EngineKey[]).map(k => (
            <button type="button" key={k} className={`g-engine${down === k ? ' down' : ''}`} onClick={() => setDown(down === k ? null : k)}>
              <b>{ENGINES[k].label}</b>
              <small>{ENGINES[k].model}</small>
              <span>{down === k ? 'Down. Click to restore' : k === 'gemini' ? 'Wired in, on standby' : 'Healthy. Click to break'}</span>
            </button>
          ))}
        </div>
        <table>
          <thead><tr><th>Role</th><th>Runs on</th><th>Effort</th></tr></thead>
          <tbody>
            {ROLES.map(r => {
              const b = brandFor(r.brand)
              const moved = b !== r.brand
              return (
                <tr key={r.key}>
                  <td>{r.name}</td>
                  <td className={moved ? 'moved' : ''}>{ENGINES[b].label} <code>{ENGINES[b].model}</code>{moved ? ' ← moved' : ''}</td>
                  <td>{r.effort}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <ol className="g-steps">
          {FAILOVER_STEPS.map((t, k) => <li key={k} className={k < step ? 'on' : ''}>{t}</li>)}
        </ol>
      </div>
      <div>
        <pre className="g-cfg">
          {'"roles": {\n'}
          {ROLES.map(r => {
            const b = brandFor(r.brand)
            const line = `  "${r.key}": {\n    "engine_brand": "${b}", "model": "${ENGINES[b].model}",\n    "effort": "${r.effort}" },\n`
            return b !== r.brand ? <i key={r.key}>{line}</i> : <span key={r.key}>{line}</span>
          })}
          {'  "fallback_order": ["claude", "codex"]\n}'}
        </pre>
        <p style={{ fontSize: 17, marginTop: 18 }}>
          Models are paired by tier across companies, so a room that loses its model lands on the equivalent one. Gemini
          is wired in as a third engine. The automatic pair today is Claude and Codex.
        </p>
        <p style={{ fontSize: 17 }}>
          This came out of a bad week in September. I ran out of credits with one provider, then its login expired at
          1:09am and ten of seventeen nightly handoffs failed. Model names were written into the code all over the server.
        </p>
        <p style={{ fontSize: 17 }}>
          What I told the agents: "If I decide that I want one of the rooms to wake up on Gemini tomorrow for a day, I need
          to know it works and will operate the same."
        </p>
      </div>
    </div>
  )
}
