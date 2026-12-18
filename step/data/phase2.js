/* Phase 2: grammar, intermediate */

STEP.L({
  id: 'L09', ph: 2, t: 'الماضي المستمر', en: 'Past Continuous', sec: 'gr',
  skills: ['pastc'], quizN: 6,
  parts: [
    {h: 'التكوين والاستخدام',
     b: 'لحدث كان *مستمرًا* في لحظة معينة في الماضي:\n*was / were* + فعل + *ing*\n{At 9 p.m. yesterday, I was studying.} = الساعة 9 أمس كنت أذاكر.',
     ex: [['They were playing football at 5 o\'clock.', 'كانوا يلعبون كرة الساعة 5.'], ['She was sleeping when I called.', 'كانت نائمة عندما اتصلت.']],
     simple: 'مثل المضارع المستمر، بس is/are صارت was/were.\n{I am reading} ← {I was reading}.',
     ch: [{k: 'pastc', q: 'At midnight, we ___ a film.', o: ['watched', 'were watching', 'was watching'], a: 1, e: 'لحظة محددة في الماضي وحدث مستمر ← {were watching} مع {we}.', w: ['الماضي البسيط لحدث كامل، وهنا التركيز على الاستمرار في لحظة.', '', 'was للمفرد.']}]},
    {h: 'when و while',
     b: 'الحدث الطويل (مستمر) قاطعه حدث قصير (بسيط):\n{I was cooking when the phone rang.}\n*while* غالبًا قبل الحدث الطويل: {While I was driving, I saw an accident.}\n*when* غالبًا قبل الحدث القصير.',
     ex: [['While she was walking, it started to rain.', 'بينما كانت تمشي، بدأ المطر.'], ['He was having lunch when his boss arrived.', 'كان يتغدى عندما وصل مديره.']],
     simple: 'تخيل فيلم شغال (المستمر) وفجأة أحد دق الباب (البسيط).\nwhile + الفيلم الشغال. when + الدقة المفاجئة.',
     ch: [{k: 'pastc', q: 'I ___ a shower when the lights went out.', o: ['took', 'was taking', 'take'], a: 1, e: 'الاستحمام حدث طويل قاطعه انقطاع الكهرباء ← {was taking}.', w: ['الحدث الطويل المقطوع يكون مستمرًا.', '', 'مضارع.']}]}
  ],
  pool: [
    {k: 'pastc', q: 'What ___ you doing at 8 last night?', o: ['was', 'were', 'did'], a: 1, e: 'السؤال بالماضي المستمر و{you} ← {were}.', w: ['was للمفرد ما عدا you.', '', 'did لا تأتي مع doing هنا.']},
    {k: 'pastc', q: 'While I ___ to work, I saw an old friend.', o: ['drove', 'was driving', 'am driving'], a: 1, e: 'بعد {While} الحدث الطويل ← {was driving}.', w: ['while يأتي بعدها غالبًا المستمر.', '', 'الجملة في الماضي.']},
    {k: 'pastc', q: 'She was reading when he ___.', o: ['was arriving', 'arrived', 'arrives'], a: 1, e: 'الحدث القصير المفاجئ ← ماضٍ بسيط {arrived}.', w: ['الوصول حدث قصير.', '', 'مضارع.']},
    {k: 'pastc', q: 'The children ___ when their father came home.', o: ['was sleeping', 'were sleeping', 'sleeping'], a: 1, e: '{children} جمع ← {were sleeping}.', w: ['was للمفرد.', '', 'ينقصها were.']},
    {k: 'pastc', q: 'Choose the correct sentence.', o: ['It was raining when we left.', 'It raining when we left.', 'It was rain when we left.'], a: 0, e: 'was + ing.', w: ['', 'ينقصها was.', 'ينقصها ing.']},
    {k: 'pastc', q: '___ I was studying, my brother was playing games.', o: ['When', 'While', 'Because'], a: 1, e: 'حدثان طويلان في نفس الوقت ← {While}.', w: ['When غالبًا مع الحدث القصير.', '', 'لا علاقة سبب هنا.']},
    {k: 'pastc', q: 'He broke his leg while he ___ football.', o: ['played', 'was playing', 'plays'], a: 1, e: 'بعد {while} الحدث المستمر ← {was playing}.', w: ['مع while نستخدم المستمر.', '', 'مضارع.']},
    {k: 'pastc', q: 'They ___ dinner at 7 p.m. yesterday.', o: ['were having', 'are having', 'have'], a: 0, e: 'وقت محدد في الماضي وحدث مستمر.', w: ['', 'هذا مضارع.', 'مضارع.']}
  ],
  words: [['accident', 'حادث'], ['while', 'بينما'], ['ring / rang', 'يرن / رن'], ['boss', 'مدير'], ['arrive', 'يصل'], ['break / broke', 'يكسر / كسر'], ['lights went out', 'انقطعت الكهرباء'], ['leave / left', 'يغادر / غادر']]
});

STEP.L({
  id: 'L10', ph: 2, t: 'المضارع التام', en: 'Present Perfect', sec: 'gr',
  skills: ['pp', 'pp-vs-past'], quizN: 7,
  parts: [
    {h: 'التكوين',
     b: '*have / has* + التصريف الثالث (V3)\n{I have finished.} · {She has eaten.}\nhas مع he/she/it، و have مع البقية.\nالتصريف الثالث للمنتظم = ed: {worked}. وللشاذ يُحفظ: {go → gone}, {see → seen}, {eat → eaten}, {write → written}, {do → done}.',
     ex: [['I have lost my wallet.', 'أضعت محفظتي (وما زالت ضائعة).'], ['He has visited Japan twice.', 'زار اليابان مرتين (في حياته).']],
     simple: 'have/has + الفعل الثالث.\nالفكرة: شيء حدث في الماضي لكن *أثره أو أهميته الآن*.',
     ch: [{k: 'pp', q: 'She ___ her homework already.', o: ['have finished', 'has finished', 'has finish'], a: 1, e: '{She} ← {has} + التصريف الثالث {finished}.', w: ['have لا تأتي مع she.', '', 'نحتاج التصريف الثالث لا الأصل.']}]},
    {h: 'كلماته المفتاحية',
     b: '{already} بالفعل · {just} للتو · {yet} بعد (في النفي والسؤال) · {ever} من قبل · {never} أبدًا\n{for} + مدة · {since} + بداية · {recently} مؤخرًا · {so far} حتى الآن',
     ex: [['Have you ever been to Egypt?', 'هل زرت مصر من قبل؟'], ['I haven\'t finished yet.', 'لم أنتهِ بعد.'], ['We have lived here since 2018.', 'نسكن هنا منذ 2018.']],
     simple: 'إذا شفت: already, just, yet, ever, never, since, for ← غالبًا have/has + V3.',
     ch: [{k: 'pp', q: 'Have you ___ eaten sushi?', o: ['ever', 'yesterday', 'ago'], a: 0, e: '{ever} = من قبل، من كلمات المضارع التام.', w: ['', 'yesterday وقت محدد في الماضي، لا تأتي مع have.', 'ago للماضي البسيط.']}]},
    {h: 'التام أم الماضي البسيط؟',
     b: 'أهم مقارنة في STEP:\nوقت *محدد* في الماضي ({yesterday}, {last year}, {in 2010}, {ago}) ← *ماضٍ بسيط*.\nوقت *غير محدد* أو ممتد حتى الآن ← *مضارع تام*.\n{I saw him yesterday.} ✓ · {I have seen him yesterday.} ✗',
     ex: [['I have read this book.', 'قرأت هذا الكتاب (متى؟ غير مهم).'], ['I read this book last month.', 'قرأته الشهر الماضي (وقت محدد).']],
     simple: 'سؤال واحد: هل ذكر الوقت بالضبط في الماضي؟\nنعم ← ماضٍ بسيط (V2).\nلا، أو يمتد للآن ← have + V3.',
     ch: [{k: 'pp-vs-past', q: 'We ___ to Paris in 2019.', o: ['have gone', 'went', 'have went'], a: 1, e: '{in 2019} وقت محدد ← ماضٍ بسيط {went}.', w: ['لا يأتي التام مع وقت محدد.', '', 'have + went تركيب خاطئ دائمًا.']}]}
  ],
  pool: [
    {k: 'pp', q: 'They ___ in this company for ten years.', o: ['have worked', 'worked', 'are working'], a: 0, e: '{for ten years} مدة ممتدة حتى الآن ← {have worked}.', w: ['', 'الماضي يعني أنهم تركوا العمل، والسياق مستمر.', 'المستمر لا يناسب for + مدة طويلة هنا.']},
    {k: 'pp', q: 'He has ___ his keys.', o: ['lose', 'lost', 'losing'], a: 1, e: 'بعد {has} التصريف الثالث {lost}.', w: ['الأصل لا يأتي بعد has.', '', 'ing تحتاج been.']},
    {k: 'pp', q: 'I have ___ that film three times.', o: ['saw', 'seen', 'see'], a: 1, e: 'التصريف الثالث لـ {see} هو {seen}.', w: ['saw تصريف ثانٍ.', '', 'الأصل.']},
    {k: 'pp', q: 'Has the bus ___ yet?', o: ['arrive', 'arrived', 'arrives'], a: 1, e: '{Has} + V3 {arrived}.', w: ['نحتاج V3.', '', 'لا s بعد has.']},
    {k: 'pp', q: 'She has lived in Jeddah ___ she was a child.', o: ['for', 'since', 'ago'], a: 1, e: '{she was a child} نقطة بداية ← {since}.', w: ['for مع مدة.', '', 'ago للماضي البسيط.']},
    {k: 'pp', q: 'I haven\'t called him ___.', o: ['already', 'yet', 'ever'], a: 1, e: '{yet} في آخر الجملة المنفية.', w: ['already في الإثبات.', '', 'ever في السؤال غالبًا.']},
    {k: 'pp-vs-past', q: 'I ___ my grandmother last weekend.', o: ['have visited', 'visited', 'visit'], a: 1, e: '{last weekend} وقت محدد ← {visited}.', w: ['لا تام مع وقت محدد.', '', 'مضارع.']},
    {k: 'pp-vs-past', q: '___ you ever ___ a camel?', o: ['Did / ride', 'Have / ridden', 'Have / rode'], a: 1, e: '{ever} ← مضارع تام: {Have} + {ridden}.', w: ['ever في الحياة عمومًا ← تام.', '', 'rode تصريف ثانٍ.']},
    {k: 'pp-vs-past', q: 'The match ___ two hours ago.', o: ['has started', 'started', 'starts'], a: 1, e: '{ago} ← ماضٍ بسيط.', w: ['لا يأتي التام مع ago.', '', 'مضارع.']},
    {k: 'pp-vs-past', q: 'Look! I ___ just cut my finger.', o: ['am', 'have', 'was'], a: 1, e: '{just} = للتو، والأثر ظاهر الآن ← مضارع تام {have just cut}.', w: ['am لا تأتي قبل التصريف الثالث هنا.', '', 'was + cut تركيب غير صحيح هنا.']}
  ],
  words: [['already', 'بالفعل'], ['yet', 'بعد (في النفي والسؤال)'], ['ever', 'من قبل'], ['just', 'للتو'], ['recently', 'مؤخرًا'], ['wallet', 'محفظة'], ['lose / lost', 'يفقد / فقد'], ['so far', 'حتى الآن']]
});

STEP.L({
  id: 'L11', ph: 2, t: 'المستقبل', en: 'Future: will / going to', sec: 'gr',
  skills: ['fut'], quizN: 6,
  parts: [
    {h: 'will',
     b: '*will* + فعل بأصله (بدون to وبدون s).\nللقرار اللحظي، التوقع، الوعد:\n{I will help you.} · {It will rain tomorrow.}\nالنفي: {won\'t} = will not.',
     ex: [['I think Saudi Arabia will win.', 'أظن السعودية ستفوز.'], ['I won\'t tell anyone.', 'لن أخبر أحدًا.']],
     simple: 'will + فعل نظيف.\n{He will goes} ✗ · {He will to go} ✗ · {He will go} ✓',
     ch: [{k: 'fut', q: 'She will ___ you tomorrow.', o: ['calls', 'call', 'to call'], a: 1, e: 'بعد {will} الفعل بأصله.', w: ['لا s بعد will.', '', 'لا to بعد will.']}]},
    {h: 'going to',
     b: '*am/is/are going to* + فعل بأصله\nلخطة مسبقة، أو توقع بناءً على دليل نراه:\n{I am going to study medicine.} (خطة)\n{Look at the clouds! It is going to rain.} (دليل)',
     ex: [['We are going to travel next week.', 'سنسافر الأسبوع القادم (مخطط).'], ['Be careful! You are going to fall.', 'انتبه! ستسقط.']],
     simple: 'قررت من قبل ← going to.\nقررت الحين فجأة ← will.\n{The phone is ringing. — I\'ll answer it.}',
     ch: [{k: 'fut', q: 'I have bought the tickets. I ___ visit Abha.', o: ['will', 'am going to', 'going to'], a: 1, e: 'شراء التذاكر يعني خطة مسبقة ← {am going to}.', w: ['will للقرار اللحظي.', '', 'ينقصها am.']}]}
  ],
  pool: [
    {k: 'fut', q: 'It\'s cold. I ___ close the window.', o: ['will', 'am going', 'going to'], a: 0, e: 'قرار لحظي ← {will}.', w: ['', 'ينقصها to.', 'ينقصها am.']},
    {k: 'fut', q: 'They ___ get married next month. They have booked the hall.', o: ['will', 'are going to', 'is going to'], a: 1, e: 'خطة مؤكدة ← {are going to}.', w: ['السياق خطة مسبقة.', '', 'is للمفرد.']},
    {k: 'fut', q: 'Don\'t worry. I ___ forget.', o: ['don\'t', 'won\'t', 'am not'], a: 1, e: 'وعد في المستقبل ← {won\'t}.', w: ['هذا للعادة.', '', 'ينقصها going to.']},
    {k: 'fut', q: 'Choose the correct sentence.', o: ['He will comes later.', 'He will come later.', 'He will to come later.'], a: 1, e: 'will + فعل بأصله.', w: ['لا s.', '', 'لا to.']},
    {k: 'fut', q: 'Look at that car! It ___ crash!', o: ['will', 'is going to', 'goes to'], a: 1, e: 'توقع بدليل أمامنا ← {is going to}.', w: ['will للتوقع العام بدون دليل.', '', 'تركيب خاطئ.']},
    {k: 'fut', q: 'I think the exam ___ easy.', o: ['will be', 'will is', 'is going'], a: 0, e: '{I think} توقع ← {will be}.', w: ['', 'بعد will نستخدم be لا is.', 'ينقصها to be.']},
    {k: 'fut', q: '___ you help me with this bag?', o: ['Will', 'Are', 'Do'], a: 0, e: 'طلب مساعدة ← {Will you...?}', w: ['', 'Are تحتاج going to.', 'Do لا تعبّر عن طلب مستقبلي.']}
  ],
  words: [['tomorrow', 'غدًا'], ['next week', 'الأسبوع القادم'], ['plan', 'خطة'], ['promise', 'وعد'], ['ticket', 'تذكرة'], ['book (v)', 'يحجز'], ['careful', 'حذر'], ['crash', 'يصطدم']]
});

STEP.L({
  id: 'L12', ph: 2, t: 'الأفعال الناقصة', en: 'Modal Verbs', sec: 'gr',
  skills: ['modal'], quizN: 6,
  parts: [
    {h: 'القاعدة الذهبية',
     b: '{can}, {could}, {must}, {should}, {may}, {might}, {will}, {would}\nبعدها فعل *بأصله*، *بدون to* و*بدون s*، ولا تتغير مع الفاعل.\n{He can swim.} وليس {He cans swim} ولا {He can to swim}.',
     ex: [['You should see a doctor.', 'ينبغي أن تراجع طبيبًا. (نصيحة، وليست إلزامًا مثل must)'], ['She can speak three languages.', 'تستطيع التحدث بثلاث لغات.']],
     simple: 'هذه الأفعال «قوية» ما تحتاج مساعدة: لا do، لا s، لا to.\nسؤال: {Can you...?} · نفي: {can\'t}, {shouldn\'t}, {mustn\'t}',
     ch: [{k: 'modal', q: 'You must ___ your seatbelt.', o: ['wear', 'to wear', 'wears'], a: 0, e: 'بعد {must} فعل بأصله.', w: ['', 'لا to بعد must.', 'لا s بعد must.']}]},
    {h: 'المعاني',
     b: '{can} قدرة أو إذن · {could} قدرة في الماضي أو طلب مهذب\n{must} إلزام قوي · {mustn\'t} ممنوع\n{should} نصيحة · {may / might} احتمال\n{have to} إلزام خارجي · {don\'t have to} *غير مطلوب* (ليس ممنوعًا!)',
     ex: [['You mustn\'t smoke here.', 'ممنوع التدخين هنا.'], ['You don\'t have to come.', 'لست مضطرًا للحضور.'], ['It might rain later.', 'ربما تمطر لاحقًا.']],
     simple: 'mustn\'t = ممنوع ✗\ndon\'t have to = براحتك، مو لازم.',
     ch: [{k: 'modal', q: 'Tomorrow is a holiday. You ___ go to work.', o: ['mustn\'t', 'don\'t have to', 'can\'t'], a: 1, e: 'إجازة تعني أن الذهاب غير مطلوب ← {don\'t have to}.', w: ['mustn\'t تعني ممنوع، والذهاب ليس ممنوعًا.', '', 'can\'t تعني لا يستطيع.']}]}
  ],
  pool: [
    {k: 'modal', q: 'You look tired. You ___ go to bed early.', o: ['should', 'must to', 'can to'], a: 0, e: 'نصيحة ← {should}.', w: ['', 'لا to بعد must.', 'لا to بعد can.']},
    {k: 'modal', q: 'When I was five, I ___ read.', o: ['can', 'could', 'may'], a: 1, e: 'قدرة في الماضي ← {could}.', w: ['can للحاضر.', '', 'may للاحتمال.']},
    {k: 'modal', q: 'Students ___ use phones during the exam. It\'s not allowed.', o: ['mustn\'t', 'don\'t have to', 'should'], a: 0, e: '{not allowed} = ممنوع ← {mustn\'t}.', w: ['', 'تعني غير مطلوب، والمقصود ممنوع.', 'عكس المعنى.']},
    {k: 'modal', q: 'She ___ speak Chinese very well.', o: ['can', 'cans', 'can to'], a: 0, e: '{can} لا تتغير مع الفاعل.', w: ['', 'لا s.', 'لا to.']},
    {k: 'modal', q: '___ I open the window? — Sure.', o: ['May', 'Must', 'Should to'], a: 0, e: 'طلب إذن ← {May I...?}', w: ['', 'must إلزام لا إذن.', 'تركيب خاطئ.']},
    {k: 'modal', q: 'He isn\'t answering. He ___ be asleep.', o: ['might', 'doesn\'t', 'has'], a: 0, e: 'احتمال ← {might}.', w: ['', 'لا نستخدم doesn\'t مع be.', 'has لا يناسب be.']},
    {k: 'modal', q: 'Doctors ___ work at night sometimes.', o: ['has to', 'have to', 'must to'], a: 1, e: '{Doctors} جمع ← {have to}.', w: ['has للمفرد.', '', 'لا to بعد must.']},
    {k: 'modal', q: 'Choose the correct sentence.', o: ['Does he can drive?', 'Can he drive?', 'Can he drives?'], a: 1, e: 'السؤال بتقديم {Can}، بدون do وبدون s.', w: ['لا do مع can.', '', 'لا s.']}
  ],
  words: [['should', 'ينبغي'], ['must', 'يجب'], ['allowed', 'مسموح'], ['seatbelt', 'حزام الأمان'], ['advice', 'نصيحة'], ['might', 'ربما'], ['holiday', 'إجازة'], ['asleep', 'نائم']]
});

STEP.L({
  id: 'L13', ph: 2, t: 'المقارنة والتفضيل', en: 'Comparatives & Superlatives', sec: 'gr',
  skills: ['comp'], gen: ['comp'], quizN: 7,
  parts: [
    {h: 'المقارنة بين شيئين',
     b: 'صفة قصيرة (مقطع واحد): نضيف *er* + *than*: {tall → taller than}\nصفة طويلة: *more* + صفة + *than*: {more expensive than}\nصفة تنتهي بـ y: {happy → happier}\nساكن + حرف علة واحد + ساكن: نضاعف الأخير: {big → bigger}',
     ex: [['Riyadh is bigger than Abha.', 'الرياض أكبر من أبها.'], ['This phone is more expensive than that one.', 'هذا الجوال أغلى من ذاك.']],
     simple: 'كلمة قصيرة ← er\nكلمة طويلة ← more\nولا تجمعهم أبدًا: {more taller} ✗',
     ch: [{k: 'comp', q: 'Math is ___ than English for me.', o: ['difficult', 'more difficult', 'difficulter'], a: 1, e: '{difficult} صفة طويلة ← {more difficult than}.', w: ['المقارنة تحتاج more أو er.', '', 'الصفات الطويلة لا تأخذ er.']}]},
    {h: 'التفضيل (الأكثر)',
     b: 'عند المقارنة بين ثلاثة أو أكثر:\nقصيرة: *the* + صفة + *est*: {the tallest}\nطويلة: *the most* + صفة: {the most beautiful}\nشاذة مهمة: {good → better → the best} · {bad → worse → the worst} · {far → farther → the farthest}',
     ex: [['Mount Everest is the highest mountain in the world.', 'إيفرست أعلى جبل في العالم.'], ['This is the best day of my life.', 'هذا أفضل يوم في حياتي.']],
     simple: 'بين اثنين ← er / more + than\nالأعلى بين الكل ← the + est / the most',
     ch: [{k: 'comp', q: 'He is the ___ student in our class.', o: ['better', 'best', 'goodest'], a: 1, e: 'بين كل الفصل + {the} ← {best}.', w: ['better للمقارنة بين اثنين.', '', 'good شاذة.']}]},
    {h: 'as ... as',
     b: 'للمساواة: *as* + صفة بأصلها + *as*: {She is as tall as her brother.}\nالنفي: {not as ... as} = أقل من: {This car is not as fast as that one.}',
     ex: [['My room is as big as yours.', 'غرفتي بحجم غرفتك.']],
     simple: 'as + صفة عادية (بدون er) + as.',
     ch: [{k: 'comp', q: 'Tea is not as ___ as coffee.', o: ['strong', 'stronger', 'strongest'], a: 0, e: 'بين as ... as تبقى الصفة بأصلها.', w: ['', 'لا er بين as و as.', 'لا est بين as و as.']}]}
  ],
  pool: [
    {k: 'comp', q: 'My car is ___ than yours.', o: ['fast', 'faster', 'fastest'], a: 1, e: '{than} مقارنة بين اثنين و{fast} قصيرة ← {faster}.', w: ['ينقصها er.', '', 'est للتفضيل مع the.']},
    {k: 'comp', q: 'This is the ___ movie I have ever seen.', o: ['worse', 'worst', 'baddest'], a: 1, e: '{the} + تفضيل لـ {bad} ← {worst}.', w: ['worse للمقارنة.', '', 'bad شاذة.']},
    {k: 'comp', q: 'Today is ___ than yesterday.', o: ['hotter', 'hoter', 'more hot'], a: 0, e: '{hot}: ساكن + علة + ساكن ← نضاعف t: {hotter}.', w: ['', 'يجب مضاعفة t.', 'hot قصيرة فتأخذ er.']},
    {k: 'comp', q: 'She is the ___ person I know.', o: ['most intelligent', 'more intelligent', 'intelligentest'], a: 0, e: 'صفة طويلة + {the} ← {the most intelligent}.', w: ['', 'more للمقارنة بين اثنين.', 'الطويلة لا تأخذ est.']},
    {k: 'comp', q: 'Is Jeddah ___ than Riyadh?', o: ['more humid', 'most humid', 'humid'], a: 0, e: '{humid} من مقطعين ← {more humid than}.', w: ['', 'most للتفضيل.', 'than تحتاج صيغة المقارنة.']},
    {k: 'comp', q: 'My brother is ___ than me.', o: ['more old', 'older', 'oldest'], a: 1, e: '{old} قصيرة ← {older}.', w: ['القصيرة تأخذ er.', '', 'est للتفضيل.']},
    {k: 'comp', q: 'This exercise is ___ easier than the last one.', o: ['much', 'more', 'most'], a: 0, e: 'لتقوية المقارنة نستخدم {much}: {much easier}.', w: ['', 'easier فيها er أصلًا، لا نضيف more.', 'لا معنى لها هنا.']},
    {k: 'comp', q: 'He runs as ___ as a cheetah.', o: ['fast', 'faster', 'fastest'], a: 0, e: 'بين as ... as الصفة بأصلها.', w: ['', 'لا er هنا.', 'لا est هنا.']}
  ],
  words: [['tall', 'طويل'], ['expensive', 'غالي'], ['difficult', 'صعب'], ['humid', 'رطب'], ['intelligent', 'ذكي'], ['highest', 'الأعلى'], ['worse', 'أسوأ'], ['strong', 'قوي']]
});

STEP.L({
  id: 'L14', ph: 2, t: 'المبني للمجهول', en: 'The Passive Voice', sec: 'gr',
  skills: ['passive'], quizN: 7,
  parts: [
    {h: 'ما هو؟',
     b: 'نستخدمه عندما يكون *المهم هو الشيء* الذي وقع عليه الفعل، لا من فعله.\nالتكوين: *be* (بالزمن المناسب) + *V3*\n{People speak English here.} ← {English is spoken here.}',
     ex: [['The car was washed yesterday.', 'غُسلت السيارة أمس.'], ['This house was built in 1990.', 'بُني هذا البيت في 1990.']],
     simple: 'شيئين لازم: be + الفعل الثالث.\n{The room cleaned} ✗ ← {The room was cleaned} ✓',
     ch: [{k: 'passive', q: 'The letter ___ by Ahmed.', o: ['wrote', 'was written', 'was wrote'], a: 1, e: 'الرسالة لا تكتب نفسها ← مبني للمجهول: {was} + {written}.', w: ['هذا يجعل الرسالة هي الكاتبة.', '', 'نحتاج V3 written لا V2.']}]},
    {h: 'في كل زمن',
     b: 'المضارع: {am/is/are + V3} ← {Cars are made in Japan.}\nالماضي: {was/were + V3} ← {The bridge was opened in 2010.}\nالتام: {has/have been + V3} ← {The work has been done.}\nالمستقبل/الناقصة: {will be / can be / must be + V3} ← {It will be finished tomorrow.}\nوالفاعل الحقيقي بعد {by}.',
     ex: [['The results will be announced next week.', 'ستُعلن النتائج الأسبوع القادم.'], ['The thief has been caught.', 'تم القبض على اللص.']],
     simple: 'خذ زمن الجملة وضعه على be، ثم V3 دائمًا.',
     ch: [{k: 'passive', q: 'The new hospital ___ next year.', o: ['will build', 'will be built', 'is built'], a: 1, e: '{next year} مستقبل + مجهول ← {will be built}.', w: ['المستشفى لا يبني.', '', 'هذا مضارع.']}]}
  ],
  pool: [
    {k: 'passive', q: 'Arabic ___ in many countries.', o: ['speaks', 'is spoken', 'is speak'], a: 1, e: 'اللغة تُتحدث ← {is spoken}.', w: ['اللغة لا تتكلم.', '', 'نحتاج V3.']},
    {k: 'passive', q: 'The windows ___ every week.', o: ['are cleaned', 'is cleaned', 'clean'], a: 0, e: '{windows} جمع ← {are cleaned}.', w: ['', 'is للمفرد.', 'النوافذ لا تنظف نفسها.']},
    {k: 'passive', q: 'My phone ___ last night.', o: ['stole', 'was stolen', 'was stole'], a: 1, e: 'ماضٍ مجهول ← {was stolen}.', w: ['الجوال لا يسرق.', '', 'V3 هو stolen.']},
    {k: 'passive', q: 'The documents have ___ signed.', o: ['be', 'been', 'being'], a: 1, e: 'التام المجهول ← {have been} + V3.', w: ['بعد have نحتاج been.', '', 'being لا تأتي بعد have.']},
    {k: 'passive', q: 'This bridge ___ by a famous engineer.', o: ['designed', 'was designed', 'has design'], a: 1, e: 'الجسر صُمم ← {was designed}.', w: ['الجسر لا يصمم.', '', 'تركيب خاطئ.']},
    {k: 'passive', q: 'The homework must ___ before Sunday.', o: ['finish', 'be finished', 'finished'], a: 1, e: 'بعد modal: {be} + V3.', w: ['الواجب لا ينهي نفسه.', '', 'ينقصها be.']},
    {k: 'passive', q: 'Choose the passive form of: "They built the mosque in 1950."', o: ['The mosque built in 1950.', 'The mosque was built in 1950.', 'The mosque is built in 1950.'], a: 1, e: 'الماضي ← {was built}.', w: ['ينقصها was.', '', 'الزمن تغيّر إلى مضارع.']},
    {k: 'passive', q: 'Millions of dates ___ from Saudi Arabia every year.', o: ['export', 'are exported', 'exported'], a: 1, e: 'التمور تُصدَّر ← {are exported}.', w: ['التمور لا تصدّر.', '', 'ينقصها are.']}
  ],
  words: [['build / built', 'يبني / بُني'], ['steal / stolen', 'يسرق / مسروق'], ['announce', 'يعلن'], ['sign', 'يوقّع'], ['design', 'يصمم'], ['export', 'يصدّر'], ['thief', 'لص'], ['bridge', 'جسر']]
});

STEP.L({
  id: 'L15', ph: 2, t: 'الجمل الشرطية', en: 'Conditionals', sec: 'gr',
  skills: ['cond'], quizN: 7,
  parts: [
    {h: 'الحقيقة والاحتمال',
     b: '*Zero*: حقيقة دائمة ← {If + مضارع, مضارع}: {If you heat ice, it melts.}\n*First*: احتمال حقيقي في المستقبل ← {If + مضارع, will + فعل}: {If it rains, I will stay home.}\nأهم قاعدة: *لا will بعد if*.',
     ex: [['If you study hard, you will pass.', 'إذا ذاكرت بجد، ستنجح.'], ['If I am late, call me.', 'إذا تأخرت، اتصل بي.']],
     simple: 'جملة if = مضارع عادي.\nالجملة الثانية = will.\n{If it will rain} ✗',
     ch: [{k: 'cond', q: 'If she ___ early, she will catch the bus.', o: ['will leave', 'leaves', 'left'], a: 1, e: 'شرط أول: بعد {if} مضارع بسيط ← {leaves}.', w: ['لا will بعد if.', '', 'الماضي للشرط الثاني.']}]},
    {h: 'الخيال',
     b: '*Second*: شيء غير حقيقي الآن ← {If + ماضٍ, would + فعل}: {If I had money, I would buy a house.}\nمع be نستخدم {were} للجميع: {If I were you, I would study.}\n*Third*: ندم على الماضي ← {If + had V3, would have V3}: {If I had studied, I would have passed.}',
     ex: [['If I were rich, I would travel the world.', 'لو كنت غنيًا، لسافرت حول العالم.'], ['If he had left earlier, he would have arrived on time.', 'لو غادر أبكر، لوصل في الوقت.']],
     simple: 'لو (خيال الآن) ← ماضٍ + would\nلو (ندم على اللي فات) ← had V3 + would have V3',
     ch: [{k: 'cond', q: 'If I ___ a bird, I would fly.', o: ['am', 'were', 'will be'], a: 1, e: 'خيال (لست طائرًا) ← {were}.', w: ['am للواقع.', '', 'لا will بعد if.']}]}
  ],
  pool: [
    {k: 'cond', q: 'If you mix red and blue, you ___ purple.', o: ['get', 'will got', 'would get'], a: 0, e: 'حقيقة دائمة ← zero conditional.', w: ['', 'تركيب خاطئ.', 'would للخيال.']},
    {k: 'cond', q: 'If it ___ tomorrow, we will cancel the trip.', o: ['rains', 'will rain', 'rained'], a: 0, e: 'بعد {if} مضارع في الشرط الأول.', w: ['', 'لا will بعد if.', 'الماضي للخيال.']},
    {k: 'cond', q: 'If I had more time, I ___ learn French.', o: ['will', 'would', 'am'], a: 1, e: '{had} في جملة if = خيال ← {would}.', w: ['will للشرط الأول.', '', 'لا يناسب.']},
    {k: 'cond', q: 'If I ___ you, I would accept the offer.', o: ['was being', 'were', 'am'], a: 1, e: 'نصيحة خيالية ← {If I were you}.', w: ['تركيب خاطئ.', '', 'خيال لا واقع.']},
    {k: 'cond', q: 'If they had invited me, I ___ to the party.', o: ['would go', 'would have gone', 'will go'], a: 1, e: '{had invited} ← شرط ثالث: {would have gone}.', w: ['هذا للشرط الثاني.', '', 'للشرط الأول.']},
    {k: 'cond', q: 'She would buy a car if she ___ enough money.', o: ['has', 'had', 'will have'], a: 1, e: '{would} في الجملة الرئيسية ← if + ماضٍ.', w: ['has للشرط الأول.', '', 'لا will بعد if.']},
    {k: 'cond', q: '___ you don\'t hurry, you will miss the flight.', o: ['Unless', 'If', 'Although'], a: 1, e: '{If you don\'t} = إذا لم. ({Unless} معناها إذا لم بدون don\'t).', w: ['Unless + don\'t = نفي مزدوج.', '', 'Although = رغم.']},
    {k: 'cond', q: 'You will fail ___ you study.', o: ['if', 'unless', 'when'], a: 1, e: '{unless} = إلا إذا / إذا لم.', w: ['المعنى يصبح ستفشل إذا ذاكرت!', '', 'المعنى غير منطقي.']}
  ],
  words: [['melt', 'يذوب'], ['heat', 'يسخّن'], ['cancel', 'يلغي'], ['offer', 'عرض'], ['accept', 'يقبل'], ['unless', 'إلا إذا'], ['miss', 'يفوّت'], ['rich', 'غني']]
});

STEP.L({
  id: 'L16', ph: 2, t: 'أدوات الربط', en: 'Conjunctions & Linkers', sec: 'gr',
  skills: ['conj'], quizN: 7,
  parts: [
    {h: 'الإضافة والسبب والنتيجة',
     b: 'إضافة: {and}, {also}, {moreover}, {in addition}\nسبب: {because} + جملة · {because of} + اسم · {since}, {as}\nنتيجة: {so}, {therefore}, {as a result}',
     ex: [['I stayed home because it was raining.', 'بقيت في البيت لأنها كانت تمطر.'], ['The flight was cancelled because of the storm.', 'أُلغيت الرحلة بسبب العاصفة.'], ['He was tired, so he slept early.', 'كان متعبًا، لذلك نام مبكرًا.']],
     simple: 'because + فاعل وفعل.\nbecause of + اسم فقط.\nso = النتيجة بعدها.',
     ch: [{k: 'conj', q: 'The match was delayed ___ the heavy rain.', o: ['because', 'because of', 'so'], a: 1, e: 'بعدها اسم {the heavy rain} بدون فعل ← {because of}.', w: ['because يحتاج جملة بفعل.', '', 'so للنتيجة.']}]},
    {h: 'التضاد',
     b: 'التضاد (عكس المتوقع) أكثر شيء يُسأل عنه في STEP:\n{but} لكن · {although / though / even though} + جملة = رغم أن\n{despite / in spite of} + اسم أو ing = رغم\n{however} ومع ذلك (في بداية جملة جديدة بعدها فاصلة)\n{while / whereas} بينما (مقارنة)',
     ex: [['Although it was cold, we went out.', 'رغم أن الجو كان باردًا، خرجنا.'], ['Despite the cold, we went out.', 'رغم البرد، خرجنا.'], ['The test was hard. However, I passed.', 'الاختبار كان صعبًا. ومع ذلك نجحت.']],
     simple: 'نفس معنى «رغم»:\nalthough + جملة كاملة (it was cold)\ndespite + اسم (the cold)',
     ch: [{k: 'conj', q: '___ he was ill, he went to work.', o: ['Despite', 'Although', 'Because'], a: 1, e: 'بعدها جملة {he was ill} ومعنى تضاد ← {Although}.', w: ['despite تحتاج اسمًا لا جملة.', '', 'المعنى ليس سببًا.']}]}
  ],
  pool: [
    {k: 'conj', q: 'She studied hard; ___, she got full marks.', o: ['however', 'therefore', 'although'], a: 1, e: 'الدرجة الكاملة نتيجة للمذاكرة ← {therefore}.', w: ['however للتضاد.', '', 'although للتضاد ولا تأتي بعد ;'], },
    {k: 'conj', q: '___ the traffic, we arrived on time.', o: ['Although', 'Despite', 'Because'], a: 1, e: 'بعدها اسم {the traffic} ومعنى تضاد ← {Despite}.', w: ['although تحتاج جملة.', '', 'الزحمة ليست سببًا للوصول في الوقت.']},
    {k: 'conj', q: 'I like tea, ___ my wife prefers coffee.', o: ['so', 'whereas', 'because'], a: 1, e: 'مقارنة بين شخصين ← {whereas}.', w: ['ليست نتيجة.', '', 'ليست سببًا.']},
    {k: 'conj', q: 'He was hungry, ___ he made a sandwich.', o: ['so', 'but', 'although'], a: 0, e: 'السندويتش نتيجة الجوع ← {so}.', w: ['', 'but للتضاد.', 'للتضاد.']},
    {k: 'conj', q: 'The car is old. ___, it works perfectly.', o: ['Therefore', 'However', 'Because'], a: 1, e: 'عكس المتوقع ← {However}.', w: ['ليست نتيجة.', '', 'لا تأتي هكذا في بداية جملة مع فاصلة.']},
    {k: 'conj', q: 'In spite of ___ tired, she finished the report.', o: ['she was', 'being', 'be'], a: 1, e: 'بعد {in spite of} اسم أو ing ← {being}.', w: ['لا جملة بعد in spite of.', '', 'لا مصدر مجرد.']},
    {k: 'conj', q: 'You can have tea ___ coffee.', o: ['or', 'but', 'so'], a: 0, e: 'اختيار ← {or}.', w: ['', 'لا تضاد.', 'لا نتيجة.']},
    {k: 'conj', q: 'He speaks English. ___, he speaks French.', o: ['However', 'In addition', 'Despite'], a: 1, e: 'إضافة معلومة ← {In addition}.', w: ['لا تضاد.', '', 'تحتاج اسمًا بعدها.']}
  ],
  words: [['although', 'رغم أن'], ['despite', 'رغم'], ['however', 'ومع ذلك'], ['therefore', 'لذلك'], ['whereas', 'بينما'], ['moreover', 'علاوة على ذلك'], ['delay', 'يؤخر'], ['prefer', 'يفضّل']]
});

STEP.L({
  id: 'L17', ph: 2, t: 'الضمائر الموصولة', en: 'Relative Clauses', sec: 'gr',
  skills: ['rel'], quizN: 6,
  parts: [
    {h: 'who / which / that',
     b: '*who* للإنسان: {The man who lives next door is a pilot.}\n*which* للأشياء والحيوانات: {The book which I bought is great.}\n*that* للاثنين (في الجمل غير المفصولة بفواصل).',
     ex: [['The girl who won the prize is my cousin.', 'البنت التي فازت بالجائزة ابنة عمي.'], ['I lost the watch that my father gave me.', 'أضعت الساعة التي أهداني إياها أبي.']],
     simple: 'إنسان ← who\nشيء ← which\nمو متأكد ← that (تمشي مع الاثنين)',
     ch: [{k: 'rel', q: 'The car ___ he bought is very fast.', o: ['who', 'which', 'whose'], a: 1, e: 'السيارة شيء ← {which}.', w: ['who للإنسان.', '', 'whose للملكية.']}]},
    {h: 'whose / where / when',
     b: '*whose* للملكية (الذي ... له): {The boy whose bike was stolen is crying.}\n*where* للمكان: {This is the house where I was born.}\n*when* للزمن: {I remember the day when we met.}',
     ex: [['That\'s the teacher whose class I enjoy.', 'هذا المعلم الذي أستمتع بحصته.'], ['Riyadh is the city where I grew up.', 'الرياض المدينة التي كبرت فيها.']],
     simple: 'بعد الفراغ اسم يملكه الشخص ← whose\nمكان ← where · زمن ← when',
     ch: [{k: 'rel', q: 'The hotel ___ we stayed was clean.', o: ['which', 'where', 'who'], a: 1, e: 'مكان، وبعد الفراغ جملة كاملة {we stayed} ← {where}.', w: ['which تحتاج حرف جر: which we stayed in.', '', 'who للإنسان.']}]}
  ],
  pool: [
    {k: 'rel', q: 'The doctor ___ treated me was very kind.', o: ['which', 'who', 'where'], a: 1, e: 'إنسان ← {who}.', w: ['which للأشياء.', '', 'where للمكان.']},
    {k: 'rel', q: 'I have a friend ___ father is a pilot.', o: ['who', 'whose', 'which'], a: 1, e: 'أبوه (ملكية) ← {whose}.', w: ['who لا تدل على الملكية.', '', 'للأشياء.']},
    {k: 'rel', q: 'This is the restaurant ___ we had dinner.', o: ['where', 'which', 'when'], a: 0, e: 'مكان + جملة كاملة ← {where}.', w: ['', 'which تحتاج at في الآخر.', 'when للزمن.']},
    {k: 'rel', q: 'The phone ___ I bought last week is broken.', o: ['who', 'that', 'whose'], a: 1, e: 'شيء ← {that} أو {which}.', w: ['للإنسان.', '', 'للملكية.']},
    {k: 'rel', q: '2020 was the year ___ everything changed.', o: ['where', 'when', 'which'], a: 1, e: 'زمن ← {when}.', w: ['للمكان.', '', 'تحتاج in.']},
    {k: 'rel', q: 'Students ___ study regularly get better results.', o: ['which', 'who', 'whose'], a: 1, e: 'الطلاب بشر ← {who}.', w: ['للأشياء.', '', 'للملكية وتحتاج اسمًا بعدها.']},
    {k: 'rel', q: 'The cat ___ is sleeping on the sofa is ours.', o: ['which', 'who', 'where'], a: 0, e: 'حيوان ← {which}.', w: ['', 'who للإنسان.', 'للمكان.']}
  ],
  words: [['pilot', 'طيار'], ['prize', 'جائزة'], ['treat', 'يعالج'], ['kind', 'لطيف'], ['grow up', 'يكبر'], ['regularly', 'بانتظام'], ['result', 'نتيجة'], ['remember', 'يتذكر']]
});

STEP.L({
  id: 'L18', ph: 2, t: 'المصدر وصيغة ing', en: 'Gerunds & Infinitives', sec: 'gr',
  skills: ['ger-inf'], quizN: 6,
  parts: [
    {h: 'أفعال يتبعها ing',
     b: '{enjoy}, {finish}, {avoid}, {mind}, {suggest}, {keep}, {stop}, {practice}, {consider}\n{I enjoy reading.} · {He finished writing the report.}\nوبعد *حروف الجر* دائمًا ing: {I\'m interested in learning.} · {Thank you for helping.} · {look forward to meeting}',
     ex: [['Would you mind closing the door?', 'هل تمانع إغلاق الباب؟'], ['She is good at drawing.', 'هي ماهرة في الرسم.']],
     simple: 'بعد حرف جر (in, at, for, of, about) ← ing دائمًا.\nواحفظ: enjoy, finish, avoid, mind + ing.',
     ch: [{k: 'ger-inf', q: 'I enjoy ___ to music.', o: ['listen', 'to listen', 'listening'], a: 2, e: '{enjoy} يتبعه ing.', w: ['الأصل لا يأتي بعد enjoy.', 'enjoy لا يأخذ to.', '']}]},
    {h: 'أفعال يتبعها to',
     b: '{want}, {need}, {decide}, {plan}, {hope}, {agree}, {refuse}, {promise}, {learn}, {would like}\n{I want to travel.} · {She decided to study abroad.}\nوبعد الصفات: {It is easy to learn.} · {I\'m happy to help.}',
     ex: [['He refused to answer.', 'رفض أن يجيب.'], ['We hope to see you soon.', 'نأمل أن نراك قريبًا.']],
     simple: 'أفعال الرغبة والقرار والمستقبل (أبي، قررت، أخطط، أتمنى) ← to.',
     ch: [{k: 'ger-inf', q: 'They decided ___ a new house.', o: ['buying', 'to buy', 'buy'], a: 1, e: '{decide} يتبعه {to} + فعل.', w: ['decide لا يأخذ ing.', '', 'ينقصها to.']}]}
  ],
  pool: [
    {k: 'ger-inf', q: 'Please avoid ___ during the lecture.', o: ['to talk', 'talking', 'talk'], a: 1, e: '{avoid} + ing.', w: ['avoid لا يأخذ to.', '', 'ينقصها ing.']},
    {k: 'ger-inf', q: 'I would like ___ a coffee, please.', o: ['having', 'to have', 'have'], a: 1, e: '{would like} + to.', w: ['would like لا يأخذ ing.', '', 'ينقصها to.']},
    {k: 'ger-inf', q: 'She is interested ___ photography.', o: ['to learn', 'in learning', 'learn'], a: 1, e: '{interested in} + ing.', w: ['الصفة interested تأخذ in.', '', 'ينقصها in و ing.']},
    {k: 'ger-inf', q: 'He promised ___ late again.', o: ['not to be', 'not being', 'to not being'], a: 0, e: '{promise} + to، والنفي {not to}.', w: ['', 'promise لا يأخذ ing.', 'تركيب خاطئ.']},
    {k: 'ger-inf', q: '___ is good for your health.', o: ['Swim', 'Swimming', 'Swims'], a: 1, e: 'الفاعل فعل ← نستخدم ing كاسم.', w: ['الفعل المجرد لا يكون فاعلًا.', '', 'غير صحيح.']},
    {k: 'ger-inf', q: 'I look forward to ___ from you.', o: ['hear', 'hearing', 'heard'], a: 1, e: 'هنا {to} حرف جر ← ing.', w: ['to هنا ليست أداة مصدر.', '', 'لا تصريف ثالث.']},
    {k: 'ger-inf', q: 'We need ___ more water.', o: ['buying', 'to buy', 'bought'], a: 1, e: '{need} + to.', w: ['need + to عند الفاعل الإنسان.', '', 'تصريف خاطئ.']}
  ],
  words: [['enjoy', 'يستمتع'], ['avoid', 'يتجنب'], ['decide', 'يقرر'], ['refuse', 'يرفض'], ['suggest', 'يقترح'], ['abroad', 'في الخارج'], ['lecture', 'محاضرة'], ['look forward to', 'يتطلع إلى']]
});

STEP.L({
  id: 'L19', ph: 2, t: 'الماضي التام ومطابقة الفاعل', en: 'Past Perfect & Agreement', sec: 'gr',
  skills: ['pastp', 'sva'], quizN: 7,
  parts: [
    {h: 'الماضي التام',
     b: '*had* + V3 لحدث وقع *قبل* حدث آخر في الماضي.\n{When I arrived, the film had started.} (بدأ الفيلم أولًا، ثم وصلت).\nكلمات مساعدة: {before}, {after}, {already}, {by the time}.',
     ex: [['She had left before I called.', 'كانت قد غادرت قبل أن أتصل.'], ['By the time we got there, the shop had closed.', 'حين وصلنا، كان المحل قد أغلق.']],
     simple: 'حدثين في الماضي: الأقدم ← had + V3، والأحدث ← ماضٍ بسيط.',
     ch: [{k: 'pastp', q: 'When we reached the station, the train ___.', o: ['left', 'had left', 'has left'], a: 1, e: 'القطار غادر قبل وصولنا ← {had left}.', w: ['يوحي أنه غادر بعد وصولنا.', '', 'has للمضارع التام.']}]},
    {h: 'مطابقة الفاعل والفعل',
     b: 'الفعل يطابق *الفاعل الحقيقي* حتى لو بينهما كلمات:\n{The list of names is long.} (الفاعل list مفرد، لا names)\n{Each / Every / Everyone / Nobody} ← مفرد: {Everyone is here.}\n{Neither ... nor} و {Either ... or} ← الفعل يطابق الأقرب.\nمن أشهر أنماط اكتشاف الخطأ في STEP.',
     ex: [['The students in this class are clever.', 'الطلاب في هذا الفصل أذكياء.'], ['One of my friends lives in Taif.', 'أحد أصدقائي يسكن في الطائف.']],
     simple: 'احذف كل الكلام بين الفاعل والفعل، وشوف هل الفاعل مفرد أو جمع.\n{The box (of apples) is heavy.}',
     ch: [{k: 'sva', q: 'The color of these shoes ___ nice.', o: ['are', 'is', 'were'], a: 1, e: 'الفاعل {The color} مفرد، و{of these shoes} وصف ← {is}.', w: ['لا تنخدع بـ shoes.', '', 'جمع وماضٍ.']}]}
  ],
  pool: [
    {k: 'pastp', q: 'I couldn\'t enter because I ___ my key.', o: ['had lost', 'have lost', 'lose'], a: 0, e: 'ضياع المفتاح قبل محاولة الدخول ← {had lost}.', w: ['', 'الجملة في الماضي.', 'مضارع.']},
    {k: 'pastp', q: 'After she ___ dinner, she watched TV.', o: ['has eaten', 'had eaten', 'eats'], a: 1, e: 'الأكل أولًا ثم التلفاز ← {had eaten}.', w: ['السياق ماضٍ.', '', 'مضارع.']},
    {k: 'pastp', q: 'He told me he ___ the movie before.', o: ['had seen', 'has saw', 'sees'], a: 0, e: 'حدث قبل الإخبار ← {had seen}.', w: ['', 'تركيب خاطئ.', 'مضارع.']},
    {k: 'sva', q: 'Everyone in my family ___ coffee.', o: ['like', 'likes', 'are liking'], a: 1, e: '{Everyone} مفرد ← {likes}.', w: ['everyone يعامل كمفرد.', '', 'تركيب خاطئ.']},
    {k: 'sva', q: 'One of the students ___ absent today.', o: ['are', 'is', 'were'], a: 1, e: 'الفاعل {One} مفرد ← {is}.', w: ['الفاعل one لا students.', '', 'جمع.']},
    {k: 'sva', q: 'The boxes on the table ___ heavy.', o: ['is', 'are', 'was'], a: 1, e: 'الفاعل {The boxes} جمع ← {are}.', w: ['لا تنخدع بـ table.', '', 'مفرد.']},
    {k: 'sva', q: 'Neither the teacher nor the students ___ ready.', o: ['was', 'were', 'is'], a: 1, e: 'مع {neither ... nor} نطابق الأقرب {students} ← {were}.', w: ['الأقرب جمع.', '', 'مفرد.']},
    {k: 'sva', q: 'Mathematics ___ my favourite subject.', o: ['are', 'is', 'were'], a: 1, e: 'أسماء العلوم المنتهية بـ s تعامل كمفرد ← {is}.', w: ['Mathematics مفرد.', '', 'جمع.']}
  ],
  words: [['reach', 'يصل إلى'], ['by the time', 'بحلول الوقت الذي'], ['absent', 'غائب'], ['heavy', 'ثقيل'], ['neither ... nor', 'لا ... ولا'], ['subject', 'مادة'], ['enter', 'يدخل'], ['clever', 'ذكي']]
});
