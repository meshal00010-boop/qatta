/* placement check and extra vocabulary */

STEP.placement = [
  {k: 'ps-s', q: 'My brother ___ in a bank.', o: ['work', 'works', 'working', 'worked'], a: 1, e: '{My brother} = he ← {works}.'},
  {k: 'ps-s', q: 'She ___ TV every evening.', o: ['watchs', 'watches', 'watch', 'watching'], a: 1, e: 'ch ← es: {watches}.'},
  {k: 'ps-use', q: 'We usually ___ dinner at 9.', o: ['have', 'has', 'having', 'are have'], a: 0, e: '{We} بدون s، و{usually} عادة.'},
  {k: 'neg', q: 'He ___ like fish.', o: ['don\'t', 'doesn\'t', 'isn\'t', 'not'], a: 1, e: '{He} ← {doesn\'t}.'},
  {k: 'neg', q: 'They didn\'t ___ the match yesterday.', o: ['watched', 'watch', 'watches', 'watching'], a: 1, e: 'بعد {didn\'t} الفعل بأصله.'},
  {k: 'past-irr', q: 'I ___ a new car last month.', o: ['buyed', 'bought', 'buy', 'buys'], a: 1, e: 'ماضي {buy} شاذ: {bought}.'},
  {k: 'past', q: 'She ___ her grandmother two days ago.', o: ['visits', 'visited', 'visit', 'is visiting'], a: 1, e: '{ago} ← ماضٍ: {visited}.'},
  {k: 'q-do', q: '___ your sister speak French?', o: ['Do', 'Does', 'Is', 'Did she'], a: 1, e: '{your sister} = she + مضارع ← {Does}.'},
  {k: 'q-do', q: 'Did you ___ the email?', o: ['sent', 'send', 'sends', 'sending'], a: 1, e: 'بعد {Did} الفعل بأصله.'},
  {k: 'q-do', q: '___ they go to Abha last summer?', o: ['Do', 'Does', 'Did', 'Were'], a: 2, e: '{last summer} ← {Did}.'},
  {k: 'be', q: 'My friends ___ very kind.', o: ['is', 'are', 'am', 'be'], a: 1, e: 'جمع ← {are}.'},
  {k: 'pcont', q: 'Look! The baby ___.', o: ['sleeps', 'is sleeping', 'sleeping', 'sleep'], a: 1, e: '{Look!} الآن ← {is sleeping}.'},
  {k: 'rd-detail', p: 'R04', q: 'What is Omar doing right now?', o: ['Taking the bus', 'Sitting in the library', 'Teaching English', 'Sleeping'], a: 1, e: 'النص: {Right now, he is sitting in the library}.'}
];

/* extra vocabulary beyond lesson words: common academic words in reading tests */
STEP.vocabExtra = [
  ['achieve', 'يحقق', 'She achieved her goal.'], ['affect', 'يؤثر على', 'Stress can affect your health.'], ['approach', 'أسلوب / يقترب', 'We need a new approach.'], ['available', 'متاح', 'The book is available online.'],
  ['benefit', 'فائدة', 'Exercise has many benefits.'], ['cause', 'سبب / يسبب', 'Smoking causes disease.'], ['challenge', 'تحدٍّ', 'Learning English is a challenge.'], ['common', 'شائع', 'This is a common mistake.'],
  ['consider', 'يعتبر / يفكر في', 'Consider all the options.'], ['crucial', 'حاسم', 'Sleep is crucial for memory.'], ['data', 'بيانات', 'The data shows an increase.'], ['decrease', 'ينخفض / يقل', 'Prices decreased last year.'],
  ['demand', 'طلب', 'Demand for water is rising.'], ['develop', 'يطوّر', 'The city developed quickly.'], ['efficient', 'كفء / يوفّر الجهد', 'An efficient system saves time.'], ['environment', 'البيئة', 'Protect the environment.'],
  ['essential', 'أساسي', 'Water is essential for life.'], ['evidence', 'دليل', 'There is no evidence.'], ['factor', 'عامل', 'Age is one factor.'], ['feature', 'ميزة', 'The phone has a new feature.'],
  ['huge', 'ضخم', 'A huge crowd came.'], ['improve', 'يحسّن', 'Practice improves skills.'], ['include', 'يتضمن', 'The price includes breakfast.'], ['individual', 'فرد / فردي', 'Each individual is different.'],
  ['issue', 'قضية / مشكلة', 'Traffic is a big issue.'], ['maintain', 'يحافظ على', 'Maintain a healthy diet.'], ['method', 'طريقة', 'This method works well.'], ['obvious', 'واضح', 'The answer is obvious.'],
  ['occur', 'يحدث', 'Accidents occur every day.'], ['opportunity', 'فرصة', 'It\'s a great opportunity.'], ['particular', 'معيّن', 'This particular case is rare.'], ['previous', 'سابق', 'In the previous lesson...'],
  ['primary', 'رئيسي / ابتدائي', 'The primary reason is cost.'], ['process', 'عملية', 'Learning is a slow process.'], ['provide', 'يوفّر', 'The hotel provides free Wi-Fi.'], ['rapid', 'سريع', 'Rapid growth.'],
  ['region', 'منطقة', 'The region is dry.'], ['research', 'بحث', 'Research shows...'], ['respond', 'يستجيب / يرد', 'Please respond by email.'], ['similar', 'مشابه', 'The two words are similar.'],
  ['source', 'مصدر', 'The sun is a source of energy.'], ['specific', 'محدد', 'Give a specific example.'], ['structure', 'تركيب / هيكل', 'The structure of the sentence.'], ['sufficient', 'كافٍ', 'Sufficient time.'],
  ['survey', 'استطلاع / استبيان', 'They did a survey.'], ['tradition', 'تقليد', 'An old tradition.'], ['typical', 'نموذجي / معتاد', 'A typical day.'], ['vary', 'يختلف', 'Prices vary.'],
  ['vital', 'حيوي / ضروري', 'Water is vital.'], ['widespread', 'واسع الانتشار', 'Widespread use of phones.'], ['abandon', 'يتخلى عن / يهجر', 'They abandoned the plan.'], ['accurate', 'دقيق', 'Accurate information.'],
  ['adequate', 'كافٍ', 'Adequate rest.'], ['anticipate', 'يتوقع', 'We anticipate problems.'], ['beneficial', 'مفيد', 'Beneficial effects.'], ['decline', 'انخفاض / ينخفض', 'A decline in sales.'],
  ['emerge', 'يظهر', 'New problems emerged.'], ['enormous', 'هائل', 'An enormous building.'], ['evaluate', 'يقيّم', 'Evaluate your progress.'], ['inevitable', 'حتمي', 'Change is inevitable.'],
  ['obtain', 'يحصل على', 'Obtain a visa.'], ['precise', 'دقيق', 'A precise time.'], ['reluctant', 'غير راغب / متردد', 'He was reluctant to go.'], ['significant', 'ملحوظ / مهم', 'A significant change.'],
  ['sustain', 'يُبقي مستمرًا', 'Sustain growth.'], ['ultimately', 'في النهاية', 'Ultimately, he succeeded.'], ['consequence', 'عاقبة / نتيجة', 'The consequences were serious.'], ['diverse', 'متنوع', 'A diverse population.']
];
