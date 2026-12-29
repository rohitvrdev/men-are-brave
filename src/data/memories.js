const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

export const TRACKS = [
  {
    id: 'aathi',
    title: 'Aathi',
    subtitle: 'Kaththi',
    mood: 'Playful, energetic, warm and nostalgic.',
    description: 'For the smiles, silly moments and memories that make you happy.',
    src: asset('aathi.m4a'),
    accent: '#d4a373',
    tint: 'rgba(212, 163, 115, 0.16)',
    durationLabel: '5:05',
  },
  {
    id: 'aaraadhike',
    title: 'Aaraadhike',
    subtitle: null,
    mood: 'Soft, dreamy, peaceful and heartfelt.',
    description: 'For the quiet feelings, little moments and everything left unspoken.',
    src: asset('aaraadhike.mp3'),
    accent: '#c9a3a8',
    tint: 'rgba(201, 163, 168, 0.16)',
    durationLabel: '5:57',
  },
];

export const CHAPTERS = [
  { id: 'opening', label: 'A Little Surprise', numeral: '01' },
  { id: 'letter', label: 'A Letter For You', numeral: '02' },
  { id: 'sept-29', label: 'September 29', numeral: '03' },
  { id: 'birkenstock', label: 'The Birkenstock', numeral: '04' },
  { id: 'photos', label: 'Our Photo Corner', numeral: '05' },
  { id: 'dance', label: 'Our Dance Class', numeral: '06' },
  { id: 'conversations', label: 'Little Conversations', numeral: '07' },
  { id: 'calls', label: 'Video Call Memories', numeral: '08' },
  { id: 'reminders', label: 'Things Like You', numeral: '09' },
  { id: 'smile-notes', label: 'Need A Smile', numeral: '10' },
  { id: 'timeline', label: 'Memory Timeline', numeral: '11' },
  { id: 'surprises', label: 'Little Surprises', numeral: '12' },
  { id: 'never-forget', label: 'Never Forget', numeral: '13' },
  { id: 'unspoken', label: 'From My Heart', numeral: '14' },
  { id: 'new-year', label: 'New Year Wish', numeral: '15' },
  { id: 'with-you', label: 'With You', numeral: '16' },
  { id: 'final-letter', label: 'One Last Thing', numeral: '17' },
  { id: 'goodbye', label: 'Until More Memories', numeral: '18' },
];

export const BIRKENSTOCK_PHOTO = {
  src: asset('birkenstock.jpg'),
  alt: 'The pair of white Birkenstock sandals that started our conversations',
  width: 3072,
  height: 4096,
  caption: 'Exhibit A — Size 43, accidental legend.',
};

export const OUR_PHOTOS = [
  {
    id: 'photo-1',
    src: asset('our-photo1.jpg'),
    alt: 'Rohit and Naiza smiling together',
    label: 'Frame 01',
    caption: 'Just us, keeping it real.',
    tilt: -1.4,
  },
  {
    id: 'photo-2',
    src: asset('our-photo2.jpg'),
    alt: 'Another sweet photo of Rohit and Naiza together',
    label: 'Frame 02',
    caption: 'Another one I never want to lose.',
    tilt: 1.2,
  },
];

export const OUR_SNAP = {
  id: 'our-snap',
  src: asset('our-snap.mp4'),
  label: 'Bonus Clip',
  caption: 'And this little snap too.',
};

export const DANCE_CLIPS = [
  {
    id: 'dance-1',
    src: asset('dance-1.mp4'),
    take: 'Take 01',
    note: 'First attempt. Concentration at 100%.',
    tilt: -1.2,
  },
  {
    id: 'dance-2',
    src: asset('dance-2.mp4'),
    take: 'Take 02',
    note: 'Still trusting the teacher completely.',
    tilt: 0.9,
  },
  {
    id: 'dance-3',
    src: asset('dance-3.mp4'),
    take: 'Take 03',
    note: 'Getting closer... maybe.',
    tilt: -0.7,
  },
];

export const CHAT_SCREENSHOTS = [
  { id: 'chat-01', index: 1, src: asset('chat1.jpeg'), width: 1080, height: 499, layout: 'wide', tilt: -0.8 },
  { id: 'chat-02', index: 2, src: asset('chat2.jpeg'), width: 1080, height: 557, layout: 'wide', tilt: 0.9 },
  { id: 'chat-03', index: 3, src: asset('chat3.jpeg'), width: 1066, height: 617, layout: 'wide', tilt: -0.6 },
  { id: 'chat-04', index: 4, src: asset('chat4.jpeg'), width: 885, height: 1600, layout: 'tall', tilt: -1.2 },
  { id: 'chat-05', index: 5, src: asset('chat5.jpeg'), width: 826, height: 1600, layout: 'tall', tilt: 1.1 },
  { id: 'chat-06', index: 6, src: asset('chat6.jpeg'), width: 823, height: 1600, layout: 'tall', tilt: -0.9 },
  { id: 'chat-07', index: 7, src: asset('chat7.jpeg'), width: 824, height: 1600, layout: 'tall', tilt: 1.3 },
  { id: 'chat-08', index: 8, src: asset('chat8.jpeg'), width: 828, height: 1600, layout: 'tall', tilt: -1.1 },
  { id: 'chat-09', index: 9, src: asset('chat9.jpeg'), width: 835, height: 1600, layout: 'tall', tilt: 0.8 },
  { id: 'chat-10', index: 10, src: asset('chat10.jpeg'), width: 833, height: 1600, layout: 'tall', tilt: -0.7 },
  { id: 'chat-11', index: 11, src: asset('chat11.jpeg'), width: 827, height: 1600, layout: 'tall', tilt: 1.2 },
];

export const CALL_MEMORIES = [
  {
    id: 'call-1',
    src: asset('call1.jpeg'),
    alt: 'Video call screenshot memory 1',
    caption: 'Quiet screen time that felt warm.',
    tag: 'Call 01',
    width: 720,
    height: 1600,
    tilt: -2.2,
  },
  {
    id: 'call-2',
    src: asset('call2.jpeg'),
    alt: 'Video call screenshot memory 2',
    caption: 'One of those unfiltered, unforgettable calls.',
    tag: 'Call 02',
    width: 720,
    height: 1600,
    tilt: 2.0,
  },
];

export const REMINDER_CARDS = [
  {
    id: 'rem-1',
    tag: '01',
    heading: 'Little conversations.',
    reveal: 'The tiny random updates that never feel small once they come from you.',
  },
  {
    id: 'rem-2',
    tag: '02',
    heading: 'Random laughter.',
    reveal: 'The kind that turns an average minute into something I replay later.',
  },
  {
    id: 'rem-3',
    tag: '03',
    heading: 'Unexpected memories.',
    reveal: 'Like how one completely ordinary day quietly turns into a favorite story.',
  },
  {
    id: 'rem-4',
    tag: '04',
    heading: 'Those silly moments.',
    reveal: 'No filter, no script, no trying too hard — just genuinely being goofy.',
  },
  {
    id: 'rem-5',
    tag: '05',
    heading: 'Things that make an ordinary day special.',
    reveal: 'Honestly? Most of the time, it just takes one message from you.',
  },
];

export const SMILE_ENVELOPES = [
  {
    id: 'env-1',
    label: 'Note I',
    stamp: 'Open gently',
    message: 'Hey, smile a little. You deserve it.',
  },
  {
    id: 'env-2',
    label: 'Note II',
    stamp: 'For quiet days',
    message: "Don't forget how special you are.",
  },
  {
    id: 'env-3',
    label: 'Note III',
    stamp: 'Just because',
    message: 'Hope something beautiful happens today.',
  },
  {
    id: 'env-4',
    label: 'Note IV',
    stamp: 'Pause a second',
    message: "Take a little break and remember that you're appreciated.",
  },
  {
    id: 'env-5',
    label: 'Note V',
    stamp: 'From here',
    message: 'Sending you a little happiness through this screen.',
  },
];

export const TIMELINE_ITEMS = [
  {
    id: 'tl-1',
    date: 'September 29, 2026',
    title: 'Our first meeting.',
    note: 'A day that quietly earned a permanent spot of its own.',
  },
  {
    id: 'tl-2',
    date: 'The beginning',
    title: 'The Birkenstock story',
    note: 'Where our conversations started — honestly, still funny to think about.',
  },
  {
    id: 'tl-3',
    date: 'Somewhere in between',
    title: 'Our little dance class.',
    note: 'Teacher Lechuu, student me, and patience put to the ultimate test.',
  },
  {
    id: 'tl-4',
    date: 'Day by day',
    title: 'Our conversations.',
    note: 'Eleven saved screenshots of random updates and cute little moments.',
  },
  {
    id: 'tl-5',
    date: 'On the screen',
    title: 'Our video-call memories.',
    note: 'Simple calls that stayed long after hanging up.',
  },
  {
    id: 'tl-6',
    date: 'Still unfolding',
    title: 'More little moments along the way.',
    note: 'Not everything needs a date to be worth remembering.',
  },
];

export const NEVER_FORGET_ITEMS = [
  'You deserve happiness, always.',
  'Never stop being yourself.',
  'Your little moments matter.',
  'You make ordinary moments special.',
  'I always cherish all moments with you.',
  'You have a place in my heart that no one else could ever take.',
];

// Preserved EXACTLY verbatim as written by Rohit — zero edits, zero spelling changes.
export const UNSPOKEN_NOTES = [
  'Njn ante koodallaa ellaa momentsm nallonm enjoy cheythkknnaryoo. Ippm njn ith typ aakikkond nikkmbm nte kanninn vellm veruaan njn nth pottanaaa.',
  'Ink nthokko parayaan ind bt ink ath express aavnnillaaa.',
  'Pinnanthaa... Hhauu parayaan kittnniileeehh.',
  'Hhaaaa ee saanm engana ind ink nthelokka cheyyanam nn thoni appm ink inganathe orr idea kitty anganee agatt cheyth ank ishttaavuoonn nikk areelaa bt njn pinnem emotional ayii hhauuuuu.',
  'Orr kaarym njn ipplm paraynn ink anne nthoraa ishttaaaaaaaaaannaryuooo...... Ankk....., njn pinnem karanj ayyyshhh.. nthokka anelm men are brave nn aanlloo athokka athrelluuu.',
  'Vere vereeee, ante cheriya change vere ink nallonm hurt avm agana okka inde inkk njn korch seen anneehh hihihihi...',
  'Pinneeehh, lechuuoooo.... Pinnem karanj.. hhaaa parayaan vennaath Iyy indallo epplm hpy ayi irikkanamtto anne angana kaanaan aan ink ishttmm.',
  'Nthokko pryaan ind bt nth parayanm agana parayanamnn areelaa enim typ aakyaa bed full nanayum bt Men are brave you know.',
  'Ink anne ipplm epplm nthokka vannalm engana okka vannalm orr thari... Nthaaynuu hhaa orr thari ishttam polm korayulaaaah ath nthokka vannalm ath nte vaakkaann.',
  'Ithokka vech onn adjst aakke allel njn ivda full alamb aakumm.',
  'Love youuwwhh in evry scnd in my life. Crinch ayoowwhh ink ingana onnm paranj sheelam illyee athaannttoo thett indel shemikkanee. Orr kaarym one day indel ayl orr mints anelm Iyy nte mindkk verualloo Iyy ink athrakkm special aayond aaykmlee nithatte nirthatte alamb aavum allel ivde ayyshhh.',
];

export const HIDDEN_SLIPS = [
  { id: 'slip-1', tab: 'Under the mat', text: 'If you made it this far, thank you for actually scrolling slowly.' },
  { id: 'slip-2', tab: 'Folded corner', text: 'Still funny that a pair of chappals technically deserves credit for all of this.' },
  { id: 'slip-3', tab: 'Tucked quietly', text: 'Whenever you forget, come back to this page and read it again.' },
];

export const STAR_WHISPERS = [
  'Still grateful we met.',
  'Keep smiling, Lechuu.',
  'One of my favorite people.',
  'Men are brave... mostly.',
  'So glad you opened this.',
];

export const BRAVE_STATES = [
  { level: 'Level 01', label: 'Totally composed', detail: 'Nothing to see here. Very brave.' },
  { level: 'Level 02', label: 'Trying my best', detail: 'Just typing carefully and hoping it sounds nice.' },
  { level: 'Level 03', label: 'Okay maybe teared up', detail: 'Only a little. Strictly confidential.' },
  { level: 'Final Form', label: 'Men are brave.', detail: 'Always, anyway.' },
];
