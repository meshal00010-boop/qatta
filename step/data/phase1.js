/* Phase 1: foundation. Markup in text: {english} renders LTR, *x* highlights. */

STEP.L({
  id: 'L01', ph: 1, t: 'المضارع البسيط', en: 'Present Simple', sec: 'gr',
  skills: ['ps-s', 'ps-use'], gen: ['ps3'], quizN: 6,
  parts: [
    {h: 'متى نستخدمه؟',
     b: 'المضارع البسيط يعبّر عن *شيء يتكرر* أو *حقيقة ثابتة*.\nعادة يومية، روتين، أو معلومة صحيحة دائمًا.\nكلمات تدلك عليه: {every day} كل يوم، {always} دائمًا، {usually} عادةً، {often} غالبًا، {never} أبدًا.',
     ex: [['I drink coffee every morning.', 'أشرب القهوة كل صباح.'], ['The sun rises in the east.', 'الشمس تشرق من الشرق.'], ['We usually eat at home.', 'عادةً نأكل في البيت.']],
     simple: 'فكّر فيها كذا: إذا تقدر تقول «كل يوم» أو «دائمًا» قبل الجملة، فهي مضارع بسيط.\n{I play football.} = ألعب كرة (عادتي).\nالفعل يجي بشكله الأصلي بدون أي إضافة.',
     ch: [{k: 'ps-use', q: 'Which sentence describes a daily habit?', o: ['I go to work at 7 every day.', 'I am going to work now.', 'I went to work yesterday.'], a: 0, e: '{every day} تدل على عادة متكررة، والفعل {go} بالمضارع البسيط.', w: ['', '{now} تعني الآن، وهذا مضارع مستمر.', '{yesterday} أمس، وهذا ماضٍ.']}]},
    {h: 'سر حرف s',
     b: 'مع *He / She / It* (أو اسم مفرد مثل {Ali}, {my mother}) نضيف *s* للفعل.\nمع *I / You / We / They* الفعل يبقى بدون إضافة.\n{I work} لكن {He works}.\n{They play} لكن {She plays}.',
     ex: [['She works in a bank.', 'هي تعمل في بنك.'], ['My brother plays tennis.', 'أخي يلعب التنس.'], ['They live in Riyadh.', 'هم يسكنون في الرياض.']],
     simple: 'تخيّل أن الفاعل المفرد الغائب (هو، هي، الشيء) «ياخذ» حرف s ويعلّقه على الفعل.\nواحد غائب = s على الفعل.\n{Ali eats} · {The cat sleeps} · {It rains}.\nأنا وأنت ونحن وهم: لا s.',
     ch: [{k: 'ps-s', q: 'My sister ___ English every day.', o: ['study', 'studies', 'studying', 'studied'], a: 1, e: '{My sister} = هي (مفرد غائب)، فنضيف s. والفعل ينتهي بحرف ساكن + y فتصير {studies}.', w: ['بدون s، وهذا يناسب I / you / we / they فقط.', '', '{studying} تحتاج am/is/are قبلها.', '{every day} عادة، وليست ماضيًا.']},
          {k: 'ps-s', q: 'We ___ in a small house.', o: ['live', 'lives', 'living'], a: 0, e: '{We} جمع، والفعل معه بدون s.', w: ['', 's للمفرد الغائب فقط، و{We} ليست كذلك.', 'تحتاج {are} قبلها.']}]},
    {h: 'كيف نكتب s؟',
     b: 'أغلب الأفعال: نضيف *s* ← {play → plays}.\nإذا انتهى الفعل بـ *s, sh, ch, x, o* نضيف *es* ← {watch → watches}, {go → goes}, {do → does}.\nإذا انتهى بحرف ساكن + *y* نحذف y ونضيف *ies* ← {study → studies}.\nفعل شاذ واحد مهم: {have → has}.',
     ex: [['He watches TV at night.', 'هو يشاهد التلفاز بالليل.'], ['She goes to school by bus.', 'هي تذهب للمدرسة بالباص.'], ['The baby cries a lot.', 'الطفل يبكي كثيرًا.'], ['My father has a new car.', 'أبي لديه سيارة جديدة.']],
     simple: 'ثلاث قواعد بس:\n1) العادي: s ← {reads}\n2) صوته ثقيل في الآخر (ش، تش، س، كس، أو): es ← {washes}, {fixes}\n3) ساكن + y: ies ← {flies}\nوانتبه: {play} آخرها حرف علة + y فتصير {plays} عادي.',
     ch: [{k: 'ps-s', q: 'He ___ his car every Friday.', o: ['washs', 'washes', 'washies', 'wash'], a: 1, e: '{wash} تنتهي بـ sh، فنضيف es: {washes}.', w: ['مع sh لازم es وليس s.', '', 'ies فقط مع ساكن + y.', 'نسيت s مع {He}.']}]}
  ],
  pool: [
    {k: 'ps-s', q: 'Sara ___ her homework after dinner.', o: ['do', 'does', 'doing', 'dos'], a: 1, e: '{Sara} مفردة غائبة، و{do} تنتهي بـ o فتصير {does}.', w: ['بدون es مع فاعل مفرد غائب.', '', 'تحتاج is قبلها.', 'مع o نضيف es وليس s.']},
    {k: 'ps-s', q: 'The children ___ in the park on weekends.', o: ['plays', 'play', 'playing'], a: 1, e: '{The children} جمع (أطفال)، فالفعل بدون s.', w: ['s للمفرد، و{children} جمع {child}.', '', 'تحتاج are.']},
    {k: 'ps-s', q: 'It ___ a lot in winter here.', o: ['rain', 'rains', 'raining', 'rainies'], a: 1, e: '{It} مفرد غائب، فنضيف s.', w: ['ينقصها s.', '', 'تحتاج is.', 'لا يوجد ies هنا: {rain} لا تنتهي بـ y.']},
    {k: 'ps-s', q: 'My parents ___ tea with milk.', o: ['like', 'likes', 'liking'], a: 0, e: '{My parents} = they (جمع)، فلا نضيف s.', w: ['', 'الفاعل جمع.', 'تحتاج are.']},
    {k: 'ps-s', q: 'Ahmed ___ two brothers.', o: ['have', 'has', 'haves'], a: 1, e: '{have} مع المفرد الغائب تصير {has}.', w: ['مع He/She/اسم مفرد تصير has.', '', 'لا توجد كلمة haves.']},
    {k: 'ps-s', q: 'The shop ___ at 9 a.m.', o: ['open', 'opens', 'opening', 'opend'], a: 1, e: '{The shop} = it، فنضيف s.', w: ['ينقصها s.', '', 'تحتاج is.', 'كلمة غير صحيحة.']},
    {k: 'ps-s', q: 'Choose the correct sentence.', o: ['She teach math.', 'She teachs math.', 'She teaches math.', 'She teaching math.'], a: 2, e: '{teach} تنتهي بـ ch، فنضيف es: {teaches}.', w: ['نسيت s.', 'مع ch نضيف es.', '', 'ينقصها is.']},
    {k: 'ps-s', q: 'A bird ___ in the sky.', o: ['flys', 'flies', 'fly'], a: 1, e: '{fly}: حرف ساكن (l) + y، فنحذف y ونضيف ies.', w: ['مع ساكن + y نكتب ies.', '', 'نسيت s مع المفرد.']},
    {k: 'ps-use', q: 'Water ___ at 100 degrees.', o: ['boils', 'is boiling', 'boiled'], a: 0, e: 'هذه حقيقة علمية ثابتة، والحقائق تكون بالمضارع البسيط.', w: ['', 'المستمر لشيء يحدث الآن فقط.', 'الحقيقة صحيحة دائمًا وليست ماضيًا.']},
    {k: 'ps-use', q: 'I usually ___ up at 6 o\'clock.', o: ['get', 'gets', 'got'], a: 0, e: '{usually} تدل على عادة، و{I} بدون s.', w: ['', 'مع I لا نضيف s.', 'الجملة عن عادة وليست ماضيًا.']},
    {k: 'ps-use', q: 'He never ___ fast food.', o: ['eat', 'eats', 'eating'], a: 1, e: '{never} من كلمات العادة، و{He} يحتاج s.', w: ['نسيت s مع He.', '', 'تحتاج is.']},
    {t: 'order', k: 'ps-s', q: 'رتّب الجملة: أخي يشرب الحليب كل يوم.', words: ['My', 'brother', 'drinks', 'milk', 'every', 'day'], e: 'الفاعل ثم الفعل (مع s) ثم المفعول ثم الزمن.'},
    {t: 'order', k: 'ps-use', q: 'رتّب الجملة: نحن نزور جدتنا كل جمعة.', words: ['We', 'visit', 'our', 'grandmother', 'every', 'Friday'], e: 'في الإنجليزية: الفاعل ← الفعل ← المفعول ← الزمن.'}
  ],
  words: [['every day', 'كل يوم'], ['usually', 'عادةً'], ['always', 'دائمًا'], ['never', 'أبدًا'], ['often', 'غالبًا'], ['work', 'يعمل'], ['live', 'يسكن'], ['study', 'يدرس']]
});

STEP.L({
  id: 'L02', ph: 1, t: 'النفي والماضي البسيط', en: 'Negation & Past Simple', sec: 'gr',
  skills: ['neg', 'past', 'past-irr'], gen: ['psneg', 'past'], quizN: 6,
  parts: [
    {h: 'النفي في المضارع',
     b: 'ننفي بـ *don\'t* أو *doesn\'t* قبل الفعل.\n{don\'t} مع I / You / We / They.\n{doesn\'t} مع He / She / It.\nالأهم: بعد {doesn\'t} يرجع الفعل *بدون s*، لأن s انتقلت إلى does.',
     ex: [['I don\'t like coffee.', 'أنا لا أحب القهوة.'], ['She doesn\'t work on Fridays.', 'هي لا تعمل أيام الجمعة.'], ['They don\'t speak French.', 'هم لا يتكلمون الفرنسية.']],
     simple: 'شوف كيف s «تنتقل»:\n{He plays.} ← {He does not play.}\ns راحت إلى does، فالفعل صار نظيف بدون s.\nلا تكتب أبدًا {doesn\'t plays}.',
     ch: [{k: 'neg', q: 'He ___ meat.', o: ['don\'t eat', 'doesn\'t eat', 'doesn\'t eats'], a: 1, e: 'مع {He} نستخدم {doesn\'t} والفعل بعدها بدون s.', w: ['{don\'t} لا تأتي مع He.', '', 'بعد doesn\'t يرجع الفعل لأصله بدون s.']}]},
    {h: 'الماضي البسيط',
     b: 'نستخدمه لحدث *انتهى في الماضي*: {yesterday} أمس، {last week} الأسبوع الماضي، {ago} قبل، {in 2020}.\nالأفعال المنتظمة نضيف لها *ed*: {play → played}, {watch → watched}.\nفي الماضي الفعل واحد مع الجميع، لا s ولا تغيير.',
     ex: [['I visited my uncle yesterday.', 'زرت عمي أمس.'], ['She watched a film last night.', 'شاهدت فيلمًا البارحة.'], ['We moved to Jeddah two years ago.', 'انتقلنا إلى جدة قبل سنتين.']],
     simple: 'تذكّر: كلمة زمن في الماضي (أمس، قبل، الماضي) = الفعل ياخذ ed.\n{Yesterday I cleaned my room.}\nوما يهم مين الفاعل، كلهم نفس الفعل.',
     ch: [{k: 'past', q: 'They ___ football last Friday.', o: ['play', 'played', 'plays'], a: 1, e: '{last Friday} في الماضي، فنضيف ed.', w: ['هذا مضارع.', '', 'هذا مضارع مع مفرد.']}]},
    {h: 'الأفعال الشاذة',
     b: 'بعض الأفعال لا تأخذ ed، بل تتغير كلها. هذه تُحفظ:\n{go → went} · {eat → ate} · {see → saw} · {buy → bought} · {have → had}\n{come → came} · {take → took} · {make → made} · {write → wrote} · {get → got}',
     ex: [['He went to Makkah last month.', 'ذهب إلى مكة الشهر الماضي.'], ['I bought a new phone.', 'اشتريت جوالًا جديدًا.'], ['We ate dinner at 9.', 'تعشينا الساعة 9.']],
     simple: 'احفظها مثل الأسماء، كل يوم 5 أفعال.\nإذا شفت كلمة ماضي ولا تعرف الفعل: لا تضيف ed مباشرة، تذكّر هل هو من الشاذ.\n{goed} ✗ ← {went} ✓',
     ch: [{k: 'past-irr', q: 'I ___ my friend at the mall yesterday.', o: ['seed', 'saw', 'see', 'seen'], a: 1, e: 'ماضي {see} شاذ: {saw}.', w: ['لا نضيف ed لفعل شاذ.', '', 'هذا مضارع.', '{seen} تصريف ثالث يحتاج have.']}]},
    {h: 'النفي في الماضي',
     b: 'في الماضي ننفي بـ *didn\'t* مع جميع الضمائر.\nوبعد {didn\'t} يرجع الفعل *لأصله* (بدون ed وبدون تغيير الشاذ)، لأن didn\'t حملت الماضي.',
     ex: [['I didn\'t go to school yesterday.', 'لم أذهب للمدرسة أمس.'], ['She didn\'t call me.', 'لم تتصل بي.']],
     simple: 'نفس فكرة s: الماضي «ينتقل» إلى did.\n{He went.} ← {He did not go.}\nلا تكتب {didn\'t went}.',
     ch: [{k: 'neg', q: 'We ___ the movie last night.', o: ['didn\'t watched', 'didn\'t watch', 'don\'t watched'], a: 1, e: 'بعد {didn\'t} الفعل بأصله: {watch}.', w: ['لا نجمع didn\'t مع ed.', '', '{don\'t} للمضارع، و{last night} ماضٍ.']}]}
  ],
  pool: [
    {k: 'neg', q: 'My father ___ coffee at night.', o: ['don\'t drink', 'doesn\'t drink', 'doesn\'t drinks', 'not drink'], a: 1, e: '{My father} = he، فنستخدم {doesn\'t} مع فعل بدون s.', w: ['don\'t لـ I/you/we/they.', '', 'الفعل بعد doesn\'t بدون s.', 'لا ننفي بـ not وحدها مع الفعل العادي.']},
    {k: 'neg', q: 'I ___ understand this question.', o: ['doesn\'t', 'don\'t', 'not'], a: 1, e: '{I} تأخذ {don\'t}.', w: ['doesn\'t لـ he/she/it.', '', 'نحتاج do قبل not.']},
    {k: 'neg', q: 'She ___ to the party last week.', o: ['didn\'t come', 'didn\'t came', 'doesn\'t come'], a: 0, e: '{last week} ماضٍ، ننفي بـ {didn\'t} والفعل بأصله {come}.', w: ['', 'لا تأتي صيغة الماضي بعد didn\'t.', 'هذا مضارع.']},
    {k: 'neg', q: 'Choose the correct sentence.', o: ['He don\'t like cats.', 'He doesn\'t likes cats.', 'He doesn\'t like cats.', 'He not like cats.'], a: 2, e: '{He} + {doesn\'t} + فعل بدون s.', w: ['don\'t لا تأتي مع He.', 'الفعل بعد doesn\'t لا يأخذ s.', '', 'ينقصها does.']},
    {k: 'past', q: 'I ___ my room two hours ago.', o: ['clean', 'cleaned', 'cleans'], a: 1, e: '{ago} تدل على الماضي، و{clean} منتظم فنضيف ed.', w: ['هذا مضارع.', '', 'مضارع مع مفرد.']},
    {k: 'past', q: 'She ___ in London in 2019.', o: ['lives', 'lived', 'live'], a: 1, e: '{in 2019} سنة ماضية، {live} تنتهي بـ e فنضيف d فقط.', w: ['مضارع.', '', 'مضارع.']},
    {k: 'past', q: 'The train ___ late yesterday.', o: ['arrive', 'arrived', 'arrives'], a: 1, e: '{yesterday} ماضٍ ← {arrived}.', w: ['مضارع.', '', 'مضارع.']},
    {k: 'past-irr', q: 'He ___ a letter to his friend last week.', o: ['writed', 'wrote', 'writes', 'written'], a: 1, e: 'ماضي {write} شاذ: {wrote}.', w: ['write فعل شاذ.', '', 'مضارع.', 'تصريف ثالث يحتاج have.']},
    {k: 'past-irr', q: 'We ___ a taxi to the airport.', o: ['taked', 'took', 'take'], a: 1, e: 'ماضي {take} هو {took}. والسياق حدث منتهٍ.', w: ['فعل شاذ، لا ed.', '', 'الجملة عن حدث تم.']},
    {k: 'past-irr', q: 'They ___ a lot of fun at the camp.', o: ['haved', 'had', 'has'], a: 1, e: 'ماضي {have} هو {had}.', w: ['شاذ.', '', '{has} للمضارع مع المفرد.']},
    {k: 'past-irr', q: 'My mother ___ a cake for my birthday.', o: ['made', 'maked', 'makes'], a: 0, e: 'ماضي {make} هو {made}.', w: ['', 'شاذ.', 'مضارع، والسياق حدث انتهى.']},
    {t: 'order', k: 'neg', q: 'رتّب الجملة: هو لم يذهب إلى العمل أمس.', words: ['He', 'didn\'t', 'go', 'to', 'work', 'yesterday'], e: 'didn\'t + الفعل بأصله، والزمن في الآخر.'}
  ],
  words: [['yesterday', 'أمس'], ['ago', 'قبل (مدة)'], ['last week', 'الأسبوع الماضي'], ['buy / bought', 'يشتري / اشترى'], ['go / went', 'يذهب / ذهب'], ['see / saw', 'يرى / رأى'], ['take / took', 'يأخذ / أخذ'], ['write / wrote', 'يكتب / كتب']]
});

STEP.L({
  id: 'L03', ph: 1, t: 'الأسئلة بـ Do / Does / Did', en: 'Yes/No Questions', sec: 'gr',
  skills: ['q-do'], gen: ['qdo'], quizN: 6,
  parts: [
    {h: 'بناء السؤال',
     b: 'لنسأل سؤالًا جوابه نعم أو لا، نضع الأداة *في البداية*:\n*Do* + I/you/we/they + فعل\n*Does* + he/she/it + فعل *بدون s*\n*Did* + أي فاعل + فعل *بأصله* (للماضي)',
     ex: [['Do you speak English?', 'هل تتكلم الإنجليزية؟'], ['Does she live here?', 'هل هي تسكن هنا؟'], ['Did they win the match?', 'هل فازوا بالمباراة؟']],
     simple: 'خذ الجملة العادية وحط الأداة قدامها:\n{She likes tea.} ← {Does she like tea?}\ns طارت من الفعل وراحت إلى Does.\n{They went home.} ← {Did they go home?}',
     ch: [{k: 'q-do', q: '___ your brother work in a hospital?', o: ['Do', 'Does', 'Is'], a: 1, e: '{your brother} = he، فنسأل بـ {Does}.', w: ['Do مع I/you/we/they.', '', '{Is} لا تأتي مع فعل عادي مثل work بدون ing.']}]},
    {h: 'الفعل بعد الأداة',
     b: 'أكثر خطأ شائع: ترك s أو ed على الفعل بعد الأداة.\n{Does he plays?} ✗ ← {Does he play?} ✓\n{Did you went?} ✗ ← {Did you go?} ✓\nالقاعدة: بعد Do / Does / Did الفعل دائمًا بشكله الأصلي.',
     ex: [['Does it rain a lot here?', 'هل تمطر كثيرًا هنا؟'], ['Did you see the news?', 'هل شاهدت الأخبار؟']],
     simple: 'الأداة «تشيل» الزمن كله. فالفعل بعدها يرتاح ويرجع لأصله.\nسؤال نفسك: هل في الجملة Do/Does/Did؟ إذا نعم، شيل أي s أو ed من الفعل.',
     ch: [{k: 'q-do', q: 'Did you ___ your keys?', o: ['found', 'find', 'finds'], a: 1, e: 'بعد {Did} الفعل بأصله: {find}.', w: ['الماضي موجود في Did، فلا نكرره.', '', 'لا s بعد Did.']}]},
    {h: 'الإجابة القصيرة',
     b: 'نجيب بنفس الأداة:\n{Do you like it?} ← {Yes, I do.} / {No, I don\'t.}\n{Does he smoke?} ← {Yes, he does.} / {No, he doesn\'t.}\n{Did she call?} ← {Yes, she did.} / {No, she didn\'t.}',
     ex: [['Does your father drive? — Yes, he does.', 'هل يقود أبوك السيارة؟ — نعم، يقود.'], ['Did you sleep well? — No, I didn\'t.', 'هل نمت جيدًا؟ — لا.']],
     simple: 'اللي سألك فيه ترجع له: سؤال بـ Does ← جواب بـ does.',
     ch: [{k: 'q-do', q: 'Did they finish the project? — Yes, they ___.', o: ['do', 'did', 'finished'], a: 1, e: 'السؤال بـ {Did} فالجواب القصير {they did}.', w: ['السؤال في الماضي.', '', 'الجواب القصير يكون بالأداة لا بالفعل.']}]}
  ],
  pool: [
    {k: 'q-do', q: '___ you like Italian food?', o: ['Does', 'Do', 'Are'], a: 1, e: '{you} تأخذ {Do}.', w: ['Does للمفرد الغائب.', '', 'Are لا تأتي مع فعل like.']},
    {k: 'q-do', q: '___ the shop open on Fridays?', o: ['Do', 'Does', 'Did'], a: 1, e: '{the shop} = it، و{on Fridays} عادة، إذن {Does}.', w: ['Do للجمع.', '', 'لا يوجد ما يدل على الماضي.']},
    {k: 'q-do', q: '___ you go to the gym yesterday?', o: ['Do', 'Did', 'Does'], a: 1, e: '{yesterday} ماضٍ، إذن {Did}.', w: ['الجملة في الماضي.', '', 'الجملة في الماضي.']},
    {k: 'q-do', q: 'Does she ___ English well?', o: ['speaks', 'speak', 'spoke'], a: 1, e: 'بعد {Does} الفعل بأصله.', w: ['لا s بعد Does.', '', 'لا ماضي بعد Does.']},
    {k: 'q-do', q: 'Did he ___ to the meeting?', o: ['came', 'come', 'comes'], a: 1, e: 'بعد {Did} الفعل بأصله {come}.', w: ['الماضي مذكور في Did.', '', 'لا s بعد Did.']},
    {k: 'q-do', q: 'Choose the correct question.', o: ['Does they play chess?', 'Do they play chess?', 'Do they plays chess?'], a: 1, e: '{they} + {Do} + فعل بأصله.', w: ['Does لا تأتي مع they.', '', 'الفعل بعد Do بدون s.']},
    {k: 'q-do', q: 'Choose the correct question.', o: ['Did you saw him?', 'Do you saw him?', 'Did you see him?'], a: 2, e: '{Did} + فاعل + فعل بأصله.', w: ['لا تجتمع Did مع saw.', 'saw ماضٍ و Do مضارع.', '']},
    {k: 'q-do', q: 'Do your friends live near you? — No, they ___.', o: ['don\'t', 'doesn\'t', 'didn\'t'], a: 0, e: 'السؤال بـ {Do} والفاعل they ← {they don\'t}.', w: ['', 'doesn\'t للمفرد.', 'السؤال في المضارع.']},
    {k: 'q-do', q: 'Does your car use a lot of fuel? — Yes, it ___.', o: ['do', 'does', 'is'], a: 1, e: 'السؤال بـ {Does} ← {it does}.', w: ['it تأخذ does.', '', 'الجواب بنفس الأداة.']},
    {t: 'order', k: 'q-do', q: 'رتّب السؤال: هل يعمل أبوك في الرياض؟', words: ['Does', 'your', 'father', 'work', 'in', 'Riyadh?'], e: 'Does + الفاعل + الفعل بأصله + بقية الجملة.'},
    {t: 'order', k: 'q-do', q: 'رتّب السؤال: هل اتصلت بأمك أمس؟', words: ['Did', 'you', 'call', 'your', 'mother', 'yesterday?'], e: 'Did + الفاعل + الفعل بأصله.'}
  ],
  words: [['question', 'سؤال'], ['answer', 'إجابة'], ['finish', 'ينهي'], ['find', 'يجد'], ['win', 'يفوز'], ['speak', 'يتكلم'], ['meeting', 'اجتماع'], ['near', 'قريب من']]
});

STEP.L({
  id: 'L04', ph: 1, t: 'فعل يكون والمضارع المستمر', en: 'Verb To Be & Present Continuous', sec: 'gr',
  skills: ['be', 'pcont', 'ps-vs-pc', 'rd-detail'], gen: ['be', 'pcont'], quizN: 8,
  parts: [
    {h: 'am / is / are',
     b: 'فعل {to be} (am / is / are) يقابل «يكون» بالعربي. العربية تحذفه، الإنجليزية لا.\nنقول بالعربي «أنا طالب»، لكن بالإنجليزي لازم: {I am a student.}\n*I* ← am\n*He / She / It* (أو اسم مفرد) ← is\n*You / We / They* (أو جمع) ← are',
     ex: [['I am tired.', 'أنا متعب.'], ['My sister is a doctor.', 'أختي طبيبة.'], ['The books are on the table.', 'الكتب على الطاولة.']],
     simple: 'كل جملة إنجليزية لازم فيها فعل. لو ما فيه فعل عادي (يأكل، يذهب)، نحط am/is/are.\n{She happy} ✗ ← {She is happy} ✓\nأنا = am، واحد = is، أكثر من واحد أو أنت = are.',
     ch: [{k: 'be', q: 'My friends ___ at the café.', o: ['is', 'am', 'are'], a: 2, e: '{My friends} جمع، فنستخدم {are}.', w: ['is للمفرد.', 'am مع I فقط.', '']},
          {k: 'be', q: 'Choose the correct sentence.', o: ['He very busy today.', 'He is very busy today.', 'He are very busy today.'], a: 1, e: 'الجملة تحتاج فعلًا، و{He} يأخذ {is}.', w: ['ينقصها فعل يكون. العربية تحذفه، الإنجليزية لا.', '', 'are للجمع و you.']}]},
    {h: 'was / were',
     b: 'في الماضي:\n*I / He / She / It* ← was\n*You / We / They* ← were\nنفيها: {wasn\'t}, {weren\'t}. والسؤال: نقدّمها {Was he...?}',
     ex: [['I was at home yesterday.', 'كنت في البيت أمس.'], ['They were very happy.', 'كانوا سعداء جدًا.'], ['Was the test difficult?', 'هل كان الاختبار صعبًا؟']],
     simple: 'is و am ← was\nare ← were\nبس كذا.',
     ch: [{k: 'be', q: 'The weather ___ cold last night.', o: ['is', 'was', 'were'], a: 1, e: '{last night} ماضٍ، و{The weather} مفرد ← {was}.', w: ['هذا مضارع.', '', 'were للجمع.']}]},
    {h: 'المضارع المستمر',
     b: 'لحدث *يحدث الآن*، في هذه اللحظة:\n*am / is / are* + فعل + *ing*\nكلمات تدلك: {now} الآن، {right now}، {at the moment} في هذه اللحظة، {Look!} انظر، {Listen!} اسمع.',
     ex: [['I am reading now.', 'أنا أقرأ الآن.'], ['She is cooking dinner.', 'هي تطبخ العشاء (الآن).'], ['Look! The kids are playing outside.', 'انظر! الأطفال يلعبون بالخارج.']],
     simple: 'شيئين لازم يكونون موجودين مع بعض: am/is/are + ing.\n{He is play} ✗ (نسينا ing)\n{He playing} ✗ (نسينا is)\n{He is playing} ✓',
     ch: [{k: 'pcont', q: 'Listen! Someone ___ at the door.', o: ['knocks', 'is knocking', 'knocking'], a: 1, e: '{Listen!} تعني أن الحدث يحدث الآن، فنحتاج {is} + {knocking}.', w: ['هذا للعادة لا للحظة الحالية.', '', 'ينقصها is.']}]},
    {h: 'البسيط أو المستمر؟',
     b: 'السؤال الذهبي: هل هي *عادة* أم *الآن*؟\nعادة ({every day}, {usually}) ← مضارع بسيط: {He plays tennis on Mondays.}\nالآن ({now}, {at the moment}) ← مستمر: {He is playing tennis now.}\nأفعال لا تأتي غالبًا بـ ing لأنها حالة وليست حركة: {know}, {like}, {want}, {need}, {understand}.',
     ex: [['I drink tea every morning, but now I am drinking coffee.', 'أشرب الشاي كل صباح، لكني الآن أشرب قهوة.'], ['I know the answer.', 'أعرف الإجابة. (لا نقول am knowing)']],
     simple: 'دوّر على كلمة الزمن في الجملة. هي اللي تقرر:\nكل / دائمًا / عادةً ← بسيط\nالآن / انظر / اسمع ← مستمر',
     ch: [{k: 'ps-vs-pc', q: 'My father usually ___ to work by car.', o: ['goes', 'is going', 'going'], a: 0, e: '{usually} تدل على عادة ← مضارع بسيط {goes}.', w: ['', 'المستمر للحظة الحالية، و usually عادة.', 'ينقصها فعل مساعد.']}]},
    {h: 'قراءة قصيرة',
     b: 'في القراءة: اقرأ السؤال أولًا، ثم ارجع للنص وابحث عن الكلمة المفتاحية. الجواب غالبًا مكتوب بكلمات قريبة من السؤال.',
     ex: [['Omar is a student. He studies at King Saud University.', 'عمر طالب. يدرس في جامعة الملك سعود.']],
     simple: 'لا تحاول تفهم كل كلمة. حدّد الكلمة المهمة في السؤال (مثلاً: where = وين) وابحث عنها في النص.',
     ch: [{k: 'rd-detail', p: 'R04', q: 'Where is Omar now?', o: ['At the university', 'In the library', 'At home'], a: 1, e: 'النص يقول: {Right now, he is sitting in the library}.', w: ['هو يدرس في الجامعة عادة، لكن السؤال عن الآن.', '', 'لم يذكر البيت الآن.']}]}
  ],
  pool: [
    {k: 'be', q: 'I ___ from Saudi Arabia.', o: ['is', 'am', 'are'], a: 1, e: '{I} تأخذ دائمًا {am}.', w: ['is للمفرد الغائب.', '', 'are للجمع و you.']},
    {k: 'be', q: 'Ali and Faisal ___ cousins.', o: ['is', 'are', 'am'], a: 1, e: 'اثنان = جمع ← {are}.', w: ['الفاعل شخصان.', '', 'am لـ I فقط.']},
    {k: 'be', q: 'We ___ in Dubai last summer.', o: ['was', 'were', 'are'], a: 1, e: '{last summer} ماضٍ و{We} جمع ← {were}.', w: ['was للمفرد.', '', 'هذا مضارع.']},
    {k: 'be', q: '___ your phone expensive?', o: ['Was', 'Were', 'Did'], a: 0, e: 'السؤال عن صفة (غالي) ← فعل يكون. {your phone} مفرد ← {Was}.', w: ['', 'were للجمع.', '{Did} مع فعل عادي، و expensive صفة.']},
    {k: 'pcont', q: 'Be quiet! The baby ___.', o: ['sleeps', 'is sleeping', 'sleeping', 'are sleeping'], a: 1, e: '{Be quiet!} تعني أنه نائم الآن ← {is sleeping}.', w: ['عادة لا الآن.', '', 'ينقصها is.', 'are للجمع.']},
    {k: 'pcont', q: 'They ___ TV at the moment.', o: ['watch', 'are watching', 'is watching'], a: 1, e: '{at the moment} الآن، و{They} ← {are watching}.', w: ['هذا للعادة.', '', 'is للمفرد.']},
    {k: 'pcont', q: 'Choose the correct sentence.', o: ['She is write an email.', 'She writing an email.', 'She is writing an email.'], a: 2, e: 'المستمر = is + ing. و{write} تنتهي بـ e فنحذفها: {writing}.', w: ['نسيت ing.', 'نسيت is.', '']},
    {k: 'pcont', q: 'Look! It ___.', o: ['snows', 'is snowing', 'snowing'], a: 1, e: '{Look!} الآن ← {is snowing}.', w: ['للعادة.', '', 'ينقصها is.']},
    {k: 'ps-vs-pc', q: 'She ___ English every evening.', o: ['studies', 'is studying', 'studying'], a: 0, e: '{every evening} عادة ← {studies}.', w: ['', 'المستمر للآن.', 'ينقصها فعل مساعد.']},
    {k: 'ps-vs-pc', q: 'Where is Khalid? — He ___ a shower.', o: ['takes', 'is taking', 'take'], a: 1, e: 'السؤال عن مكانه الآن ← {is taking}.', w: ['هذا للعادة.', '', 'خطأ في المطابقة والزمن.']},
    {k: 'ps-vs-pc', q: 'I ___ what you mean.', o: ['understand', 'am understanding', 'understanding'], a: 0, e: '{understand} فعل حالة، لا يأتي عادة بـ ing.', w: ['', 'أفعال الحالة (know, understand, like) لا تأتي بالمستمر عادةً.', 'ينقصها فاعل وفعل مساعد.']},
    {k: 'ps-vs-pc', q: 'Water ___ at 0 degrees.', o: ['freezes', 'is freezing', 'freezing'], a: 0, e: 'حقيقة ثابتة ← مضارع بسيط.', w: ['', 'الحقائق ليست حدثًا مؤقتًا.', 'ينقصها فعل.']},
    {k: 'rd-detail', p: 'R04', q: 'What does Omar study?', o: ['Medicine', 'Engineering', 'English'], a: 1, e: 'النص: {He studies engineering}.', w: ['لم يُذكر الطب.', '', 'يحضّر لاختبار إنجليزي لكنه يدرس الهندسة.']},
    {k: 'rd-detail', p: 'R04', q: 'Why is Omar in the library today?', o: ['He is meeting a friend.', 'He is preparing for a test.', 'He is reading a novel.'], a: 1, e: 'النص: {he is preparing for an English test}.', w: ['لم يُذكر.', '', 'لم يُذكر.']},
    {k: 'rd-detail', p: 'R04', q: 'How does Omar usually go to the university?', o: ['By bus', 'By car', 'On foot'], a: 0, e: 'النص: {He usually takes the bus}.', w: ['', 'لم يُذكر.', 'لم يُذكر.']},
    {k: 'rd-detail', p: 'R04b', q: 'What is Nora doing now?', o: ['Teaching', 'Cooking', 'Shopping'], a: 2, e: 'النص: {Today is Saturday, so she is shopping with her sister}.', w: ['هذا عملها في الأيام العادية.', 'لم يُذكر.', '']},
    {k: 'rd-detail', p: 'R04b', q: 'When does Nora work?', o: ['On weekdays', 'On Saturdays', 'Every evening'], a: 0, e: 'النص: {She teaches from Sunday to Thursday}.', w: ['', 'السبت إجازة تتسوق فيها.', 'لم يُذكر.']}
  ],
  words: [['tired', 'متعب'], ['busy', 'مشغول'], ['at the moment', 'في هذه اللحظة'], ['quiet', 'هادئ'], ['library', 'مكتبة'], ['prepare (for)', 'يُجهّز / يستعد لـ'], ['weather', 'الطقس'], ['expensive', 'غالي']]
});
STEP.passages.R04 = {t: 'Omar', txt: 'Omar is a student. He studies engineering at King Saud University. He usually takes the bus to the university at 7 a.m. Right now, he is sitting in the library. He is preparing for an English test next week. He likes English, but he thinks grammar is difficult.', g: {engineering: 'هندسة', usually: 'عادةً', library: 'مكتبة', preparing: 'يستعد', difficult: 'صعب'}};
STEP.passages.R04b = {t: 'Nora', txt: 'Nora is a teacher. She teaches from Sunday to Thursday at a girls\' school in Dammam. She loves her job. Today is Saturday, so she is shopping with her sister at the mall. They are buying presents for their mother\'s birthday.', g: {teaches: 'تُدرّس', presents: 'هدايا', mall: 'مجمع تجاري'}};

STEP.L({
  id: 'L05', ph: 1, t: 'الضمائر', en: 'Pronouns', sec: 'gr',
  skills: ['pron-subj', 'pron-poss', 'pron-refl', 'rd-ref'], gen: ['pron'], quizN: 7,
  parts: [
    {h: 'ضمير الفاعل وضمير المفعول',
     b: 'ضمير الفاعل يأتي *قبل* الفعل، وضمير المفعول *بعد* الفعل أو بعد حرف الجر.\n{I → me} · {you → you} · {he → him} · {she → her} · {it → it} · {we → us} · {they → them}',
     ex: [['She loves him.', 'هي تحبه.'], ['They called us.', 'هم اتصلوا بنا.'], ['Give it to me.', 'أعطني إياه.']],
     simple: 'اسأل: مين يسوي الفعل؟ هذا فاعل (I, he, she...).\nمين يقع عليه الفعل؟ هذا مفعول (me, him, her...).\n{Me like pizza} ✗ لأني أنا اللي أحب ← {I like pizza} ✓',
     ch: [{k: 'pron-subj', q: 'Can you help ___ with my homework?', o: ['I', 'me', 'my'], a: 1, e: 'بعد الفعل {help} نحتاج ضمير مفعول ← {me}.', w: ['I ضمير فاعل يأتي قبل الفعل.', '', 'my صفة ملكية تحتاج اسمًا بعدها.']}]},
    {h: 'الملكية: my أو mine؟',
     b: 'صفة الملكية تأتي *قبلها اسم*: {my car}, {her bag}, {their house}.\nضمير الملكية يأتي *وحده* بدون اسم: {mine}, {yours}, {his}, {hers}, {ours}, {theirs}.\n{This is my book.} = {This book is mine.}',
     ex: [['Is this your pen? — Yes, it\'s mine.', 'هل هذا قلمك؟ — نعم، إنه لي.'], ['Their car is old, but ours is new.', 'سيارتهم قديمة، لكن سيارتنا جديدة.']],
     simple: 'إذا بعدها اسم ← my, your, his, her, our, their\nإذا ما بعدها شيء ← mine, yours, his, hers, ours, theirs',
     ch: [{k: 'pron-poss', q: 'That bag is not ___. Mine is black.', o: ['my', 'mine', 'me'], a: 1, e: 'لا يوجد اسم بعد الفراغ ← ضمير الملكية {mine}.', w: ['my تحتاج اسمًا بعدها.', '', 'me ضمير مفعول وليس ملكية.']}]},
    {h: 'الضمائر الانعكاسية',
     b: 'عندما يفعل الشخص الشيء *بنفسه*:\n{myself} · {yourself} · {himself} · {herself} · {itself} · {ourselves} · {themselves}\nانتبه: لا توجد {hisself} ولا {theirselves}.',
     ex: [['He cut himself.', 'جرح نفسه.'], ['We made the cake ourselves.', 'صنعنا الكيك بأنفسنا.']],
     simple: 'الفاعل والمفعول نفس الشخص؟ استخدم self.\n{She looked at herself in the mirror.}',
     ch: [{k: 'pron-refl', q: 'The children cleaned the room ___.', o: ['themself', 'themselves', 'theirselves'], a: 1, e: '{The children} جمع ← {themselves}.', w: ['للجمع نستخدم selves.', '', 'الصيغة غير صحيحة.']}]},
    {h: 'الضمير في القراءة',
     b: 'في STEP يأتي سؤال مثل: {The word "it" in line 3 refers to...}\nالطريقة: ارجع للجملة السابقة، وجرّب وضع كل اختيار مكان الضمير. الذي يعطي معنى منطقيًا هو الجواب.\nوطابق العدد: {it} لمفرد، {they} لجمع.',
     ex: [['Ahmed bought a car. It is red.', 'اشترى أحمد سيارة. هي حمراء. (it = the car)']],
     simple: 'بدّل الضمير بالاختيار واقرأ الجملة: {The car is red} منطقي؟ نعم ← هذا الجواب.',
     ch: [{k: 'rd-ref', q: 'Sara met her teachers at the market. They were buying fruit. "They" refers to:', o: ['Sara', 'the teachers', 'the fruit'], a: 1, e: '{They} جمع، و{teachers} هم من يشترون الفاكهة.', w: ['Sara مفردة.', '', 'الفاكهة لا تشتري.']}]}
  ],
  pool: [
    {k: 'pron-subj', q: '___ are my best friends.', o: ['Them', 'They', 'Their'], a: 1, e: 'في بداية الجملة قبل الفعل ← ضمير فاعل {They}.', w: ['ضمير مفعول.', '', 'صفة ملكية تحتاج اسمًا.']},
    {k: 'pron-subj', q: 'I saw Maha yesterday and talked to ___.', o: ['she', 'her', 'hers'], a: 1, e: 'بعد حرف الجر {to} ← ضمير مفعول {her}.', w: ['she ضمير فاعل.', '', 'hers ضمير ملكية.']},
    {k: 'pron-subj', q: 'My brother and ___ went to the stadium.', o: ['me', 'I', 'my'], a: 1, e: 'هذا جزء من الفاعل (قبل الفعل went) ← {I}.', w: ['احذف «My brother and» وجرّب: {me went} خطأ.', '', 'my صفة ملكية.']},
    {k: 'pron-subj', q: 'The teacher gave ___ a lot of homework.', o: ['we', 'us', 'our'], a: 1, e: 'بعد الفعل {gave} ← ضمير مفعول {us}.', w: ['ضمير فاعل.', '', 'صفة ملكية.']},
    {k: 'pron-poss', q: 'This is ___ new house.', o: ['our', 'ours', 'us'], a: 0, e: 'بعدها اسم {house} ← صفة ملكية {our}.', w: ['', 'ours لا يأتي بعدها اسم.', 'ضمير مفعول.']},
    {k: 'pron-poss', q: 'Is this car ___?', o: ['your', 'yours', 'you'], a: 1, e: 'لا يوجد اسم بعدها ← {yours}.', w: ['your تحتاج اسمًا.', '', 'ضمير لا يدل على ملكية.']},
    {k: 'pron-poss', q: 'The dog is eating ___ food.', o: ['it\'s', 'its', 'it'], a: 1, e: 'ملكية الحيوان أو الشيء ← {its} بدون فاصلة. أما {it\'s} = {it is}.', w: ['it\'s اختصار it is.', '', 'ضمير وليس ملكية.']},
    {k: 'pron-poss', q: 'Huda forgot ___ phone at home.', o: ['she', 'her', 'hers'], a: 1, e: 'قبل اسم {phone} ← {her}.', w: ['ضمير فاعل.', '', 'hers لا يأتي بعدها اسم.']},
    {k: 'pron-refl', q: 'I taught ___ to cook.', o: ['me', 'myself', 'mine'], a: 1, e: 'الفاعل {I} علّم نفسه ← {myself}.', w: ['عندما يكون المفعول هو الفاعل نفسه نستخدم myself.', '', 'ضمير ملكية.']},
    {k: 'pron-refl', q: 'He hurt ___ while playing football.', o: ['hisself', 'himself', 'him'], a: 1, e: '{He} آذى نفسه ← {himself}.', w: ['hisself ليست كلمة صحيحة.', '', 'him تعني شخصًا آخر.']},
    {k: 'rd-ref', q: 'The museum opened in 1990. It has many old coins. "It" refers to:', o: ['1990', 'the museum', 'old coins'], a: 1, e: 'المتحف هو الذي يحتوي العملات.', w: ['السنة لا تحتوي أشياء.', '', 'coins جمع و It مفرد.']},
    {k: 'rd-ref', q: 'Students like the new teacher because she explains clearly. "She" refers to:', o: ['the students', 'the new teacher', 'nobody'], a: 1, e: '{she} مفرد مؤنث، والمعلمة هي التي تشرح.', w: ['students جمع.', '', 'الضمير يعود على اسم مذكور.']}
  ],
  words: [['help', 'يساعد'], ['forget', 'ينسى'], ['mirror', 'مرآة'], ['hurt', 'يؤذي'], ['refer to', 'يشير إلى'], ['museum', 'متحف'], ['coin', 'عملة معدنية'], ['explain', 'يشرح']]
});

STEP.L({
  id: 'L06', ph: 1, t: 'أدوات التعريف والمعدود', en: 'Articles & Countable Nouns', sec: 'gr',
  skills: ['art', 'count'], gen: ['aan'], quizN: 7,
  parts: [
    {h: 'a أو an',
     b: '{a} و{an} معناهما «واحد» وتأتي قبل اسم مفرد معدود.\nالحكم على *الصوت* لا الحرف:\nصوت حرف علة (a, e, i, o, u) ← {an}: {an apple}, {an hour} (h لا تُنطق)\nصوت ساكن ← {a}: {a car}, {a university} (تُنطق يو)',
     ex: [['She is an engineer.', 'هي مهندسة.'], ['I need a pen.', 'أحتاج قلمًا.'], ['It takes an hour.', 'يستغرق ساعة.']],
     simple: 'انطق الكلمة بصوت عالي: تبدأ بصوت «أ، إ، أو»؟ ← an.\n{an egg} · {an orange} · {an idea}\nغير كذا ← a.',
     ch: [{k: 'art', q: 'He is ___ honest man.', o: ['a', 'an', 'the'], a: 1, e: 'في {honest} حرف h لا يُنطق، فالصوت يبدأ بـ «أو» ← {an}.', w: ['الحكم على الصوت: h هنا صامتة.', '', 'نتكلم عن رجل غير محدد.']}]},
    {h: 'متى نستخدم the؟',
     b: '{the} = «الـ» للشيء المحدد أو المعروف للطرفين أو الذي ذُكر من قبل.\n{I bought a car. The car is blue.} (المرة الأولى a، بعدها the)\nوللشيء الوحيد من نوعه: {the sun}, {the moon}.\nلا نستخدم the مع الأشياء العامة: {I like coffee} وليس {the coffee}.',
     ex: [['Close the door, please.', 'أغلق الباب لو سمحت. (باب معروف)'], ['The Earth goes around the sun.', 'الأرض تدور حول الشمس.']],
     simple: 'أول مرة تذكر الشيء ← a.\nثاني مرة أو الكل يعرفه ← the.\nتتكلم عن الشيء بشكل عام ← بدون أداة.',
     ch: [{k: 'art', q: 'I saw a cat. ___ cat was black.', o: ['A', 'The', 'An'], a: 1, e: 'القطة ذُكرت قبل، فصارت معروفة ← {The}.', w: ['A للمرة الأولى.', '', 'cat تبدأ بصوت ساكن، والشيء معروف.']}]},
    {h: 'المعدود وغير المعدود',
     b: 'المعدود: يُعد ويُجمع: {a book → books}, {a child → children}.\nغير المعدود: لا يُجمع ولا يأخذ a: {water}, {money}, {information}, {advice}, {furniture}, {news}.\n{many} مع المعدود الجمع: {many books}.\n{much} مع غير المعدود: {much water}.\n{some} في الإثبات، {any} في النفي والسؤال.',
     ex: [['How many students are there?', 'كم عدد الطلاب؟'], ['I don\'t have much time.', 'ليس لدي وقت كثير.'], ['Can I have some water?', 'ممكن بعض الماء؟']],
     simple: 'تقدر تقول «واحد، اثنين، ثلاثة» قبله؟ ← معدود ← many.\nلا؟ (ماء، فلوس، معلومات) ← much.\nوانتبه: {informations} و{advices} خطأ دائمًا.',
     ch: [{k: 'count', q: 'How ___ money do you need?', o: ['many', 'much', 'a'], a: 1, e: '{money} غير معدود ← {much}.', w: ['many للمعدود الجمع.', '', 'لا تأتي a مع غير المعدود.']}]}
  ],
  pool: [
    {k: 'art', q: 'My sister wants to be ___ artist.', o: ['a', 'an', 'the'], a: 1, e: '{artist} تبدأ بصوت حرف علة ← {an}.', w: ['قبل صوت علة نستخدم an.', '', 'ليست فنانة محددة.']},
    {k: 'art', q: 'She studies at ___ university in Riyadh.', o: ['an', 'a', 'the'], a: 1, e: '{university} تُنطق «يونيفيرستي» بصوت ساكن ← {a}.', w: ['الحرف u لكن الصوت «يو» ساكن.', '', 'لم يحدد أي جامعة.']},
    {k: 'art', q: '___ moon is very bright tonight.', o: ['A', 'The', 'An'], a: 1, e: 'القمر شيء وحيد ← {The}.', w: ['لا يوجد إلا قمر واحد.', '', 'لا يوجد إلا قمر واحد.']},
    {k: 'art', q: 'I waited for ___ hour.', o: ['a', 'an', 'the'], a: 1, e: '{hour} حرف h صامت، الصوت «آور» ← {an}.', w: ['h لا تُنطق هنا.', '', 'ليست ساعة محددة.']},
    {k: 'art', q: 'Can you pass me ___ salt, please?', o: ['a', 'the', 'an'], a: 1, e: 'الملح الموجود على الطاولة معروف للطرفين ← {the}. و{salt} غير معدود فلا يأخذ a.', w: ['salt غير معدود.', '', 'salt غير معدود.']},
    {k: 'art', q: 'Choose the correct sentence.', o: ['I love the music.', 'I love music.', 'I love a music.'], a: 1, e: 'الكلام عن الموسيقى بشكل عام ← بدون أداة.', w: ['the تحدد موسيقى معينة، والمقصود العموم.', '', 'music غير معدود.']},
    {k: 'count', q: 'There are too ___ cars on this road.', o: ['much', 'many', 'a lot'], a: 1, e: '{cars} معدود جمع ← {many}.', w: ['much لغير المعدود.', '', 'نحتاج a lot of، وtoo لا تأتي معها.']},
    {k: 'count', q: 'Can you give me some ___?', o: ['advices', 'advice', 'an advice'], a: 1, e: '{advice} غير معدود: لا يُجمع ولا يأخذ an.', w: ['لا تُجمع.', '', 'لا تأخذ an.']},
    {k: 'count', q: 'We don\'t have ___ milk left.', o: ['some', 'any', 'many'], a: 1, e: 'الجملة منفية ← {any}.', w: ['some للإثبات.', '', 'milk غير معدود.']},
    {k: 'count', q: 'I need ___ information about the course.', o: ['an', 'some', 'many'], a: 1, e: '{information} غير معدود ← {some}.', w: ['لا تأخذ an.', '', 'many للمعدود.']},
    {k: 'count', q: 'Three ___ are playing in the garden.', o: ['child', 'childs', 'children'], a: 2, e: 'جمع {child} شاذ: {children}.', w: ['ثلاثة تحتاج جمعًا.', 'جمع شاذ لا يأخذ s.', '']},
    {k: 'count', q: 'The news ___ very good today.', o: ['are', 'is', 'were'], a: 1, e: '{news} غير معدود ويعامل كمفرد رغم s ← {is}.', w: ['news مفرد.', '', 'جمع وماضٍ.']}
  ],
  words: [['honest', 'صادق'], ['advice', 'نصيحة'], ['information', 'معلومات'], ['furniture', 'أثاث'], ['bright', 'ساطع'], ['course', 'دورة / مقرر'], ['engineer', 'مهندس'], ['need', 'يحتاج']]
});

STEP.L({
  id: 'L07', ph: 1, t: 'حروف الجر', en: 'Prepositions', sec: 'gr',
  skills: ['prep-time', 'prep-place'], gen: ['prept'], quizN: 7,
  parts: [
    {h: 'in / on / at للزمن',
     b: 'تخيّل هرمًا من الكبير للصغير:\n*in* للفترات الكبيرة: شهر، سنة، فصل، جزء من اليوم ← {in May}, {in 2024}, {in summer}, {in the morning}\n*on* للأيام والتواريخ ← {on Monday}, {on 5 June}, {on my birthday}\n*at* للوقت الدقيق ← {at 7 o\'clock}, {at noon}, {at night}',
     ex: [['I was born in 2001.', 'ولدت في 2001.'], ['The meeting is on Sunday.', 'الاجتماع يوم الأحد.'], ['The class starts at 8:30.', 'الحصة تبدأ 8:30.']],
     simple: 'ساعة ← at\nيوم ← on\nأي شيء أكبر من يوم ← in\nاستثناء تحفظه: {at night} و{at the weekend}.',
     ch: [{k: 'prep-time', q: 'My flight is ___ Thursday.', o: ['in', 'on', 'at'], a: 1, e: 'يوم ← {on}.', w: ['in للشهر والسنة.', '', 'at للساعة.']}]},
    {h: 'in / on / at للمكان',
     b: '*in* داخل شيء أو مدينة أو دولة ← {in the box}, {in Jeddah}\n*on* على سطح ← {on the table}, {on the wall}\n*at* نقطة أو مكان محدد ← {at the door}, {at the airport}, {at school}',
     ex: [['The keys are on the desk.', 'المفاتيح على المكتب.'], ['She lives in Abha.', 'تسكن في أبها.'], ['I\'ll meet you at the station.', 'أقابلك عند المحطة.']],
     simple: 'داخل ← in\nفوق وملامس ← on\nعند نقطة ← at',
     ch: [{k: 'prep-place', q: 'There is a picture ___ the wall.', o: ['in', 'on', 'at'], a: 1, e: 'الصورة ملامسة لسطح الجدار ← {on}.', w: ['ليست داخل الجدار.', '', 'at للنقطة لا للسطح.']}]},
    {h: 'حروف جر أخرى مهمة',
     b: '{under} تحت · {between} بين (شيئين) · {next to} بجانب · {in front of} أمام · {behind} خلف\n{during} أثناء · {for} لمدة ({for two hours}) · {since} منذ ({since 2020}) · {until} حتى',
     ex: [['The cat is under the bed.', 'القطة تحت السرير.'], ['I slept during the film.', 'نمت أثناء الفيلم.'], ['I have lived here for five years.', 'أسكن هنا منذ خمس سنوات.']],
     simple: 'for + مدة (ساعتين، أسبوع)\nsince + بداية (2020، الصباح)',
     ch: [{k: 'prep-time', q: 'I have known him ___ 2015.', o: ['for', 'since', 'in'], a: 1, e: '{2015} نقطة بداية ← {since}.', w: ['for مع مدة مثل 5 years.', '', 'in لا تأتي مع have known هنا.']}]}
  ],
  pool: [
    {k: 'prep-time', q: 'We usually travel ___ summer.', o: ['on', 'in', 'at'], a: 1, e: 'فصل من السنة ← {in}.', w: ['on للأيام.', '', 'at للساعة.']},
    {k: 'prep-time', q: 'The shop closes ___ midnight.', o: ['in', 'on', 'at'], a: 2, e: 'وقت دقيق ← {at}.', w: ['in للفترات الكبيرة.', 'on للأيام.', '']},
    {k: 'prep-time', q: 'She called me ___ the morning.', o: ['at', 'in', 'on'], a: 1, e: 'جزء من اليوم ← {in the morning}.', w: ['نقول at night، لكن in the morning.', '', 'on للأيام.']},
    {k: 'prep-time', q: 'Ramadan started ___ March that year.', o: ['on', 'in', 'at'], a: 1, e: 'شهر ← {in}.', w: ['on لليوم أو التاريخ.', '', 'at للساعة.']},
    {k: 'prep-time', q: 'He worked there ___ three years.', o: ['since', 'for', 'during'], a: 1, e: '{three years} مدة ← {for}.', w: ['since مع نقطة البداية.', '', 'during مع اسم حدث مثل the war.']},
    {k: 'prep-time', q: 'Please don\'t talk ___ the exam.', o: ['for', 'during', 'since'], a: 1, e: '{during} = أثناء، تأتي قبل اسم حدث.', w: ['for مع مدة زمنية.', '', 'since للبداية.']},
    {k: 'prep-place', q: 'My brother is ___ the airport now.', o: ['to', 'on', 'at'], a: 2, e: 'المطار كنقطة أو موقع نتواجد عنده ← {at}.', w: ['to للاتجاه مع أفعال الحركة مثل go، وهنا is.', 'on للسطح.', '']},
    {k: 'prep-place', q: 'The milk is ___ the fridge.', o: ['on', 'in', 'at'], a: 1, e: 'داخل الثلاجة ← {in}.', w: ['ليس فوق الثلاجة.', '', 'at للنقطة.']},
    {k: 'prep-place', q: 'The bank is ___ the pharmacy and the bakery.', o: ['between', 'behind', 'under'], a: 0, e: 'بين شيئين ← {between}.', w: ['', 'behind = خلف.', 'under = تحت.']},
    {k: 'prep-place', q: 'She lives ___ Riyadh.', o: ['at', 'on', 'in'], a: 2, e: 'مدينة ← {in}.', w: ['at للنقطة.', 'on للسطح.', '']},
    {k: 'prep-place', q: 'Park your car ___ front of the house.', o: ['on', 'in', 'at'], a: 1, e: 'التعبير الثابت: {in front of}.', w: ['', '', '']}
  ],
  words: [['flight', 'رحلة طيران'], ['midnight', 'منتصف الليل'], ['during', 'أثناء'], ['since', 'منذ'], ['between', 'بين'], ['behind', 'خلف'], ['in front of', 'أمام'], ['next to', 'بجانب']]
});

STEP.L({
  id: 'L08', ph: 1, t: 'أسئلة WH وترتيب الجملة', en: 'WH-Questions & Word Order', sec: 'gr',
  skills: ['wh', 'order'], quizN: 7,
  parts: [
    {h: 'كلمات الاستفهام',
     b: '{What} ماذا/ما · {Where} أين · {When} متى · {Who} من · {Why} لماذا · {How} كيف\n{How many} كم (للعدد) · {How much} كم (للسعر والكمية) · {How long} كم المدة · {How often} كم مرة · {Which} أيّ · {Whose} لمن',
     ex: [['Where do you live?', 'أين تسكن؟'], ['How often do you exercise?', 'كم مرة تتمرن؟'], ['Whose phone is this?', 'لمن هذا الجوال؟']],
     simple: 'اقرأ الجواب المطلوب أولًا: مكان ← Where، وقت ← When، شخص ← Who، سبب ← Why.',
     ch: [{k: 'wh', q: '___ is the meeting? — At 10 o\'clock.', o: ['Where', 'When', 'Who'], a: 1, e: 'الجواب وقت ← {When}.', w: ['Where للمكان.', '', 'Who للشخص.']}]},
    {h: 'ترتيب السؤال',
     b: 'كلمة الاستفهام ← الفعل المساعد ← الفاعل ← الفعل.\n{Where} + {do} + {you} + {work}?\n{Why} + {is} + {she} + {crying}?\nالخطأ الشائع: {Where you work?} (نسينا do).',
     ex: [['What did you eat?', 'ماذا أكلت؟'], ['How long have you lived here?', 'كم مدة سكنك هنا؟']],
     simple: 'قالب ثابت: WH + do/does/did/is/are + فاعل + فعل.',
     ch: [{k: 'order', q: 'Choose the correct question.', o: ['Where she lives?', 'Where does she live?', 'Where does she lives?'], a: 1, e: 'WH + does + فاعل + فعل بأصله.', w: ['ينقصها does.', '', 'بعد does الفعل بدون s.']}]},
    {h: 'ترتيب الصفة والظرف',
     b: 'الصفة *قبل* الاسم في الإنجليزية: {a red car} (عكس العربي: سيارة حمراء).\nالظروف مثل {always}, {usually}, {never} تأتي *قبل* الفعل العادي و*بعد* فعل يكون:\n{She always drinks tea.} · {He is never late.}',
     ex: [['It is a beautiful city.', 'إنها مدينة جميلة.'], ['I usually wake up early.', 'عادةً أستيقظ مبكرًا.']],
     simple: 'الصفة تسبق الاسم دائمًا: {a big house}.\nalways وأخواتها: قبل الفعل، لكن بعد is/are.',
     ch: [{k: 'order', q: 'Choose the correct sentence.', o: ['He drinks always coffee.', 'He always drinks coffee.', 'Always he drinks coffee.'], a: 1, e: '{always} قبل الفعل العادي.', w: ['لا تفصل الظرف بين الفعل ومفعوله.', '', 'ليس هذا موقعه الطبيعي.']}]}
  ],
  pool: [
    {k: 'wh', q: '___ is your favourite teacher? — Mr. Saleh.', o: ['What', 'Who', 'Where'], a: 1, e: 'الجواب شخص ← {Who}.', w: ['What للأشياء.', '', 'Where للمكان.']},
    {k: 'wh', q: '___ did you go to bed late? — Because I was studying.', o: ['When', 'Why', 'How'], a: 1, e: 'الجواب بـ {Because} سبب ← {Why}.', w: ['When للوقت.', '', 'How للطريقة.']},
    {k: 'wh', q: '___ brothers do you have? — Three.', o: ['How much', 'How many', 'How long'], a: 1, e: 'عدد، و{brothers} معدود ← {How many}.', w: ['How much لغير المعدود والسعر.', '', 'How long للمدة.']},
    {k: 'wh', q: '___ does this jacket cost? — 200 riyals.', o: ['How many', 'How much', 'How often'], a: 1, e: 'سعر ← {How much}.', w: ['للعدد.', '', 'لعدد المرات.']},
    {k: 'wh', q: '___ do you visit your grandparents? — Every weekend.', o: ['How often', 'How long', 'How much'], a: 0, e: 'الجواب عدد مرات/تكرار ← {How often}.', w: ['', 'للمدة.', 'للسعر والكمية.']},
    {k: 'wh', q: '___ car is this? — It\'s my uncle\'s.', o: ['Who', 'Whose', 'Which'], a: 1, e: 'السؤال عن الملكية ← {Whose}.', w: ['Who لا يدل على الملكية.', '', 'Which للاختيار من مجموعة.']},
    {k: 'order', q: 'Choose the correct question.', o: ['What you did yesterday?', 'What did you do yesterday?', 'What did you did yesterday?'], a: 1, e: 'WH + did + فاعل + فعل بأصله.', w: ['ينقصها did والترتيب خطأ.', '', 'بعد did الفعل بأصله.']},
    {k: 'order', q: 'Choose the correct sentence.', o: ['She has a car black.', 'She has a black car.', 'She has black a car.'], a: 1, e: 'الصفة قبل الاسم: {a black car}.', w: ['هذا ترتيب عربي.', '', 'الأداة a قبل الصفة.']},
    {k: 'order', q: 'Choose the correct sentence.', o: ['They are usually busy.', 'They are busy usually are.', 'Usually are they busy.'], a: 0, e: 'الظرف يأتي بعد فعل يكون {are}.', w: ['', 'تكرار are وترتيب خاطئ.', 'ترتيب سؤال وليس جملة خبرية.']},
    {t: 'order', k: 'order', q: 'رتّب السؤال: لماذا تدرس الإنجليزية؟', words: ['Why', 'do', 'you', 'study', 'English?'], e: 'WH + do + فاعل + فعل.'},
    {t: 'order', k: 'order', q: 'رتّب الجملة: هي دائمًا تصل مبكرًا.', words: ['She', 'always', 'arrives', 'early'], e: 'الظرف always قبل الفعل العادي.'}
  ],
  words: [['favourite', 'المفضل'], ['cost', 'يكلّف'], ['jacket', 'جاكيت'], ['early', 'مبكرًا'], ['late', 'متأخر'], ['because', 'لأن'], ['grandparents', 'الجد والجدة'], ['beautiful', 'جميل']]
});
