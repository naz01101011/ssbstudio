// The site's five categories. Fixed in code (not documents editors can add
// to): the value is stored on each article (post.category) and is also the
// category's URL on the site, so it must never change once in use. The site
// (ssbfrontend) keeps the same list.
//
// One category per article: the one matching its main subject.
export const CATEGORIES = [
  {
    value: 'eveniment',
    title: 'Eveniment',
    description: 'Accidente, incendii, urgențe, persoane dispărute, poliție, justiție, avertizări meteo',
  },
  {
    value: 'politica-administratie',
    title: 'Politică și administrație',
    description: 'Partide, guvern, alegeri, Primărie, Consiliul Județean, bugete, fonduri europene, economie',
  },
  {
    value: 'cultura-sport',
    title: 'Cultură și sport',
    description: 'Festivaluri, teatru, muzee, concerte, sărbători, biserică, FC Hermannstadt, CSU, competiții',
  },
  {
    value: 'trafic-infrastructura',
    title: 'Trafic și infrastructură',
    description: 'Drumuri, autostradă, Tursib, aeroport, tren, lucrări, întreruperi de apă, gaz, curent',
  },
  {
    value: 'sanatate-educatie',
    title: 'Sănătate și educație',
    description: 'Spitale, DSP, medici, epidemii, școli, ULBS, examene, burse',
  },
]

export const categoryTitle = (value) => CATEGORIES.find((c) => c.value === value)?.title
