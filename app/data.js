// data.js — mock content for Capture The Moment
(function () {
  const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

  // ---- Timeline moments, grouped by day ----
  const moments = [
    {
      id: 'm1', type: 'photo', icon: 'camera', kind: 'Photos',
      title: 'Sunrise on Mason Ridge',
      day: 'today', dayLabel: 'Today', time: '6:42 AM',
      place: 'Mason Peak Trail',
      photos: ['ctm-ridge1', 'ctm-ridge2', 'ctm-ridge3', 'ctm-ridge4'],
      cover: 'ctm-ridge1', ratio: 1.18, count: 12,
      summary: 'You hiked up before dawn with Mara and watched the fog burn off the valley. 4.2 miles, 1,180 ft of climb — your earliest start this year.',
      tags: ['Sunrise', 'Hiking', 'Mara', 'Outdoors'],
      people: ['Mara'], collection: 'A Year Outside', fav: true,
    },
    {
      id: 'm2', type: 'audio', icon: 'mic', kind: 'Voice note',
      title: 'A thought about Dad\u2019s birthday',
      day: 'today', dayLabel: 'Today', time: '9:15 AM',
      duration: '0:48',
      summary: 'A quick idea while making coffee: plan a surprise dinner for Dad\u2019s 60th and dig up the old super-8 films to play during dessert.',
      transcript: '\u201COkay so for Dad\u2019s sixtieth \u2014 what if we got everyone together at the lake house, and I finally digitized those old films\u2026\u201D',
      tags: ['Idea', 'Family', 'Dad'], people: ['Dad'], collection: 'Things to remember',
    },
    {
      id: 'm3', type: 'note', icon: 'note', kind: 'Note',
      title: 'Morning pages',
      day: 'today', dayLabel: 'Today', time: '7:50 AM',
      noteText: 'The trail was so quiet I could hear the frost crack. Mara said the light looked like \u201Cspilled honey.\u201D I want to remember that.',
      summary: 'A short journal entry about the quiet of the morning hike and a phrase from Mara worth keeping.',
      tags: ['Journal', 'Mornings'], people: ['Mara'],
    },
    {
      id: 'm4', type: 'photo', icon: 'camera', kind: 'Photo',
      title: 'Coffee at Verde',
      day: 'yesterday', dayLabel: 'Yesterday', time: '4:20 PM',
      place: 'Café Verde',
      photos: ['ctm-coffee1', 'ctm-coffee2'],
      cover: 'ctm-coffee1', ratio: 0.82, count: 3,
      summary: 'An afternoon catch-up with June. You talked about her move to Lisbon and split the almond cake again.',
      tags: ['Coffee', 'June', 'Friends'], people: ['June'], collection: 'Little rituals',
    },
    {
      id: 'm5', type: 'screenshot', icon: 'shot', kind: 'Screenshot',
      title: 'Flights to Lisbon — confirmed',
      day: 'yesterday', dayLabel: 'Yesterday', time: '11:02 AM',
      photos: ['ctm-ticket1'], cover: 'ctm-ticket1', ratio: 1.5,
      summary: 'Booking confirmation for LIS, departing Sept 14, returning Sept 23. Seat 14A. AI added this to your Lisbon trip and set a reminder.',
      tags: ['Travel', 'Lisbon', 'Booking'], collection: 'Lisbon, September',
    },
    {
      id: 'm6', type: 'video', icon: 'camera', kind: 'Video',
      title: 'The Paper Kites, live',
      day: 'sat', dayLabel: 'Saturday, May 30', time: '9:38 PM',
      place: 'The Fillmore',
      photos: ['ctm-concert1'], cover: 'ctm-concert1', ratio: 1.34, duration: '1:24',
      summary: 'The encore of \u201CBloom.\u201D The whole room sang the last verse — you can hear Mara beside you.',
      tags: ['Music', 'Concert', 'Night'], people: ['Mara'], collection: 'Live shows',
    },
    {
      id: 'm7', type: 'file', icon: 'file', kind: 'Document',
      title: 'Grandma\u2019s pumpkin bread',
      day: 'sat', dayLabel: 'Saturday, May 30', time: '2:11 PM',
      summary: 'A scan of Grandma\u2019s handwritten recipe card. AI transcribed it: 1 can pumpkin, 3 cups sugar, 1 cup oil, 4 eggs, and \u201Ca little extra love.\u201D',
      tags: ['Recipe', 'Family', 'Heirloom'], people: ['Grandma'], collection: 'The recipe box',
      fileName: 'pumpkin-bread.pdf', fileMeta: 'Scanned · 1 page',
    },
  ];

  const days = [
    { key: 'today',     label: 'Today',              sub: 'June 2' },
    { key: 'yesterday', label: 'Yesterday',          sub: 'June 1' },
    { key: 'sat',       label: 'Saturday',           sub: 'May 30' },
  ];

  // ---- On this day ----
  const onThisDay = {
    cover: 'ctm-otd', years: '3 years ago today',
    title: 'The summer we drove the coast',
    summary: 'June 2, 2023 — you and Mara pulled over at every overlook between Big Sur and home. 240 photos, one very sunburned afternoon.',
    count: 240,
  };

  // ---- Collections ----
  const collections = [
    { id: 'c1', title: 'Lisbon, September', cover: 'ctm-col-lisbon', count: 38, smart: true, meta: 'Trip · upcoming' },
    { id: 'c2', title: 'Mara & Me', cover: 'ctm-col-mara', count: 412, smart: true, meta: 'People' },
    { id: 'c3', title: 'The recipe box', cover: 'ctm-col-recipe', count: 27, smart: true, meta: 'From family' },
    { id: 'c4', title: 'A Year Outside', cover: 'ctm-col-outside', count: 96, smart: true, meta: 'Auto-curated' },
    { id: 'c5', title: 'Voice memos', cover: 'ctm-col-voice', count: 54, smart: false, meta: 'Audio' },
    { id: 'c6', title: 'Things Dad said', cover: 'ctm-col-dad', count: 19, smart: true, meta: 'A keepsake' },
  ];

  const searchSuggestions = ['sunsets', 'moments with Mara', 'handwritten notes', 'last summer', 'the lake house', 'voice memos'];
  const filters = ['All', 'Photos', 'Videos', 'Voice', 'Notes', 'Docs', 'People', 'Places'];

  // ---- Memories page ----
  const memoryRecaps = [
    { id: 'r1', cover: 'ctm-mem-spring', kicker: 'Your spring, recapped', title: 'Spring in 14 moments', sub: 'Mar – May · made by AI' },
    { id: 'r2', cover: 'ctm-mem-mara', kicker: 'People', title: 'A year with Mara', sub: '412 moments together' },
  ];
  const rediscover = [
    { id: 'd1', cover: 'ctm-redis1', title: 'The lake house, 2021', meta: '86 photos' },
    { id: 'd2', cover: 'ctm-redis2', title: 'First snow', meta: '· 2 years ago' },
    { id: 'd3', cover: 'ctm-redis3', title: 'June\u2019s farewell dinner', meta: '· last month' },
  ];

  // ---- Capture options ----
  const captureOptions = [
    { id: 'camera', label: 'Camera', icon: 'camera', hue: 18 },
    { id: 'photo',  label: 'Photos', icon: 'image',  hue: 150 },
    { id: 'voice',  label: 'Voice',  icon: 'mic',    hue: 0 },
    { id: 'note',   label: 'Note',   icon: 'note',   hue: 40 },
    { id: 'shot',   label: 'Screenshot', icon: 'shot', hue: 265 },
    { id: 'file',   label: 'File',   icon: 'file',   hue: 210 },
  ];

  // ---- Profile ----
  const profile = {
    name: 'Ellis Okafor', handle: '@ellis', avatar: 'ctm-avatar',
    stats: [
      { n: '8,214', l: 'Moments' },
      { n: '23', l: 'Collections' },
      { n: '64.2 GB', l: 'Preserved' },
    ],
  };

  window.CTM = {
    img, moments, days, onThisDay, collections, searchSuggestions,
    filters, memoryRecaps, rediscover, captureOptions, profile,
  };
})();
