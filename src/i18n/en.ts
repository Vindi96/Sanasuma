// English text. This file defines the shape every other language must follow.
export const en = {
  locale: 'en-GB', // used for dates
  langName: 'English',

  titles: {
    home: 'Sanasuma',
    breathe: 'Breathe',
    mood: 'How are you feeling?',
    letters: 'Unsent letters',
    help: 'Get help',
    grounding: '5-4-3-2-1 Grounding',
    safetyPlan: 'My safety plan',
  },

  home: {
    greetLate: 'Still awake? 🌙',
    greetMorning: 'Good morning ☀️',
    greetAfternoon: 'Good afternoon 🌤️',
    greetEvening: 'Good evening 🌇',
    greetNight: 'Good night 🌙',
    reminder: '✨ TODAY’S REMINDER',
    hurting: '🫂 I’m hurting right now',
    hurtingSub: 'Breathe with me for a minute. You’re not alone.',
    whatHelps: 'What would help right now?',
    links: {
      grounding: { title: 'Ground myself', subtitle: '5-4-3-2-1 for panic or racing thoughts' },
      mood: { title: 'Check in my mood', subtitle: 'Notice how you feel right now' },
      letters: { title: 'Write an unsent letter', subtitle: 'Say it, then let it go' },
      safetyPlan: { title: 'My safety plan', subtitle: 'My people, my reasons, what helps' },
      help: { title: 'Talk to someone', subtitle: 'Free helplines, any time' },
    },
    lastCheckIn: 'Last check-in:',
    noCheckIns: '🌱 No mood check-ins yet. Try one today. It only takes a few seconds.',
    privacy: '🔒 Everything you write stays on this phone.',
  },

  quotes: [
    'Walk away from what hurts you. It will only bring you good.',
    'This feeling is real, but it is not forever.',
    'You are allowed to rest. You are allowed to heal slowly.',
    'Be as kind to yourself as you would be to a friend.',
  ],

  breathe: {
    phases: { in: 'Breathe in', hold: 'Hold', out: 'Breathe out' },
    chips: { in: 'In', hold: 'Hold', out: 'Out' },
    forSeconds: (n: number) => `for ${n} seconds`,
    paused: 'Paused',
    tapStart: 'Tap Start whenever you’re ready',
    safe: '🌿 You are safe. Just follow the circle.',
    stop: '⏹️ Stop',
    start: '▶️ Start',
    vibOn: '📳 Vibration on: try it with eyes closed',
    vibOff: '📴 Vibration off',
  },

  mood: {
    placeholder: 'What happened? (optional)',
    recent: '🗓️ Recent',
    // Keys are what is saved in the database; values are what is shown.
    labels: { Sad: 'Sad', Angry: 'Angry', Hurt: 'Hurt', Lonely: 'Lonely', Okay: 'Okay', Better: 'Better' } as Record<string, string>,
  },

  letters: {
    placeholder: 'Say what you wish you could say...',
    save: '💾 Save letter',
    saved: 'Saved. Nobody will ever see this but you.',
    released: 'Released 🕊️ Let it go.',
    release: '🕊️ Release it',
    flying: '🕊️ Flying away…',
  },

  help: {
    title: '💜 You don’t have to go through this alone.',
    sub: 'Talking to someone can help. These services are free and confidential.',
    myPeople: '💛 My people',
    addPeople: 'Add someone you trust in your safety plan, and they’ll appear here. ›',
    helplines: '☎️ Helplines',
    call: '📞 Call',
    callA11y: (name: string) => `Call ${name}`,
    nmhName: 'National Mental Health Helpline',
    nmhDetail: 'Free mental health support',
    sumName: 'Sumithrayo',
    sumDetail: 'Someone to listen, in confidence',
    danger: '⚠️ In danger right now?',
    dangerSub: 'Call emergency services straight away.',
    ambulance: 'Ambulance',
    police: 'Police',
    trust: '🌱 You can also reach out to someone you trust: a friend, family member, teacher or doctor.',
  },

  grounding: {
    steps: [
      { title: 'Name 5 things you see', hint: 'A cup, a light, your hands, a colour on the wall…' },
      { title: 'Name 4 things you can touch', hint: 'Your clothes, the floor under your feet, a soft cushion…' },
      { title: 'Name 3 things you hear', hint: 'A fan, birds, traffic, your own breathing…' },
      { title: 'Name 2 things you can smell', hint: 'Soap, tea, fresh air, your sleeve…' },
      { title: 'Name 1 thing you can taste', hint: 'Toothpaste, water, or just your mouth right now.' },
    ],
    done: 'You’re here, right now.',
    doneSub: 'You noticed 15 things around you. Take one more slow breath.',
    again: '🔁 Do it again',
    home: '🏠 Back home',
    noticed: 'I noticed one ✨',
    sayIt: 'Say each one out loud or in your head, then tap.',
  },

  safety: {
    intro: 'Fill this in on a calmer day. When things feel heavy, open it and follow it step by step. 🔒 It stays on this phone.',
    sections: {
      signs: { title: 'My warning signs', hint: 'How do I know a hard time is starting?', placeholder: 'e.g. I stop replying to messages' },
      calm: { title: 'Things that calm me', hint: 'Small things I can do on my own.', placeholder: 'e.g. A cold glass of water, my favourite song' },
      reasons: { title: 'Reasons to keep going', hint: 'People, plans and things I love.', placeholder: 'e.g. My little sister, the sea, next year’s trip' },
    },
    people: '📞 People I can call',
    peopleHint: 'They also appear at the top of the Get help page.',
    namePh: 'Name, e.g. Amma',
    phonePh: 'Phone number',
    addPerson: '➕ Add person',
    call: '📞 Call',
    remove: (what: string) => `Remove ${what}`,
    addTo: (what: string) => `Add to ${what}`,
  },
};

export type Strings = typeof en;
