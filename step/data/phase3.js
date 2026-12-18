/* Phases 3 to 5: vocabulary & comprehension, STEP sections, strategies */

STEP.L({
  id: 'L20', ph: 3, t: 'معنى الكلمة من السياق', en: 'Context Clues', sec: 'vc',
  skills: ['v-context', 'rd-vocab'], quizN: 6,
  parts: [
    {h: 'لا تحتاج تعرف كل كلمة',
     b: 'في STEP ستقابل كلمات لا تعرفها. هذا طبيعي.\nالجملة نفسها تعطيك أدلة:\n*التعريف*: {A dentist, a doctor who treats teeth, ...}\n*المثال*: {Citrus fruits, such as oranges and lemons, ...}\n*التضاد*: {Unlike his lazy brother, Ali is diligent.} ← diligent عكس lazy = مجتهد\n*الترادف*: {The room was tiny, very small indeed.}',
     ex: [['The weather was frigid; we needed heavy coats.', 'frigid = شديد البرودة (دليل: معاطف ثقيلة).'], ['Although he is wealthy, he lives in a small flat.', 'wealthy = غني (دليل: although تضاد مع شقة صغيرة).']],
     simple: 'غطِّ الكلمة الصعبة بإصبعك، واقرأ الجملة: أي كلمة عربية تتوقع مكانها؟ ثم اختر الأقرب لها.',
     ch: [{k: 'v-context', q: 'The task was so arduous that we needed three days to finish it. "Arduous" means:', o: ['easy', 'difficult', 'short'], a: 1, e: 'احتجنا ثلاثة أيام ← المهمة صعبة.', w: ['السهل لا يحتاج ثلاثة أيام.', '', 'القصير لا يحتاج ثلاثة أيام.']}]},
    {h: 'كلمات الإشارة للأدلة',
     b: 'تعريف: {means}, {is called}, {that is}, {or}\nمثال: {such as}, {for example}, {including}\nتضاد: {but}, {however}, {unlike}, {although}, {while}\nسبب/نتيجة: {because}, {so}, {therefore}',
     ex: [['Many reptiles, such as snakes and lizards, live in the desert.', 'reptiles = زواحف (دليل: such as + أمثلة).']],
     simple: 'دوّر على such as أو but أو because قرب الكلمة. هذه هي الإشارة.',
     ch: [{k: 'rd-vocab', q: 'Unlike his talkative sister, Fahad is very reserved. "Reserved" means:', o: ['quiet', 'friendly', 'angry'], a: 0, e: '{Unlike} تضاد مع {talkative} (ثرثار) ← قليل الكلام.', w: ['', 'لا يوجد دليل على الودّ.', 'لا دليل على الغضب.']}]}
  ],
  pool: [
    {k: 'v-context', q: 'The old man was frail; he could hardly walk. "Frail" means:', o: ['weak', 'tall', 'rich'], a: 0, e: 'بالكاد يمشي ← ضعيف.', w: ['', 'لا علاقة بالطول.', 'لا علاقة بالمال.']},
    {k: 'v-context', q: 'After the long race, the runners were exhausted and lay on the grass. "Exhausted" means:', o: ['excited', 'very tired', 'hungry'], a: 1, e: 'بعد سباق طويل واستلقوا ← منهكون.', w: ['الاستلقاء لا يدل على الحماس.', '', 'لا دليل على الجوع.']},
    {k: 'v-context', q: 'The museum displays ancient objects, some over 3,000 years old. "Ancient" means:', o: ['very old', 'modern', 'cheap'], a: 0, e: 'أكثر من 3000 سنة ← قديم جدًا.', w: ['', 'عكس المعنى.', 'لا دليل.']},
    {k: 'v-context', q: 'Smoking is prohibited in the hospital, so please go outside. "Prohibited" means:', o: ['allowed', 'not allowed', 'popular'], a: 1, e: 'اخرج للخارج ← التدخين ممنوع.', w: ['عكس المعنى.', '', 'لا دليل.']},
    {k: 'rd-vocab', q: 'The film was so hilarious that everyone laughed loudly. "Hilarious" means:', o: ['sad', 'very funny', 'boring'], a: 1, e: 'الكل ضحك بصوت عالٍ ← مضحك جدًا.', w: ['الحزين لا يُضحك.', '', 'الممل لا يُضحك.']},
    {k: 'rd-vocab', q: 'Water is scarce in the desert, so people store it carefully. "Scarce" means:', o: ['plentiful', 'rare', 'dirty'], a: 1, e: 'يخزنونه بعناية ← نادر/قليل.', w: ['عكس المعنى.', '', 'لا دليل.']},
    {k: 'rd-vocab', q: 'She was reluctant to lend him money because he never pays back. "Reluctant" means:', o: ['unwilling', 'happy', 'quick'], a: 0, e: 'لأنه لا يرد المال ← غير راغبة.', w: ['', 'السبب يمنع السعادة.', 'لا دليل.']},
    {k: 'v-context', q: 'The company had to postpone the meeting until next week. "Postpone" means:', o: ['cancel forever', 'delay', 'start'], a: 1, e: '{until next week} ← تأجيل.', w: ['until next week يعني أنه سيعقد لاحقًا.', '', 'عكس المعنى.']}
  ],
  words: [['frail', 'ضعيف'], ['exhausted', 'منهك'], ['ancient', 'قديم جدًا'], ['prohibited', 'ممنوع'], ['scarce', 'نادر'], ['reluctant', 'غير راغب / متردد'], ['postpone', 'يؤجل'], ['diligent', 'مجتهد']]
});

STEP.L({
  id: 'L21', ph: 3, t: 'المرادفات واشتقاق الكلمات', en: 'Synonyms & Word Forms', sec: 'vc',
  skills: ['v-syn', 'v-form'], quizN: 7,
  parts: [
    {h: 'المرادفات والأضداد',
     b: 'كثير من أسئلة المفردات: اختر الكلمة الأقرب معنى.\nاحفظ الكلمات في *أزواج*: {big = large} ↔ {small = tiny}\n{begin = start} · {end = finish} · {buy = purchase} · {help = assist} · {important = significant} · {show = demonstrate}',
     ex: [['The rule is very important. = The rule is very significant.', 'القاعدة مهمة جدًا.']],
     simple: 'ركّز على الكلمات الأكاديمية اللي تجي في القراءة: significant, obtain, require, increase, decline.',
     ch: [{k: 'v-syn', q: 'Choose the word closest in meaning to "purchase":', o: ['sell', 'buy', 'borrow'], a: 1, e: '{purchase} = يشتري = {buy}.', w: ['عكس المعنى.', '', 'borrow = يستعير.']}]},
    {h: 'اسم أم فعل أم صفة؟',
     b: 'اللواحق تخبرك بنوع الكلمة:\nاسم: {-tion}, {-ment}, {-ness}, {-ity}, {-er} ← {education}, {development}, {happiness}\nصفة: {-ful}, {-less}, {-ous}, {-ive}, {-able}, {-al} ← {useful}, {famous}, {active}\nظرف: {-ly} ← {quickly}\nفعل: {-ize}, {-en}, {-ify} ← {realize}, {strengthen}\nوالبادئات: {un-}, {in-}, {im-}, {dis-} = عكس ← {happy → unhappy}, {possible → impossible}',
     ex: [['She made a quick decision.', 'decision اسم بعد صفة quick.'], ['He decided quickly.', 'quickly ظرف يصف الفعل.']],
     simple: 'شوف وش قبل الفراغ:\nبعد a/the أو صفة ← اسم.\nبعد is/am/are أو قبل اسم ← صفة.\nبعد فعل يصفه ← ظرف ly.',
     ch: [{k: 'v-form', q: 'Education plays an ___ role in society.', o: ['importance', 'important', 'importantly'], a: 1, e: 'قبل الاسم {role} نحتاج صفة ← {important}.', w: ['اسم، والمكان يحتاج صفة.', '', 'ظرف يصف فعلًا.']}]}
  ],
  pool: [
    {k: 'v-syn', q: 'Choose the word closest in meaning to "assist":', o: ['help', 'stop', 'ask'], a: 0, e: '{assist} = يساعد.', w: ['', '', '']},
    {k: 'v-syn', q: 'Choose the opposite of "increase":', o: ['grow', 'decrease', 'rise'], a: 1, e: 'عكس {increase} (يزيد) هو {decrease} (ينقص).', w: ['مرادف.', '', 'مرادف.']},
    {k: 'v-syn', q: 'Choose the word closest in meaning to "obtain":', o: ['get', 'lose', 'give'], a: 0, e: '{obtain} = يحصل على.', w: ['', 'عكس.', 'عكس.']},
    {k: 'v-syn', q: 'Choose the opposite of "ancient":', o: ['old', 'modern', 'historic'], a: 1, e: '{ancient} قديم ← العكس {modern} حديث.', w: ['مرادف.', '', 'قريب من المعنى.']},
    {k: 'v-syn', q: 'Choose the word closest in meaning to "require":', o: ['need', 'refuse', 'repeat'], a: 0, e: '{require} = يتطلب/يحتاج.', w: ['', '', '']},
    {k: 'v-form', q: 'He drives very ___.', o: ['careful', 'carefully', 'care'], a: 1, e: 'يصف الفعل {drives} ← ظرف {carefully}.', w: ['صفة تصف اسمًا.', '', 'اسم أو فعل.']},
    {k: 'v-form', q: 'The ___ of the new road took two years.', o: ['construct', 'construction', 'constructive'], a: 1, e: 'بعد {The} وقبل {of} ← اسم.', w: ['فعل.', '', 'صفة.']},
    {k: 'v-form', q: 'It is ___ to finish this in one hour.', o: ['possible not', 'impossible', 'unpossible'], a: 1, e: 'عكس {possible} بالبادئة im-.', w: ['ترتيب خاطئ.', '', 'البادئة الصحيحة im.']},
    {k: 'v-form', q: 'She is a very ___ person; she helps everyone.', o: ['help', 'helpful', 'helpless'], a: 1, e: 'صفة تعني مساعِدة ← {helpful}.', w: ['فعل/اسم.', '', 'helpless = عاجز.']},
    {k: 'v-form', q: 'Smoking can ___ your lungs.', o: ['damage', 'damaging', 'damaged'], a: 0, e: 'بعد {can} فعل بأصله.', w: ['', 'لا ing بعد can.', 'لا V3 بعد can.']}
  ],
  words: [['purchase', 'يشتري'], ['assist', 'يساعد'], ['obtain', 'يحصل على'], ['require', 'يتطلب'], ['significant', 'مهم/كبير'], ['decline', 'ينخفض'], ['construction', 'بناء'], ['modern', 'حديث']]
});

STEP.L({
  id: 'L22', ph: 3, t: 'فهم الجملة الطويلة', en: 'Long Sentences', sec: 'rd',
  skills: ['rd-sent', 'sva'], quizN: 6,
  parts: [
    {h: 'ابحث عن العمود الفقري',
     b: 'كل جملة طويلة لها عمود فقري: *فاعل + فعل رئيسي*.\nالباقي إضافات: وصف، مكان، زمن، جمل موصولة.\n{The new students [who joined the university last month] have already made many friends.}\nالعمود: {The new students have made many friends.}',
     ex: [['The man standing near the door is my uncle.', 'العمود: The man is my uncle.']],
     simple: 'احذف الكلام بين الأقواس (who/which/that... حروف الجر...). اللي يبقى هو المعنى الأساسي.',
     ch: [{k: 'rd-sent', q: '"The book that my teacher recommended last week was very useful." What was useful?', o: ['the teacher', 'the book', 'last week'], a: 1, e: 'العمود: {The book was useful}.', w: ['المعلم أوصى فقط.', '', 'زمن.']}]},
    {h: 'التتبع خطوة بخطوة',
     b: 'خطوات:\n1) ضع خطًا تحت الفعل الرئيسي (الذي له زمن).\n2) اسأل: من/ما الذي يفعل؟ ← الفاعل.\n3) اربط كلمات الربط: {although}, {because}, {which}.\nهذه المهارة تفيدك في القراءة وفي اكتشاف أخطاء الفاعل والفعل.',
     ex: [['Although the weather was bad, the players, who had trained for months, won the final.', 'العمود: the players won the final.']],
     simple: 'دوّر على الفعل أول. بعدين ارجع ورا وشوف مين فاعله.',
     ch: [{k: 'rd-sent', q: '"Although the weather was bad, the players, who had trained for months, won the final." Who won?', o: ['the weather', 'the players', 'nobody'], a: 1, e: 'العمود: {the players won the final}.', w: ['الطقس في جملة التضاد.', '', 'هناك فائز.']}]}
  ],
  pool: [
    {k: 'rd-sent', q: '"The scientists working on the project in Riyadh announced their results yesterday." What did the scientists do?', o: ['worked in Riyadh only', 'announced results', 'started a project'], a: 1, e: 'الفعل الرئيسي {announced}.', w: ['working وصف لا فعل رئيسي.', '', 'لم يُذكر.']},
    {k: 'rd-sent', q: '"Cars that use electricity, which is becoming cheaper, are more popular than before." What is becoming cheaper?', o: ['cars', 'electricity', 'popularity'], a: 1, e: '{which} تعود على أقرب اسم منطقي {electricity}.', w: ['الحديث عن الكهرباء.', '', 'ليست في الجملة.']},
    {k: 'sva', q: 'The list of items that we need for the trip ___ on the fridge.', o: ['are', 'is', 'were'], a: 1, e: 'الفاعل {The list} ← {is}.', w: ['لا تنخدع بـ items.', '', 'جمع.']},
    {k: 'sva', q: 'The people who live in this building ___ very friendly.', o: ['is', 'are', 'was'], a: 1, e: 'الفاعل {The people} جمع ← {are}.', w: ['building ليس الفاعل.', '', 'مفرد.']},
    {k: 'rd-sent', q: '"Because the bridge had been closed for repairs, drivers had to take a longer road." Why did drivers take a longer road?', o: ['They liked it.', 'The bridge was closed.', 'It was faster.'], a: 1, e: 'السبب بعد {Because}.', w: ['لم يُذكر.', '', 'الطريق أطول وليس أسرع.']},
    {k: 'rd-sent', q: '"The report, written by two engineers from the ministry, shows that the dam is safe." What does the report show?', o: ['the engineers are from the ministry', 'the dam is safe', 'the report is new'], a: 1, e: 'الفعل الرئيسي {shows} وبعده المعلومة.', w: ['هذه معلومة جانبية.', '', 'لم يُذكر.']}
  ],
  words: [['recommend', 'يوصي'], ['announce', 'يعلن'], ['repair', 'إصلاح'], ['ministry', 'وزارة'], ['dam', 'سد'], ['popular', 'رائج / محبوب'], ['electricity', 'كهرباء'], ['scientist', 'عالِم']]
});

STEP.L({
  id: 'L23', ph: 3, t: 'الفكرة الرئيسية والتفاصيل', en: 'Main Idea & Details', sec: 'rd',
  skills: ['rd-main', 'rd-detail'], quizN: 6,
  parts: [
    {h: 'الفكرة الرئيسية',
     b: 'الفكرة الرئيسية غالبًا في *الجملة الأولى* أو *الأخيرة* من الفقرة.\nالاختيار الصحيح يغطي *النص كله*، لا تفصيلة واحدة.\nاحذر: اختيار عام جدًا (أوسع من النص) أو ضيق جدًا (تفصيلة).',
     ex: [['Question form: What is the passage mainly about? / What is the best title?', 'عمّ يتحدث النص بشكل رئيسي؟ / أفضل عنوان؟']],
     simple: 'اسأل نفسك: لو أبي ألخص النص في جملة واحدة، وش أقول؟',
     ch: [{k: 'rd-main', p: 'R23', q: 'What is the passage mainly about?', o: ['How to make coffee', 'The history and spread of coffee', 'Coffee prices today'], a: 1, e: 'النص يتحدث عن أصل القهوة وانتشارها عبر العالم.', w: ['لا يشرح طريقة التحضير.', '', 'لم تُذكر الأسعار.']}]},
    {h: 'التفاصيل',
     b: 'أسئلة التفاصيل: {According to the passage...}, {When / Where / Who...}\nالطريقة: خذ كلمة مفتاحية من السؤال (اسم، رقم، تاريخ) وابحث عنها في النص بعينك بسرعة (scanning).\nالجواب الصحيح غالبًا بكلمات *مرادفة* لما في النص.',
     ex: [['Text: "It reached Europe in the 17th century." → Q: When did coffee arrive in Europe?', 'الجواب: في القرن السابع عشر.']],
     simple: 'لا تجاوب من ذاكرتك. ارجع للنص كل مرة.',
     ch: [{k: 'rd-detail', p: 'R23', q: 'According to the passage, where did people first drink coffee as a drink?', o: ['Ethiopia', 'Yemen', 'Europe'], a: 1, e: 'النص: {it was in Yemen that people first prepared it as a drink}.', w: ['إثيوبيا مكان اكتشاف النبتة، لا الشرب.', '', 'وصلت لاحقًا.']}]}
  ],
  pool: [
    {k: 'rd-detail', p: 'R23', q: 'When did coffee reach Europe?', o: ['15th century', '17th century', '20th century'], a: 1, e: 'النص: {in the 17th century}.', w: ['هذا زمن انتشارها في اليمن.', '', 'لم يُذكر.']},
    {k: 'rd-detail', p: 'R23', q: 'What did coffee houses become in Europe?', o: ['Places for business and conversation', 'Hospitals', 'Schools'], a: 0, e: 'النص: {places where people met to talk and do business}.', w: ['', 'لم يُذكر.', 'لم يُذكر.']},
    {k: 'rd-main', p: 'R23b', q: 'What is the main idea of the passage?', o: ['Sleep is important for health and learning.', 'Teenagers use phones at night.', 'Adults need 7 hours of sleep.'], a: 0, e: 'النص كله عن أهمية النوم للصحة والتعلم.', w: ['', 'تفصيلة واحدة.', 'تفصيلة واحدة.']},
    {k: 'rd-detail', p: 'R23b', q: 'How many hours do teenagers need?', o: ['7 hours', '8 to 10 hours', '12 hours'], a: 1, e: 'النص: {teenagers need between 8 and 10 hours}.', w: ['هذا للبالغين.', '', 'لم يُذكر.']},
    {k: 'rd-detail', p: 'R23b', q: 'According to the passage, what happens to the brain during sleep?', o: ['It stops working.', 'It stores new information.', 'It gets tired.'], a: 1, e: 'النص: {the brain organizes and stores what we learned}.', w: ['عكس ما في النص.', '', 'لم يُذكر.']},
    {k: 'rd-main', p: 'R23b', q: 'Which is the best title?', o: ['Why Sleep Matters', 'Phones and Teenagers', 'The Human Brain'], a: 0, e: 'العنوان الذي يغطي النص كله.', w: ['', 'تفصيلة.', 'أوسع من النص.']}
  ],
  words: [['spread', 'ينتشر'], ['century', 'قرن'], ['discover', 'يكتشف'], ['conversation', 'محادثة'], ['organize', 'ينظّم'], ['store', 'يخزّن'], ['teenager', 'مراهق'], ['mainly', 'بشكل رئيسي']]
});
STEP.passages.R23 = {t: 'Coffee', txt: 'Coffee is one of the most popular drinks in the world. According to a famous story, the coffee plant was first discovered in Ethiopia. However, it was in Yemen that people first prepared it as a drink, in the 15th century. From Yemen, coffee spread to Makkah, Cairo and Istanbul. It reached Europe in the 17th century, where coffee houses quickly became places where people met to talk and do business. Today, millions of people start their day with a cup of coffee.', g: {discovered: 'اكتُشف', prepared: 'حضّر', spread: 'انتشر', century: 'قرن', business: 'أعمال تجارية'}};
STEP.passages.R23b = {t: 'Sleep', txt: 'Sleep is not a waste of time. Scientists say that adults need about seven hours of sleep every night, while teenagers need between 8 and 10 hours. During sleep, the brain organizes and stores what we learned during the day. People who do not sleep enough often find it hard to concentrate, and they get sick more often. Unfortunately, many teenagers use their phones late at night, which makes it harder for them to fall asleep. Good sleep, therefore, is necessary for both health and learning.', g: {waste: 'مضيعة', organizes: 'ينظّم', stores: 'يخزّن', concentrate: 'يركّز', necessary: 'ضروري'}};

STEP.L({
  id: 'L24', ph: 4, t: 'أسئلة القراءة في STEP', en: 'STEP Reading', sec: 'rd',
  skills: ['rd-main', 'rd-detail', 'rd-infer', 'rd-ref', 'rd-vocab', 'rd-purpose'], quizN: 8,
  parts: [
    {h: 'أنواع الأسئلة',
     b: 'القراءة هي القسم الأكبر في STEP (حوالي 40%). الأسئلة تتكرر بستة أنواع:\n1) الفكرة الرئيسية / أفضل عنوان\n2) معلومة مباشرة {According to the passage}\n3) الاستنتاج {It can be inferred / implied}\n4) مرجع الضمير {The word "it" refers to}\n5) معنى كلمة {The word "X" is closest in meaning to}\n6) هدف الكاتب {The author\'s purpose is to}',
     ex: [['It can be inferred from the passage that...', 'يمكن أن نستنتج من النص أن...'], ['The word "vital" in paragraph 2 is closest in meaning to...', 'كلمة vital في الفقرة الثانية أقرب معنى لـ...']],
     simple: 'قبل ما تقرأ النص، اقرأ السؤال وحدد نوعه. كل نوع له طريقة.',
     ch: [{k: 'rd-infer', p: 'R24', q: 'It can be inferred that before the new law, many shops ___.', o: ['gave plastic bags for free', 'did not sell food', 'were closed'], a: 0, e: 'القانون يمنع الأكياس المجانية ← قبله كانت تُعطى مجانًا. هذا استنتاج يدعمه النص.', w: ['', 'لا دليل.', 'لا دليل.']}]},
    {h: 'الاستنتاج الآمن',
     b: 'الاستنتاج = شيء *غير مكتوب حرفيًا* لكن النص *يدعمه بقوة*.\nاحذر من:\n- اختيار مكتوب حرفيًا (هذا تفصيل، ليس استنتاجًا، لكنه قد يكون صحيحًا أحيانًا).\n- اختيار منطقي في الحياة لكن النص لم يتطرق له.\n- كلمات مطلقة: {always}, {never}, {all}, {only} غالبًا خاطئة.',
     ex: [['Text: "Ali took his umbrella." → Inference: It was probably raining or likely to rain.', 'الاستنتاج المعقول: الجو ممطر أو متوقع المطر.']],
     simple: 'اسأل: هل أقدر أشير لجملة في النص تدعم هذا الاختيار؟ إذا لا ← استبعده.',
     ch: [{k: 'rd-purpose', p: 'R24', q: 'The author\'s main purpose is to ___.', o: ['explain a new law and its results', 'sell plastic bags', 'tell a funny story'], a: 0, e: 'النص يصف القانون ونتائجه ← هدفه الشرح والإخبار.', w: ['', 'عكس فكرة النص.', 'النص ليس قصة.']}]}
  ],
  pool: [
    {k: 'rd-main', p: 'R24', q: 'What is the best title for the passage?', o: ['A Law That Reduced Plastic Bags', 'How Plastic Is Made', 'Shopping in Big Cities'], a: 0, e: 'العنوان يغطي القانون ونتيجته.', w: ['', 'لم يُذكر.', 'عام جدًا.']},
    {k: 'rd-detail', p: 'R24', q: 'By how much did plastic bag use fall?', o: ['20%', '50%', '80%'], a: 2, e: 'النص: {fell by 80%}.', w: ['', '', '']},
    {k: 'rd-ref', p: 'R24', q: 'The word "they" in the last sentence refers to ___.', o: ['shop owners', 'shoppers', 'plastic bags'], a: 1, e: 'المتسوقون هم من يحضرون أكياسهم.', w: ['أصحاب المحلات لا يحضرون الأكياس من البيت.', '', 'الأكياس لا تحضر نفسها.']},
    {k: 'rd-vocab', p: 'R24', q: 'The word "charge" in the passage is closest in meaning to ___.', o: ['ask for money', 'attack', 'fill with electricity'], a: 0, e: 'السياق: المحلات تطلب مبلغًا مقابل الكيس.', w: ['', 'معنى آخر للكلمة لا يناسب السياق.', 'معنى آخر لا يناسب السياق.']},
    {k: 'rd-infer', p: 'R24b', q: 'It can be inferred that the writer ___.', o: ['thinks remote work has both benefits and problems', 'hates offices', 'never worked from home'], a: 0, e: 'النص يذكر الإيجابيات والسلبيات.', w: ['', 'مبالغة.', 'لا دليل.']},
    {k: 'rd-detail', p: 'R24b', q: 'According to the passage, one problem of remote work is ___.', o: ['saving time', 'feeling lonely', 'lower costs'], a: 1, e: 'النص: {some workers feel lonely}.', w: ['هذه ميزة.', '', 'هذه ميزة.']},
    {k: 'rd-vocab', p: 'R24b', q: 'The word "commute" is closest in meaning to ___.', o: ['travel to work', 'computer', 'salary'], a: 0, e: 'السياق: الوقت الذي يقضونه في الطريق.', w: ['', '', '']},
    {k: 'rd-ref', p: 'R24b', q: 'The word "it" in the second sentence refers to ___.', o: ['remote work', 'the office', 'time'], a: 0, e: 'الحديث عن العمل عن بعد وفوائده.', w: ['', '', '']},
    {k: 'rd-purpose', p: 'R24b', q: 'Why does the writer mention "video calls"?', o: ['As a way to solve loneliness', 'To advertise a company', 'To criticize phones'], a: 0, e: 'ذُكرت كحل لمشكلة الوحدة.', w: ['', 'لا دليل.', 'لا دليل.']}
  ],
  words: [['infer', 'يستنتج'], ['purpose', 'هدف'], ['reduce', 'يقلّل'], ['charge', 'يفرض رسومًا'], ['remote', 'عن بُعد'], ['commute', 'التنقل للعمل'], ['lonely', 'وحيد'], ['benefit', 'فائدة']]
});
STEP.passages.R24 = {t: 'Plastic Bags', txt: 'A few years ago, a new law in the city required shops to charge customers for every plastic bag. Before that, most bags were given away for free. In the first year, the use of plastic bags fell by 80%. Shop owners were worried at first, but sales did not drop. Now, most shoppers bring their own bags from home because they do not want to pay.', g: {required: 'ألزم', charge: 'يطلب مقابلًا', customers: 'زبائن', 'fell': 'انخفض', worried: 'قلقين'}};
STEP.passages.R24b = {t: 'Working From Home', txt: 'More people now work from home than ever before. For many, it saves time because they do not need to commute every day. Companies also save money on offices. However, remote work is not perfect. Some workers feel lonely without colleagues around them, and others find it difficult to separate work from family life. Many companies now use regular video calls to keep teams connected.', g: {commute: 'يتنقل للعمل', remote: 'عن بُعد', colleagues: 'زملاء', separate: 'يفصل', connected: 'متواصلين'}};

STEP.L({
  id: 'L25', ph: 4, t: 'التراكيب في STEP', en: 'STEP Structure', sec: 'gr',
  skills: ['sva', 'pp-vs-past', 'passive', 'cond', 'conj', 'rel', 'ger-inf', 'comp'], quizN: 8,
  parts: [
    {h: 'شكل السؤال',
     b: 'قسم التراكيب (حوالي 30%) غالبًا جملة فيها فراغ وأربعة اختيارات.\nالطريقة في 3 خطوات:\n1) انظر للاختيارات أولًا: ما الذي يتغير؟ (زمن؟ ضمير؟ حرف جر؟)\n2) ابحث في الجملة عن *الدليل*: كلمة زمن، فاعل مفرد/جمع، since/for، if...\n3) استبعد، ثم اختر.',
     ex: [['Options: go / goes / went / gone → the change is tense → look for a time clue.', 'الاختيارات تتغير بالزمن ← ابحث عن كلمة زمن.']],
     simple: 'الاختيارات تقول لك وش القاعدة المطلوبة. الجملة تقول لك الجواب.',
     ch: [{k: 'pp-vs-past', q: 'She ___ in Riyadh since 2015.', o: ['lives', 'lived', 'has lived', 'is living'], a: 2, e: 'الاختيارات أزمنة. الدليل {since 2015} ← مضارع تام.', w: ['since تحتاج تامًا.', 'الماضي البسيط لا يأتي مع since هنا.', '', 'غير مناسب مع since للحالة.']}]},
    {h: 'الأنماط الأكثر تكرارًا',
     b: 'حسب تجارب المختبرين (مصدر غير رسمي) الأنماط الأشهر:\nالأزمنة ومؤشراتها · مطابقة الفاعل والفعل · المبني للمجهول · الشرط · أدوات الربط (although / despite) · الضمائر الموصولة · ing أو to · المقارنة.\nكل هذه درستها، وهنا تجمعها بأسئلة بمستوى الاختبار.',
     ex: [['If I had known, I would have helped.', 'لو كنت أعلم، لكنت ساعدت.']],
     simple: 'كل سؤال = قاعدة واحدة. حدّدها قبل ما تختار.',
     ch: [{k: 'passive', q: 'The results ___ by the committee next week.', o: ['will announce', 'will be announced', 'announced', 'are announcing'], a: 1, e: 'النتائج لا تعلن نفسها + {next week} ← {will be announced}.', w: ['يجعل النتائج هي الفاعل.', '', 'ماضٍ.', 'المعنى معلوم لا مجهول.']}]}
  ],
  pool: [
    {k: 'sva', q: 'The number of students in the college ___ increased this year.', o: ['have', 'has', 'are', 'were'], a: 1, e: '{The number} مفرد ← {has}.', w: ['لا تنخدع بـ students.', '', 'تركيب خاطئ.', 'تركيب خاطئ.']},
    {k: 'cond', q: 'If the company ___ more workers, it would finish the project faster.', o: ['hires', 'hired', 'will hire', 'has hired'], a: 1, e: '{would} ← شرط ثانٍ: if + ماضٍ.', w: ['للشرط الأول.', '', 'لا will بعد if.', 'غير مناسب.']},
    {k: 'conj', q: '___ his injury, he played the whole match.', o: ['Although', 'Despite', 'Because', 'However'], a: 1, e: 'اسم {his injury} + تضاد ← {Despite}.', w: ['يحتاج جملة.', '', 'لا سبب.', 'تأتي في بداية جملة مستقلة.']},
    {k: 'rel', q: 'The engineer ___ designed this building won an award.', o: ['which', 'who', 'whose', 'where'], a: 1, e: 'إنسان + فعل بعده ← {who}.', w: ['للأشياء.', '', 'تحتاج اسمًا بعدها.', 'للمكان.']},
    {k: 'ger-inf', q: 'He suggested ___ the meeting until Monday.', o: ['to postpone', 'postponing', 'postpone', 'postponed'], a: 1, e: '{suggest} + ing.', w: ['suggest لا يأخذ to.', '', 'ينقصها ing.', 'غير صحيح.']},
    {k: 'comp', q: 'This is ___ book I have ever read.', o: ['the more interesting', 'the most interesting', 'most interesting', 'the interestingest'], a: 1, e: '{ever} + تفضيل لصفة طويلة ← {the most interesting}.', w: ['more للمقارنة.', '', 'ينقصها the.', 'خطأ.']},
    {k: 'pp-vs-past', q: 'I ___ him since we graduated.', o: ['didn\'t see', 'haven\'t seen', 'don\'t see', 'wasn\'t seeing'], a: 1, e: '{since} ← مضارع تام.', w: ['لا ماضٍ بسيط مع since.', '', 'مضارع.', 'غير مناسب.']},
    {k: 'passive', q: 'English ___ as a second language in many countries.', o: ['teaches', 'is taught', 'taught', 'is teaching'], a: 1, e: 'اللغة تُدرَّس ← {is taught}.', w: ['اللغة لا تدرّس.', '', 'ينقصها is.', 'معلوم.']},
    {k: 'sva', q: 'Each of the players ___ a new uniform.', o: ['have', 'has', 'are having', 'were'], a: 1, e: '{Each} مفرد ← {has}.', w: ['each مفرد.', '', 'غير مناسب.', 'غير مناسب.']},
    {k: 'cond', q: 'Unless you ___ now, you will be late.', o: ['leave', 'don\'t leave', 'will leave', 'left'], a: 0, e: '{Unless} = إذا لم، ويأتي بعدها مثبت مضارع.', w: ['', 'نفي مزدوج.', 'لا will بعد unless.', 'الزمن خطأ.']}
  ],
  words: [['committee', 'لجنة'], ['injury', 'إصابة'], ['award', 'جائزة'], ['graduate', 'يتخرج'], ['uniform', 'زي موحد'], ['hire', 'يوظّف'], ['increase', 'يزيد'], ['whole', 'كامل']]
});

STEP.L({
  id: 'L26', ph: 4, t: 'الاستماع في STEP', en: 'STEP Listening', sec: 'ls',
  skills: ['ls-detail', 'ls-main', 'ls-infer'], quizN: 6,
  parts: [
    {h: 'استراتيجية الاستماع',
     b: 'الاستماع حوالي 20% من الاختبار. محادثات ومقاطع قصيرة، وحسب تجارب المختبرين يُسمع المقطع *مرة واحدة* غالبًا.\nالطريقة:\n1) اقرأ السؤال والاختيارات *قبل* الاستماع إن أمكن.\n2) حدّد ما تبحث عنه: مكان؟ وقت؟ رقم؟ سبب؟\n3) استمع للكلمات المفتاحية فقط، لا تترجم كل كلمة.\n4) انتبه لـ {but}, {actually}, {instead}: الجواب غالبًا بعدها.',
     ex: [['A: Shall we meet at 5? B: Actually, 6 is better for me.', 'الجواب: 6 (بعد actually).']],
     simple: 'ما تحتاج تفهم كل شيء. تحتاج تلقط الكلمة اللي يسأل عنها السؤال.',
     ch: [{t: 'listen', k: 'ls-detail', p: 'A26', q: 'What time will they meet?', o: ['5:00', '6:00', '7:00'], a: 1, e: 'قالت: {Actually, six is better for me} ووافق الآخر.', w: ['تغيّر الموعد بعد actually.', '', 'لم يُذكر.']}]},
    {h: 'أسئلة الاستنتاج المسموع',
     b: 'أسئلة مثل: أين تدور المحادثة؟ ما علاقة المتحدثين؟\nالكلمات تكشف المكان: {menu, order, bill} ← مطعم · {flight, gate, boarding} ← مطار · {prescription, symptoms} ← عيادة/صيدلية.',
     ex: [['Can I see your boarding pass?', 'غالبًا في المطار.']],
     simple: 'اجمع 2 أو 3 كلمات من نفس العالم، وتعرف المكان.',
     ch: [{t: 'listen', k: 'ls-infer', p: 'A26b', q: 'Where is this conversation probably taking place?', o: ['In a restaurant', 'In a bank', 'At a pharmacy'], a: 2, e: 'كلمات: {prescription}, {tablets}, {twice a day} ← صيدلية.', w: ['لا قائمة ولا طلب أكل.', 'لا حساب ولا مال.', '']}]}
  ],
  pool: [
    {t: 'listen', k: 'ls-detail', p: 'A26c', q: 'How much does the jacket cost after the discount?', o: ['200 riyals', '150 riyals', '100 riyals'], a: 1, e: 'السعر 200 والخصم 50 ← {It\'s 150 now}.', w: ['هذا قبل الخصم.', '', 'لم يُذكر.']},
    {t: 'listen', k: 'ls-main', p: 'A26c', q: 'What is the woman doing?', o: ['Buying a jacket', 'Returning a jacket', 'Selling clothes'], a: 0, e: 'تسأل عن السعر والمقاس لتشتري.', w: ['', 'لم تذكر الإرجاع.', 'هي الزبونة.']},
    {t: 'listen', k: 'ls-detail', p: 'A26c', q: 'What size does she need?', o: ['Small', 'Medium', 'Large'], a: 1, e: 'قالت: {Do you have it in medium?}', w: ['', '', 'المقاس المعروض large.']},
    {t: 'listen', k: 'ls-infer', p: 'A26d', q: 'What is the relationship between the speakers?', o: ['Teacher and student', 'Doctor and patient', 'Two friends'], a: 0, e: 'كلمات: {assignment}, {deadline}, {extra day} ← طالب ومعلمة.', w: ['', 'لا كلمات طبية.', 'الطلب رسمي عن واجب.']},
    {t: 'listen', k: 'ls-detail', p: 'A26d', q: 'Why did the student not finish the assignment?', o: ['He was sick.', 'He forgot.', 'His computer broke.'], a: 0, e: 'قال: {I was sick for two days}.', w: ['', 'لم يقل ذلك.', 'لم يُذكر.']},
    {t: 'listen', k: 'ls-detail', p: 'A26d', q: 'When is the new deadline?', o: ['Today', 'Tomorrow', 'Next week'], a: 1, e: 'قالت المعلمة: {You can send it tomorrow}.', w: ['', '', 'لم يُذكر.']},
    {t: 'listen', k: 'ls-main', p: 'A26e', q: 'What is the announcement about?', o: ['A flight delay', 'A lost bag', 'A new airport'], a: 0, e: 'الإعلان عن تأخر رحلة بسبب الطقس.', w: ['', 'لم يُذكر.', 'لم يُذكر.']},
    {t: 'listen', k: 'ls-detail', p: 'A26e', q: 'Why is the flight delayed?', o: ['Technical problem', 'Bad weather', 'Late crew'], a: 1, e: '{due to bad weather}.', w: ['لم يُذكر.', '', 'لم يُذكر.']}
  ],
  words: [['actually', 'في الحقيقة'], ['prescription', 'وصفة طبية'], ['discount', 'خصم'], ['size', 'مقاس'], ['assignment', 'واجب'], ['deadline', 'آخر موعد'], ['announcement', 'إعلان'], ['delay', 'تأخير']]
});
STEP.passages.A26 = {t: 'Meeting time', au: [['M', 'Hi Sara, shall we meet at five to study for the test?'], ['F', 'Actually, six is better for me. I have a class until half past five.'], ['M', 'OK, no problem. Six at the library then.']]};
STEP.passages.A26b = {t: 'Pharmacy', au: [['F', 'Good evening. I have a prescription from my doctor.'], ['M', 'Let me see. Take these tablets twice a day, after meals.'], ['F', 'Should I take them with water?'], ['M', 'Yes, with a full glass of water. And don\'t drive if you feel sleepy.']]};
STEP.passages.A26c = {t: 'Shopping', au: [['F', 'Excuse me, how much is this jacket?'], ['M', 'It was two hundred riyals, but there is a fifty riyal discount this week. So it\'s one hundred and fifty now.'], ['F', 'That\'s good. This one is large. Do you have it in medium?'], ['M', 'Yes, just a moment. I\'ll bring one for you.']]};
STEP.passages.A26d = {t: 'Assignment', au: [['M', 'Excuse me, Ms. Adams. I couldn\'t finish the assignment. I was sick for two days.'], ['F', 'I\'m sorry to hear that. Are you feeling better now?'], ['M', 'Yes, thank you. Could I have one extra day?'], ['F', 'All right. You can send it tomorrow, but not later than that.']]};
STEP.passages.A26e = {t: 'Airport', au: [['F', 'Attention please. Flight SV 1020 to Jeddah is delayed due to bad weather. The new departure time is 9:45 p.m. Passengers are asked to stay near gate 12. We are sorry for the delay.']]};

STEP.L({
  id: 'L27', ph: 4, t: 'التحليل الكتابي', en: 'Compositional Analysis', sec: 'ca',
  skills: ['ca-err', 'ca-best', 'ca-order'], quizN: 7,
  parts: [
    {h: 'اكتشاف الخطأ',
     b: 'جملة فيها أربعة أجزاء محددة، وجزء واحد خاطئ.\nافحص كل جزء بقائمة ثابتة:\n1) الفعل: هل يطابق الفاعل؟ هل الزمن صحيح؟\n2) الضمير: فاعل/مفعول/ملكية صحيح؟\n3) الكلمة: اسم أم صفة أم ظرف في مكانها؟\n4) حرف الجر والأدوات.\nملاحظة: بعض المصادر غير الرسمية تذكر أن هذا القسم صار أصغر أو اندمج في التراكيب. نتدرب عليه لأن مهاراته تفيدك في الحالتين.',
     ex: [['She [[go]] to school [[every]] day [[with]] [[her]] brother. → go ✗ goes ✓', 'الخطأ: الفعل لا يطابق She.']],
     simple: 'لا تقرأ الجملة وتحس. افحص كل جزء بسؤال: وش القاعدة هنا؟',
     ch: [{t: 'err', k: 'ca-err', q: 'My father [[have]] [[worked]] in this company [[for]] twenty [[years]].', a: 0, e: '{My father} مفرد ← {has worked}.', w: ['', 'V3 صحيحة بعد has.', 'for + مدة صحيحة.', 'جمع صحيح بعد twenty.']}]},
    {h: 'اختيار الصياغة وترتيب الجمل',
     b: '*أفضل صياغة*: من بين أربع جمل تقول نفس الفكرة، اختر الصحيحة قواعديًا والأوضح. استبعد أي جملة فيها خطأ واحد.\n*ترتيب الجمل*: ابحث عن:\n- الجملة العامة (المقدمة) تأتي أولًا.\n- الضمائر ({it}, {they}, {this}) تأتي *بعد* الاسم الذي تعود عليه.\n- كلمات الترتيب: {First}, {Then}, {After that}, {Finally}.',
     ex: [['First, boil the water. Then, add the tea. Finally, pour it into a cup.', 'أولًا اغلِ الماء، ثم أضف الشاي، وأخيرًا اسكبه.']],
     simple: 'الجملة اللي فيها «it» أو «they» ما تكون أول جملة. لازم قبلها اسم.',
     ch: [{k: 'ca-best', q: 'Choose the correct sentence.', o: ['Despite it was late, we continued.', 'Although it was late, we continued.', 'Although it late, we continued.'], a: 1, e: '{Although} + جملة كاملة.', w: ['despite لا يأتي بعدها جملة.', '', 'ينقصها was.']}]}
  ],
  pool: [
    {t: 'err', k: 'ca-err', q: 'The children [[was]] playing [[happily]] in [[the]] garden [[when]] it started to rain.', a: 0, e: '{The children} جمع ← {were}.', w: ['', 'ظرف صحيح يصف playing.', 'the صحيحة.', 'when صحيحة للحدث القصير.']},
    {t: 'err', k: 'ca-err', q: '[[If]] I [[will see]] him tomorrow, I [[will tell]] him [[the news]].', a: 1, e: 'لا {will} بعد {if} ← {see}.', w: ['If صحيحة.', '', 'will صحيحة في الجملة الرئيسية.', 'صحيحة.']},
    {t: 'err', k: 'ca-err', q: 'She is [[more]] [[taller]] [[than]] [[her]] sister.', a: 0, e: 'لا نجمع {more} مع er ← {taller} وحدها.', w: ['', 'taller وحدها صحيحة لو حذفنا more.', 'than صحيحة.', 'her صحيحة.']},
    {t: 'err', k: 'ca-err', q: 'He [[enjoys]] [[to swim]] in the sea [[during]] [[the]] summer.', a: 1, e: '{enjoy} + ing ← {swimming}.', w: ['صحيحة مع He.', '', 'صحيحة.', 'صحيحة.']},
    {t: 'err', k: 'ca-err', q: 'The information [[you]] gave me [[were]] [[very]] [[useful]].', a: 1, e: '{information} غير معدود ← مفرد {was}.', w: ['صحيحة.', '', 'صحيحة.', 'صحيحة.']},
    {k: 'ca-best', q: 'Choose the correct sentence.', o: ['The letter was wrote by Ali.', 'The letter was written by Ali.', 'The letter written by Ali.'], a: 1, e: 'be + V3.', w: ['V2 بدل V3.', '', 'ينقصها was.']},
    {k: 'ca-best', q: 'Choose the correct sentence.', o: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.'], a: 1, e: '{yesterday} ← ماضٍ بسيط.', w: ['لا تام مع yesterday.', '', 'خطأ مزدوج.']},
    {k: 'ca-order', q: 'Choose the best order: (1) It is now one of the biggest cities in the region. (2) Riyadh was a small town 100 years ago. (3) Then it grew very quickly.', o: ['1-2-3', '2-3-1', '3-1-2'], a: 1, e: 'البداية التاريخية (2)، ثم {Then} (3)، ثم الوضع الحالي مع {It} (1).', w: ['It لا تبدأ الفقرة.', '', 'Then لا تبدأ الفقرة.']},
    {k: 'ca-order', q: 'Choose the best order: (1) Finally, save the file. (2) First, open the program. (3) Then, write your text.', o: ['2-3-1', '1-2-3', '3-2-1'], a: 0, e: 'First ← Then ← Finally.', w: ['', 'Finally لا تكون أولًا.', 'Then لا تكون أولًا.']}
  ],
  words: [['error', 'خطأ'], ['sentence', 'جملة'], ['order', 'ترتيب'], ['paragraph', 'فقرة'], ['region', 'منطقة'], ['continue', 'يستمر'], ['finally', 'أخيرًا'], ['useful', 'مفيد']]
});

STEP.L({
  id: 'L28', ph: 5, t: 'إدارة الوقت والإقصاء', en: 'Time & Elimination Strategies', sec: 'gr',
  skills: ['strat', 'rd-infer', 'ca-err'], quizN: 6,
  parts: [
    {h: 'الوقت',
     b: 'قاعدة عامة للتدريب: حوالي *دقيقة* لسؤال التراكيب، و*دقيقة ونصف* لسؤال القراءة مع قراءة النص.\nإذا سؤال أخذ أكثر من دقيقتين: اختر أفضل تخمين، ضع علامة، وانتقل.\nلا يوجد خصم على الخطأ في الاختبارات المشابهة غالبًا، فلا تترك سؤالًا بدون إجابة. (تحقق من تعليمات يوم الاختبار.)',
     ex: [['100 questions × ~1.3 min ≈ 2 hours 10 minutes', '100 سؤال × تقريبًا دقيقة وثلث ≈ ساعتين وعشر دقائق']],
     simple: 'لا تعلق في سؤال. سؤال صعب = نفس درجة سؤال سهل.',
     ch: [{k: 'strat', q: 'You spent 3 minutes on one hard question and are still unsure. What is the best action?', o: ['Keep thinking until you are sure', 'Choose the best guess, flag it, and move on', 'Leave it empty'], a: 1, e: 'الوقت أهم مورد. خمّن تخمينًا ذكيًا وارجع لاحقًا إن بقي وقت.', w: ['تضيع وقت أسئلة أسهل.', '', 'الترك يضمن صفرًا.']}]},
    {h: 'الإقصاء والتخمين الذكي',
     b: 'حتى لو ما تعرف الجواب، استبعد الخطأ الواضح:\n- اختيار فيه خطأ قواعدي واضح.\n- اختيار بكلمات مطلقة ({always}, {never}, {all}) في القراءة.\n- اختيارين معناهم واحد: غالبًا كلاهما خطأ.\n- اختيار صحيح في نفسه لكن لا يجيب على السؤال.\nكل اختيار تستبعده يرفع فرصتك من 25% إلى 33% ثم 50%.',
     ex: [['4 options → eliminate 2 → 50% chance', '4 اختيارات ← تستبعد 2 ← فرصتك 50٪']],
     simple: 'ابدأ بالسؤال: وش الأكيد إنه غلط؟ شيله. الباقي أسهل.',
     ch: [{k: 'strat', q: 'In a reading question, which option is most likely wrong?', o: ['An option with "always" that the text does not support', 'An option that uses a synonym of the text', 'An option that matches the main idea'], a: 0, e: 'الكلمات المطلقة بدون دعم من النص غالبًا خاطئة.', w: ['', 'المرادفات علامة جيدة غالبًا.', 'هذا غالبًا صحيح.']}]}
  ],
  pool: [
    {k: 'strat', q: 'What should you do first in a structure question?', o: ['Read the options to see what changes', 'Translate the whole sentence', 'Guess immediately'], a: 0, e: 'الاختيارات تكشف القاعدة المطلوبة.', w: ['', 'يضيع الوقت.', 'التخمين آخر حل.']},
    {k: 'strat', q: 'In a reading section, when should you read the questions?', o: ['Before reading the passage in detail', 'Never', 'Only after finishing all passages'], a: 0, e: 'قراءة السؤال أولًا تحدد ما تبحث عنه.', w: ['', '', 'تنسى النص.']},
    {k: 'strat', q: 'Two options mean exactly the same thing. This usually means ___.', o: ['both are probably wrong', 'both are correct', 'the question is broken'], a: 0, e: 'لا يمكن أن يكون للسؤال جوابان صحيحان، فالمتشابهان غالبًا مستبعدان.', w: ['', 'سؤال واحد = جواب واحد.', 'غير مرجح.']},
    {k: 'strat', q: 'During listening, you missed one word. What should you do?', o: ['Stop and think about it', 'Keep listening for the key information', 'Close your eyes and wait'], a: 1, e: 'استمر، الجواب قد يأتي بعد ذلك بكلمات أخرى.', w: ['تفوتك البقية.', '', 'لا يفيد.']},
    {t: 'err', k: 'ca-err', q: '[[Although]] he studied hard, [[but]] he [[failed]] the [[exam]].', a: 1, e: 'لا نجمع {Although} و{but} في جملة واحدة. احذف but.', w: ['صحيحة.', '', 'صحيحة.', 'صحيحة.']},
    {k: 'rd-infer', q: '"Ahmed put on his heavy coat and gloves before leaving." It can be inferred that ___.', o: ['it was cold outside', 'Ahmed was going to swim', 'Ahmed was late'], a: 0, e: 'المعطف الثقيل والقفازات ← برد.', w: ['', 'عكس الدليل.', 'لا دليل.']}
  ],
  words: [['eliminate', 'يستبعد'], ['guess', 'تخمين'], ['flag', 'يضع علامة على'], ['strategy', 'استراتيجية'], ['option', 'اختيار'], ['support', 'يدعم'], ['immediately', 'فورًا'], ['detail', 'تفصيل']]
});
