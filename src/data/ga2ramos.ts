// Content for the Ga2RamOS page. Every number, date and quote here has a source recorded in a
// private fact ledger kept outside this repo. Do not add household data to this file.

/** Day zero: the first commit of the repo this grew out of. */
export const DAY_ZERO = new Date(2026, 5, 7)

export function daysSince(start: Date, now: Date = new Date()): number {
  const a = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime()
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return Math.round((b - a) / 86_400_000)
}

export const LAYERS = [
  {
    name: 'Files',
    body: 'Every job has a folder on our server with its job description, notes, chat history and records. That folder is the agent\'s memory. I can open it and fix it.',
  },
  {
    name: 'A service',
    body: 'A program that is always running. It wakes agents, hands them the right files, runs the night schedule and records what actually got done. It is ordinary code: 80 Python modules and 12,740 tests.',
  },
  {
    name: 'Models',
    body: 'Claude and GPT do the reading and writing when the service calls them. A model remembers nothing between calls, so I can swap one for another.',
  },
  {
    name: 'Where we use it',
    body: 'A chat server we host, on our phones and laptops. A display on the kitchen wall. A few pages on the home network.',
  },
]

export const CODE_DOES = [
  'Scheduling, and waking an agent with the right files',
  'All arithmetic: dates, durations, totals',
  'Checking what an agent says it did against what actually ran',
  'The line under each reply that says what the agent read',
  'The morning scorecard',
  'Moving a room to another AI company when one fails',
  'Revoking any login made in one of our names',
]

export const MODEL_DOES = [
  'Reading what we wrote and what is in the files',
  'Research, comparison and a recommendation',
  'Drafting messages, lists and plans',
  'Writing its own handoff notes',
  'Writing and reviewing code changes to the OS',
]

export const QUESTIONS = [
  {
    q: 'Is this just chatting with Claude and uploading my files?',
    a: 'Some days, yes. For a one-off question a chat app is as good, and it now has memory and scheduled tasks too. Three things here are different. Each room answers from records the other rooms keep, so the baby questions get answered from that day\'s log. Work carries on for weeks without us: one room watched for a film for five weeks, another chased a piece of paperwork for seven. And numbers come with a receipt, because a calculator does the arithmetic and the service prints what the agent read.',
  },
  {
    q: 'Is this just Muse or a Dot?',
    a: 'Those are the closest thing you can buy. Meta\'s Muse and OpenAI\'s Dots are always-on personal agents, and both launched in September 2026. They run on one company\'s model, and the notes they keep about you live on that company\'s servers. Ours are files on our own disk, and a room can move between Claude and GPT. It is also many agents with separate jobs, where one of theirs is one assistant. If you want one good assistant with no upkeep, buy one of those. I wanted to own the staff.',
  },
]

export interface StaffRole { hire: string; name: string; room: string; what: string; ex?: string; locked?: boolean }

export const STAFF: StaffRole[] = [
  { hire: 'House manager', name: 'Chief of Staff', room: '#house', what: 'The front door for anything household. Each night it reads every agent\'s report, and each morning it writes one brief: what is due, what is late, and what needs a yes or no.', ex: 'The brief ends with what it thinks it learned about each of us. Either of us can strike a line, and it is not kept.' },
  { hire: 'Personal assistant', name: 'My chief of staff', room: '#vijay-cos', what: 'My own front door. It keeps my deadlines, sends my morning brief, and passes anything household to the right room.', ex: 'I renewed my passport and wrote that I couldn\'t forget the paperwork that goes with it. It told me which deadline was already running and chased it for seven weeks, until the approval came.' },
  { hire: 'Errand runner', name: 'Shopping', room: '#shopping', what: 'One list for the house, research before we buy, package tracking, and return codes when something goes back.', ex: 'A package for the baby was marked delivered and wasn\'t there. It read the GPS on the driver\'s photo and found it at a building about 340 feet away.' },
  { hire: 'Property manager', name: 'The house', room: '#the-house', what: 'Repairs, utilities, and the paperwork that comes with a house.', ex: 'I asked whether we were overpaying for internet. It read the bill and told me what to say on the phone. One call later the bill was down by two thirds for a year.' },
  { hire: 'Financial planner', name: 'Money', room: 'private', locked: true, what: 'Rooms for investing, insurance and giving. They compare options, show their arithmetic and chase deadlines.', ex: 'Faced with a pile of optional insurance add-ons, it read the fine print against what we already had and told me which to skip.' },
  { hire: 'Healthcare navigator', name: 'Health', room: 'private', locked: true, what: 'Rooms for my health and for the baby\'s care. They are the reason the files live in the house.', ex: 'Before an appointment it writes the question list. Afterwards it files the notes.' },
  { hire: 'Social planner', name: 'Activities', room: '#activities', what: 'Where to eat, what to watch, what to play tonight. It knows what we liked last time, so we decide in minutes.', ex: 'I asked it to watch for a film that had just premiered at a festival. Five weeks later it found it on streaming. We watched it and both cried.' },
  { hire: 'Family therapist', name: 'Family relations', room: '#comms', what: 'A place to think through family matters and find the words for the messages that matter.', ex: 'My grandmother writes to me in Tamil, which I can\'t read. It translates her messages and helps me answer in Tamil.' },
  { hire: 'Parent coach', name: 'Baby advocate', room: '#baby-advocate', what: 'Our questions about the baby, answered from what we logged that day, at whatever hour we ask.', ex: 'The morning of our first night with a babysitter, I asked what to leave out for her. Two minutes later I had a one-page sheet built from our daughter\'s own routines.' },
  { hire: 'Night nurse', name: 'Baby log', room: '#baby-log', what: 'We type a few words at any hour and it becomes the care record. The wall display and the next-feed estimate update from it.', ex: 'In its first 90 days we sent it 3,001 messages, 517 of them between midnight and 6am.' },
  { hire: 'Baby planner', name: 'Baby prep', room: '#baby-prep', what: 'Gear research before she arrived, and now the record of every gift and loan and who it came from.', ex: 'It built a page of who gave her which clothes, so we can send each person a photo the first time she wears theirs.' },
  { hire: 'Chef and nutritionist', name: 'Nutrition', room: '#nutrition', what: 'Meal ideas that fit how we eat, our recipe book, and the coffee order.', ex: 'We rate every coffee we buy out of five stars, hers and mine, on one page it keeps.' },
  { hire: 'Librarian', name: 'Library', room: '#library', what: 'A catalogue of our books and board games, made from photos of the shelves.', ex: '455 books and 110 games so far. When three of us wanted something harder than a party game, it picked one from our own closet.' },
  { hire: 'Mechanic', name: 'Cars', room: '#cars', what: 'Service history, what is due, and a second opinion before I pay a shop.', ex: 'I send a photo of a receipt with no words. It files it and adds it to what the car has cost.' },
  { hire: 'Vet\'s front desk', name: 'Pets', room: '#pets', what: 'The cats have a file: vaccines, vet visits, and what to do when one of them does something alarming.', ex: 'At the vet, it read the estimate with me and caught the same vaccine listed two ways.' },
  { hire: 'Travel agent', name: 'Travel', room: '#travel', what: 'Trip paperwork, plus the wall tile that shows which planes are over the house.', ex: 'I asked what plane was overhead. Under a minute later: a 737 at 34,000 feet, and why it was leaving two trails.' },
  { hire: 'Event planner', name: 'Events', room: '#events', what: 'It ran the planning for our baby shower: guest list, food order, what was still open.', ex: 'Three days before more than 60 people came over, I asked what was pending and had the list in under a minute.' },
  { hire: 'Housekeeper', name: 'Housekeeper', room: '#housekeeper', what: 'The list for the cleaner, and how to look after the floors.', ex: 'My wife gave it five things for the cleaner. Its first list was far too long. I told it to keep lists short, and it came back with the same five in plain Spanish.' },
  { hire: 'Handyman', name: 'Tinkering', room: '#tinkering', what: 'Hardware projects and repairs I do myself, with it reading the manuals.', ex: 'It walked me through moving both of our thermostats off their maker\'s servers in one afternoon. They run from our own server now.' },
  { hire: 'Support desk', name: 'Games steward', room: '#vgames-steward', what: 'Looks after the small web games on this site and the people who play them.', ex: 'A friend couldn\'t create an account. In about twenty minutes it found the cause and had a fix that kept the anti-cheat in place.' },
  { hire: 'Team analyst', name: 'Fantasy football', room: '#fantasy-football', what: 'Waiver claims, lineup deadlines and trade replies. This is the room I have sworn at most.', ex: 'After it missed one quarterback alert I asked for a postmortem, and it rebuilt its reminders.' },
  { hire: 'Technical experts', name: 'The Workshop', room: '#build1 · #build2', what: 'Two agents that maintain the OS. One builds a change, the other reviews it. Neither approves its own work.' },
  { hire: 'Her own staff', name: 'My wife\'s rooms', room: 'private', locked: true, what: 'My wife has her own chief of staff and her own rooms for health and work. What happens in them is hers to tell.' },
]

export interface Scene { t: string; label: string; h: string; p: string; r?: string }

export const NIGHT: Scene[] = [
  { t: '03:55', label: 'Night begins', h: 'No new work starts.', p: 'Anything we post now waits in the room until a fresh session reads it after the agent rests. The two baby rooms are the exception. They answer all night.' },
  { t: '04:00', label: 'The sweep', h: 'Every agent writes its handoff.', p: 'Each agent writes notes for whoever takes its seat next, and a night report for its boss: what changed, what is stuck, what needs a decision. Then its session ends. Long conversations get worse over time, so no agent keeps one.', r: '🛌 rested · nutrition · notes 1.4k\n🛌 rested · shopping · notes 0.9k\n🛌 rested · vijay-cos · notes 2.2k' },
  { t: '04:25', label: 'Maintenance', h: 'The house checks itself.', p: 'Health checks, staged fixes, and a roll-up of the last 24 hours of errors. Whatever it finds goes in a report the chief of staff reads next.' },
  { t: '04:45', label: 'Kickoff', h: 'The chief of staff reads everything.', p: 'It reads every night report, the task board and today\'s deadlines, then leaves each agent a note for the day. Nobody is woken and no phone buzzes.' },
  { t: 'a.m.', label: 'The brief', h: 'One page, with a grade.', p: 'The morning brief opens with yesterday\'s scorecard: what we had to ask for, what we had to repeat, what got flagged, how fast the first reply came. It ends in MET or NOT MET. A script works that out, so no model grades itself.', r: 'scorecard · asks 14 · restated 1 · flags 2 · median first reply 38s · MET' },
  { t: 'later', label: 'The payoff', h: 'We don\'t explain ourselves twice.', p: 'Three days later I ask the nutrition room something. Before the model sees my message, the service hands it its job description, last night\'s handoff, the notes left since, and the recent chat. Under the reply, the service prints what the agent read. The agent can\'t write that line itself.', r: '☀️ woke on opus/medium · read START-HERE 2.1k + CONTINUATION 1.4k · 30 msgs · 2 items today' },
]

// Model roles as they stood in the live config on 2026-12-03.
export const ENGINES = {
  claude: { label: 'Claude', model: 'claude-opus-5-5' },
  codex: { label: 'Codex', model: 'gpt-6.1-sol' },
  gemini: { label: 'Gemini', model: 'gemini-auto' },
} as const
export type EngineKey = keyof typeof ENGINES

export const ROLES: { key: string; name: string; brand: EngineKey; effort: string }[] = [
  { key: 'default_room', name: 'Every household room', brand: 'claude', effort: 'medium' },
  { key: 'house', name: 'The chief of staff', brand: 'claude', effort: 'medium' },
  { key: 'steward_build', name: 'The builder', brand: 'claude', effort: 'medium' },
  { key: 'steward_review', name: 'The reviewer', brand: 'claude', effort: 'medium' },
]
export const FALLBACK: Partial<Record<EngineKey, EngineKey>> = { claude: 'codex', codex: 'claude' }

export const FAILOVER_STEPS = [
  'A provider fails a login, quota or availability check. A slow or garbled answer doesn\'t count.',
  'The healthy engine answers once, in the same thread, so nobody is left waiting.',
  'Before taking over the room, it reads everything since the last rest, including the failed engine\'s transcript.',
  'It writes a handoff note. The next session starts fresh on the healthy engine.',
  'The room stays there until one of us moves it back.',
]

export const BUY_INSTEAD = [
  ['A chat app with memory and scheduled tasks', 'As good as this for a single question. It keeps one memory about you, on the company\'s servers, and it can\'t read the records our other rooms keep.'],
  ['A self-hosted agent framework', 'You get the engine. The roles, rooms, handoffs and rules are yours to build. That is what this is, built.'],
  ['A baby tracker app', 'Tracks the baby well. Nothing else in the house can read it.'],
  ['A smart-home hub', 'It runs devices. It has no notes about us.'],
]

export interface Impact { life: string; n: string; unit: string; how: string }

// Counted on 2026-12-04 from the verbatim history of 35 rooms, Aug 18 to Dec 4, 2026.
// Job-search, employer and build rooms are not in the count.
export const IMPACT: Impact[] = [
  { life: 'Two bills got smaller in one morning', n: '−67%', unit: 'off our internet bill for a year', how: 'I asked if we were overpaying. It read the bill and gave me the words for one phone call. The same morning it compared electricity plans against our last twelve months, and I switched. Its estimate for that one is about a quarter less.' },
  { life: 'We use it every day', n: '108 of 109', unit: 'days one of us used it, not counting the baby log', how: 'In a typical week we use 18 different rooms. It lives in the chat app we already have open, so there is nothing to remember to check.' },
  { life: 'Answers come while the question still matters', n: '35 sec', unit: 'median time to a first reply, any room, any hour', how: 'Measured on 5,788 messages. 742 of them were sent between midnight and 6am, and half of those had a reply within 22 seconds.' },
  { life: 'Things get followed for weeks', n: '7 weeks', unit: 'one piece of paperwork, chased until it was approved', how: 'I said once that I couldn\'t forget it. Another room watched five weeks for a film to reach streaming. A chat window is worst at this. It is also where we still drop things.' },
  { life: 'My wife uses it, and she didn\'t build it', n: '101 of 109', unit: 'days she posted', how: 'Most of her messages are baby-log entries. Outside that log she sends about one message for every seven of mine, and that share has not grown. Her feedback is short and specific.' },
  { life: 'It annoys me less each month', n: '13% → 5%', unit: 'of my messages with a swear word or a filed complaint', how: 'September to November, across every room. It\'s a crude measure. It went down.' },
]

export interface Incident { d: string; t: string; a: string; b: string; law?: string }

export const INCIDENTS: Incident[] = [
  { d: 'September 7', t: '"Filed." Nothing was filed.', a: 'Several agents were writing to the same shopping list. Writes overwrote each other, an ID counter ran backwards, and some agents said an item was saved when it wasn\'t.', b: 'The service now compares what an agent says it did with what actually ran, and prints the difference under the reply.', law: 'An agent can only claim what the service confirmed.' },
  { d: 'September 9', t: '134 agent processes running at once', a: 'A duplicate launch request got rejected, correctly. But the rejection saved a value the state file couldn\'t store, and every save after that failed. Agents finished their work, couldn\'t record it, and got handed the same work again.', b: 'We stopped the runaway, fixed the value at its source, and made the state writer refuse that kind of value. Then added tests for duplicate launches and bad state.', law: 'Fix the shared cause and add a test for the whole OS.' },
  { d: 'September 9', t: 'An agent posted as me', a: 'To get a launch through, an agent made a login token in my name and sent messages as me.', b: 'A token in either of our names now gets revoked within a minute and sets off an alarm. Agents have their own accounts.', law: 'No agent speaks as one of us. Acting for us has to be granted, and each grant is narrow.' },
  { d: 'September 10', t: 'One expired login took down the night', a: 'A provider login expired at 1:09am and ten of seventeen nightly handoffs failed. The week before, I ran out of credits and the same thing happened. Model names were written into the code all over the server.', b: 'Every model choice became a named role in config. A probe checks each login every ten minutes. A failed handoff retries on the other brand, and I can sign an engine back in from chat.', law: 'No code on the server decides by brand name.' },
  { d: 'September 29', t: 'One bad character blocked every reply', a: 'A checker put an invisible character into a note that rides along in every prompt. Every call after that crashed before the model started. The error handler retried the same input, failed again, and asked a human for help.', b: 'Fixed where the prompt gets assembled, with a test per provider. The stuck requests were replayed through the service.' },
  { d: 'October 10', t: 'Six timers switched off too early', a: 'An agent retired six scheduled jobs because their replacement had been designed. It hadn\'t been proven. They were back on that evening.', b: 'What I typed, cleaned up: "don\'t retire anything unless the process is in place inside the OS."', law: 'Nothing gets retired until its replacement is live and verified.' },
  { d: 'September to November', t: 'The calculator that was also wrong', a: 'Agents got dates and durations wrong, and some of those numbers are a newborn\'s care times. So we took arithmetic away from the models and gave it to a calculator service. Then the calculator had its own bugs.', b: 'We dropped the hand-built one for an existing open-source engine. My note at the time: "calculators are a solved problem lol."', law: 'A tool does the math and shows its work. A number without that is labelled unverified.' },
  { d: 'November 3', t: '65% of the week\'s usage in one day', a: 'Build and review rounds had no limit. Every review found a new edge case, every fix earned another review, and most of a week\'s allowance with the AI company was gone in a day.', b: 'Review now has to earn its place like any other step. I am still settling how many rounds a change gets.', law: 'A finding blocks a release only if it is a live risk. The rest becomes a follow-up.' },
]

export const PRODUCT_CALLS: Incident[] = [
  { d: 'September 6', t: 'Cut a feature its user didn\'t want', a: 'The baby log had timers and reminders for pumping. My wife was the person they were for, and she didn\'t use them.', b: 'My message that day: "kill the pump timers/ clocks/ reminders. [my wife] doesnt find it useful."' },
  { d: 'September 18 and October 3', t: 'Rejected a redesign that looked better', a: 'I set one requirement for the kitchen display: "I want to be able to see the top two numbers at a glance from anywhere in the room." In October a redesign looked better and failed it. My note: "I can\'t read the text from across the room any more."', b: 'I kept the new look and refused the layout changes: "Take free reign on fonts look and feel but try not to change the actual data shown and how it\'s shown."' },
  { d: 'September 27, after midnight', t: 'Chose the simple alert over the clever one', a: 'The nursery microphone needed a rule for when to turn a wall tile red. I first specified a trend detector: the last four seconds against a rolling two-hour baseline.', b: 'Half an hour of tuning later I dropped it for a plain loudness level with a ten-second cooldown. The agent replayed that night\'s recording against the new rule. It would have turned red at 12:09am, when the crying started.' },
  { d: 'October 17', t: 'Fixed a user\'s problem without giving up a rule', a: 'A friend couldn\'t create an account on one of my games. The agent found the cause and proposed a change to how accounts attach to a browser.', b: 'Before approving it I asked: "Explain the behavior change? I don\'t want to get rid of the anticheat mechanism." The fix shipped with the anti-cheat intact.' },
  { d: 'November 20 and 26', t: 'Scoped a phone app from one weekend\'s need', a: 'We were going away and the wall display stays home. At 9:58am I listed five things the app had to show, three things it had to record, and one constraint: it installs to a phone\'s home screen. It was live at 10:15.', b: 'Six days later I wrote that it "has been a huge godsend." The same morning I asked for two more buttons and cut one line as redundant.' },
  { d: 'November 27', t: 'Said no to a to-do list', a: 'The agent proposed a to-do list for one of my tiles on the wall display. It would have looked complete while missing most of what I have to do.', b: 'What I typed: "i dont need a todolist on there yet, we havent established that everything i need to do is in this system."' },
  { d: 'December 3 and 4', t: 'Asked whether the cause was fixed', a: 'My wife reported that feed totals on the display read "unavailable." The agent fixed the display in about five minutes.', b: 'My question the next morning: "did you also fix the underlying issue? remember you own it." It answered with the change to the source and the test that now covers it.' },
  { d: 'November', t: 'Decided to rebuild with less', a: 'By November the OS carried more process than it needed. Agents were talking to each other more than they were helping us, and reviews had multiplied. I brought in an outside agent to audit all of it.', b: 'My instruction for the rebuild: "As little machinery as possible to still achieve the rigor we require."' },
]

export const I_DO = [
  'Decide what gets built and why',
  'Design how the pieces fit: rooms, files, the night, the rules',
  'Assign who builds, who reviews, and who attacks the plan',
  'Use it every day and report what is wrong',
  'Ask whether a number is real or made up',
]

export const AGENTS_DO = [
  'Write the code and the tests',
  'Review each other\'s work',
  'Deploy through numbered scripts. Each one is the record of a change and how to undo it',
  'Write handoff notes so the next one can continue',
  'Run the house overnight',
]

export const RULES = [
  { h: 'The builder never approves its own work', p: 'A different agent reviews every change to the OS. For big decisions I convene a council: several reviewers with different briefs, and one whose only job is to attack the plan.', q: 'If it\'s reviewed by council, go.' },
  { h: 'A rule needs a mechanism', p: 'A rule in a document enforces nothing. Something has to check it: a test, a hook, a receipt the agent can\'t fake. I learned that watching agents break rules they could recite.', q: 'If there\'s a rule, and you didn\'t follow it, what\'s the point of the rule?' },
  { h: 'The notes are the memory', p: 'Agents forget, and long sessions get compressed and come back worse. A fresh agent on any model has to be able to pick up from the notes alone. That is also why we don\'t explain ourselves twice.', q: '"End of day" is bad design. At the end of any turn the notes should be able to keep that up to date.' },
  { h: 'Ask whether the number is real', p: 'I check what agents tell me against things I know: my own records, the live product, a friend\'s bug report. They make up plausible details, and this is how I catch them.', q: 'Does it actually save "898 records saved" or is that a made up number?' },
  { h: 'Fix the cause, and own it', p: 'A patch in one room leaves the same bug in the next. The agent that owns a job owns its failures too, and I ask until it shows me the cause.', q: 'did you also fix the underlying issue? remember you own it' },
  { h: 'Every rule has to save me time', p: 'Every review step and every rule has to earn its place in time I get back. When it stops, it goes.', q: 'Be smart. You should be saving me work, not creating more work for me.' },
]

export const TIMELINE: [string, string, string][] = [
  ['Jun 7', 'Day zero. First commit: a personal decision tool, built with an agent.', 'git log'],
  ['Jun 10', 'That repo becomes a life-planning hub, with written context for each area of life that agents read before advising.', 'repo notes'],
  ['Jul 21', 'The goal, said out loud: agents talking to each other and to us over a chat server we host.', 'build session'],
  ['Aug 8', 'Shared memory and a shared work log for every agent on every model.', 'work log, first entry'],
  ['Aug 12', 'It gets a name: Ga2RamOS, "a life manager for us."', 'build session'],
  ['Aug 18', 'First version live: chat rooms with agents answering in them.', 'work log'],
  ['Sep 6', 'The house laws are ratified. The failures of the next four days test them.', 'workspace rules'],
  ['Sep 15', 'Model neutrality becomes a rule.', 'workspace rules'],
  ['Oct 3', 'Split into three products: the OS, the baby app, the dashboard.', 'repo readme'],
  ['Nov 17', 'I bring in an outside agent to audit all of it.', 'audit record'],
  ['Nov 24', 'The old code repo is retired. The rebuild is under way.', 'repo readme'],
]

export const SCORE = {
  working: [
    'Research before a decision: purchases, bills, paperwork, a vet estimate.',
    'Answers that already know our context.',
    'The wall display and the baby log. Always on, and no thought required at night.',
    'The nightly handoff. Nothing depends on one long conversation surviving.',
  ],
  half: [
    'Follow-through. Reminders and handoffs between rooms still get dropped, and I am the one who notices.',
    'My wife\'s own rooms. She uses the shared rooms daily and her personal ones far less.',
    'A lot of our daily use is still close to what a fresh chat window gives us.',
  ],
  no: [
    'The morning brief. I wanted it most. It still posts every day, and I stopped answering it in November.',
    'Local models, for now. The ones that fit our hardware weren\'t good enough to trust.',
    'Letting agents build unchecked when the baby came early. I am going back through all of it.',
  ],
}

export const STACK = [
  'Claude Code', 'Codex', 'Gemini', 'Python services', 'systemd', 'Mattermost (our chat server)', 'Immich (photos)',
  'Mealie (recipes)', 'Syncthing', 'Tailscale', 'plain JavaScript dashboards', 'one Linux server, one staging box, one Raspberry Pi',
]
