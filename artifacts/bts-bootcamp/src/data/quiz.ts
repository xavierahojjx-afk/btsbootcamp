export interface QuizQuestionData {
  q: string;
  options: string[];
  a: string;
}

export const beginnerQuestions: QuizQuestionData[] = [
  { q: "How many members are in BTS?", options: ["5", "6", "7", "8"], a: "7" },
  { q: "What is BTS's fandom called?", options: ["BLINK", "ARMY", "ONCE", "MOA"], a: "ARMY" },
  { q: "Which country is BTS from?", options: ["Japan", "China", "USA", "South Korea"], a: "South Korea" },
  { q: "When did BTS debut?", options: ["2010", "2011", "2012", "2013"], a: "2013" },
  { q: "What does BTS stand for in English?", options: ["Boys That Sing", "Bulletproof Boy Scouts", "Beyond The Stage", "Break The Silence"], a: "Bulletproof Boy Scouts" },
  { q: "Who is the leader of BTS?", options: ["Jin", "Jimin", "RM", "V"], a: "RM" },
  { q: "What was BTS's debut song?", options: ["DNA", "No More Dream", "Danger", "Fire"], a: "No More Dream" },
  { q: "Which label/company manages BTS?", options: ["SM Entertainment", "YG Entertainment", "JYP Entertainment", "HYBE (Big Hit)"], a: "HYBE (Big Hit)" },
  { q: "What color represents the ARMY fandom?", options: ["Blue", "Green", "Purple", "Red"], a: "Purple" },
  { q: "What are the official BTS lightsticks called?", options: ["ARMY Bombs", "ARMY Stars", "ARMY Sticks", "BTS Lights"], a: "ARMY Bombs" }
];

export const intermediateQuestions: QuizQuestionData[] = [
  { q: "Which BTS member has the alter ego 'Agust D'?", options: ["RM", "j-hope", "SUGA", "Jin"], a: "SUGA" },
  { q: "Which album marked BTS's first #1 on the Billboard 200?", options: ["Love Yourself: Her", "Wings", "Love Yourself: Tear", "Map of the Soul: 7"], a: "Love Yourself: Tear" },
  { q: "What does 'I purple you' mean in BTS culture?", options: ["I miss you", "I hate you", "I love and trust you forever", "I support you"], a: "I love and trust you forever" },
  { q: "Which BTS member coined 'I purple you'?", options: ["Jimin", "V", "Jung Kook", "j-hope"], a: "V" },
  { q: "Which song was BTS's first to debut at #1 on the Billboard Hot 100?", options: ["Butter", "Dynamite", "Permission to Dance", "ON"], a: "Dynamite" },
  { q: "What year did BTS speak at the United Nations?", options: ["2016", "2017", "2018", "2019"], a: "2018" },
  { q: "What is the name of BTS's variety show?", options: ["Run BTS", "BTS Life", "BTS Show", "Play BTS"], a: "Run BTS" },
  { q: "Which BTS album is based on Hermann Hesse's novel 'Demian'?", options: ["BE", "Proof", "Wings", "Map of the Soul: 7"], a: "Wings" },
  { q: "What character line did BTS design with LINE FRIENDS?", options: ["TinyTAN", "BT21", "BTS Avatars", "K-Characters"], a: "BT21" },
  { q: "Which BTS member was a street dancer before joining Big Hit?", options: ["Jimin", "Jung Kook", "j-hope", "V"], a: "j-hope" }
];

export const advancedQuestions: QuizQuestionData[] = [
  { q: "In which U.S. city did BTS become the first Korean group to hold stadium concerts?", options: ["New York", "Los Angeles", "Chicago", "Las Vegas"], a: "Los Angeles" },
  { q: "Jimin's 'Like Crazy' made history by being the first Korean solo act to do what?", options: ["Win a Grammy", "Debut #1 on Billboard Hot 100", "Perform at the Super Bowl", "Win Eurovision"], a: "Debut #1 on Billboard Hot 100" },
  { q: "Which BTS song samples elements of a traditional Korean folk performance style called pansori?", options: ["IDOL", "Blood Sweat & Tears", "ON", "Black Swan"], a: "IDOL" },
  { q: "The Love Yourself trilogy was inspired by which philosophical concept?", options: ["Nietzsche's will to power", "Hegel's dialectic", "Jungian self-acceptance", "Stoic resilience"], a: "Jungian self-acceptance" },
  { q: "What was the name of BTS's world tour that included their first stadium concerts outside Korea?", options: ["Love Yourself", "Wings", "The Most Beautiful Moment", "Speak Yourself"], a: "Love Yourself" },
  { q: "Which BTS member represented HYBE at the 2022 White House briefing on anti-Asian hate crimes?", options: ["RM", "Jung Kook", "All members", "Jimin"], a: "All members" },
  { q: "Which BTS album was created member-by-member during COVID-19 lockdowns?", options: ["Map of the Soul: 7", "Proof", "Butter", "BE"], a: "BE" },
  { q: "What is the title of RM's debut solo album released in 2022?", options: ["Mono", "Indigo", "RM", "Namjoon"], a: "Indigo" },
  { q: "Which award show stage is considered BTS's definitive mainstream US breakthrough moment?", options: ["Grammys 2021", "AMAs 2017", "Billboard Music Awards 2018", "VMAs 2020"], a: "AMAs 2017" },
  { q: "The Map of the Soul series is based on the work of which psychologist/psychiatrist?", options: ["Sigmund Freud", "Carl Jung", "Viktor Frankl", "Abraham Maslow"], a: "Carl Jung" }
];