/* ==========================================================================
   BRIGHT WORDS — content database
   Source word list: dictionary_health_ecology_law_politics.pdf (87 words)
   Every word keeps the transcription, part of speech and Russian translation
   of the source dictionary; definitions and examples are written for B1–B2.
   ========================================================================== */
window.BOOK = {
  title: 'Bright Words',
  subtitle: 'English Vocabulary Builder',
  topics: 'Health · Ecology · Law · Politics',
  level: 'B1–B2',
  edition: 'First Edition',
  year: 2026,
  publisher: 'Academy of Bright Future',
  authors: ['ABF English Department'],
  tagline: 'Learn words in blocks — colour helps you remember.',

  pos: {
    n:   { en: 'n.',      ru: 'сущ.',     full: 'noun',          fullRu: 'существительное' },
    v:   { en: 'v.',      ru: 'гл.',      full: 'verb',          fullRu: 'глагол' },
    adj: { en: 'adj.',    ru: 'прил.',    full: 'adjective',     fullRu: 'прилагательное' },
    pv:  { en: 'phr. v.', ru: 'фр. гл.',  full: 'phrasal verb',  fullRu: 'фразовый глагол' },
    ph:  { en: 'phrase',  ru: 'фраза',    full: 'phrase',        fullRu: 'устойчивое выражение' },
    nv:  { en: 'n. / v.', ru: 'сущ./гл.', full: 'noun & verb',   fullRu: 'существительное и глагол' }
  },

  units: [
  /* ───────────────────────────── UNIT 1 ───────────────────────────── */
  {
    n: 1, key: 'health',
    extra: [
      { on: 'B', cls: 'outline', title: '💬 Pair work: healthy or harmful?', body: 'Make a list of <b>five healthy</b> and <b>five harmful</b> habits. Compare your lists with a partner and agree on the top three habits that teenagers should <b>avoid</b>.' },
      { on: 'C', cls: '', title: '✏️ Grammar in use: giving advice', body: 'Use <b>should / shouldn’t</b> + verb: <i>You <b>should</b> eat a balanced diet. You <b>shouldn’t</b> skip breakfast.</i> Now write three pieces of advice for a friend who feels stressed before exams.' } ], color: '#EF4A36', dark: '#C2321F', light: '#FF8A73', pale: '#FFE9E5',
    title: 'Health & Lifestyle', titleRu: 'Здоровье и образ жизни',
    opener: 'img/u1-opener.svg',
    quote: { text: 'A healthy mind in a healthy body.', by: 'Juvenal, Roman poet (Mens sana in corpore sano)' },
    goals: [
      'learn <b>17 words</b> about food, nutrition and a healthy lifestyle',
      'read an article about healthy habits for busy students',
      'talk about your own diet and ways to relieve stress',
      'solve a health crossword'
    ],
    warmup: [
      'What did you eat for breakfast today? Was it healthy?',
      'How many hours a week are you physically active?',
      'What do you do when you feel stressed before an exam?'
    ],
    sections: [
      { en: 'Nutrition', ru: 'Питание', words: [
        { w: 'diet', ipa: 'ˈdaɪət', pos: 'n', ru: 'питание; диета', def: 'the food and drink that a person usually eats', ex: 'A healthy <u>diet</u> includes plenty of fruit and vegetables.' },
        { w: 'balanced', ipa: 'ˈbælənst', pos: 'adj', ru: 'уравновешенный, сбалансированный', def: 'having the right amounts of different things', ex: 'Try to eat a <u>balanced</u> breakfast before school.' },
        { w: 'nutrition', ipa: 'njuːˈtrɪʃ(ə)n', pos: 'n', ru: 'питание', def: 'the process of getting the food you need to grow and stay healthy', ex: 'Good <u>nutrition</u> is especially important for teenagers.' },
        { w: 'nutrient', ipa: 'ˈnjuːtrɪənt', pos: 'n', ru: 'питательное вещество', def: 'a substance in food that helps living things grow and stay healthy', ex: 'Spinach is full of <u>nutrients</u> such as iron and vitamin K.' },
        { w: 'vitamin', ipa: 'ˈvɪtəmɪn, ˈvaɪ-', pos: 'n', ru: 'витамин', def: 'a natural substance in food that the body needs in small amounts', ex: 'Oranges and lemons are rich in <u>vitamin</u> C.' },
        { w: 'mineral', ipa: 'ˈmɪn(ə)r(ə)l', pos: 'n', ru: 'минерал', def: 'a natural substance, e.g. iron or calcium, that the body needs', ex: 'Milk contains calcium, a <u>mineral</u> that keeps bones strong.' }
      ]},
      { en: 'Lifestyle & Weight', ru: 'Образ жизни и вес', words: [
        { w: 'active', ipa: 'ˈæktɪv', pos: 'adj', ru: 'активный', def: 'doing a lot of physical activity; busy and full of energy', ex: 'My grandfather is still very <u>active</u> — he swims every morning.' },
        { w: 'weight', ipa: 'weɪt', pos: 'n', ru: 'вес, масса', def: 'how heavy somebody or something is', ex: 'The school nurse checked my height and <u>weight</u>.' },
        { w: 'put on weight', ipa: 'pʊt ɒn weɪt', pos: 'ph', ru: 'толстеть', def: 'to become heavier or fatter', ex: 'He <u>put on weight</u> because he ate fast food every day.' },
        { w: 'to lose weight', ipa: 'luːz weɪt', pos: 'ph', ru: 'худеть', def: 'to become lighter or thinner', ex: 'She walks to work because she wants <u>to lose weight</u>.' },
        { w: 'avoid', ipa: 'əˈvɔɪd', pos: 'v', ru: 'избегать', def: 'to stay away from something; to try not to do something', ex: '<u>Avoid</u> sugary drinks if you want healthy teeth.' },
        { w: 'stress', ipa: 'stres', pos: 'n', ru: 'стресс', def: 'a feeling of worry caused by difficult situations', ex: 'Exams can cause a lot of <u>stress</u>.' },
        { w: 'relieve', ipa: 'rɪˈliːv', pos: 'v', ru: 'облегчать, уменьшать', def: 'to make pain, worry or stress less strong', ex: 'A long walk in the park helps me <u>relieve</u> stress.' },
        { w: 'positive', ipa: 'ˈpɒzətɪv', pos: 'adj', ru: 'положительный', def: 'good or useful; showing hope', ex: 'Regular sport has a <u>positive</u> effect on your mood.' },
        { w: 'negative', ipa: 'ˈneɡətɪv', pos: 'adj', ru: 'отрицательный', def: 'bad or harmful; not hopeful', ex: 'Too much screen time has a <u>negative</u> effect on sleep.' },
        { w: 'harm', ipa: 'hɑːm', pos: 'nv', ru: '1) вред; 2) причинять вред', def: 'damage or injury; to damage or hurt somebody or something', ex: 'Smoking does serious <u>harm</u> to your lungs.' },
        { w: 'harmful', ipa: 'ˈhɑːmf(ə)l', pos: 'adj', ru: 'вредный', def: 'causing damage or injury', ex: 'Too much sugar is <u>harmful</u> to your health.' }
      ]}
    ],
    wbPictures: [],
    focus: { title: 'Word focus: harm → harmful', body: 'Add <b>-ful</b> to make an adjective: <i>harm → harmful, stress → stressful, use → useful</i>. The opposite often ends in <b>-less</b>: <i>harmless</i> (безвредный).' },
    ex: [
      { page: 'A', type: 'picmatch', skill: 'look', title: 'Look at the pictures and write the words.', ru: 'Посмотри на картинки и напиши слова.',
        items: [ ['img/h-diet.svg','balanced diet'], ['img/h-vitamin.svg','vitamins'], ['img/h-weight.svg','weight'], ['img/h-active.svg','active'],
                 ['img/h-stress.svg','stress'], ['img/h-relieve.svg','relieve stress'], ['img/h-harmful.svg','harmful food'], ['img/h-nutrient.svg','nutrients'] ] },
      { page: 'A', type: 'match', skill: 'vocab', title: 'Match the words (1–6) with the definitions (a–f).', ru: 'Соедини слова с определениями.',
        pairs: [ ['nutrition','the food you need to grow and stay healthy'], ['mineral','a substance like iron or calcium that the body needs'],
                 ['avoid','to try not to do something'], ['negative','bad or harmful'], ['harm','damage or injury'], ['balanced','with the right amounts of different things'] ],
        order: [3,5,0,4,1,2] },
      { page: 'B', type: 'gapfill', skill: 'write', title: 'Complete the sentences with the words from the box.', ru: 'Заполни пропуски словами из рамки.',
        box: ['diet','vitamins','put on','lose','avoid','relieve','harmful','active'],
        items: [ 'Fresh fruit is full of {vitamins}.', 'If you eat too many sweets, you will {put on} weight.', 'Doctors agree that smoking is {harmful} to your health.',
                 'Try to {avoid} fast food and fizzy drinks.', 'My sister goes to the gym because she wants to {lose} weight.', 'Listening to calm music helps me {relieve} stress.',
                 'A healthy {diet} includes fish, vegetables and grains.', 'Children who play sports every day are usually more {active}.' ] },
      { page: 'B', type: 'choose', skill: 'vocab', title: 'Circle the correct word.', ru: 'Обведи правильное слово.',
        items: [ ['Calcium is an important', ['mineral','vitamin'], 0, 'for strong bones.'], ['Laughing has a', ['positive','negative'], 0, 'effect on your mood.'],
                 ['Too much salt can do', ['harm','harmful'], 0, 'to your heart.'], ['Good', ['nutrition','nutrient'], 0, 'helps children grow.'],
                 ['Protein is a', ['nutrition','nutrient'], 1, 'that builds muscles.'], ['Lack of sleep has a', ['positive','negative'], 1, 'influence on memory.'],
                 ['A', ['harmful','balanced'], 1, 'diet gives you all the energy you need.'], ['Exams can cause a lot of', ['weight','stress'], 1, '.'] ] },
      { page: 'R', type: 'reading', skill: 'read', title: 'Read the article and fill in the gaps with the words from the box. There is one extra word.', ru: 'Прочитай статью и заполни пропуски. Одно слово лишнее.',
        heading: 'Healthy Habits for Busy Students', kicker: 'Student Life Magazine · Health', img: 'img/h-active.svg',
        box: ['stress','balanced','nutrients','active','relieve','avoid','harmful','put on','positive','negative'],
        text: [ 'Many students feel tired and suffer from {stress} during exam time. Experts say that a few simple habits can make a big difference.',
                'First, eat a {balanced} diet. Your brain and body need {nutrients} such as proteins, vitamins and minerals every day — so don’t skip breakfast!',
                'Second, stay {active}. Just thirty minutes of walking, dancing or cycling a day can {relieve} stress and improve your concentration.',
                'Third, {avoid} sugary snacks and energy drinks. They give you quick energy, but in the long term they are {harmful} to your teeth and heart, and you can easily {put on} weight.',
                'Finally, sleep at least eight hours. Small changes like these have a big {positive} effect on your health and your marks.' ],
        after: { type: 'questions', title: 'Answer the questions.', items: [
          ['Why do students often feel tired during exam time?', 'Because they suffer from stress.'],
          ['How long should you be active every day?', 'At least thirty minutes.'],
          ['Why are energy drinks a bad choice?', 'They are harmful to your teeth and heart, and you can put on weight.'] ] } },
      { page: 'C', type: 'translate', skill: 'translate', title: 'Translate into English. Use the words from the unit.', ru: 'Переведи на английский язык.',
        items: [ ['Я стараюсь избегать стресса перед экзаменами.', 'I try to avoid stress before exams.'], ['Сбалансированное питание полезно для здоровья.', 'A balanced diet is good for your health.'],
                 ['За лето он поправился на три килограмма.', 'He put on three kilos (of weight) over the summer.'], ['Курение причиняет серьёзный вред здоровью.', 'Smoking does serious harm to your health.'],
                 ['Овощи богаты витаминами и минералами.', 'Vegetables are rich in vitamins and minerals.'], ['Спорт помогает уменьшить стресс.', 'Sport helps (to) relieve stress.'] ] },
      { page: 'C', type: 'wordform', skill: 'vocab', title: 'Complete the table. Then use the words in the sentences.', ru: 'Заполни таблицу словообразования.',
        head: ['Noun', 'Verb', 'Adjective'],
        rows: [ ['harm','{harm}','{harmful}'], ['{stress}','stress','stressful'], ['activity','act','{active}'], ['balance','{balance}','{balanced}'] ],
        sents: [ 'Junk food is {harmful} to children.', 'Yoga helps you keep your {balance}.', 'Exams can be very {stressful}.' ] },
      { page: 'P', type: 'crossword', skill: 'puzzle', title: 'Solve the crossword.', ru: 'Разгадай кроссворд.',
        words: [ ['nutrient','a substance in food that helps you grow (8)'], ['vitamin','C is one; you find it in oranges (7)'], ['mineral','iron or calcium, for example (7)'],
                 ['weight','how heavy you are (6)'], ['avoid','try not to do something (5)'], ['stress','a feeling of worry (6)'], ['active','full of energy; doing a lot of sport (6)'],
                 ['harmful','causing damage (7)'], ['diet','the food you usually eat (4)'], ['relieve','to make pain or worry less strong (7)'] ] }
    ],
    fact: { title: 'Did you know?', text: 'The word <b>vitamin</b> comes from <i>“vital amine”</i> — a name invented by the Polish biochemist <b>Casimir Funk</b> in 1912, when scientists discovered that some substances in food are vital for life.', img: 'img/h-vitamin.svg' },
    quiz: { title: 'Odd one out. Circle the word that does not belong.', items: [ [['vitamin','mineral','nutrient','stress'], 3], [['positive','harmful','balanced','active'], 1], [['relieve','avoid','diet','harm'], 2], [['put on weight','lose weight','weight','avoid'], 3] ] },
    speak: [ 'Describe your perfect balanced meal. What nutrients does it contain?', 'Which habits are harmful for teenagers? How can they avoid them?', 'What is the best way to relieve stress? Give three ideas.' ],
    can: [ 'name nutrients and talk about a balanced diet', 'describe a healthy or unhealthy lifestyle', 'give advice on how to relieve stress' ]
  },

  /* ───────────────────────────── UNIT 2 ───────────────────────────── */
  {
    n: 2, key: 'ecology',
    extra: [
      { on: 'B', cls: 'outline', title: '🌍 Mini-project: eco-audit of your school', body: 'Work in groups. Walk around your school and find <b>three ways</b> it wastes energy, water or paper. Suggest a solution for each problem and present your ideas on a poster: <i>“We waste energy because… We should…”</i>' } ], color: '#22B26A', dark: '#168A50', light: '#7EDB8F', pale: '#E3F7EA',
    title: 'Ecology & Environment', titleRu: 'Экология',
    opener: 'img/u2-opener.svg',
    quote: { text: 'We do not inherit the Earth from our ancestors; we borrow it from our children.', by: 'Popular saying' },
    goals: [
      'learn <b>15 words</b> about pollution, waste and alternative energy',
      'read about a real school eco-project',
      'build word families: <i>pollute → pollution, hazard → hazardous</i>',
      'find hidden words in an eco word search'
    ],
    warmup: [
      'What is the biggest environmental problem in your city?',
      'Do you recycle at home or at school? What do you recycle?',
      'Which is better for the planet: solar energy or coal? Why?'
    ],
    sections: [
      { en: 'Ecology', ru: 'Экология', words: [
        { w: 'ecology', ipa: 'iːˈkɒlədʒɪ', pos: 'n', ru: '1) экология (наука); 2) экология, природа', def: 'the study of how plants, animals and people are connected with their surroundings', ex: 'My cousin is studying <u>ecology</u> at university.' },
        { w: 'environment', ipa: 'ɪnˈvaɪərənmənt', pos: 'n', ru: 'окружающая среда', def: 'the air, water and land in which people, animals and plants live', ex: 'We must protect the <u>environment</u> for future generations.' },
        { w: 'pollute', ipa: 'pəˈluːt', pos: 'v', ru: 'загрязнять', def: 'to make air, water or land dirty and dangerous', ex: 'Cars and factories <u>pollute</u> the air in big cities.' },
        { w: 'pollution', ipa: 'pəˈluːʃ(ə)n', pos: 'n', ru: 'загрязнение', def: 'harmful substances in the air, water or land', ex: 'Air <u>pollution</u> is a serious problem in many cities.' },
        { w: 'lead (led)', ipa: 'liːd', pos: 'v', ru: 'вести, приводить', def: 'to cause something to happen (lead to something)', ex: 'Cutting down forests can <u>lead</u> to floods.' },
        { w: 'emit', ipa: 'ɪˈmɪt', pos: 'v', ru: 'выбрасывать, извергать (пепел, дым, лаву)', def: 'to send out gas, heat, light, smoke, etc.', ex: 'The volcano <u>emitted</u> huge clouds of ash and smoke.' },
        { w: 'hazard', ipa: 'ˈhæzəd', pos: 'n', ru: 'риск, опасность', def: 'something that could be dangerous', ex: 'Broken glass on the beach is a <u>hazard</u> to children.' },
        { w: 'hazardous', ipa: 'ˈhæzədəs', pos: 'adj', ru: 'опасный, рискованный', def: 'dangerous, especially to people’s health or safety', ex: 'Old batteries are <u>hazardous</u> waste.' }
      ]},
      { en: 'Waste & Energy', ru: 'Отходы и энергия', words: [
        { w: 'waste', ipa: 'weɪst', pos: 'n', ru: 'отходы; waste products — отходы производства', def: 'things that are thrown away because they are no longer needed', ex: 'Factories must not dump their <u>waste</u> into rivers.' },
        { w: 'radiation', ipa: 'ˌreɪdɪˈeɪʃ(ə)n', pos: 'n', ru: 'облучение', def: 'dangerous energy that comes from nuclear reactions', ex: 'Special suits protect the workers from <u>radiation</u>.' },
        { w: 'surface', ipa: 'ˈsɜːfɪs', pos: 'n', ru: 'поверхность', def: 'the top or outside part of something', ex: 'Oil from the ship covered the <u>surface</u> of the sea.' },
        { w: 'recycle', ipa: 'ˌriːˈsaɪk(ə)l', pos: 'v', ru: 'повторно использовать (отходы производства)', def: 'to treat used things so that they can be used again', ex: 'We <u>recycle</u> paper, glass and plastic at our school.' },
        { w: 'alternative', ipa: 'ɔːlˈtɜːnətɪv', pos: 'adj', ru: 'альтернативный', def: 'different from the usual; (of energy) not from oil, coal or gas', ex: 'Wind and water are <u>alternative</u> sources of energy.' },
        { w: 'energy', ipa: 'ˈenədʒɪ', pos: 'n', ru: 'энергия', def: 'power from electricity, gas, the sun, etc. that makes machines work', ex: 'Switch off the lights to save <u>energy</u>.' },
        { w: 'solar', ipa: 'ˈsəʊlə', pos: 'adj', ru: 'солнечный', def: 'of or from the sun', ex: '<u>Solar</u> panels on our roof heat the water.' }
      ]}
    ],
    wbPictures: [ ['img/e-pollution.svg', 'pollution'], ['img/e-solar.svg', 'solar energy'], ['img/e-waste.svg', 'waste'] ], focusPage: 0,
    focus: { title: 'Word focus: lead – led – led', body: '<b>lead</b> [liːd] is irregular: <i>lead – led – led</i>. We say <b>lead to</b> something: <i>Pollution can lead to serious diseases.</i> Don’t confuse it with the metal <b>lead</b> [led] — свинец.' },
    ex: [
      { page: 'A', type: 'picmatch', skill: 'look', title: 'Look at the pictures and write the words.', ru: 'Посмотри на картинки и напиши слова.',
        items: [ ['img/e-pollution.svg','pollution'], ['img/e-recycle.svg','recycle'], ['img/e-solar.svg','solar energy'], ['img/e-waste.svg','waste'],
                 ['img/e-radiation.svg','radiation'], ['img/e-alternative.svg','alternative energy'], ['img/e-environment.svg','environment'], ['img/e-emit.svg','emit'] ] },
      { page: 'A', type: 'wordform', skill: 'vocab', title: 'Word families. Complete the table.', ru: 'Словообразование. Заполни таблицу.',
        head: ['Verb', 'Noun', 'Adjective'],
        rows: [ ['pollute','{pollution}','polluted'], ['recycle','{recycling}','recycled'], ['emit','{emission}','—'], ['—','hazard','{hazardous}'], ['—','environment','{environmental}'] ],
        sents: [] },
      { page: 'B', type: 'gapfill', skill: 'write', title: 'Complete the sentences with the words from the box.', ru: 'Заполни пропуски словами из рамки.',
        box: ['environment','pollute','emit','hazardous','surface','recycle','lead','energy'],
        items: [ 'Plastic bags float on the {surface} of the ocean.', 'Old cars {emit} a lot of harmful gases.', 'Chemicals from factories can {pollute} rivers and lakes.',
                 'Cutting down rainforests may {lead} to climate change.', 'Please {recycle} your bottles — put them in the green bin.', 'Batteries contain {hazardous} chemicals, so never throw them away with normal rubbish.',
                 'Switch off your computer at night to save {energy}.', 'Everyone is responsible for protecting the {environment}.' ] },
      { page: 'B', type: 'match', skill: 'vocab', title: 'Collocations. Match 1–6 with a–f to make phrases.', ru: 'Составь словосочетания.',
        pairs: [ ['solar','panels'], ['alternative','sources of energy'], ['air','pollution'], ['hazardous','waste'], ['protect the','environment'], ['save','energy'] ],
        order: [2,4,0,5,3,1] },
      { page: 'R', type: 'reading', skill: 'read', title: 'Read the text and decide if the statements are True (T) or False (F).', ru: 'Прочитай текст. Верно или неверно?',
        heading: 'Our School Goes Green', kicker: 'Eco News · Students’ Voice', img: 'img/e-recycle.svg',
        plain: [ 'Two years ago, students at Sunrise Secondary School decided to make their school greener. First, they started to <b>recycle</b>: now there are three bins in every classroom — for paper, plastic and glass. Last year the school recycled more than four tonnes of paper!',
                 'Next, the students asked the head teacher about <b>alternative energy</b>. Today thirty <b>solar</b> panels on the school roof produce almost half of the electricity the school needs.',
                 'The students also organised a “Clean River Day”. They collected bags of <b>waste</b> from the <b>surface</b> of the river and from its banks: plastic bottles, cans and even an old bicycle.',
                 '“<b>Pollution</b> is not someone else’s problem,” says Leyla, 15. “Small actions can <b>lead</b> to big changes in our <b>environment</b>.” This year the project won a national <b>ecology</b> award.' ],
        after: { type: 'tf', items: [ ['The students started the project last month.', false], ['There are separate bins for paper, plastic and glass.', true],
                 ['The solar panels produce all of the school’s electricity.', false], ['The students removed waste from a river.', true],
                 ['Leyla thinks that pollution is only a problem for the government.', false], ['The project received a national award.', true] ] } },
      { page: 'C', type: 'choose', skill: 'vocab', title: 'Circle the correct word.', ru: 'Обведи правильное слово.',
        items: [ ['Nuclear power stations must protect workers from', ['radiation','energy'], 0, '.'], ['', ['Ecology','Environment'], 0, 'is the science of how living things are connected.'],
                 ['Factories should not', ['emit','recycle'], 0, 'dangerous gases into the air.'], ['Broken glass is a', ['hazard','hazardous'], 0, 'for wild animals.'],
                 ['', ['Solar','Alternative'], 0, 'energy comes directly from the sun.'], ['Air', ['pollute','pollution'], 1, 'causes many health problems.'] ] },
      { page: 'C', type: 'match', skill: 'vocab', title: 'Match the beginnings (1–6) with the endings (a–f).', ru: 'Соедини начала и окончания предложений.',
        pairs: [ ['If we recycle more paper,','fewer trees will be cut down.'], ['Factories that emit toxic gases','pollute the air we breathe.'], ['Solar panels','turn sunlight into electricity.'],
                 ['Nuclear waste','stays hazardous for thousands of years.'], ['Oil on the surface of the sea','kills birds and fish.'], ['Cutting down forests can lead','to floods and landslides.'] ],
        order: [4,2,5,0,3,1] },
      { page: 'C', type: 'translate', skill: 'translate', title: 'Translate into English.', ru: 'Переведи на английский язык.',
        items: [ ['Заводы загрязняют реки.', 'Factories pollute rivers.'], ['Мы сортируем и перерабатываем пластик.', 'We sort and recycle plastic.'],
                 ['Солнечная энергия — альтернативный источник энергии.', 'Solar energy is an alternative source of energy.'], ['Вулкан выбросил облако пепла.', 'The volcano emitted a cloud of ash.'] ] },
      { page: 'P', type: 'wordsearch', skill: 'puzzle', title: 'Find 12 eco words in the grid. Words go → ↓ and ↘.', ru: 'Найди 12 слов в сетке.',
        size: 13, seed: 22, words: ['ecology','pollute','emit','hazard','waste','radiation','surface','recycle','energy','solar','environment','alternative'] }
    ],
    fact: { title: 'Did you know?', text: 'Recycling just <b>one aluminium can</b> saves enough energy to run a TV for about <b>three hours</b>. Aluminium can be recycled again and again without losing quality.', img: 'img/e-recycle.svg' },
    quiz: { title: 'Odd one out. Circle the word that does not belong.', items: [ [['solar','wind','alternative','waste'], 3], [['pollute','emit','recycle','harm'], 2], [['hazard','danger','risk','surface'], 3], [['ecology','environment','nature','radiation'], 3] ] },
    speak: [ 'What three things can your family do to save energy at home?', 'Should hazardous waste be a crime? Who must pay to clean it up?', 'Imagine your town in 2050. Will it be greener or more polluted? Why?' ],
    can: [ 'talk about pollution and its causes', 'explain how recycling and alternative energy help', 'build word families (pollute → pollution)' ]
  },

  /* ───────────────────────────── UNIT 3 ───────────────────────────── */
  {
    n: 3, key: 'law',
    extra: [
      { on: 'wb0', cls: 'outline', title: '📋 Real life: abbreviations on forms', body: '<b>DOB</b> — date of birth · <b>N/A</b> — not applicable · <b>Mr / Mrs / Ms</b> — titles · <b>BLOCK CAPITALS</b> — write in big letters: ANNA · <b>Tick ✓</b> the box · <b>Delete as appropriate</b> — cross out what is wrong.' },
      { on: 'B', cls: '', title: '🎭 Role-play: at the passport office', body: '<b>Student A</b> — you are an officer. Ask for the documents, tell B where to sign, stamp the form.<br><b>Student B</b> — you want a new passport. Ask what to fill in, where to put your signature and when it will be ready.' } ], color: '#2D6BEF', dark: '#1D4FC4', light: '#6FA0FF', pale: '#E4EDFF',
    title: 'Documents & Law', titleRu: 'Документы и закон',
    opener: 'img/u3-opener.svg',
    quote: { text: 'Read before you sign.', by: 'English proverb' },
    goals: [
      'learn <b>12 words</b> about official documents and the law',
      'put the steps of a passport application in order',
      'complete a dialogue at a visa office',
      'solve a documents crossword'
    ],
    warmup: [
      'What official documents do you have? (ID card, passport, certificate…)',
      'When did you last fill in a form? What was it for?',
      'Why do we need laws? What would happen without them?'
    ],
    sections: [
      { en: 'Documents', ru: 'Документы', words: [
        { w: 'document', ipa: 'ˈdɒkjʊmənt', pos: 'n', ru: 'документ', def: 'an official paper that gives information or proof', ex: 'Please bring all your <u>documents</u> to the interview.', img: 'img/d-document.svg' },
        { w: 'sign', ipa: 'saɪn', pos: 'v', ru: 'подписывать (документ)', def: 'to write your name on a document', ex: '<u>Sign</u> the contract at the bottom of the page.', img: 'img/d-sign.svg' },
        { w: 'signature', ipa: 'ˈsɪɡnətʃə', pos: 'n', ru: 'подпись', def: 'your name written in your own special way', ex: 'This letter needs the director’s <u>signature</u>.' },
        { w: 'seal', ipa: 'siːl', pos: 'n', ru: 'печать', def: 'an official mark pressed into wax or paper', ex: 'The old letter was closed with a red wax <u>seal</u>.', img: 'img/d-seal.svg' },
        { w: 'stamp', ipa: 'stæmp', pos: 'v', ru: 'ставить печать', def: 'to press an official mark onto a document', ex: 'The officer <u>stamped</u> my passport at the border.', img: 'img/d-stamp.svg' },
        { w: 'application', ipa: 'ˌæplɪˈkeɪʃ(ə)n', pos: 'n', ru: 'заявление', def: 'a formal written request, e.g. for a job or a visa', ex: 'I sent my <u>application</u> to three universities.' }
      ]},
      { en: 'Forms & the Law', ru: 'Бланки и закон', words: [
        { w: 'fill in', ipa: 'fɪl ɪn', pos: 'pv', ru: 'заполнять', def: 'to write information in the empty spaces of a form', ex: 'Please <u>fill in</u> the form with a black pen.', img: 'img/d-form.svg' },
        { w: 'form', ipa: 'fɔːm', pos: 'n', ru: 'бланк', def: 'an official paper with spaces where you write information', ex: 'You need to complete a <u>form</u> to open a bank account.' },
        { w: 'blank', ipa: 'blæŋk', pos: 'n', ru: 'бланк', def: 'an empty space on a printed paper; an empty form', ex: 'Write your date of birth in the <u>blank</u> at the top.' },
        { w: 'law', ipa: 'lɔː', pos: 'n', ru: 'закон', def: 'a rule made by the government that everybody must obey', ex: 'There is a <u>law</u> against smoking in public places.', img: 'img/d-law.svg' },
        { w: 'to break the law', ipa: 'breɪk ðə lɔː', pos: 'ph', ru: 'нарушить, преступить закон', def: 'to do something that is illegal', ex: 'Driving without a licence is <u>breaking the law</u>.', img: 'img/d-break-law.svg' },
        { w: 'criminality', ipa: 'ˌkrɪmɪˈnælətɪ', pos: 'n', ru: 'преступность', def: 'criminal acts or behaviour in general', ex: 'Better street lighting helped to reduce <u>criminality</u>.' }
      ]}
    ],
    wbPictures: [], focusPage: 0,
    focus2: { title: 'Word families', body: '<b>sign</b> (v.) → <b>signature</b> (n.) · <b>apply</b> (v.) → <b>application</b> (n.) · <b>crime</b> (n.) → <b>criminal</b> (adj./n.) → <b>criminality</b> (n.) · <b>document</b> (n.) → <b>documentary</b> (adj./n.). Learn words in families — you get two or three words for the price of one!' },
    focus: { title: 'Word focus: sign vs signature', body: '<b>sign</b> is a verb (<i>Sign here, please.</i>), <b>signature</b> is a noun (<i>Your signature, please.</i>). In English we never say <s>“put your sign”</s> — say <b>“put your signature”</b> or just <b>“sign”</b>.' },
    ex: [
      { page: 'A', type: 'picmatch', skill: 'look', title: 'Look at the pictures and write the words.', ru: 'Посмотри на картинки и напиши слова.',
        items: [ ['img/d-document.svg','documents'], ['img/d-sign.svg','sign'], ['img/d-stamp.svg','stamp'], ['img/d-seal.svg','seal'],
                 ['img/d-form.svg','fill in a form'], ['img/d-application.svg','application'], ['img/d-law.svg','law'], ['img/d-break-law.svg','break the law'] ] },
      { page: 'A', type: 'match', skill: 'vocab', title: 'Match the words (1–6) with the definitions (a–f).', ru: 'Соедини слова с определениями.',
        pairs: [ ['signature','your name written in your own way'], ['form','a paper with spaces for information'], ['blank','an empty space on a document'],
                 ['law','a rule that everybody must obey'], ['criminality','criminal behaviour in general'], ['seal','an official mark pressed into wax'] ],
        order: [4,2,5,0,3,1] },
      { page: 'B', type: 'order', skill: 'read', title: 'How to get a passport. Put the steps in the correct order (1–6).', ru: 'Расставь шаги в правильном порядке.',
        items: [ ['Fill in the application form in black ink.', 2], ['The officer checks your documents and stamps your form.', 5], ['Collect all the documents you need: birth certificate and two photos.', 1],
                 ['Receive your new passport with the official seal.', 6], ['Take your documents to the passport office.', 4], ['Sign the form — your signature must be inside the box.', 3] ] },
      { page: 'B', type: 'dialogue', skill: 'speak', title: 'Complete the dialogue with the words from the box. Then act it out in pairs.', ru: 'Дополни диалог и разыграй его в парах.',
        box: ['application','fill in','blanks','sign','signature','documents','stamp','seal'],
        lines: [ ['Officer','Good morning. How can I help you?'], ['Anna','Hello. I’d like to make an {application} for a student visa.'],
                 ['Officer','Of course. First, please {fill in} this form. Write in capital letters and don’t leave any {blanks}.'],
                 ['Anna','OK… Where do I {sign} it?'], ['Officer','Here, at the bottom. Your {signature} must be the same as in your passport.'],
                 ['Anna','Done. Do you need any other {documents}?'], ['Officer','Yes, your passport and two photos, please… Everything is fine. I’ll {stamp} your form now. Your visa will be ready in ten days.'] ] },
      { page: 'R', type: 'reading', skill: 'read', title: 'Read the guide and decide if the statements are True (T) or False (F).', ru: 'Прочитай памятку. Верно или неверно?',
        heading: 'Before You Sign: Five Rules for Official Documents', kicker: 'Teen Guide · Real Life', img: 'img/d-sign.svg',
        plain: [ 'Sooner or later, everyone has to deal with official <b>documents</b>: an <b>application</b> for a passport, a bank <b>form</b> or a contract for your first job. Here is what our legal expert, Ms Aliyeva, advises.',
                 '<b>1.</b> Read every document carefully before you <b>sign</b> it. Your <b>signature</b> means that you agree with everything on the page — even the small print.',
                 '<b>2.</b> <b>Fill in</b> forms in black ink and in capital letters. Don’t leave any <b>blanks</b>: if a question is not for you, write “N/A” (not applicable).',
                 '<b>3.</b> Check that the document has the official <b>stamp</b> or <b>seal</b> of the organisation. Without it, the paper may not be valid.',
                 '<b>4.</b> Keep copies of all your documents and applications. You may need them later.',
                 '<b>5.</b> Never sign a blank form! Someone could write anything on it later. And remember: not knowing the <b>law</b> does not protect you if you <b>break</b> it.' ],
        after: { type: 'tf', items: [ ['Your signature shows that you agree with the document.', true], ['You should fill in official forms in pencil.', false],
                 ['It is fine to leave some blanks on a form.', false], ['A document without a stamp or seal may not be valid.', true],
                 ['It is a good idea to keep copies of your applications.', true], ['If you don’t know a law, you cannot be punished for breaking it.', false] ] } },
      { page: 'C', type: 'match', skill: 'vocab', title: 'Collocations. Match the verbs (1–6) with the nouns (a–f).', ru: 'Соедини глаголы с существительными.',
        pairs: [ ['break','the law'], ['fill in','a form'], ['sign','a contract'], ['stamp','a passport'], ['make','an application'], ['reduce','criminality'] ],
        order: [3,0,4,1,5,2] },
      { page: 'C', type: 'translate', skill: 'translate', title: 'Translate into English.', ru: 'Переведи на английский язык.',
        items: [ ['Заполните бланк, пожалуйста.', 'Fill in the form, please.'], ['Где мне поставить подпись?', 'Where should I sign? / Where should I put my signature?'],
                 ['Он нарушил закон.', 'He broke the law.'] ] },
      { page: 'C', type: 'formfill', skill: 'write', title: 'Real life. Fill in the application form with your own information. Then sign it.', ru: 'Заполни бланк своими данными и подпишись.',
        heading: 'Application for a Library Card', org: 'City Central Library',
        fields: [ ['Surname', 'ALIYEVA'], ['First name', 'LEYLA'], ['Date of birth', '14 / 03 / 2011'], ['Nationality', 'AZERBAIJANI'], ['Address', '27 NIZAMI STREET, BAKU'], ['E-mail', 'leyla.a@mail.com'] ],
        checks: [ 'Study', 'Work', 'Free time' ], checked: 0, sign: 'L. Aliyeva', date: '02 / 09 / 2026' },
      { page: 'P', type: 'crossword', skill: 'puzzle', title: 'Solve the crossword.', ru: 'Разгадай кроссворд.',
        words: [ ['document','an official paper (8)'], ['signature','your name written in your own way (9)'], ['stamp','to press an official mark on a passport (5)'],
                 ['seal','a red wax mark on an old letter (4)'], ['application','a written request for a job or visa (11)'], ['form','a paper with spaces to fill in (4)'],
                 ['blank','an empty space on a paper (5)'], ['law','a rule that everyone must obey (3)'], ['sign','to write your name on a document (4)'], ['criminality','crime in general (11)'] ] }
    ],
    fact: { title: 'Did you know?', text: 'For centuries, kings, cities and merchants used <b>wax seals</b> to prove that a letter was real and had not been opened on the way. Each seal had a unique design — it worked like a signature.', img: 'img/d-seal.svg' },
    quiz: { title: 'Odd one out. Circle the word that does not belong.', items: [ [['form','blank','application','law'], 3], [['sign','stamp','seal','break'], 3], [['signature','document','form','criminality'], 3], [['fill in','sign','stamp','pollute'], 3] ] },
    speak: [ 'What documents do you need to travel abroad?', 'Why is it important to read a document before you sign it?', 'Which laws do you think are the most important for teenagers?' ],
    can: [ 'name common official documents', 'fill in a form and ask where to sign', 'talk about breaking the law' ]
  },

  /* ───────────────────────────── UNIT 4 ───────────────────────────── */
  {
    n: 4, key: 'crime',
    extra: [
      { on: 'wb1', cls: 'outline', title: '⚖️ Who’s who in court?', body: '<b>judge</b> — controls the trial · <b>lawyer</b> — gives legal advice and speaks for a client · <b>witness</b> — tells the court what they saw · <b>jury</b> — 12 citizens who decide if somebody is guilty · <b>defendant</b> — the person accused of a crime · <b>victim</b> — the person who was harmed.' } ], color: '#7C4DFF', dark: '#5A2FD6', light: '#B39DFF', pale: '#EEE8FF',
    title: 'Crime & Justice', titleRu: 'Преступление и правосудие',
    opener: 'img/u4-opener.svg',
    quote: { text: 'Justice delayed is justice denied.', by: 'Legal maxim' },
    goals: [
      'learn <b>23 words</b> about crime, courts, punishment and evidence',
      'read a detective story and find the proof',
      'make word families: <i>crime → criminal → criminality</i>',
      'discuss fair punishment'
    ],
    warmup: [
      'Do you like detective stories? Who is your favourite detective?',
      'What does a judge do in court?',
      'What is a fair punishment for breaking school rules?'
    ],
    sections: [
      { en: 'Crime', ru: 'Преступление', words: [
        { w: 'criminal', ipa: 'ˈkrɪmɪnl', pos: 'adj', ru: 'преступный, криминальный; уголовный', def: 'connected with crime (also n. — a person who commits a crime)', ex: 'Stealing a car is a <u>criminal</u> act.' },
        { w: 'crime', ipa: 'kraɪm', pos: 'n', ru: 'преступление', def: 'an action that is against the law', ex: 'Shoplifting is a <u>crime</u>, not a joke.' },
        { w: 'commit', ipa: 'kəˈmɪt', pos: 'v', ru: 'совершать', def: 'to do something wrong or illegal', ex: 'The police believe he <u>committed</u> the robbery.' },
        { w: 'conscious', ipa: 'ˈkɒnʃəs', pos: 'adj', ru: 'сознающий, сознательный', def: 'knowing about something; done on purpose', ex: 'It was a <u>conscious</u> decision to break the rules.' },
        { w: 'murder', ipa: 'ˈmɜːdə', pos: 'n', ru: 'убийство', def: 'the crime of killing a person on purpose', ex: 'The famous detective solved the <u>murder</u> in the last chapter.' },
        { w: 'murderer', ipa: 'ˈmɜːd(ə)rə', pos: 'n', ru: 'убийца', def: 'a person who kills somebody on purpose', ex: 'The <u>murderer</u> was caught thanks to a fingerprint.' },
        { w: 'assassinate', ipa: 'əˈsæsɪneɪt', pos: 'v', ru: '(предательски) убивать', def: 'to kill an important person, often for political reasons', ex: 'Julius Caesar was <u>assassinated</u> in 44 BC.' },
        { w: 'kidnap', ipa: 'ˈkɪdnæp', pos: 'v', ru: 'похищать людей, особенно детей (с целью выкупа)', def: 'to take somebody away illegally, often to get money', ex: 'In the film, criminals <u>kidnap</u> a millionaire’s son.' },
        { w: 'suicide', ipa: 'ˈsjuːɪsaɪd', pos: 'n', ru: 'самоубийство', def: 'the act of killing yourself', ex: 'Free helplines support people at risk of <u>suicide</u>.' }
      ]},
      { en: 'Court & Punishment', ru: 'Суд и наказание', words: [
        { w: 'investigate', ipa: 'ɪnˈvestɪɡeɪt', pos: 'v', ru: 'расследовать', def: 'to try to find out the facts about a crime or problem', ex: 'Detectives are <u>investigating</u> the bank robbery.' },
        { w: 'investigation', ipa: 'ɪnˌvestɪˈɡeɪʃ(ə)n', pos: 'n', ru: 'расследование, следствие', def: 'the process of finding out the facts', ex: 'The <u>investigation</u> lasted six months.' },
        { w: 'judge', ipa: 'dʒʌdʒ', pos: 'n', ru: 'судья', def: 'the person who controls a trial and decides the punishment', ex: 'The <u>judge</u> listened carefully to both sides.' },
        { w: 'sentence', ipa: 'ˈsentəns', pos: 'n', ru: 'приговор', def: 'the punishment that a judge gives', ex: 'He received a two-year <u>sentence</u> for theft.' },
        { w: 'pass a sentence', ipa: 'pɑːs ə ˈsentəns', pos: 'ph', ru: 'выносить приговор', def: '(of a judge) to officially say what the punishment is', ex: 'The judge will <u>pass a sentence</u> tomorrow.' },
        { w: 'punishment', ipa: 'ˈpʌnɪʃmənt', pos: 'n', ru: 'наказание', def: 'something done to a person because they did something wrong', ex: 'The <u>punishment</u> for speeding is a fine.' },
        { w: 'death', ipa: 'deθ', pos: 'n', ru: 'смерть', def: 'the end of life; death penalty — смертная казнь', ex: 'Most European countries have abolished the <u>death</u> penalty.' },
        { w: 'ban', ipa: 'bæn', pos: 'nv', ru: 'запрещение; запрещать', def: 'an official rule that stops something; to forbid officially', ex: 'The city has <u>banned</u> cars from the old town.' },
        { w: 'abolish', ipa: 'əˈbɒlɪʃ', pos: 'v', ru: 'аннулировать, отменять', def: 'to officially end a law or system', ex: 'Britain <u>abolished</u> slavery in most of its colonies in 1833.' },
        { w: 'release (from)', ipa: 'rɪˈliːs', pos: 'nv', ru: 'освобождение; освобождать', def: 'to let somebody go free; the act of letting somebody go', ex: 'He was <u>released from</u> prison after three years.' }
      ]},
      { en: 'Evidence', ru: 'Доказательства', words: [
        { w: 'prove', ipa: 'pruːv', pos: 'v', ru: 'доказывать', def: 'to show that something is true', ex: 'Can you <u>prove</u> that you were at home that night?' },
        { w: 'proof (= evidence)', ipa: 'pruːf', pos: 'n', ru: 'доказательство', def: 'facts or things that show that something is true', ex: 'The police have no <u>proof</u> that he took the money.' },
        { w: 'fact', ipa: 'fækt', pos: 'n', ru: 'обстоятельство, факт', def: 'something that is known to be true', ex: 'The lawyer presented the <u>facts</u> of the case.' },
        { w: 'factual', ipa: 'ˈfæktʃʊəl', pos: 'adj', ru: 'фактический, действительный', def: 'based on facts, not opinions', ex: 'The report gives a <u>factual</u> description of events.' }
      ]}
    ],
    wbPictures: [ ['img/c-judge.svg','judge'], ['img/c-investigate.svg','investigate'], ['img/c-proof.svg','proof'] ], focusPage: 0,
    focus: { title: 'Word focus: prove → proof', body: 'Verb <b>prove</b> [pruːv] → noun <b>proof</b> [pruːf]. Notice the sound change v → f, like <i>believe → belief</i>. <b>Proof</b> is uncountable: <i>There is no proof.</i> (not <s>a proof</s>)' },
    ex: [
      { page: 'A', type: 'picmatch', skill: 'look', title: 'Look at the pictures and write the words.', ru: 'Посмотри на картинки и напиши слова.',
        items: [ ['img/c-judge.svg','judge'], ['img/c-investigate.svg','investigate'], ['img/c-proof.svg','proof'], ['img/c-criminal.svg','criminal'],
                 ['img/c-punishment.svg','punishment'], ['img/c-sentence.svg','pass a sentence'], ['img/c-release.svg','release'], ['img/c-ban.svg','ban'] ] },
      { page: 'A', type: 'wordform', skill: 'vocab', title: 'Word families. Complete the table.', ru: 'Словообразование. Заполни таблицу.',
        head: ['Verb', 'Noun (thing)', 'Noun (person) / Adj.'],
        rows: [ ['—','crime','{criminal}'], ['murder','murder','{murderer}'], ['investigate','{investigation}','investigator'], ['{prove}','proof','—'], ['—','{fact}','factual'], ['punish','{punishment}','—'] ],
        sents: [] },
      { page: 'B', type: 'gapfill', skill: 'write', title: 'Complete the sentences with the words from the box.', ru: 'Заполни пропуски словами из рамки.',
        box: ['commit','investigate','judge','sentence','proof','released','banned','abolished'],
        items: [ 'The police are going to {investigate} the robbery at the bank.', 'The {judge} asked the witness to tell the truth.', 'Many countries have {abolished} the death penalty.',
                 'Smoking is {banned} in all public buildings.', 'There was no {proof} that he was at the scene of the crime.', 'The judge passed a {sentence} of five years in prison.',
                 'He was {released} from prison early for good behaviour.', 'Why do some people {commit} crimes?' ] },
      { page: 'B', type: 'choose', skill: 'vocab', title: 'Circle the correct word.', ru: 'Обведи правильное слово.',
        items: [ ['Stealing is a serious', ['crime','criminal'], 0, '.'], ['The police caught the', ['murder','murderer'], 1, 'a week later.'],
                 ['The', ['investigate','investigation'], 1, 'took two months.'], ['Can you', ['prove','proof'], 0, 'that you were at home?'],
                 ['The newspaper published a', ['fact','factual'], 1, 'report.'], ['Abraham Lincoln was', ['assassinated','kidnapped'], 0, 'in 1865.'] ] },
      { page: 'B', type: 'match', skill: 'vocab', title: 'Collocations. Match 1–6 with a–f.', ru: 'Составь словосочетания.',
        pairs: [ ['commit','a crime'], ['pass','a sentence'], ['investigate','a case'], ['release somebody','from prison'], ['abolish','the death penalty'], ['find','proof'] ],
        order: [5,3,1,4,0,2] },
      { page: 'R', type: 'reading', skill: 'read', title: 'Read the detective story and answer the questions.', ru: 'Прочитай детективную историю и ответь на вопросы.',
        heading: 'The Case of the Missing Painting', kicker: 'Short Story · Crime Fiction', img: 'img/c-investigate.svg',
        plain: [ 'Last Friday night, a valuable painting disappeared from the City Art Museum. Detective Inspector Sara Malik was asked to <b>investigate</b>. “Let’s start with the <b>facts</b>,” she said.',
                 'There was no sign of a break-in: all the doors and windows were locked. The <b>investigation</b> soon showed that only three people had keys — the director, the night guard and a cleaner. The guard said he had fallen asleep and was not <b>conscious</b> of anything unusual.',
                 'But Malik found an important piece of <b>proof</b>: a fresh fingerprint on the empty frame. It belonged to the director! He had <b>committed</b> the <b>crime</b> because he needed money to pay his debts.',
                 'At the trial, the <b>judge</b> listened to the <b>factual</b> report of the police experts. The director could not <b>prove</b> that he was innocent, and the judge <b>passed a sentence</b> of four years in prison. The painting was found in his garage — safe and undamaged.' ],
        after: { type: 'questions', items: [
          ['Why did the detective think the criminal had a key?', 'There was no sign of a break-in; all the doors and windows were locked.'],
          ['Who had keys to the museum?', 'The director, the night guard and a cleaner.'],
          ['What proof did Malik find?', 'A fresh fingerprint on the empty frame.'],
          ['Why did the director commit the crime?', 'He needed money to pay his debts.'],
          ['What sentence did the judge pass?', 'Four years in prison.'] ] } },
      { page: 'P', type: 'wordsearch', skill: 'puzzle', title: 'Find 12 words about crime and justice. Words go → ↓ and ↘.', ru: 'Найди 12 слов в сетке.',
        size: 12, seed: 7, words: ['crime','judge','proof','fact','ban','commit','kidnap','prove','sentence','release','abolish','criminal'] }
    ],
    fact: { title: 'Did you know?', text: 'Fingerprints were first used to solve a crime in <b>Argentina in 1892</b>. Police used Juan Vucetich’s new fingerprint system to match a print on a door frame to the criminal. No two people have the same fingerprints.', img: 'img/c-proof.svg' },
    quiz: { title: 'Odd one out. Circle the word that does not belong.', items: [ [['judge','court','sentence','vitamin'], 3], [['prove','proof','fact','kidnap'], 3], [['murder','crime','release','kidnap'], 2], [['ban','abolish','commit','forbid'], 2] ] },
    speak: [ 'Should the death penalty be abolished everywhere? Why / why not?', 'Is prison the best punishment for every crime? What else is possible?', 'Retell “The Case of the Missing Painting” in five sentences.' ],
    can: [ 'describe a crime and an investigation', 'talk about courts, judges and sentences', 'use word families: prove → proof, crime → criminal' ]
  },

  /* ───────────────────────────── UNIT 5 ───────────────────────────── */
  {
    n: 5, key: 'politics',
    extra: [
      { on: 'wb0', cls: 'outline', title: '🏛️ Who’s who in politics?', body: '<b>president</b> — head of state · <b>prime minister</b> — head of government · <b>minister</b> — head of a government department · <b>parliament</b> — elected people who make laws · <b>mayor</b> — head of a city · <b>voter</b> — a person who votes.' } ], color: '#E2408A', dark: '#B8236A', light: '#FF85B8', pale: '#FFE6F1',
    title: 'Society & Politics', titleRu: 'Общество и политика',
    opener: 'img/u5-opener.svg',
    quote: { text: '…government of the people, by the people, for the people…', by: 'Abraham Lincoln, Gettysburg Address, 1863' },
    goals: [
      'learn <b>20 words</b> about property, rights, the state and elections',
      'understand the difference between <i>politics, policy</i> and <i>political</i>',
      'read how an election works',
      'solve a politics crossword'
    ],
    warmup: [
      'At what age can people vote in your country?',
      'What rights do all citizens have?',
      'Why do people buy insurance? What can you insure?'
    ],
    sections: [
      { en: 'Property & Insurance', ru: 'Собственность и страхование', words: [
        { w: 'property', ipa: 'ˈprɒpətɪ', pos: 'n', ru: 'имущество, собственность', def: 'things that belong to somebody; land and buildings', ex: 'This land is private <u>property</u> — no entry!' },
        { w: 'estate', ipa: 'ɪˈsteɪt, es-', pos: 'n', ru: 'имущество', def: 'all the money and property a person owns, especially at death', ex: 'After her death, her <u>estate</u> was divided among her children.' },
        { w: 'real estate', ipa: 'ˈrɪəl ɪˌsteɪt', pos: 'n', ru: 'недвижимость', def: 'property in the form of land or buildings', ex: '<u>Real estate</u> in the city centre is very expensive.' },
        { w: 'insurance', ipa: 'ɪnˈʃʊər(ə)n(t)s', pos: 'n', ru: 'страхование', def: 'an agreement: you pay a company, it pays you if something bad happens', ex: 'Travel <u>insurance</u> pays for a doctor if you get ill abroad.' },
        { w: 'insure', ipa: 'ɪnˈʃʊə', pos: 'v', ru: 'страховать(ся)', def: 'to buy insurance for something', ex: 'We <u>insured</u> our house against fire and flood.' }
      ]},
      { en: 'State & Rights', ru: 'Государство и права', words: [
        { w: 'citizenship', ipa: 'ˈsɪtɪznʃɪp', pos: 'n', ru: 'гражданство', def: 'the legal right to belong to a country', ex: 'She received <u>citizenship</u> after living in the country for many years.' },
        { w: 'rights', ipa: 'raɪts', pos: 'n', ru: 'права', def: 'things that you are allowed to have or do by law', ex: 'Everyone has <u>rights</u>, such as the right to education.' },
        { w: 'protect (from)', ipa: 'prəˈtekt', pos: 'v', ru: 'защищать (от)', def: 'to keep somebody or something safe from harm', ex: 'Sunscreen <u>protects</u> your skin <u>from</u> the sun.' },
        { w: 'claim', ipa: 'kleɪm', pos: 'v', ru: 'требовать', def: 'to ask for something because you believe it is yours', ex: 'After the flood, they <u>claimed</u> money from the insurance company.' },
        { w: 'supreme', ipa: 's(j)uːˈpriːm', pos: 'adj', ru: 'верховный; высший', def: 'highest in rank or importance', ex: 'The <u>Supreme</u> Court is the highest court in the country.' },
        { w: 'power', ipa: 'ˈpaʊə', pos: 'n', ru: 'могущество, власть', def: 'the ability to control people and events', ex: 'In a democracy, the <u>power</u> of the president is limited by law.' },
        { w: 'institution', ipa: 'ˌɪnstɪˈtjuːʃ(ə)n', pos: 'n', ru: 'общество, учреждение', def: 'a large important organisation, e.g. a university, bank or court', ex: 'Parliament is one of the key <u>institutions</u> of a democracy.' }
      ]},
      { en: 'Politics', ru: 'Политика', words: [
        { w: 'politics', ipa: 'ˈpɒlətɪks', pos: 'n', ru: 'политика', def: 'activities connected with governing a country', ex: 'My uncle is very interested in <u>politics</u>.' },
        { w: 'policy', ipa: 'ˈpɒlɪsɪ', pos: 'n', ru: 'политика (курс, линия)', def: 'a plan of action agreed by a government or organisation', ex: 'The government announced a new <u>policy</u> on education.' },
        { w: 'political', ipa: 'pəˈlɪtɪk(ə)l', pos: 'adj', ru: 'политический', def: 'connected with politics', ex: 'There are four <u>political</u> parties in parliament.' },
        { w: 'government', ipa: 'ˈɡʌvnmənt', pos: 'n', ru: 'правительство', def: 'the group of people who officially control a country', ex: 'The <u>government</u> plans to build fifty new schools.' },
        { w: 'presidential', ipa: 'ˌprezɪˈdenʃ(ə)l', pos: 'adj', ru: 'президентский', def: 'connected with a president', ex: 'The <u>presidential</u> election takes place in October.' },
        { w: 'election', ipa: 'ɪˈlekʃ(ə)n', pos: 'n', ru: 'выборы', def: 'a time when people vote to choose somebody for an official job', ex: 'Who won the last <u>election</u>?' },
        { w: 'vote', ipa: 'vəʊt', pos: 'v', ru: 'голосовать (vote for — за, vote against — против)', def: 'to show your choice officially, e.g. in an election', ex: 'In most countries, you can <u>vote</u> at the age of 18.' },
        { w: 'democracy', ipa: 'dɪˈmɒkrəsɪ', pos: 'n', ru: 'демократия', def: 'a system in which people choose their government by voting', ex: 'Ancient Athens is often called the birthplace of <u>democracy</u>.' }
      ]}
    ],
    wbPictures: [ ['img/p-insurance.svg','insurance'], ['img/p-rights.svg','rights'], ['img/p-vote.svg','vote'] ], focus2Page: 1,
    focus2: { title: 'Word focus: vote for / vote against', body: 'We <b>vote for</b> somebody or something we support and <b>vote against</b> what we don’t want: <i>62% voted for the new policy and 38% voted against it.</i> <b>Vote</b> is also a noun: <i>to count the votes</i>.' },
    focus: { title: 'Word focus: politics, policy, political', body: '<b>politics</b> — the activity of governing (<i>interested in politics</i>); <b>policy</b> — a plan of action (<i>school policy on phones</i>); <b>political</b> — adjective (<i>a political party</i>). In Russian all three can be «политика»!' },
    ex: [
      { page: 'A', type: 'picmatch', skill: 'look', title: 'Look at the pictures and write the words.', ru: 'Посмотри на картинки и напиши слова.',
        items: [ ['img/p-vote.svg','vote'], ['img/p-election.svg','election'], ['img/p-government.svg','government'], ['img/p-citizenship.svg','citizenship'],
                 ['img/p-property.svg','property'], ['img/p-insurance.svg','insurance'], ['img/p-rights.svg','rights'], ['img/p-protect.svg','protect'] ] },
      { page: 'A', type: 'choose', skill: 'vocab', title: 'Politics, policy or political? Circle the correct word.', ru: 'Выбери правильное слово.',
        items: [ ['My brother wants to study', ['politics','policy'], 0, 'at university.'], ['Our school has a strict', ['politics','policy'], 1, 'on mobile phones.'],
                 ['There are four', ['political','politics'], 0, 'parties in parliament.'], ['The new government changed its foreign', ['policy','politics'], 0, '.'],
                 ['She isn’t interested in', ['politics','political'], 0, 'at all.'], ['Voting is a', ['political','policy'], 0, 'right of every citizen.'] ] },
      { page: 'B', type: 'gapfill', skill: 'write', title: 'Complete the sentences with the words from the box.', ru: 'Заполни пропуски словами из рамки.',
        box: ['insure','claimed','real estate','supreme','power','institution','presidential','democracy'],
        items: [ 'In a {democracy}, people choose their leaders in free elections.', 'The {presidential} election will take place next autumn.', 'We decided to {insure} our car against theft.',
                 'Prices of {real estate} in the capital rose by 10% this year.', 'The {supreme} court is the highest court in the land.', 'After the accident, she {claimed} money from the insurance company.',
                 'The university is the oldest {institution} in our city.', 'In a democracy, the {power} of the government is limited by law.' ] },
      { page: 'B', type: 'match', skill: 'vocab', title: 'Match the words (1–6) with the definitions (a–f).', ru: 'Соедини слова с определениями.',
        pairs: [ ['citizenship','the legal right to belong to a country'], ['estate','all the property a person owns'], ['rights','what you are allowed to do by law'],
                 ['government','the people who control a country'], ['election','a time when people choose leaders'], ['protect','to keep safe from harm'] ],
        order: [5,3,0,4,1,2] },
      { page: 'B', type: 'translate', skill: 'translate', title: 'Translate into English.', ru: 'Переведи на английский язык.',
        items: [ ['У каждого гражданина есть права.', 'Every citizen has rights.'], ['Мы застраховали дом от пожара.', 'We insured our house against fire.'],
                 ['За кого ты будешь голосовать на выборах?', 'Who will you vote for in the election?'] ] },
      { page: 'R', type: 'reading', skill: 'read', title: 'Read the text and answer the questions.', ru: 'Прочитай текст и ответь на вопросы.',
        heading: 'How Does an Election Work?', kicker: 'Citizenship Today · Explainer', img: 'img/p-vote.svg',
        plain: [ 'In a <b>democracy</b>, citizens choose their <b>government</b> in an <b>election</b>. Before election day, <b>political</b> parties explain their <b>policies</b>: what they will do about schools, hospitals, taxes and the environment.',
                 'On election day, voters go to a polling station. Each voter receives a ballot paper, marks it in secret and puts it into a ballot box. Secret voting <b>protects</b> people <b>from</b> pressure.',
                 'When the polling stations close, the votes are counted, and the party or candidate with the most votes wins. In a <b>presidential</b> election, people <b>vote</b> directly for the head of state.',
                 'Elections give citizens real <b>power</b>: if people do not like a government’s policy, they can vote against it next time. That is why voting is one of the most important <b>rights</b> of every citizen.' ],
        after: { type: 'questions', items: [
          ['What do political parties do before election day?', 'They explain their policies.'],
          ['Why is voting secret?', 'It protects people from pressure.'],
          ['Who wins an election?', 'The party or candidate with the most votes.'],
          ['What can citizens do if they don’t like a government’s policy?', 'They can vote against it in the next election.'] ] } },
      { page: 'P', type: 'crossword', skill: 'puzzle', title: 'Solve the crossword.', ru: 'Разгадай кроссворд.',
        words: [ ['democracy','power of the people (9)'], ['election','people choose leaders in it (8)'], ['vote','to choose in an election (4)'], ['power','ability to control people and events (5)'],
                 ['rights','what you may do by law (6)'], ['claim','to ask for something that is yours (5)'], ['insure','to buy insurance for (6)'], ['policy','a plan of action (6)'],
                 ['property','things that belong to you (8)'], ['supreme','highest in rank (7)'], ['government','people who control a country (10)'] ] }
    ],
    fact: { title: 'Did you know?', text: 'The word <b>democracy</b> comes from Greek: <i>dēmos</i> “people” + <i>kratos</i> “power” — literally <b>“power of the people”</b>. Ancient Athens had one of the first democracies about 2,500 years ago.', img: 'img/p-government.svg' },
    quiz: { title: 'Odd one out. Circle the word that does not belong.', items: [ [['vote','election','democracy','kidnap'], 3], [['property','estate','real estate','policy'], 3], [['insure','claim','protect','pollute'], 3], [['supreme','political','presidential','power'], 3] ] },
    speak: [ 'Should 16-year-olds be allowed to vote? Why / why not?', 'Which rights are the most important for you personally?', 'If you were president, what would your first policy be?' ],
    can: [ 'talk about property and insurance', 'explain how an election works', 'use politics, policy and political correctly' ]
  }
  ],

  /* ─────────────── Review test (Units 1–5) ─────────────── */
  review: {
    a: { title: 'Circle the correct answer.', items: [
      ['Oranges are rich in vitamin C, and milk is rich in calcium, a', ['nutrient','mineral','diet'], 1, '.'],
      ['Old cars', ['emit','recycle','protect'], 0, 'harmful gases.'],
      ['Please', ['fill in','break','pass'], 0, 'the form with a black pen.'],
      ['The judge', ['committed','passed','claimed'], 1, 'a sentence of two years.'],
      ['The', ['presidential','supreme','solar'], 0, 'election takes place every five years.'],
      ['There is no', ['prove','proof','factual'], 1, 'that he stole the money.'],
      ['Walking in the park helps me', ['relieve','avoid','harm'], 0, 'stress.'],
      ['Batteries are', ['hazard','hazardous','harm'], 1, 'waste.'] ] },
    b: { title: 'Complete with the correct form of the word in brackets.', items: [
      ['Air {pollution} is a big problem in our city.', 'pollute'], ['Too much sugar is {harmful} to your teeth.', 'harm'],
      ['The {investigation} lasted three months.', 'investigate'], ['We need your {signature} at the bottom.', 'sign'],
      ['There are three main {political} parties.', 'politics'], ['The police caught the {murderer}.', 'murder'],
      ['Paper and glass can be sent for {recycling}.', 'recycle'], ['She is a very {active} person — she runs every day.', 'activity'] ] },
    c: { title: 'Read and complete the news story. Use one word from the box in each gap.', box: ['law','environment','banned','government','vote','waste','punishment','protect'],
      text: 'Last month the {government} of a small coastal country {banned} plastic bags in all shops. The new {law} aims to {protect} the {environment}: every year tonnes of plastic {waste} end up in the sea. Shops that break the law will pay a large fine as a {punishment}. Next year citizens will {vote} on a ban on plastic bottles too.' }
  }
};
