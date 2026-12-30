/* ================= GYM MODULE — بيانات + واجهة ================= */
var GM_MUSCLES=[['all','كل التمارين'],['other','أخرى'],['chest','الصدر'],['back','الظهر'],['shoulders','الكتف'],['biceps','البايسبس'],['triceps','الترايسبس'],['legs','الأرجل'],['glutes','المؤخرة'],['core','البطن'],['calves','السمانة'],['forearms','الساعد']];
var GM_EQ=[['all','كل الأدوات'],['bar','بار'],['dumbbell','دمبل'],['cable','كابل'],['machine','جهاز'],['body','وزن الجسم']];
var GM_DIFF=['all','مبتدئ','متوسط','متقدم'];
var GM_EX=[
{id:'bench',n:'بنش برس بالبار',m:'chest',eq:'bar',d:'متوسط',t:['chest','triceps','shoulders'],a:'push',
 c:['كتفك مربوط للخلف واللوح على الأرض','البار بين حلمة الصدر وخط الكتف','ادفع والكوع مش مفتوح للخارج'],
 s:['اتمدد على البنش وثبّت القدمين','انزل بالبار لحد ما يلمس منتصف الصدر','ادفع لفوق لحد ما الكوع يبقى شبه مفرود'],
 p:['زوّد الوزن 2.5 كجم كل أسبوع','جرّب وقفة أضيق أو بنش مائل'],g:['بنش دمبل بوزن أخف','ضغط أرضي بوزن الجسم']},
{id:'db-bench',n:'بنش برس دمبل',m:'chest',eq:'dumbbell',d:'مبتدئ',t:['chest','triceps'],a:'push',
 c:['الدمبلين متوازيين والكوع 45 درجة','انزل بتحكم لآخر مدى مريح','اضغط من غير ما تخبط الوزنين في بعض'],
 s:['اقعد على البنش والدمبل على فخدك','اتمدد وأنزل الدمبل جنب صدرك','ادفع لفوق وقرّب الدمبلين بس مش يلمسوا'],
 p:['زوّد الوزن لما توصل 10 عدات مريحة','غيّر زاوية البنش'],g:['ضغط أرضي','تفتيح دمبل بوزن خفيف']},
{id:'fly',n:'تفتيح دمبل',m:'chest',eq:'dumbbell',d:'مبتدئ',t:['chest'],a:'raise',
 c:['الكوع ثابت مفرود شوية','الحركة من الكتف مش من الكوع','ارتاح في الآخر من غير شد على الكتف'],
 s:['اتمدد والدمبل فوق صدرك','افتح بإيديك على شكل قوس لحد مستوى الصدر','لمّ بإيديك ببطء كأنك بتحضن حاجة'],
 p:['زوّد العدات قبل الوزن','جرّبه على بنش مائل'],g:['تفتيح كابل','تفتيح بوزن الجسم على الأرض']},
{id:'pushup',n:'ضغط أرضي',m:'chest',eq:'body',d:'مبتدئ',t:['chest','triceps','core'],a:'push',
 c:['جسمك خط مستقيم من الكتف للكعب','الكوع 45 درجة مش مفتوح','شد بطنك ومؤخرتك'],
 s:['اتسند على كف إيديك أوسع من كتفك','انزل بصدرك لحد ما يقرب من الأرض','ادفع لفوق من غير ما ترفع وسطك'],
 p:['ارفع رجليك على درجة','ضيف وزن على ضهرك'],g:['ضغط على ركبك','ضغط بميل على الحيطة']},
{id:'pulldown',n:'سحب علوي',m:'back',eq:'cable',d:'مبتدئ',t:['back','biceps'],a:'pull',
 c:['اسحب بالكوع مش بالإيد','صدرك مرفوع وميل بسيط للخلف','انزل بالبار لحد أعلى صدرك'],
 s:['امسك البار أوسع من كتفك','اسحب لتحت مع ضم لوح الكتف','ارجع لفوق ببطء وتمدد'],
 p:['زوّد الوزن تدريجياً','جرّب قبضة ضيقة أو عكسية'],g:['سحب مطاطي','عقلة بمساعدة']},
{id:'row-seat',n:'تجديف أرضي',m:'back',eq:'cable',d:'مبتدئ',t:['back','biceps'],a:'pull',
 c:['ضهرك مستقيم مش متقوس','اسحب ناحية البطن السفلية','اضغط لوح الكتف في الآخر'],
 s:['اقعد وثبّت رجليك والظهر مستقيم','اسحب المقبض ناحية بطنك','ارجع ببطء وتمدد'],
 p:['زوّد الوزن','جرّب قبضة واحدة كل ناحية'],g:['تجديف بمطاط','تجديف بدمبل على بنش']},
{id:'row-bar',n:'تجديف بالبار',m:'back',eq:'bar',d:'متوسط',t:['back','biceps'],a:'pull',
 c:['ميل 45 درجة والضهر مستقيم','اسحب البار لبطنك السفلي','متستخدمش زخم الوسط'],
 s:['امسك البار والضهر مفرود','اسحب البار ناحية بطنك','انزل بتحكم'],
 p:['زوّد الوزن 2.5 كجم','جرّب قبضة عكسية'],g:['تجديف دمبل','تجديف جهاز']},
{id:'pullup',n:'عقلة',m:'back',eq:'body',d:'متقدم',t:['back','biceps'],a:'pull',
 c:['ابدأ من تمدد كامل','اسحب بالكوع للأسفل','انزل بتحكم من غير مرجيحة'],
 s:['امسك البار أوسع من كتفك','اسحب لحد ما ذقنك تعدي البار','انزل ببطء'],
 p:['ضيف وزن','جرّب قبضة ضيقة'],g:['سحب علوي','عقلة بمطاط مساعد']},
{id:'dl',n:'ديدليفت',m:'back',eq:'bar',d:'متقدم',t:['back','legs','core'],a:'hinge',
 c:['البار لازق في رجلك','ضهرك محايد ومشدود','ادفع بالأرض مش تسحب بالضهر'],
 s:['قف والبار فوق وسط قدمك','انزل بالوسط ورا وامسك البار','قف بالبار لازق في جسمك'],
 p:['زوّد الوزن تدريجياً','جرّب من على بلوك'],g:['ديدليفت روماني','رفعة أرضية بالدمبل']},
{id:'rdl',n:'ديدليفت روماني',m:'back',eq:'bar',d:'متقدم',t:['back','legs','glutes'],a:'hinge',
 c:['الركبة ثابتة شبه مستقيمة','الحركة من مفصل الوسط','حس بالشد في الخلفية'],
 s:['امسك البار واقف','انزل بالبار على رجلك بميل بسيط','ارجع لفوق بضم المؤخرة'],
 p:['زوّد الوزن','جرّب على ساق واحدة'],g:['ديدليفت روماني بالدمبل','هيب ثراست']},
{id:'ohp',n:'ضغط كتف عسكري',m:'shoulders',eq:'bar',d:'متوسط',t:['shoulders','triceps'],a:'press',
 c:['شد بطنك ومؤخرتك','البار يعدي وشك قريب','ادفع لفوق لحد ما الكوع يفرد'],
 s:['امسك البار على مستوى كتفك','ادفع لفوق من غير ما تتقوس','انزل بتحكم'],
 p:['زوّد الوزن','جرّب ضغط من الجلوس'],g:['ضغط دمبل','ضغط بمطاط']},
{id:'db-press',n:'ضغط كتف دمبل',m:'shoulders',eq:'dumbbell',d:'مبتدئ',t:['shoulders','triceps'],a:'press',
 c:['الكوع تحت الرسغ','متفتحش الكوع للجنب زيادة','شد بطنك'],
 s:['اقعد أو قف والدمبل عند كتفك','ادفع لفوق لحد ما يقربوا من بعض','انزل بتحكم'],
 p:['زوّد الوزن','جرّب بالتبادل'],g:['ضغط بمطاط','رفرفة جانبية']},
{id:'lat-raise',n:'رفرفة جانبية',m:'shoulders',eq:'dumbbell',d:'مبتدئ',t:['shoulders'],a:'raise',
 c:['ارفع لحد مستوى الكتف بس','ميل بسيط في الجسم','متستخدمش زخم'],
 s:['قف والدمبل جنبك','ارفع إيديك للجنب','انزل ببطء'],
 p:['زوّد العدات','جرّب رفرفة كابل'],g:['رفرفة بوزن أخف وبطء','رفرفة بمطاط']},
{id:'face-pull',n:'فيس بول',m:'shoulders',eq:'cable',d:'متوسط',t:['shoulders','back'],a:'pull',
 c:['اسحب ناحية وشك','الكوع أعلى من الرسغ','اضغط لوح الكتف في الآخر'],
 s:['ثبّت الكابل على مستوى الوش','اسحب الحبل ناحية عينك','ارجع ببطء'],
 p:['زوّد الوزن','جرّبه واقف على رجل واحدة'],g:['فيس بول بمطاط','تجديف عالي']},
{id:'curl-bar',n:'بايسبس بالبار',m:'biceps',eq:'bar',d:'مبتدئ',t:['biceps','forearms'],a:'curl',
 c:['الكوع ثابت جنب جسمك','مترفعش كتفك','انزل ببطء أكتر ما تطلع'],
 s:['امسك البار بقبضة سفلية','ارفع البار ناحية صدرك','انزل لحد التمدد الكامل'],
 p:['زوّد الوزن','جرّب قبضة أوسع'],g:['بايسبس دمبل','بايسبس مطاط']},
{id:'curl-db',n:'بايسبس دمبل',m:'biceps',eq:'dumbbell',d:'مبتدئ',t:['biceps'],a:'curl',
 c:['لف الرسغ في الآخر','الكوع ثابت','متسندش على ضهرك'],
 s:['قف والدمبل جنبك','ارفع واحدة ولف الرسغ','انزل وبادل'],
 p:['زوّد الوزن','جرّب بالتبادل مع ثبات'],g:['بايسبس مطاط','بايسبس بوزن الجسم']},
{id:'hammer',n:'بايسبس مطرقة',m:'biceps',eq:'dumbbell',d:'مبتدئ',t:['biceps','forearms'],a:'curl',
 c:['القبضة محايدة طول الحركة','الكوع ثابت','تحكم في النزول'],
 s:['امسك الدمبل بقبضة مطرقة','ارفع ناحية كتفك','انزل ببطء'],
 p:['زوّد الوزن','جرّب بالتبادل'],g:['مطرقة أخف','مطرقة بمطاط']},
{id:'pushdown',n:'تراي بالكابل',m:'triceps',eq:'cable',d:'مبتدئ',t:['triceps'],a:'push',
 c:['الكوع لازق في جسمك','افرد لحد الآخر','متتحركش بالكتف'],
 s:['امسك الحبل أو البار من فوق','افرد كوعك للأسفل','ارجع بتحكم'],
 p:['زوّد الوزن','جرّب حبل بدل بار'],g:['تراي بمطاط','تراي بوزن الجسم']},
{id:'skull',n:'تراي خلف الرأس',m:'triceps',eq:'dumbbell',d:'متوسط',t:['triceps'],a:'push',
 c:['الكوع ثابت وفوق','انزل خلف رأسك','مدد الكوع كامل'],
 s:['امسك دمبل بجوز إيد فوق راسك','انزل خلف راسك','افرد لفوق'],
 p:['زوّد الوزن','جرّب بار EZ'],g:['تراي كابل','تراي بدمبل واحد']},
{id:'dips',n:'ديبس',m:'triceps',eq:'body',d:'متقدم',t:['triceps','chest'],a:'push',
 c:['ميل بسيط للأمام','انزل لحد ما الكوع 90 درجة','متخبطش كتفك'],
 s:['اتسند على المتوازي','انزل بتحكم','ادفع لفوق'],
 p:['ضيف وزن','جرّب ديبس على حلق'],g:['ديبس بمطاط مساعد','تراي كابل']},
{id:'sq-bar',n:'سكوات بالبار',m:'legs',eq:'bar',d:'متوسط',t:['legs','glutes','core'],a:'squat',
 c:['البار على عضلة التراب مش على رقبتك','الركبة في اتجاه القدم','انزل لحد ما فخدك يوازي الأرض'],
 s:['قف والبار على كتفك','انزل بالوسط ورا مع شد بطنك','قف وادفع بالأرض'],
 p:['زوّد الوزن','جرّب وقفة أوسع'],g:['سكوات جوبلت','سكوات بوزن الجسم']},
{id:'sq-goblet',n:'سكوات جوبلت',m:'legs',eq:'dumbbell',d:'مبتدئ',t:['legs','glutes'],a:'squat',
 c:['الدمبل عند صدرك','الكوع جوه الركبة','ضهرك مستقيم'],
 s:['امسك دمبل قدام صدرك','انزل بين رجلك','قف بضغط على الكعب'],
 p:['زوّد الوزن','جرّب وقفة أضيق'],g:['سكوات بوزن الجسم','سكوات على كرسي']},
{id:'lp',n:'دفع أرجل بالجهاز',m:'legs',eq:'machine',d:'مبتدئ',t:['legs'],a:'push',
 c:['متقفلش ركبك في الآخر','القدم في نص المنصة','انزل بتحكم'],
 s:['اقعد والقدم على المنصة','ادفع لفوق من غير ما تقفل الركبة','ارجع ببطء'],
 p:['زوّد الوزن','جرّب قدم أعلى أو أوطى'],g:['سكوات جوبلت','دفع أرجل بوزن أقل']},
{id:'le',n:'تمديد أرجل',m:'legs',eq:'machine',d:'مبتدئ',t:['legs'],a:'raise',
 c:['ثبّت الوسط','افرد ببطء','متاخدش زخم'],
 s:['اقعد والوسادة على كعبك','افرد رجلك','انزل بتحكم'],
 p:['زوّد الوزن','جرّب وقفة ثانية في الآخر'],g:['تمديد بوزن أخف','سكوات بوزن الجسم']},
{id:'lc',n:'ثني أرجل',m:'legs',eq:'machine',d:'مبتدئ',t:['legs'],a:'curl',
 c:['ثبّت الوسط','اسحب بالخلفية مش بالوسط','انزل ببطء'],
 s:['اتمدد على الجهاز والوسادة على كعبك','اسحب كعبك ناحية مؤخرتك','ارجع بتحكم'],
 p:['زوّد الوزن','جرّب رجل واحدة'],g:['ثني بوزن أخف','ديدليفت روماني خفيف']},
{id:'lunge',n:'لانجز بالدمبل',m:'legs',eq:'dumbbell',d:'متوسط',t:['legs','glutes'],a:'lunge',
 c:['خطوة طويلة والركبة تحت الكاحل','الوسط مستقيم','ادفع بالرجل الأمامية'],
 s:['امسك دمبلين جنبك','خطوة لقدام وانزل','ارجع وبدّل'],
 p:['زوّد الوزن','جرّب لانجز في مكانه'],g:['لانجز بوزن الجسم','سكوات جوبلت']},
{id:'hip-thrust',n:'هيب ثراست',m:'glutes',eq:'bar',d:'متوسط',t:['glutes','legs'],a:'hinge',
 c:['الكتف مستند على البنش','اضغط بالمؤخرة في الآخر','الركبة 90 درجة في الآخر'],
 s:['اتسند بكتفك على البنش والبار على وسطك','انزل بالوسط','اضغط لفوق واعصر المؤخرة'],
 p:['زوّد الوزن','جرّب رجل واحدة'],g:['جسر المؤخرة على الأرض','هيب ثراست بوزن الجسم']},
{id:'plank',n:'بلانك',m:'core',eq:'body',d:'مبتدئ',t:['core'],a:'plank',
 c:['جسمك خط مستقيم','شد بطنك ومؤخرتك','متحبسش نفسك'],
 s:['اتسند على كوعك وأطراف قدمك','اثبت 30 لـ 60 ثانية','ارتاح وكرر'],
 p:['زوّد الوقت','جرّب بلانك جانبي'],g:['بلانك على ركبك','بلانك بميل على الحيطة']},
{id:'crunch',n:'كرانش',m:'core',eq:'body',d:'مبتدئ',t:['core'],a:'crunch',
 c:['الحركة من البطن مش من الرقبة','مترفعش ضهرك كله','زفير في الرفع'],
 s:['اتمدد على ضهرك والركبة مثنية','ارفع كتفك عن الأرض','انزل ببطء'],
 p:['زوّد العدات','جرّب كرانش بكابل'],g:['كرانش أصغر مدى','شد بطن واقف']},
{id:'leg-raise',n:'رفع أرجل',m:'core',eq:'body',d:'متوسط',t:['core'],a:'crunch',
 c:['ضهرك لازق في الأرض','انزل ببطء','متخليش وسطك يتقوس'],
 s:['اتمدد واديكي جنبك','ارفع رجليك لفوق','انزل من غير ما تلمس الأرض'],
 p:['ارفع رجلك مفرودة','زوّد العدات'],g:['رفع ركب','بلانك']},
{id:'calf-stand',n:'سمانة واقف',m:'calves',eq:'machine',d:'مبتدئ',t:['calves'],a:'calf',
 c:['مدى كامل تحت وفوق','توقف في الآخر','بطء في النزول'],
 s:['قف على طرف المنصة','انزل بكعبك تحت','اطلع على أطراف صوابعك'],
 p:['زوّد الوزن','جرّب رجل واحدة'],g:['سمانة على درجة','سمانة بوزن الجسم']},
{id:'calf-seat',n:'سمانة جالس',m:'calves',eq:'machine',d:'مبتدئ',t:['calves'],a:'calf',
 c:['الركبة 90 درجة','مدى كامل','توقف فوق'],
 s:['اقعد والوسادة على ركبك','ارفع كعبك','انزل ببطء'],
 p:['زوّد الوزن','جرّب وقفة ثانية'],g:['سمانة جالس بوزن أخف','سمانة واقف']},
{id:'wrist-curl',n:'رست كيرل',m:'forearms',eq:'dumbbell',d:'مبتدئ',t:['forearms'],a:'curl',
 c:['الساعد مستند','الحركة من الرسغ بس','مدى كامل'],
 s:['اتسند بساعدك على فخدك','ارفع الرسغ لفوق','انزل ببطء'],
 p:['زوّد الوزن','جرّب رست عكسي'],g:['رست بوزن أخف','قبضة مطاط']}
];
var GM={ecorMus:'',ecorFrom:'',ecorView:'f',view:'hub',bucket:'',cat:'all',q:'',eq:'all',df:'all',open:'',day:-1,ex:'',left:0,timer:null,lvl:'w',sysPrev:'',limit:12,pq:'',pcat:'all',plimit:12};
var GM_SPLITS=[
 ['push','Push','دفع','صدر · كتف · ترايسبس',['chest','shoulders','triceps']],
 ['pull','Pull','سحب','ظهر · بايسبس · ساعد',['back','biceps','forearms']],
 ['legs','Legs','أرجل','أرجل · سمانة · مؤخرة',['legs','glutes','calves']],
 ['abs','بطن','بطن','بطن ووسط',['core']],
 ['arms','ذراعين','ذراعين','بايسبس · ترايسبس',['biceps','triceps','forearms']],
 ['full','كامل الجسم','كامل الجسم','كل الجسم في جلسة',['chest','back','legs','shoulders','core']]];
var GM_TPL={
 push:[{id:'bench',sets:4,reps:'8-10'},{id:'ohp',sets:3,reps:'8-10'},{id:'fly',sets:3,reps:'12'},{id:'pushdown',sets:3,reps:'12'}],
 pull:[{id:'pulldown',sets:4,reps:'10'},{id:'row-bar',sets:3,reps:'8'},{id:'curl-bar',sets:3,reps:'10-12'},{id:'face-pull',sets:3,reps:'15'}],
 legs:[{id:'sq-bar',sets:4,reps:'6-8'},{id:'rdl',sets:3,reps:'8'},{id:'lunge',sets:3,reps:'10'},{id:'calf-stand',sets:4,reps:'15'}],
 upper:[{id:'bench',sets:4,reps:'8'},{id:'row-bar',sets:4,reps:'8'},{id:'ohp',sets:3,reps:'10'},{id:'pulldown',sets:3,reps:'10'}],
 lower:[{id:'sq-bar',sets:4,reps:'6-8'},{id:'rdl',sets:3,reps:'8'},{id:'lunge',sets:3,reps:'10'},{id:'calf-stand',sets:4,reps:'15'}],
 full:[{id:'sq-bar',sets:3,reps:'8'},{id:'bench',sets:3,reps:'8'},{id:'row-bar',sets:3,reps:'10'},{id:'ohp',sets:3,reps:'10'},{id:'plank',sets:3,reps:'45ث'}],
 A:[{id:'sq-bar',sets:5,reps:'5'},{id:'bench',sets:5,reps:'5'},{id:'row-bar',sets:5,reps:'5'}],
 B:[{id:'sq-bar',sets:5,reps:'5'},{id:'ohp',sets:5,reps:'5'},{id:'dl',sets:1,reps:'5'}],
 chest:[{id:'bench',sets:4,reps:'8-10'},{id:'db-bench',sets:3,reps:'10'},{id:'fly',sets:3,reps:'12'},{id:'dips',sets:3,reps:'10'}],
 back:[{id:'pulldown',sets:4,reps:'10'},{id:'row-bar',sets:4,reps:'8'},{id:'row-seat',sets:3,reps:'12'},{id:'pullup',sets:3,reps:'6-8'}],
 shoulders:[{id:'ohp',sets:4,reps:'8'},{id:'db-press',sets:3,reps:'10'},{id:'lat-raise',sets:3,reps:'12-15'},{id:'face-pull',sets:3,reps:'15'}],
 arms:[{id:'curl-bar',sets:3,reps:'10-12'},{id:'hammer',sets:3,reps:'12'},{id:'pushdown',sets:3,reps:'12'},{id:'skull',sets:3,reps:'12'}]};
var GM_SYS=[
 {id:'ppl',name:'Push Pull Legs',sub:'6 أيام · دفع / سحب / أرجل مرتين',days:{'6':'push','0':'pull','1':'legs','3':'push','4':'pull','5':'legs'}},
 {id:'ul',name:'Upper / Lower',sub:'4 أيام · علوي وسفلي',days:{'6':'upper','0':'lower','3':'upper','4':'lower'}},
 {id:'fb',name:'Full Body',sub:'3 أيام · جسم كامل',days:{'6':'full','1':'full','3':'full'}},
 {id:'s5',name:'5×5',sub:'3 أيام · قوة',days:{'6':'A','1':'B','3':'A'}},
 {id:'bro',name:'Bro Split',sub:'5 أيام · عضلة في اليوم',days:{'6':'chest','0':'back','1':'shoulders','2':'legs','3':'arms'}}];
var GM_DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

function gmAll(){
 var base=GM_EX.concat((typeof GM_LIB!=='undefined')?GM_LIB:[]);
 var lib=S.gym.lib||[];
 var ids={}; base.forEach(function(e){ ids[e.id]=1; });
 return base.concat(lib.filter(function(x){ return !ids[x.id]; }));
}
function gmById(id){ var a=gmAll(); for(var i=0;i<a.length;i++){ if(a[i].id===id) return a[i]; } return null; }
function gmMusKey(k){ if(!k||k==='undefined'||k==='null'||k==='') return 'other'; for(var i=0;i<GM_MUSCLES.length;i++){ if(GM_MUSCLES[i][0]===k) return k; } return 'other'; }
function gmMuscleName(k){ var kk=gmMusKey(k); for(var i=0;i<GM_MUSCLES.length;i++){ if(GM_MUSCLES[i][0]===kk) return GM_MUSCLES[i][1]; } return 'أخرى'; }
function gmEqName(k){ for(var i=0;i<GM_EQ.length;i++){ if(GM_EQ[i][0]===k) return GM_EQ[i][1]; } return k; }
function gmFiltered(){
 var q=(GM.q||'').trim();
 var sp=null; GM_SPLITS.forEach(function(x){ if(x[0]===GM.bucket) sp=x; });
 return gmAll().filter(function(e){
  if(sp&&sp[4].indexOf(e.m)<0) return false;
  if(GM.cat!=='all'&&e.m!==GM.cat) return false;
  if(GM.eq!=='all'&&e.eq!==GM.eq) return false;
  if(GM.df!=='all'&&e.d!==GM.df) return false;
  if(q&&(e.n+' '+(e.en||'')+' '+gmMuscleName(e.m)+' '+gmEqName(e.eq)).toLowerCase().indexOf(q.toLowerCase())<0) return false;
  return true;
 });
}
function gmPreview(a){
 return '<svg class="pv pv-'+a+'" viewBox="0 0 64 68" aria-hidden="true"><g class="pv-fig">'
  +'<circle class="pv-head" cx="32" cy="9" r="5.2"/>'
  +'<rect class="pv-torso" x="26" y="15" width="12" height="19" rx="5"/>'
  +'<g class="pv-arm pv-armL"><rect x="20.5" y="16" width="4.6" height="15" rx="2.3"/></g>'
  +'<g class="pv-arm pv-armR"><rect x="38.9" y="16" width="4.6" height="15" rx="2.3"/></g>'
  +'<g class="pv-leg pv-legL"><rect x="26.4" y="34" width="5" height="19" rx="2.5"/></g>'
  +'<g class="pv-leg pv-legR"><rect x="32.6" y="34" width="5" height="19" rx="2.5"/></g>'
  +'</g></svg>';
}
function gmFigure(side){
 var f=side==='f',id=f?'F':'B';
 function R(x,y,w,h,rx){ return '<rect class="skin" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>'; }
 var skin='';
 /* head + neck + torso + pelvis */
 skin+='<circle class="skin" cx="60" cy="17" r="11.5"/>';
 skin+=R(55,27,10,8,3);
 skin+='<path class="skin" d="M45 34 Q60 29 75 34 L83 50 Q85 74 80 96 L40 96 Q35 74 37 50 Z"/>';
 skin+='<path class="skin" d="M40 96 L80 96 L75 118 Q60 123 45 118 Z"/>';
 /* arms */
 skin+='<g transform="rotate(9 29 40)">'+R(24,38,10,36,5)+R(20,72,9,32,4.5)+'<circle class="skin" cx="24" cy="108" r="5.4"/></g>';
 skin+='<g transform="rotate(-9 91 40)">'+R(86,38,10,36,5)+R(91,72,9,32,4.5)+'<circle class="skin" cx="96" cy="108" r="5.4"/></g>';
 /* legs */
 skin+=R(45,114,12,44,6)+R(46,156,10,36,5)+R(43,190,17,7,3.5);
 skin+=R(63,114,12,44,6)+R(64,156,10,36,5)+R(60,190,17,7,3.5);
 var m='';
 if(f){
  m+='<path class="mus m-chest" d="M47 40 Q53 34 59 41 L59 58 Q52 63 47 57 Z"/>'
    +'<path class="mus m-chest" d="M73 40 Q67 34 61 41 L61 58 Q68 63 73 57 Z"/>';
  m+='<rect class="mus m-abs" x="53.5" y="62" width="5.4" height="7.4" rx="2"/><rect class="mus m-abs" x="61.1" y="62" width="5.4" height="7.4" rx="2"/>'
    +'<rect class="mus m-abs" x="53.5" y="71.4" width="5.4" height="7.4" rx="2"/><rect class="mus m-abs" x="61.1" y="71.4" width="5.4" height="7.4" rx="2"/>'
    +'<rect class="mus m-abs" x="53.5" y="80.8" width="5.4" height="7.4" rx="2"/><rect class="mus m-abs" x="61.1" y="80.8" width="5.4" height="7.4" rx="2"/>';
  m+='<ellipse class="mus m-shoulders" cx="41" cy="43" rx="8.6" ry="7.4"/><ellipse class="mus m-shoulders" cx="79" cy="43" rx="8.6" ry="7.4"/>';
  m+='<g transform="rotate(9 29 40)"><ellipse class="mus m-biceps" cx="29" cy="58" rx="5.2" ry="11.5"/></g>'
    +'<g transform="rotate(-9 91 40)"><ellipse class="mus m-biceps" cx="91" cy="58" rx="5.2" ry="11.5"/></g>';
  m+='<g transform="rotate(9 29 40)"><ellipse class="mus m-forearms" cx="24.5" cy="88" rx="4.8" ry="12.5"/></g>'
    +'<g transform="rotate(-9 91 40)"><ellipse class="mus m-forearms" cx="95.5" cy="88" rx="4.8" ry="12.5"/></g>';
  m+='<rect class="mus m-quads" x="45.8" y="118" width="10.4" height="35" rx="5"/><rect class="mus m-quads" x="63.8" y="118" width="10.4" height="35" rx="5"/>';
  m+='<ellipse class="mus m-calves" cx="51" cy="171" rx="5" ry="13"/><ellipse class="mus m-calves" cx="69" cy="171" rx="5" ry="13"/>';
 } else {
  m+='<path class="mus m-traps" d="M52 30 Q60 26 68 30 L74 43 L46 43 Z"/>';
  m+='<path class="mus m-lats" d="M47 45 Q40 56 43 74 L46 84 L53 84 L53 45 Z"/>'
    +'<path class="mus m-lats" d="M73 45 Q80 56 77 74 L74 84 L67 84 L67 45 Z"/>';
  m+='<g transform="rotate(9 29 40)"><ellipse class="mus m-triceps" cx="29" cy="58" rx="5.2" ry="11.5"/></g>'
    +'<g transform="rotate(-9 91 40)"><ellipse class="mus m-triceps" cx="91" cy="58" rx="5.2" ry="11.5"/></g>';
  m+='<path class="mus m-glutes" d="M47 100 Q60 96 60 106 L60 114 Q51 117 47 110 Z"/>'
    +'<path class="mus m-glutes" d="M73 100 Q60 96 60 106 L60 114 Q69 117 73 110 Z"/>';
  m+='<rect class="mus m-hams" x="45.8" y="118" width="10.4" height="33" rx="5"/><rect class="mus m-hams" x="63.8" y="118" width="10.4" height="33" rx="5"/>';
  m+='<ellipse class="mus m-calves" cx="51" cy="171" rx="5" ry="13"/><ellipse class="mus m-calves" cx="69" cy="171" rx="5" ry="13"/>';
 }
 return '<svg class="gym-fig fig-'+side+'" viewBox="0 0 120 202" aria-hidden="true"><defs>'
  +'<linearGradient id="gmG'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36D5F2"/><stop offset=".55" stop-color="#A855F7"/><stop offset="1" stop-color="#EC4899"/></linearGradient>'
  +'<filter id="gmGlow'+id+'" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
  +'</defs>'+skin+m+'</svg>';
}
function gmAnatomy(targets){
 var t=targets||[];
 function fig(side){
  var svg=gmFigure(side),front=(side==='f');
  var keys=front?['chest','abs','shoulders','biceps','forearms','quads','calves']:['traps','lats','triceps','glutes','hams','calves'];
  keys.forEach(function(k){
   var on=t.indexOf(k)>=0||(k==='abs'&&t.indexOf('core')>=0)||(k==='hams'&&t.indexOf('legs')>=0)||(k==='quads'&&t.indexOf('legs')>=0)||(k==='traps'&&t.indexOf('back')>=0)||(k==='lats'&&t.indexOf('back')>=0);
   if(on) svg=svg.split('class="mus m-'+k+'"').join('class="mus m-'+k+' on"');
  });
  return svg;
 }
 return '<div class="ev-figs">'+fig('f')+fig('b')+'</div>'
  +'<div class="ev-legend"><span><i style="background:#36D5F2"></i>عضلة مستهدفة</span><span><i style="background:#1b3a55"></i>باقي الجسم</span></div>';
}
function gmPR(id){
 var best=0,dates=Object.keys(S.gym.sessions||{});
 dates.forEach(function(d){ var s=(S.gym.sessions[d]||{})[id]||[]; s.forEach(function(x){ if(x.w>best) best=x.w; }); });
 return best;
}
function gmDaySets(id,d){ var s=(S.gym.sessions[d||TODAY()]||{})[id]||[]; return s; }
function gmPlan(){ if(!S.gym.plan){ S.gym.plan=gmDefaultPlan(); save(); } return S.gym.plan; }
function gmDefaultPlan(){
 return {'6':[{id:'bench',sets:4,reps:'8-10'},{id:'ohp',sets:3,reps:'8-10'},{id:'lat-raise',sets:3,reps:'12-15'},{id:'pushdown',sets:3,reps:'12'}],
  '0':[{id:'pulldown',sets:4,reps:'10'},{id:'row-seat',sets:3,reps:'10-12'},{id:'curl-bar',sets:3,reps:'10-12'},{id:'face-pull',sets:3,reps:'15'}],
  '1':[{id:'sq-bar',sets:4,reps:'6-8'},{id:'rdl',sets:3,reps:'8'},{id:'lunge',sets:3,reps:'10'},{id:'calf-stand',sets:4,reps:'15'}],
  '2':[],'3':[{id:'db-bench',sets:4,reps:'10'},{id:'db-press',sets:3,reps:'10'},{id:'fly',sets:3,reps:'12'},{id:'skull',sets:3,reps:'12'}],
  '4':[{id:'row-bar',sets:4,reps:'8'},{id:'pullup',sets:3,reps:'6-8'},{id:'hammer',sets:3,reps:'12'},{id:'plank',sets:3,reps:'45ث'}],
  '5':[]};
}
function gmSplit(id){ var r=null; GM_SPLITS.forEach(function(x){ if(x[0]===id) r=x; }); return r; }
function gmCustom(){ if(!S.gym.custom) S.gym.custom={name:'',days:[],items:[]}; return S.gym.custom; }
function gmSysById(id){ var r=null; GM_SYS.forEach(function(x){ if(x.id===id) r=x; }); return r; }
function gmDayName(i){ return GM_DAYS[i]; }
function gmTodayPlan(){ var p=gmPlan(),k=String(parseD(TODAY()).getDay()); return p[k]||[]; }
function gmActiveName(){
 var id=S.gym.sys;
 if(id==='custom'){ var c=gmCustom(); return c.name||'نظام خاص بيا'; }
 var sy=gmSysById(id); return sy?sy.name:'';
}
function gmTodayLine(){
 var arr=gmTodayPlan(),n=gmActiveName();
 if(!arr.length) return '<div class="gm-today rest"><b>يوم راحة</b><span>'+(n?n+' · ':'')+'مفيش تمرين النهاردة</span></div>';
 return '<div class="gm-today"><b>النهاردة</b><span>'+(n?n+' · ':'')+arr.length+' تمارين · '+arr.reduce(function(a,x){ return a+(x.sets||0); },0)+' مجموعة</span></div>';
}
function gmHub(){
 var all=gmAll().length;
 var cards=[
  ['train','التمارين','Push · Pull · Legs · بطن',all+' تمرين بالشرح'],
  ['mus','المجسم','اضغط على العضلة تشوف تمارينها بالفيديو','21 منطقة · 54 تمرين'],
  ['sys','نظامك','أنظمة جاهزة أو نظام بتاعك',gmActiveName()||'اختار نظام'],
  ['log','متابعة','أيامك · عداتك · أوزانك','سجل التمرين'],
  ['lvl','المستوى','تقدمك بالأرقام','آخر أسبوع · شهر · كل الوقت']
 ];
 return gmTodayLine()+'<div class="gm-hub">'+cards.map(function(c){
  return '<button class="hub-card" data-act="gm" data-a="view" data-v="'+c[0]+'">'
   +'<span class="hc-ic">'+({train:'<svg viewBox="0 0 24 24"><path d="M4 9v6M8 7v10M16 7v10M20 9v6M8 12h8"/></svg>',
     sys:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
     log:'<svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16M8 15l4-5 3 3 4-6"/></svg>',
     lvl:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V5M19 20v-6"/></svg>',mus:'<svg viewBox="0 0 24 24"><circle cx="12" cy="4.6" r="2"/><path d="M8.5 9h7l-1.2 5.2L12 15v6M12 15l-3.2 6M15.5 9l1 4"/></svg>'})[c[0]]+'</span>'
   +'<span class="hc-tx"><b>'+c[1]+'</b><i>'+c[2]+'</i><em>'+c[3]+'</em></span>'
   +'<span class="hc-ar">‹</span></button>';
 }).join('')+'</div>';
}
function gmTrain(){
 if(!GM.bucket){
  return '<div class="gm-hint" style="margin:0 2px 10px">اختار القسم اللي بتتمرنه.</div><div class="bucket-grid">'
   +GM_SPLITS.map(function(sp){
    var n=gmAll().filter(function(e){ return sp[4].indexOf(e.m)>=0; }).length;
    return '<button class="bucket" data-act="gm" data-a="bucket" data-v="'+sp[0]+'">'
     +'<span class="bk-tag">'+sp[1]+'</span><b>'+sp[2]+'</b><i>'+sp[3]+'</i><em>'+n+' تمرين</em></button>';
   }).join('')+'</div>';
 }
 var sp=gmSplit(GM.bucket)||['','','','',[]];
 var eqs=GM_EQ.map(function(q){ return '<option value="'+q[0]+'"'+(GM.eq===q[0]?' selected':'')+'>'+q[1]+'</option>'; }).join('');
 var dfs=GM_DIFF.map(function(q){ return '<option value="'+q+'"'+(GM.df===q?' selected':'')+'>'+(q==='all'?'كل المستويات':q)+'</option>'; }).join('');
 return '<div class="gm-filters">'
  +'<div class="gm-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>'
  +'<input data-gm="q" type="search" value="'+esc(GM.q)+'" placeholder="دوّر في '+esc(sp[2])+'"></div>'
  +'<select class="gm-sel" data-act="gm" data-a="eq">'+eqs+'</select>'
  +'<select class="gm-sel" data-act="gm" data-a="df">'+dfs+'</select>'
  +'<span class="gm-sub" id="gmCount" style="align-self:center;margin:0">'+gmFiltered().length+' تمرين</span></div>'
  +'<div id="gmGrid">'+gmGridHTML()+'</div>';
}
function gmSys(){
 var cur=S.gym.sys||'';
 var h='<div class="gm-hint" style="margin:0 2px 10px">اختار النظام اللي بتلعب بيه، أو اعمل نظام بتاعك.</div>';
 h+='<div class="sys-list">'+GM_SYS.map(function(sy){
  var on=cur===sy.id, nd=Object.keys(sy.days).length;
  return '<div class="sys-card'+(on?' on':'')+'"><div class="sys-top"><b>'+esc(sy.name)+'</b><span class="sys-days">'+nd+' أيام</span></div>'
   +'<i>'+esc(sy.sub)+'</i>'
   +'<div class="sys-wk">'+GM_DAYS.map(function(nm,i){ var k=String(i), t=sy.days[k];
      return '<span class="wd'+(t?' on':'')+'">'+nm+(t?' · '+({push:'دفع',pull:'سحب',legs:'أرجل',upper:'علوي',lower:'سفلي',full:'كامل',A:'A',B:'B',chest:'صدر',back:'ظهر',shoulders:'كتف',arms:'ذراع'}[t]||''):'')+'</span>'; }).join('')+'</div>'
   +'<div style="display:flex;gap:8px;margin-top:10px">'
   +'<button class="gm-btn '+(on?'':'solid')+'" data-act="gm" data-a="apply" data-v="'+sy.id+'" style="flex:1">'+(on?'شغّال دلوقتي':'شغّله')+'</button>'
   +'<button class="gm-btn" data-act="gm" data-a="sysprev" data-v="'+sy.id+'" style="flex:1">شوف تفاصيله</button></div></div>';
 }).join('')+'</div>';
 var c=gmCustom(), has=c.items.length>0;
 h+='<div class="sys-card custom'+(cur==='custom'?' on':'')+'"><div class="sys-top"><b>نظام خاص بيا</b><span class="sys-days">'+(has?c.days.length+' أيام':'لسه فاضي')+'</span></div>'
  +'<i>'+(has?esc(c.name||'بدون اسم')+' · '+c.items.length+' تمارين':'سمّيه، حدد تمارينه وعداته وأيامه')+'</i>'
  +'<div style="display:flex;gap:8px;margin-top:10px">'
  +'<button class="gm-btn '+(has?'':'solid')+'" data-act="gm" data-a="view" data-v="custom" style="flex:1">'+(has?'عدّل نظامك':'اعمل نظامك')+'</button>'
  +(has?'<button class="gm-btn solid" data-act="gm" data-a="apply" data-v="custom" style="flex:1">شغّله</button><button class="gm-btn" data-act="gm" data-a="sysprev" data-v="custom" style="flex:1">شوف تفاصيله</button>':'')+'</div></div>';
 return h;
}
function gmCustomView(){
 var c=gmCustom();
 var h='<div class="sys-card custom"><div class="sys-top"><b>نظام خاص بيا</b><span class="sys-days">'+c.items.length+' تمارين</span></div>'
  +'<div class="gm-field"><label>اسم النظام</label><input data-gm="cname" value="'+esc(c.name)+'" placeholder="مثال: نظام الصيف"></div>'
  +'<div class="gm-field"><label>أيام التمرين</label><div class="daychips">'
  +GM_DAYS.map(function(nm,i){ var on=c.days.indexOf(i)>=0;
     return '<button class="dchip'+(on?' on':'')+'" data-act="gm" data-a="cday" data-v="'+i+'">'+nm+'</button>'; }).join('')+'</div></div>'
  +'<div class="gm-field"><label>التمارين</label>';
 h+='<div class="cust-list">';
 if(!c.items.length) h+='<div class="gm-hint" style="margin:0 0 8px">لسه مفيش تمارين. ضيف من تحت.</div>';
 h+=c.items.map(function(x,i){ var e=gmById(x.id);
   return '<div class="citem"><span class="ci-n">'+(e?esc(e.n):'تمرين')+'</span>'
    +'<input type="number" inputmode="numeric" value="'+(x.sets||3)+'" data-gm="csets" data-i="'+i+'" placeholder="مجموعات">'
    +'<input value="'+esc(x.reps||'10')+'" data-gm="creps" data-i="'+i+'" placeholder="عدات">'
    +'<button class="ci-x" data-act="gm" data-a="cdel" data-v="'+i+'">✕</button></div>'; }).join('')
  +'<button class="cust-add" data-act="gm" data-a="view" data-v="pick">ضيف تمرين من المكتبة</button>'
  +'</div></div>'
  +'<div class="cust-acts">'
  +'<div class="gm-hint" style="margin:0 2px 8px;text-align:center">'+gmAll().length+' تمرين في المكتبة · '+c.items.length+' في نظامك</div>'
  +'<button class="gm-btn solid" data-act="gm" data-a="csave" style="width:100%">احفظ وشغّل النظام</button></div></div>';
 return h;
}
function gmCard(e){
 var on=GM.open===e.id;
 return '<button class="gym-card'+(on?' on':'')+'" data-act="gm" data-a="open" data-v="'+e.id+'">'
  +'<span class="ex-badge">'+esc(gmMuscleName(e.m))+'</span>'
  +'<span class="ex-n">'+esc(e.n)+'</span>'
  +(e.en?'<span class="ex-en">'+esc(e.en)+'</span>':'')
  +'<span class="ex-m">'+esc(gmEqName(e.eq))+' · '+esc(e.d)+'</span></button>';
}
function gmGridHTML(){
 var list=gmFiltered();
 if(!list.length) return '<div class="gym-empty">مفيش تمرين بالفلتر ده. جرّب تغيّر البحث أو القسم.</div>';
 var lim=GM.limit||12, shown=list.slice(0,lim);
 var h='<div class="exercise-grid">'+shown.map(gmCard).join('')+'</div>';
 if(list.length>lim) h+='<button class="gm-more" data-act="gm" data-a="more">شوف المزيد · فاضل '+(list.length-lim)+' تمرين</button>';
 return h;
}
function gmLibrary(){
 var cats=GM_MUSCLES.map(function(c){
  var n=gmAll().filter(function(e){ return c[0]==='all'||e.m===c[0]; }).length;
  return '<button class="cat'+(GM.cat===c[0]?' on':'')+'" data-act="gm" data-a="cat" data-v="'+c[0]+'">'+c[1]+'<b>'+n+'</b></button>';
 }).join('');
 var eqs=GM_EQ.map(function(q){ return '<option value="'+q[0]+'"'+(GM.eq===q[0]?' selected':'')+'>'+q[1]+'</option>'; }).join('');
 var dfs=GM_DIFF.map(function(q){ return '<option value="'+q+'"'+(GM.df===q?' selected':'')+'>'+(q==='all'?'كل المستويات':q)+'</option>'; }).join('');
 return '<div class="gm-body"><div class="gym-side">'+cats+'</div><div class="gm-main">'
  +'<div class="gm-filters">'
  +'<div class="gm-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>'
  +'<input data-gm="q" type="search" value="'+esc(GM.q)+'" placeholder="دوّر على تمرين أو عضلة"></div>'
  +'<select class="gm-sel" data-act="gm" data-a="eq">'+eqs+'</select>'
  +'<select class="gm-sel" data-act="gm" data-a="df">'+dfs+'</select>'
  +'<span class="gm-sub" id="gmCount" style="align-self:center;margin:0">'+gmFiltered().length+' تمرين</span>'
  +'</div><div id="gmGrid">'+gmGridHTML()+'</div></div></div>';
}

var GM_FIG={"front":{"chest_up":"M381,281 394,283 399,286 416,290 468,313 488,324 514,350 477,295 469,289 429,271 408,274 389,274ZM338,281 330,274 311,274 290,271 250,289 242,295 205,350 231,324 251,313 303,290 320,286 325,283Z","chest_mid":"M363,366 364,371 372,377 375,377 377,374 386,369 412,363 428,366 433,371 447,369 463,370 471,361 475,351 486,341 491,339 504,341 488,325 462,311 416,291 381,282 367,318 367,344ZM356,366 352,344 352,318 338,282 303,291 257,311 231,325 214,343 224,338 233,341 244,351 248,361 256,370 272,369 286,371 291,366 307,363 333,369 342,374 344,377 347,377 355,371Z","chest_low":"M495,340 486,342 476,351 456,391 454,391 451,387 433,388 422,375 412,374 386,378 376,389 367,389 368,395 393,415 406,420 417,420 420,423 432,421 432,428 436,431 440,431 435,439 434,446 461,410 469,371 481,350 486,344ZM224,339 236,347 250,371 258,410 285,446 284,439 279,431 283,431 287,428 287,421 299,423 302,420 313,420 326,415 351,395 352,389 343,389 333,378 307,374 297,375 286,388 268,387 265,391 263,391 243,351 233,342Z","delt_front":"M434,266 434,270 441,275 469,288 478,295 510,341 526,370 526,330 522,301 510,279 500,271 487,266 478,258 468,259 467,262 449,264 444,263ZM285,266 276,263 265,263 263,261 258,262 257,260 241,258 232,266 219,271 209,279 197,301 193,330 193,370 209,341 241,295 250,288 278,275 285,270Z","delt_side":"M496,264 491,267 500,270 511,279 523,301 527,330 527,372 531,378 544,350 546,324 543,307 536,291 520,270 511,265ZM223,264 208,265 199,270 183,291 176,307 173,324 175,350 188,378 192,372 192,330 196,301 208,279 219,270 228,267Z","delt_rear":"M540,360 531,379 535,389 539,381ZM179,360 180,381 184,389 188,379Z","biceps":"M494,341 491,372 492,394 498,433 507,458 529,499 534,524 544,536 540,520 540,501 546,455 540,409 533,386 516,353 505,343 501,341ZM223,340 213,344 203,353 186,386 178,413 173,455 179,501 179,520 175,536 185,524 190,499 212,458 221,433 227,394 228,372 226,342Z","brachialis":"M505,453 506,473 512,493 522,512 533,523 528,499 512,470ZM214,453 213,458 191,499 186,523 197,512 207,493 213,473ZM541,410 547,455 541,501 541,520 545,536 546,519 552,488 552,464 546,421ZM178,410 173,421 167,464 167,488 173,519 174,536 178,520 178,501 172,455Z","forearm":"M553,478 546,537 544,537 531,521 521,512 516,503 515,512 512,514 509,513 507,516 507,562 512,589 527,639 545,685 551,732 552,729 556,728 557,733 563,736 552,773 548,779 550,784 546,805 543,808 543,811 544,808 547,809 547,812 548,811 551,783 555,780 559,780 563,783 564,816 562,822 564,818 567,819 567,822 565,810 565,783 568,782 569,775 573,774 578,786 582,827 583,823 585,823 587,827 584,820 579,789 579,782 583,781 584,778 590,780 600,805 604,823 604,821 607,820 610,825 604,815 592,782 593,779 597,779 594,769 572,733 576,727 571,713 565,686 568,638 572,638 576,677 588,709 586,717 590,714 589,704 582,685 579,656 581,621 580,572 577,545 572,524 563,498ZM166,478 156,498 147,524 142,545 139,572 138,621 140,656 137,685 130,704 129,714 133,717 131,709 143,677 147,638 151,638 154,686 148,713 143,727 147,733 125,769 122,779 126,779 127,782 115,815 109,825 112,820 114,820 115,823 119,805 129,780 135,778 136,781 140,782 140,789 135,820 132,827 133,824 136,823 137,828 141,786 146,774 150,775 151,782 154,783 154,810 152,822 153,818 155,818 157,822 155,816 156,783 160,780 164,780 168,783 171,811 173,808 175,808 176,811 176,808 173,805 169,784 171,779 167,773 156,736 162,733 163,728 167,729 168,732 174,685 192,639 207,589 212,562 212,516 210,513 207,514 204,512 203,503 198,512 188,521 179,533 173,537Z","triceps":"M492,399 490,407 491,425 501,465 503,488 511,507 515,500 506,478 504,450 497,433ZM227,399 222,433 215,450 213,478 204,500 208,507 216,488 217,471 228,426 229,407Z","back_mid":"M484,347 475,363 477,365 476,372 483,365 487,356ZM235,347 232,356 236,365 243,372 242,365 244,363Z","lats":"M487,357 484,365 476,373 478,392 476,402 478,409 478,426 474,435 474,454 470,462 471,476 482,440 492,398 490,363ZM232,357 229,363 227,398 237,440 248,476 249,462 245,454 245,435 241,426 241,409 243,406 241,392 243,373 235,365Z","abs":"M374,401 369,407 367,407 365,417 367,543 364,669 362,692 363,727 365,724 369,724 380,714 393,706 403,707 422,690 423,681 427,674 426,671 423,671 412,679 409,678 416,665 414,664 414,661 424,644 423,640 416,640 422,611 418,604 418,596 423,559 423,540 421,532 423,516 422,486 425,472 425,452 423,450 420,436 422,435 424,424 420,424 417,421 406,421 393,416ZM345,401 326,416 313,421 302,421 299,424 295,424 297,435 299,436 296,451 294,453 294,472 297,486 296,516 298,532 296,540 296,559 301,596 301,604 297,611 303,637 302,641 296,640 295,644 305,661 305,664 303,665 310,678 307,679 296,671 293,671 292,674 296,681 297,690 316,707 326,706 339,714 350,724 354,724 356,727 357,692 353,609 354,587 352,533 354,417 352,407 350,407Z","obliques":"M465,394 462,410 448,430 443,434 436,446 433,445 435,437 440,432 439,430 435,431 431,428 433,421 428,422 426,427 425,438 427,445 431,449 431,463 426,487 430,494 427,526 429,542 426,551 430,552 431,562 426,593 428,616 423,629 425,629 430,635 430,640 420,661 423,659 428,659 435,665 435,668 429,674 425,683 426,687 453,657 457,647 459,629 464,620 463,605 455,584 454,571 458,545 462,536 466,517 470,479 469,461 472,438 469,437 470,414 468,409 465,408ZM254,394 254,408 251,409 249,414 250,437 247,438 250,461 249,479 253,517 257,536 261,545 265,571 264,584 256,605 255,620 260,629 262,647 266,657 293,687 294,683 290,674 284,668 284,665 291,659 296,659 299,661 289,640 289,635 294,629 296,629 291,616 293,593 288,562 289,552 293,551 290,542 292,526 291,509 289,503 289,494 293,487 288,463 288,449 292,445 294,438 293,427 291,422 286,421 288,428 284,431 280,430 279,432 284,437 286,445 283,446 276,434 271,430 257,410Z","quads":"M454,656 448,663 420,774 394,856 382,924 377,983 382,1060 388,1085 405,1117 412,1138 417,1106 413,1100 400,1089 392,1075 388,1064 386,1025 390,1025 390,1030 395,1040 410,1053 424,1045 436,1045 444,1056 442,1067 430,1078 425,1077 415,1070 422,1113 425,1118 428,1115 438,1088 441,1069 443,1067 452,1036 457,1027 471,977 483,911 485,877 483,838 475,800 473,774 459,710 452,691 452,677 457,662ZM265,656 262,662 267,677 267,691 260,710 246,774 244,800 236,838 234,862 236,911 248,977 262,1027 267,1036 276,1067 278,1069 281,1088 291,1115 295,1118 297,1113 304,1070 294,1077 289,1078 277,1067 275,1056 281,1047 286,1044 295,1045 309,1053 324,1040 329,1030 329,1025 333,1025 331,1064 327,1075 319,1089 310,1096 302,1106 307,1138 314,1117 331,1085 337,1060 342,999 337,924 325,856 299,774 271,663Z","adductors":"M390,720 379,728 373,728 376,735 369,741 368,757 371,778 369,816 369,895 371,938 376,971 377,1029 382,1067 387,1088 402,1120 408,1140 408,1129 404,1117 387,1085 382,1065 376,999 381,924 390,869 424,755 408,724 402,718ZM317,718 311,724 295,755 329,869 338,924 343,999 337,1065 332,1085 315,1117 311,1129 311,1140 317,1120 332,1088 337,1067 342,1029 343,971 348,938 350,895 350,816 348,790 351,757 350,741 343,735 346,728 340,728 331,721Z","hams":"M459,1030 455,1076 453,1082 456,1094 459,1097 461,1074 461,1041ZM260,1030 258,1041 260,1097 263,1094 266,1085Z","glutes":"M462,639 460,650 467,669 471,710 476,719 476,698 468,659ZM257,639 251,659 243,698 243,719 248,710 252,669 259,650Z","calves":"M394,1107 392,1134 389,1145 388,1183 407,1282 408,1247 412,1219 413,1195 412,1146 409,1143 409,1138 406,1137 401,1120ZM325,1107 318,1120 313,1137 310,1138 310,1143 307,1146 306,1195 307,1219 311,1247 312,1282 331,1183 330,1145 327,1134Z"},"back":{"delt_side":"M496,264 498,270 523,288 532,303 538,325 541,357 544,350 546,324 540,299 532,285 520,270 511,265ZM223,264 208,265 199,270 187,285 179,299 173,324 175,350 178,357 181,325 187,303 196,288 221,270Z","delt_rear":"M454,286 449,297 448,305 460,310 471,318 501,349 530,369 537,376 539,381 540,350 537,325 531,303 522,288 512,280 496,271 494,274 471,277ZM265,286 256,280 241,275 225,274 223,271 207,280 197,288 188,303 182,325 179,350 180,381 182,376 189,369 218,349 248,318 259,310 271,305 270,297Z","forearm":"M511,518 507,523 508,571 520,618 545,685 551,741 554,745 552,762 559,731 559,658 555,618 550,589 549,523 548,519 546,573 542,584 539,585 538,580 536,580 534,576 534,563 524,532 520,527 512,524ZM208,518 207,524 199,527 195,532 185,563 184,579 181,580 180,585 177,584 173,573 171,519 170,523 169,589 164,618 160,658 160,731 167,762 165,745 168,741 174,685 199,618 211,571 212,523ZM547,461 544,478 551,493 551,509 565,562 573,608 572,655 580,685 589,710 589,704 582,685 579,656 581,608 580,572 577,545 567,509 552,477ZM172,461 167,477 152,509 142,545 139,572 138,608 140,656 137,685 130,704 130,710 139,685 147,655 146,608 152,571 168,509 167,495 175,478Z","triceps":"M482,331 477,336 481,341 483,353 486,359 490,419 502,471 503,488 512,513 522,528 522,524 535,524 534,531 530,534 540,589 546,566 546,527 548,518 547,512 545,510 541,510 545,497 542,481 547,451 546,426 541,391 536,376 524,365 501,350ZM237,331 218,350 195,365 183,376 177,395 173,426 172,451 177,481 174,497 178,510 174,510 172,512 171,518 173,527 173,566 179,589 189,537 188,532 185,531 184,524 197,524 197,528 207,513 216,488 218,465 229,418 232,392 233,360 238,341 242,336Z","trap_up":"M256,276 259,277 261,282 268,288 272,305 290,357 334,447 350,474 357,497 360,501 369,474 385,447 432,350 451,288 458,282 459,278 463,276 433,277 395,281 379,286 368,294 362,295 361,298 358,298 357,295 351,294 340,286 324,281 286,277Z","back_mid":"M480,344 473,352 453,366 449,371 465,368 477,363 483,355ZM236,355 242,363 254,368 270,371 266,366 246,352 239,344ZM460,311 447,306 433,350 423,370 436,364 452,350 472,324 473,321ZM246,321 247,324 267,350 283,364 296,370 286,350 272,306 259,311ZM230,266 230,273 286,276 332,282 340,285 354,295 357,294 359,299 362,294 365,295 379,285 395,280 489,273 489,266 485,262 437,253 416,240 402,227 392,206 386,178 389,142 387,138 382,139 377,135 366,135 361,139 356,138 354,135 342,135 338,138 332,138 330,142 333,178 327,206 317,227 303,240 282,253 244,261 237,261Z","lats":"M235,355 231,402 232,419 244,464 255,497 283,554 286,571 295,581 301,576 306,576 315,581 317,566 338,570 343,573 357,571 376,573 381,570 402,566 404,581 413,576 418,576 424,581 433,571 436,554 464,497 482,440 488,414 484,355 477,364 465,369 419,379 386,447 370,474 361,500 357,499 349,474 333,447 300,379 254,369 242,364Z","low_back":"M291,587 289,592 292,601 305,611 327,634 331,644 331,649 328,652 330,659 331,680 347,700 347,691 350,688 352,679 356,675 358,665 362,666 362,670 368,681 369,688 372,691 371,699 372,700 379,693 388,680 389,660 391,653 388,645 392,634 415,610 427,601 430,589 427,587 412,603 405,601 398,602 394,595 395,583 392,575 385,576 368,584 361,584 360,576 358,584 351,584 334,576 327,575 324,583 325,595 321,602 314,601 307,603Z","obliques":"M469,483 465,497 461,504 463,506 463,526 461,529 458,529 455,524 452,524 437,554 430,597 442,595 452,599 464,617 463,605 455,584 454,571 458,545 462,536 466,517ZM250,483 253,517 255,527 257,528 259,535 258,539 261,545 265,571 264,584 256,605 255,617 264,601 275,595 289,597 282,554 267,524 265,524 261,529 257,526 255,512 258,504 254,497Z","quads":"M449,826 445,835 451,868 452,905 454,917 453,970 455,988 460,966 463,936 463,914 461,895 451,853ZM270,826 268,853 258,895 256,914 256,936 259,966 264,988 266,970 265,917 267,905 268,868 274,835Z","adductors":"M369,763 371,778 369,816 369,895 371,938 376,971 377,1029 385,1081 394,1104 394,1098 387,1085 387,1071 383,1056 380,1025 380,967 371,899 371,861 377,816 385,779 371,768ZM350,763 349,767 334,779 342,816 348,861 348,899 339,967 339,1025 336,1056 332,1071 332,1085 325,1098 325,1104 334,1081 342,1029 343,971 348,938 350,895 350,816 348,790Z","hams":"M386,780 378,816 372,861 372,899 381,967 381,1025 384,1056 388,1071 388,1085 394,1097 395,1096 393,1066 406,1035 419,1011 421,992 424,991 428,1008 442,1033 448,1040 453,1052 459,1097 461,1041 456,1019 455,989 452,970 453,917 451,905 450,868 443,825 432,804 398,789ZM333,780 321,789 287,804 276,825 269,868 268,905 266,917 267,970 264,989 263,1019 258,1041 260,1097 266,1052 271,1040 277,1033 291,1008 295,991 298,992 300,1011 313,1035 326,1066 324,1096 325,1097 331,1085 331,1071 335,1056 338,1025 338,967 347,899 347,861 341,816Z","glutes":"M431,609 423,612 416,622 412,623 412,635 409,640 404,642 391,654 390,681 375,703 375,720 368,721 364,730 364,739 362,744 371,767 398,788 433,804 443,816 446,833 449,825 449,815 457,792 462,762 463,742 474,700 474,666 467,636 459,619 450,611 443,609ZM286,608 278,608 269,611 260,619 252,636 245,666 245,700 256,742 257,762 262,792 270,815 270,825 273,833 276,816 286,804 321,788 348,767 357,744 356,731 351,721 344,720 344,703 329,681 329,659 327,652 310,640 307,635 307,623 305,623 297,613Z","calves":"M414,1023 399,1052 397,1061 396,1096 392,1134 389,1145 388,1183 406,1277 401,1246 402,1241 410,1247 416,1249 423,1239 424,1232 428,1231 433,1239 441,1239 445,1242 436,1272 430,1305 448,1264 464,1190 467,1157 457,1094 454,1063 450,1046 439,1029 433,1036 426,1057 426,1062 423,1063 420,1042ZM305,1023 299,1042 296,1063 293,1062 293,1057 286,1036 280,1029 269,1046 265,1063 262,1094 252,1157 255,1190 271,1264 289,1305 283,1272 274,1242 278,1239 286,1239 291,1231 295,1232 296,1239 303,1249 317,1241 318,1246 313,1277 331,1183 330,1145 327,1134 323,1096 322,1061 320,1052Z"}};
var GM_REG={"chest_up":{"n":"صدر علوي","p":["bench-inc"],"s":[]},"chest_mid":{"n":"صدر أوسط","p":["bench","db-bench","fly","pushup"],"s":["pullover","crossover"]},"chest_low":{"n":"صدر سفلي","p":["bench-dec","dips","crossover"],"s":["bench"]},"delt_front":{"n":"كتف أمامي","p":["ohp","db-press","front-raise"],"s":["bench-inc"]},"delt_side":{"n":"كتف جانبي","p":["lat-raise","upright-row","db-press","ohp"],"s":[]},"delt_rear":{"n":"كتف خلفي","p":["rear-delt","face-pull"],"s":["row-seat"]},"biceps":{"n":"بايسبس","p":["curl-bar","curl-db","preacher","chinup"],"s":["pullup","row-bar"]},"brachialis":{"n":"العضدية","p":["hammer"],"s":["curl-bar","preacher"]},"forearm":{"n":"الساعد","p":["wrist-curl","hammer"],"s":["curl-db"]},"triceps":{"n":"ترايسبس","p":["pushdown","skull","overhead-ext","bench-cg","dips"],"s":["bench","ohp"]},"trap_up":{"n":"ترابيس علوي","p":["shrug","upright-row"],"s":["dl"]},"back_mid":{"n":"منتصف الظهر","p":["row-seat","row-bar","face-pull"],"s":["row-db","pulldown"]},"lats":{"n":"المجانص (اللاتس)","p":["pullup","chinup","pulldown","row-db","straight-arm","row-bar"],"s":["pullover","row-seat"]},"low_back":{"n":"أسفل الظهر","p":["hyperext","good-morning","dl"],"s":["rdl","row-bar"]},"abs":{"n":"البطن","p":["crunch","situp","leg-raise","plank"],"s":[]},"obliques":{"n":"الجوانب","p":["russian-twist","side-bend"],"s":["plank","crunch"]},"quads":{"n":"الفخذ الأمامي","p":["sq-bar","squat-front","sq-goblet","lp","le","lunge"],"s":["dl"]},"adductors":{"n":"الفخذ الداخلي","p":["sq-goblet","lunge"],"s":["sq-bar"]},"hams":{"n":"الفخذ الخلفي","p":["rdl","lc","lc-seat","good-morning","dl"],"s":["hyperext","hip-thrust"]},"glutes":{"n":"المؤخرة","p":["hip-thrust","sq-bar","lunge","dl"],"s":["rdl","lp"]},"calves":{"n":"السمانة","p":["calf-stand","calf-seat"],"s":["lc"]}};
var GM_KEYREG={chest:['chest_up','chest_mid','chest_low'],back:['lats','back_mid','trap_up'],shoulders:['delt_front','delt_side','delt_rear'],biceps:['biceps','brachialis'],triceps:['triceps'],legs:['quads','adductors','hams'],glutes:['glutes'],core:['abs','obliques'],calves:['calves'],forearms:['forearm']};
/* المجسم: صورة عالية الدقة فوقها مناطق قابلة للضغط - من غير 3D ولا لمس مخصص */
function gmFigSVG(side,red,pink,tap){
 var h='<div class="gfig"><img width="720" height="1440" src="gym/fig_'+side+'.webp" alt="'+(side==='front'?'أمامي':'خلفي')+'"><svg viewBox="0 0 720 1440">';
 Object.keys(GM_FIG[side]).forEach(function(r){
  var c=red.indexOf(r)>=0?'p':(pink.indexOf(r)>=0?'s':'');
  h+='<path class="'+c+'" d="'+GM_FIG[side][r]+'"'+(tap?' data-act="gm" data-a="pick" data-v="'+r+'"':'')+'></path>';
 });
 return h+'</svg></div>';
}
function gmCredit(){ return '<div class="mmap-credit">المجسم مقتبس من Z-Anatomy (CC BY-SA 4.0) المبني على BodyParts3D</div>'; }
/* العضلة الأساسية لكل تمرين والمساعدة */
function gmExRegions(e){
 var p=[],s=[]; Object.keys(GM_REG).forEach(function(r){ if(GM_REG[r].p.indexOf(e.id)>=0) p.push(r); else if(GM_REG[r].s.indexOf(e.id)>=0) s.push(r); });
 if(!p.length) p=GM_KEYREG[e.m]||[];
 return {p:p,s:s};
}
function gmExFigHTML(e){
 var r=gmExRegions(e);
 return '<div class="gfig2">'+gmFigSVG('front',r.p,r.s,true)+gmFigSVG('back',r.p,r.s,true)+'</div>'
  +'<div class="ev-meta" style="justify-content:center">'+r.p.map(function(k){ return '<span class="ev-tag hot">'+GM_REG[k].n+'</span>'; }).join('')+r.s.map(function(k){ return '<span class="ev-tag">'+GM_REG[k].n+'</span>'; }).join('')+'</div>'
  +'<div class="gm-hint" style="text-align:center">اضغط على أي عضلة في المجسم تشوف طريقة أداء تمرينها</div>'+gmCredit();
}
function gmExCard(e){
 return '<button class="gcard" data-act="gm" data-a="openv" data-v="'+esc(e.id)+'">'
  +(GM_MV.indexOf(e.id)>=0?'<img loading="lazy" src="gym/'+e.id+'-zoom.webp" alt="">':'')
  +'<span>'+esc(e.n)+'</span></button>';
}
function gmRegionList(){
 var g=GM_REG[GM.reg];
 if(!g) return '<div class="gm-hint" style="text-align:center">اضغط على أي عضلة في المجسم</div>';
 function cards(ids){ return ids.map(gmById).filter(Boolean).map(gmExCard).join(''); }
 return '<div class="ev-sec"><h4>'+g.n+' · تمارين أساسية</h4><div class="ggrid">'+cards(g.p)+'</div></div>'
  +(g.s.length?'<div class="ev-sec"><h4>تمارين بتشغّلها كعضلة مساعدة</h4><div class="ggrid">'+cards(g.s)+'</div></div>':'');
}
function gmMuscleBody(){
 var side=GM.side||'front';
 return '<div class="lvl-seg" style="margin-bottom:8px"><button class="'+(side==='front'?'on':'')+'" data-act="gm" data-a="side" data-v="front">أمامي</button><button class="'+(side==='back'?'on':'')+'" data-act="gm" data-a="side" data-v="back">خلفي</button></div>'
  +gmFigSVG(side,GM.reg?[GM.reg]:[],[],true)
  +'<div class="ev-meta" style="justify-content:center">'+Object.keys(GM_FIG[side]).map(function(r){ return '<button class="ev-tag'+(GM.reg===r?' hot':'')+'" data-act="gm" data-a="reg" data-v="'+r+'">'+GM_REG[r].n+'</button>'; }).join('')+'</div>'
  +gmCredit()+'<div id="gregList">'+gmRegionList()+'</div>';
}
function gmMuscleScreen(){ return '<div id="gmBody">'+gmMuscleBody()+'</div>'; }
function gmMapHTML(primary,secondary){
 function regs(keys){ var o=[]; keys.forEach(function(k){ o=o.concat(GM_KEYREG[k]||[]); }); return o; }
 var p=regs(primary),s=regs(secondary);
 return '<div class="gfig2">'+gmFigSVG('front',p,s,true)+gmFigSVG('back',p,s,true)+'</div>'+gmCredit();
}
var GM_MV=["bench", "db-bench", "fly", "pushup", "pulldown", "row-seat", "row-bar", "pullup", "dl", "rdl", "ohp", "db-press", "lat-raise", "face-pull", "curl-bar", "curl-db", "hammer", "pushdown", "skull", "dips", "sq-bar", "sq-goblet", "lp", "le", "lc", "lunge", "hip-thrust", "plank", "crunch", "leg-raise", "calf-stand", "calf-seat", "wrist-curl", "bench-inc", "bench-dec", "bench-cg", "pullover", "crossover", "chinup", "row-db", "hyperext", "shrug", "straight-arm", "rear-delt", "upright-row", "front-raise", "preacher", "overhead-ext", "squat-front", "lc-seat", "good-morning", "situp", "russian-twist", "side-bend"];
var GM_VIEWS=[['front','أمام'],['back','خلف'],['right','يمين'],['left','شمال'],['zoom','العضلة']];
function gmPickHTML(e){
 var g=GM_REG[GM.pick]; if(!g) return '';
 var ids=g.p.concat(g.s).filter(gmById);
 return '<div class="ev-sec"><h4>تمارين '+g.n+'</h4><div class="ev-meta">'+ids.map(function(id){ return '<button class="ev-tag'+(id===e.id?' hot':'')+'" data-act="gm" data-a="alt" data-v="'+esc(id)+'">'+esc(gmById(id).n)+'</button>'; }).join('')+'</div></div>';
}
function gmVideoHTML(e){
 if(GM_MV.indexOf(e.id)<0) return '';
 var v=GM.vview||'front';
 return '<div style="background:#131621;border-radius:14px;margin-bottom:8px"><img alt="'+esc(e.n)+'" width="540" height="675" src="gym/'+e.id+'-'+v+'.webp" style="display:block;margin:auto;width:100%;max-width:360px;max-height:48vh;height:auto;object-fit:contain"></div>'
  +'<div class="ev-meta" style="justify-content:center">'+GM_VIEWS.map(function(x){ return '<button class="ev-tag'+(x[0]===v?' hot':'')+'" data-act="gm" data-a="vview" data-v="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'</div>'
  +'<div class="mmap-credit">حركة توضيحية وليست بديلًا عن مدرب · Z-Anatomy (CC BY-SA 4.0) · BodyParts3D</div>';
}
function gmViewer(){
 var e=gmById(GM.open);
 if(!e) return '';
 var tgt=e.t||[e.m];
 var tags='<span class="ev-tag hot">'+esc(gmMuscleName(e.m))+'</span><span class="ev-tag">'+esc(gmEqName(e.eq))+'</span><span class="ev-tag">'+esc(e.d)+'</span>';
 var cue=(e.c||[]).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
 var steps=(e.s||[]).map(function(x,i){ return '<li>'+esc(x)+'</li>'; }).join('');
 var pro=(e.p||[]).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
 var reg=(e.g||[]).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
 var pr=gmPR(e.id);
 return '<div class="exercise-viewer"><div class="ev-panel">'
  +'<div class="ev-top"><span class="ev-name">'+esc(e.n)+'</span><button class="ev-x" data-act="gm" data-a="close">✕</button></div>'
  +'<div class="ev-meta">'+tags+'</div>'
  +'<div class="lvl-seg" style="margin-bottom:10px"><button class="'+(GM.vtab!=='how'?'on':'')+'" data-act="gm" data-a="vtab" data-v="mus">العضلات</button>'
  +'<button class="'+(GM.vtab==='how'?'on':'')+'" data-act="gm" data-a="vtab" data-v="how">طريقة الأداء</button></div>'
  +(GM.vtab!=='how'?(''
  +gmExFigHTML(e)
  ):'')
  +(GM.vtab==='how'?gmPickHTML(e)+gmVideoHTML(e):'')
  +(GM.vtab==='how'?''
  +(pr?'<div class="ev-sec"><h4>رقمك الشخصي</h4><ul><li>أعلى وزن سجلته: '+pr+' كجم</li></ul></div>':'')
  +'<div class="ev-sec"><h4>نصايح الأداء</h4><ul>'+cue+'</ul></div>'
  +'<div class="ev-sec"><h4>طريقة التنفيذ</h4><ul>'+steps+'</ul></div>'
  +'<div class="ev-sec prog"><h4>تصعيد</h4><ul>'+pro+'</ul></div>'
  +'<div class="ev-sec reg"><h4>تبسيط</h4><ul>'+reg+'</ul></div>'
  :'')
  +'<div class="ev-cta"><button class="gm-btn solid" data-act="gm" data-a="addplan" data-v="'+e.id+'">ضيفه لتمرين النهاردة</button>'
  +'<button class="gm-btn" data-act="gm" data-a="close">قفل</button></div>'
  +'<div class="ev-navgap"></div>'
  +'</div></div>';
}
function gmPlanTab(){
 var p=gmPlan(),dow=parseD(TODAY()).getDay(),names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 var h='<div class="gm-hint" style="margin:0 2px 8px">جدولك الأسبوعي. اضغط على أي يوم تعدّل تمارينه.</div>';
 for(var i=0;i<7;i++){
  var day=(6+i)%7, arr=p[String(day)]||[], list=arr.map(function(x){ var e=gmById(x.id); return e?e.n:'تمرين'; }).join(' · ');
  h+='<button class="plan-day'+(arr.length?'':' rest')+(day===dow?' today':'')+'" data-act="gm" data-a="day" data-v="'+day+'" style="width:100%;text-align:start;font:inherit;color:inherit">'
   +'<span class="d-n">'+names[day]+'</span><span class="d-b"><b>'+(arr.length?(arr.length+' تمرين · '+arr.reduce(function(n,x){return n+(x.sets||3);},0)+' مجموعة'):'يوم راحة')+'</b>'
   +'<span>'+esc(list||'مفيش تمارين — اضغط تضيف')+'</span></span><span class="ar" style="color:var(--g-mut)">‹</span></button>';
 }
 if(GM.day>=0){
  var dd=GM.day, darr=p[String(dd)]||[];
  h+='<div class="ev-sec" style="margin-top:10px"><h4>تعديل '+names[dd]+'</h4>';
  if(!darr.length) h+='<div class="gm-hint" style="margin:0 0 8px">مفيش تمارين في اليوم ده. ضيف من تحت.</div>';
  darr.forEach(function(x,i){
   var e=gmById(x.id);
   h+='<div class="ex-row"><div class="er-h"><b>'+esc(e?e.n:'تمرين')+'</b>'
    +'<button class="gm-btn sm" data-act="gm" data-a="daydel" data-v="'+i+'" style="margin-inline-start:auto">✕</button></div>'
    +'<div class="set-form" style="margin-top:7px">'
    +'<input type="number" inputmode="numeric" value="'+(x.sets||3)+'" data-gm="psets" data-i="'+i+'" placeholder="مجموعات">'
    +'<input value="'+esc(x.reps||'10')+'" data-gm="preps" data-i="'+i+'" placeholder="عدات">'
    +'</div></div>';
  });
  h+='<select class="gm-inp" data-act="gm" data-a="dayadd"><option value="">+ ضيف تمرين لليوم ده</option>'
   +gmAll().map(function(e){ return '<option value="'+e.id+'">'+esc(e.n)+' — '+esc(gmMuscleName(e.m))+'</option>'; }).join('')
   +'</select></div>';
 }
 return h;
}
function gmWeekDays(){
 var ws=weekStart(TODAY()),a=[],i; for(i=0;i<7;i++) a.push(ymd(addDays(parseD(ws),i))); return a;
}
function gmLogTab(){
 var tabs='<div class="lvl-seg" style="margin-bottom:10px">'
  +'<button class="'+((GM.ltab||'log')==='log'?'on':'')+'" data-act="gm" data-a="ltab" data-v="log">تسجيل التمرين</button>'
  +'<button class="'+(GM.ltab==='plan'?'on':'')+'" data-act="gm" data-a="ltab" data-v="plan">جدولي</button></div>';
 if(GM.ltab==='plan') return tabs+gmPlanTab();
 var p=gmPlan(),t=CUR,dow=parseD(t).getDay(),plan=p[String(dow)]||[];
 var wd=gmWeekDays(),names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 var sets=0,vol=0,ids=Object.keys(session(t));
 ids.forEach(function(id){ (session(t)[id]||[]).forEach(function(x){ sets++; vol+=x.r*x.w; }); });
 var h=tabs+'<div class="workout-calendar">'+wd.map(function(d){
   var dn=parseD(d).getDay(),train=(p[String(dn)]||[]).length>0, done=(p[String(dn)]||[]).length>0&&Object.keys(session(d)).length>0;
   return '<button class="cal-d'+(train?' train':'')+(done?' done':'')+(d===t?' today':'')+'" data-act="gm" data-a="goday" data-v="'+d+'">'
    +names[dn]+'<b>'+parseD(d).getDate()+'</b></button>';
 }).join('')+'</div>';
 h+='<div class="gm-dayhead"><b>'+esc(fmtL(t))+'</b>'
  +(t!==TODAY()?'<button class="gm-btn sm" data-act="gm" data-a="goday" data-v="'+TODAY()+'">رجوع للنهاردة</button>':'<span>'+esc(gmActiveName()||'')+'</span>')+'</div>';
 h+='<div class="gm-stats"><div class="gm-stat"><b>'+ids.length+'</b><span>تمرين مسجل</span></div>'
  +'<div class="gm-stat"><b>'+sets+'</b><span>مجموعة</span></div>'
  +'<div class="gm-stat"><b>'+vol+'</b><span>كجم مرفوعة</span></div></div>';
 h+='<div class="rest-box"><span class="rt" id="gmRest">'+gmClock(GM.left)+'</span>'
  +'<button class="gm-btn sm" data-act="gm" data-a="rest" data-v="60">60ث</button>'
  +'<button class="gm-btn sm" data-act="gm" data-a="rest" data-v="90">90ث</button>'
  +'<button class="gm-btn sm" data-act="gm" data-a="rest" data-v="120">120ث</button>'
  +'<button class="gm-btn sm" data-act="gm" data-a="rest" data-v="0" style="margin-inline-start:auto">إيقاف</button></div>';
 if(!plan.length) h+='<div class="gym-empty">النهاردة يوم راحة. تقدر تتمرن براحتك — ضيف أي تمرين من المكتبة.</div>';
 plan.forEach(function(x){
  var e=gmById(x.id); if(!e) return;
  var arr=gmDaySets(x.id,t), best=gmPR(x.id), top=0;
  arr.forEach(function(s){ if(s.w>top) top=s.w; });
  h+='<div class="ex-row"><div class="er-h"><b>'+esc(e.n)+'</b><span class="pr">'+(best?('أفضل '+best+' كجم'):'')+'</span>'
   +'<button class="gm-btn sm" data-act="gm" data-a="open" data-v="'+e.id+'">تفاصيل</button></div>'
   +'<div class="sets-line">'+(arr.length?arr.map(function(s,i){ return '<span class="set-chip'+(s.w===top&&top>0?' best':'')+'">'+(i+1)+': '+s.r+'×'+s.w
    +'<button class="set-del" data-act="gm" data-a="setdel" data-id="'+e.id+'" data-i="'+i+'">✕</button></span>'; }).join(''):'<span class="gm-hint" style="margin:0">هدف '+x.sets+' مجموعات × '+esc(x.reps)+' عدات — لسه ما سجلتش</span>')+'</div>'
   +'<form class="set-form" data-form="gm" data-a="set" data-id="'+e.id+'">'
   +'<input type="number" inputmode="numeric" name="reps" placeholder="عدات" value="'+(arr.length?arr[arr.length-1].r:'')+'">'
   +'<input type="number" inputmode="decimal" name="weight" placeholder="كجم" value="'+(arr.length?arr[arr.length-1].w:'')+'">'
   +'<button class="gm-btn sm" type="submit" style="min-width:64px">سجّل</button></form></div>';
 });
 var chartEx=GM.ex||'';
 if(!chartEx){ var cand=plan.filter(function(x){ return exStats(x.id).length>=2; }); chartEx=cand.length?cand[0].id:''; }
 if(!chartEx){ var all=gmAll(),best=null,bn=1; all.forEach(function(e){ var n=exStats(e.id).length; if(n>bn){ bn=n; best=e.id; } }); chartEx=best||''; }
 if(chartEx) h+=gmChart(chartEx);
 return h;
}
function gmClock(s){ s=Math.max(0,s|0); var m=Math.floor(s/60),r=s%60; return (m<10?'0':'')+m+':'+(r<10?'0':'')+r; }
function gmChart(id){
 var e=gmById(id); if(!e) return '';
 var st=exStats(id).slice(0,8).reverse();
 if(st.length<2) return '<div class="gm-hint">لسه محتاج تسجل التمرين ده مرتين على الأقل عشان تشوف التقدم.</div>';
 var w=300,h=96,pad=10,max=0;
 st.forEach(function(r){ if(r.top>max) max=r.top; });
 if(!max) max=1;
 var pts=st.map(function(r,i){
  var x=pad+(i*(w-pad*2)/(st.length-1)), y=h-pad-((r.top/max)*(h-pad*2));
  return x.toFixed(1)+','+y.toFixed(1);
 }).join(' ');
 return '<div class="ev-sec" style="margin-top:10px"><h4>تقدم '+esc(e.n)+' · أعلى وزن</h4>'
  +'<svg class="gm-chart" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'
  +'<defs><linearGradient id="gmCh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#36D5F2"/><stop offset="1" stop-color="#A855F7"/></linearGradient>'
  +'<linearGradient id="gmChF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36D5F2" stop-opacity=".35"/><stop offset="1" stop-color="#A855F7" stop-opacity="0"/></linearGradient></defs>'
  +'<polyline points="'+pts+'" fill="none" stroke="url(#gmCh)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'
  +'<polygon points="'+pts+' '+(w-pad)+','+(h-pad)+' '+pad+','+(h-pad)+'" fill="url(#gmChF)"/></svg>'
  +'<div class="gm-hint">آخر '+st.length+' مرة · أعلى وزن '+max+' كجم</div></div>'
  +'<button class="gm-btn" data-act="go" data-scr="exprog" style="width:100%;margin-top:10px">تقدّم التمرين القديم</button>';
}
function gmPeriodRange(per){
 var t=TODAY(),d=parseD(t);
 if(per==='w') return {from:ymd(addDays(d,-6)),to:t,pf:ymd(addDays(d,-13)),pt:ymd(addDays(d,-7))};
 if(per==='m') return {from:ymd(addDays(d,-29)),to:t,pf:ymd(addDays(d,-59)),pt:ymd(addDays(d,-30))};
 return {from:'0000-01-01',to:t,pf:null,pt:null};
}
function gmAgg(from,to){
 var o={days:0,sets:0,vol:0,best:{},dates:[]};
 Object.keys(S.gym.sessions||{}).forEach(function(d){
  if(d<from||d>to) return;
  var day=S.gym.sessions[d]||{},any=0;
  Object.keys(day).forEach(function(id){
   var arr=day[id]||[]; if(!arr.length) return;
   any=1;
   arr.forEach(function(x){ o.sets++; o.vol+=(+x.r||0)*(+x.w||0); if(!o.best[id]||(+x.w)>o.best[id]) o.best[id]=+x.w; });
  });
  if(any){ o.days++; o.dates.push(d); }
 });
 return o;
}
function gmVolBars(per){
 var t=TODAY(),d=parseD(t),bars=[],labs=[];
 function volOn(list){
  var v=0; list.forEach(function(dd){ var day=S.gym.sessions[dd]||{}; Object.keys(day).forEach(function(id){ (day[id]||[]).forEach(function(x){ v+=(+x.r||0)*(+x.w||0); }); }); });
  return v;
 }
 if(per==='all'){
  var months={};
  Object.keys(S.gym.sessions||{}).forEach(function(dd){ var k=dd.slice(0,7); months[k]=(months[k]||0)+1; });
  var ks=Object.keys(months).sort().slice(-8);
  ks.forEach(function(k){ var v=0; Object.keys(S.gym.sessions).forEach(function(dd){ if(dd.slice(0,7)!==k) return; var day=S.gym.sessions[dd]||{}; Object.keys(day).forEach(function(id){ (day[id]||[]).forEach(function(x){ v+=(+x.r||0)*(+x.w||0); }); }); }); bars.push(v); labs.push(AR_M[+k.slice(5,7)-1]); });
 } else if(per==='m'){
  for(var b=9;b>=0;b--){ var list=[]; for(var i=0;i<3;i++){ list.push(ymd(addDays(d,-(b*3+i)))); } bars.push(volOn(list)); labs.push(String(addDays(d,-(b*3)).getDate())); }
 } else {
  for(var b=6;b>=0;b--){ var dt2=addDays(d,-b); bars.push(volOn([ymd(dt2)])); labs.push(String(dt2.getDate())); }
 }
 return {bars:bars,labs:labs};
}
function gmLevel(){
 var per=GM.lvl||'w',R=gmPeriodRange(per);
 var cur=gmAgg(R.from,R.to), prev=(R.pf?gmAgg(R.pf,R.pt):null);
 var seg=[['w','آخر أسبوع'],['m','آخر شهر'],['all','كل الوقت']].map(function(x){
  return '<button class="'+(per===x[0]?'on':'')+'" data-act="gm" data-a="lvl" data-v="'+x[0]+'">'+x[1]+'</button>'; }).join('');
 var h='<div class="lvl-seg">'+seg+'</div>';
 h+='<div class="gm-stats"><div class="gm-stat"><b>'+cur.days+'</b><span>يوم تمرين</span></div>'
  +'<div class="gm-stat"><b>'+cur.sets+'</b><span>مجموعة</span></div>'
  +'<div class="gm-stat"><b>'+Math.round(cur.vol)+'</b><span>كجم مرفوعة</span></div></div>';
 var vb=gmVolBars(per), mx=Math.max.apply(null,vb.bars.concat([1]));
 h+='<div class="ev-sec" style="margin-top:12px"><h4>حجم الشغل</h4><div class="lvl-bars">'
  +vb.bars.map(function(v){ return '<i style="height:'+Math.max(3,Math.round(v/mx*88))+'px"></i>'; }).join('')
  +'</div><div class="lvl-xl">'+vb.labs.map(function(l){ return '<span>'+esc(l)+'</span>'; }).join('')+'</div></div>';
 var cnt={};
 Object.keys(S.gym.sessions||{}).forEach(function(d){
  if(d<R.from||d>R.to) return;
  var day=S.gym.sessions[d]||{};
  Object.keys(day).forEach(function(id){ var e=gmById(id),n=(day[id]||[]).length; if(e&&n&&GM_MAP[e.m]) cnt[e.m]=(cnt[e.m]||0)+n; });
 });
 var mk=Object.keys(cnt).sort(function(a,b){ return cnt[b]-cnt[a]; });
 if(mk.length){
  var top=cnt[mk[0]];
  h+='<div class="ev-sec"><h4>العضلات اللي ركزت عليها</h4>'
   +gmMapHTML(mk.filter(function(k){ return cnt[k]*2>=top; }),mk.filter(function(k){ return cnt[k]*2<top; }))
   +'<div class="ev-meta">'+mk.map(function(k){ return '<span class="ev-tag">'+esc(gmMuscleName(k))+' · '+cnt[k]+' مجموعة</span>'; }).join('')+'</div></div>';
 }
 var ids=Object.keys(cur.best);
 if(!ids.length){
  h+='<div class="gym-empty">لسه ما سجلتش مجموعات في الفترة دي. سجّل أول مجموعة من «متابعة» وهتشوف تقدمك هنا.</div>';
  return h;
 }
 ids.sort(function(a,b){ return cur.best[b]-cur.best[a]; });
 h+='<div class="ev-sec"><h4>أقوى أرقامك</h4>';
 ids.slice(0,8).forEach(function(id){
  var e=gmById(id), b=cur.best[id], dv=null;
  if(prev&&prev.best[id]!=null) dv=Math.round((b-prev.best[id])*10)/10;
  h+='<div class="lvl-row"><span class="lr-n">'+(e?esc(e.n):'تمرين')+'</span>'
   +(dv!=null?'<span class="lr-d'+(dv<0?' dn':'')+'">'+(dv>0?'+':'')+dv+' كجم</span>':'')
   +'<span class="lr-v">'+b+' كجم</span></div>';
 });
 h+='<div class="gm-hint">'+(per==='all'?'من أول ما بدأت لحد النهاردة':(per==='m'?'مقارنة بالـ30 يوم اللي قبلهم':'مقارنة بالأسبوع اللي فات'))+'</div></div>';
 return h;
}
function gmPickView(){
 var q=(GM.pq||'').trim().toLowerCase(), cat=GM.pcat||'all', lim=GM.plimit||30;
 var list=gmAll().filter(function(e){
  if(cat!=='all'&&e.m!==cat) return false;
  if(q&&(((e.n||'')+' '+(e.en||'')).toLowerCase().indexOf(q)<0)) return false;
  return true;
 });
 var c=gmCustom(), ids={};
 c.items.forEach(function(x){ ids[x.id]=1; });
 var h='<div class="gm-filters"><div class="gm-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>'
  +'<input data-gm="pq" type="search" value="'+esc(GM.pq||'')+'" placeholder="دوّر على تمرين بالعربي أو الإنجليزي"></div></div>';
 h+='<div class="gm-chips">'+GM_MUSCLES.map(function(m){
   return '<button class="cat'+(cat===m[0]?' on':'')+'" data-act="gm" data-a="pcat" data-v="'+m[0]+'">'+m[1]+'</button>';
  }).join('')+'</div>';
 h+='<div class="gm-hint" style="margin:0 2px 8px">'+list.length+' تمرين · '+c.items.length+' في نظامك — اضغط أي تمرين تضيفه أو تشيله.</div>';
 h+='<div class="exercise-grid">'+list.slice(0,lim).map(function(e){
   var on=ids[e.id];
   return '<button class="gym-card'+(on?' on':'')+'" data-act="gm" data-a="pickadd" data-v="'+e.id+'">'
    +'<span class="ex-badge">'+(on?'✓ متضاف':esc(gmMuscleName(e.m)))+'</span>'
    +'<span class="ex-n">'+esc(e.n)+'</span>'
    +(e.en?'<span class="ex-en">'+esc(e.en)+'</span>':'')
    +'<span class="ex-m">'+esc(gmEqName(e.eq))+' · '+esc(e.d)+'</span></button>';
  }).join('')+'</div>';
 if(list.length>lim) h+='<button class="gm-more" data-act="gm" data-a="pmore">شوف المزيد · فاضل '+(list.length-lim)+' تمرين</button>';
 if(!list.length) h+='<div class="gym-empty">مفيش تمرين بالبحث ده.</div>';
 return h;
}
function gmSysPrevName(){
 var sy=gmSysById(GM.sysPrev);
 return sy?sy.name:(GM.sysPrev==='custom'?'نظام خاص بيا':'نظام');
}
var GM_SYSLBL={push:'دفع · Push',pull:'سحب · Pull',legs:'أرجل · Legs',upper:'علوي · Upper',lower:'سفلي · Lower',full:'كامل الجسم',A:'يوم A',B:'يوم B',chest:'صدر',back:'ظهر',shoulders:'كتف',arms:'ذراع',core:'بطن'};
var GM_SYSSPLIT={chest:'push',shoulders:'push',triceps:'push',back:'pull',biceps:'pull',forearms:'pull',legs:'legs',glutes:'legs',calves:'legs',core:'core'};
function gmSysPrev(){
 var id=GM.sysPrev, sy=gmSysById(id), blocks=[], seen={};
 if(id==='custom'){
  var byk={};
  gmCustom().items.forEach(function(x){ var e=gmById(x.id); if(!e) return; var k=GM_SYSSPLIT[e.m]||'push';
   byk[k]=byk[k]||[]; if(!byk[k].some(function(z){ return z.id===e.id; })) byk[k].push(e); });
  Object.keys(byk).forEach(function(k){ blocks.push([k,byk[k]]); });
 } else if(sy){
  Object.keys(sy.days).forEach(function(d){
   var t=sy.days[d];
   if(blocks.some(function(b){ return b[0]===t; })) return;
   var arr=[];
   (GM_TPL[t]||[]).forEach(function(x){ if(seen[x.id]) return; seen[x.id]=1; var e=gmById(x.id); if(e) arr.push(e); });
   if(arr.length) blocks.push([t,arr]);
  });
 }
 var ORD=['push','pull','legs','upper','lower','full','A','B','chest','back','shoulders','arms','core'];
 blocks.sort(function(a,b){ return ORD.indexOf(a[0])-ORD.indexOf(b[0]); });
 var total=blocks.reduce(function(n,b){ return n+b[1].length; },0);
 var h='<div class="gm-hint" style="margin:0 2px 10px">'+esc(gmSysPrevName())+' · '+total+' تمرين — اضغط أي تمرين تشوف تفاصيله.</div>';
 blocks.forEach(function(b){
  h+='<div class="gm-split"><b>'+esc(GM_SYSLBL[b[0]]||b[0])+'</b><span>'+b[1].length+' تمرين</span></div>';
  GM_EQ.forEach(function(eq){
   if(eq[0]==='all') return;
   var sub=b[1].filter(function(e){ return e.eq===eq[0]; });
   if(!sub.length) return;
   h+='<div class="gm-eqhead">'+eq[1]+'</div><div class="exercise-grid">'+sub.map(gmCard).join('')+'</div>';
  });
 });
 if(!blocks.length) h+='<div class="gym-empty">النظام ده لسه مفيش فيه تمارين.</div>';
 return h;
}
function gmViewMount(){}
function gmApplySys(id){
 var sy=gmSysById(id); if(!sy) return;
 var plan={};
 Object.keys(sy.days).forEach(function(d){ plan[d]=(GM_TPL[sy.days[d]]||[]).map(function(x){ return {id:x.id,sets:x.sets,reps:x.reps}; }); });
 S.gym.plan=plan; S.gym.sys=id; save(); toast('اتفعّل نظام '+sy.name); render();
}
function gmApplyCustom(){
 var c=gmCustom();
 if(!c.items.length){ toast('ضيف تمارين للنظام الأول'); return; }
 if(!c.days.length){ toast('اختار أيام التمرين'); return; }
 var plan={};
 c.days.forEach(function(d){ plan[String(d)]=c.items.map(function(x){ return {id:x.id,sets:x.sets,reps:x.reps}; }); });
 S.gym.plan=plan; S.gym.sys='custom'; save(); GM.view='sys'; toast('نظامك اتفعّل'); render(); window.scrollTo(0,0);
}
R.gym=function(){
 if(!S.gym.plan) S.gym.plan=gmDefaultPlan();
 var v=GM.view||'hub', body='', sub='', back='';
 if(v==='hub'){ body=gmHub(); sub=''; }
 else if(v==='train'){ body=gmTrain(); sub=GM.bucket?((gmSplit(GM.bucket)||[])[2]||'التمارين'):'أقسام التمرين'; back='hub'; }
 else if(v==='sys'){ body=gmSys(); sub='نظامك'; back='hub'; }
 else if(v==='custom'){ body=gmCustomView(); sub='نظام خاص بيا'; back='sys'; }
 else if(v==='lvl'){ body=gmLevel(); sub='المستوى'; back='hub'; }
 else if(v==='sysprev'){ body=gmSysPrev(); sub=gmSysPrevName(); back='sys'; }
 else if(v==='pick'){ body=gmPickView(); sub='ضيف تمرين'; back='custom'; }
 else if(v==='mus'){ body=gmMuscleScreen(); sub='المجسم'; back='hub'; }
 else { body=gmLogTab(); sub='متابعة'; back='hub'; }
 var head='<div class="gm-head">'
  +(back?'<button class="gm-back" data-act="gm" data-a="view" data-v="'+back+'">‹</button>':'<span class="gm-brand"><i></i>GYM</span>')
  +'<span class="gm-sub">'+esc(sub)+'</span>'
  +(v==='hub'?'':'<span class="gm-brand"><i></i>GYM</span>')
  +'</div>';
 if(GM.open){ var vh=gmViewer(); if(vh) return '<div class="gym-module">'+vh+'</div>'; }
 return '<div class="gym-module">'+head+body+'</div>';
};
function gmAct(a,v,el){
 if(a==='view'){ GM.view=v; GM.open=''; GM.day=-1; GM.q=''; GM.eq='all'; GM.df='all'; if(v!=='train') GM.bucket=''; render(); window.scrollTo(0,0); return; }
 if(a==='bucket'){ GM.bucket=v; GM.q=''; GM.cat='all'; GM.eq='all'; GM.df='all'; GM.limit=12; render(); window.scrollTo(0,0); return; }
 if(a==='apply'){ if(v==='custom'){ gmApplyCustom(); return; } gmApplySys(v); return; }
 if(a==='cday'){ var cc=gmCustom(),di=+v,ix=cc.days.indexOf(di); if(ix>=0) cc.days.splice(ix,1); else cc.days.push(di); save(); render(); return; }
 if(a==='cadd'){ if(!el.value) return; var c2=gmCustom(); if(c2.items.some(function(x){ return x.id===el.value; })){ toast('التمرين متضاف بالفعل'); return; } c2.items.push({id:el.value,sets:3,reps:'10'}); save(); render(); return; }
 if(a==='cdel'){ var c3=gmCustom(); c3.items.splice(+v,1); save(); render(); return; }
 if(a==='csave'){ gmApplyCustom(); return; }
 if(a==='lvl'){ GM.lvl=v; render(); return; }
 if(a==='play'){ if(typeof gm3Toggle==='function') gm3Toggle(); return; }
 if(a==='sysprev'){ GM.sysPrev=v; GM.view='sysprev'; render(); window.scrollTo(0,0); return; }
 if(a==='cat'){ GM.cat=v; GM.limit=12; render(); return; }
 if(a==='more'){ GM.limit=(GM.limit||12)+12; render(); return; }
 if(a==='pmore'){ GM.plimit=(GM.plimit||12)+12; render(); return; }
 if(a==='pcat'){ GM.pcat=v; GM.plimit=12; render(); return; }
 if(a==='pickadd'){ var cc0=gmCustom(), ix0=-1;
   cc0.items.forEach(function(x,i){ if(x.id===v) ix0=i; });
   if(ix0>=0){ cc0.items.splice(ix0,1); toast('اتشال من النظام'); }
   else { cc0.items.push({id:v,sets:3,reps:'10'}); toast('اتضاف للنظام'); }
   save(); render(); return; }
 if(a==='eq'){ GM.eq=el.value||'all'; GM.limit=12; render(); return; }
 if(a==='df'){ GM.df=el.value||'all'; GM.limit=12; render(); return; }
 if(a==='side'||a==='reg'){
  if(a==='side'){ GM.side=v; } else GM.reg=v;
  var box=document.getElementById('gmBody'); if(box) box.innerHTML=gmMuscleBody();
  if(a==='reg'){ var l=document.getElementById('gregList'); if(l) l.scrollIntoView({behavior:'smooth',block:'start'}); }
  return; }
 if(a==='pick'){ if(!GM.open) GM.listY=window.scrollY;
  var g=GM_REG[v]; if(!g) return;
  GM.pick=v; GM.reg=v; if(g.p.indexOf(GM.open)<0) GM.open=g.p[0];
  GM.vtab='how'; GM.vview='front'; render();
  window.scrollTo(0,0);
  return; }
 if(a==='alt'){ GM.open=v; render(); return; }
 if(a==='openv'){ if(!GM.open) GM.listY=window.scrollY; GM.pick=null; GM.open=v; GM.vtab='how'; GM.vview='front'; render(); window.scrollTo(0,0); return; }
 if(a==='ecorgo'){ GM.ecorFrom=GM.open||GM.ecorFrom; GM.open=v; render(); return; }
 if(a==='ecorback'){ if(GM.ecorFrom){ GM.open=GM.ecorFrom; GM.ecorFrom=''; } render(); return; }
 if(a==='vview'){ GM.vview=v; render(); return; }
 if(a==='vtab'){ GM.vtab=v; render(); return; }
 if(a==='open'){ if(!GM.open) GM.listY=window.scrollY; GM.pick=null; GM.open=v; GM.vtab='mus'; document.body.classList.add('gm-modal'); render(); window.scrollTo(0,0); return; }
 if(a==='close'){ GM.open=''; document.body.classList.remove('gm-modal'); render(); window.scrollTo(0,GM.listY||0); return; }
 if(a==='day'){ GM.day=(GM.day===+v)?-1:+v; render(); return; }
 if(a==='dayadd'){ if(!el.value) return; var p=gmPlan(),k=String(GM.day); p[k]=p[k]||[]; p[k].push({id:el.value,sets:3,reps:'10'}); save(); render(); toast('اتضاف لليوم'); return; }
 if(a==='daydel'){ var pp=gmPlan(),kk=String(GM.day); pp[kk].splice(+v,1); save(); render(); return; }
 if(a==='addplan'){ var pd=gmPlan(),dk=String(parseD(TODAY()).getDay()); pd[dk]=pd[dk]||[];
   var exists=pd[dk].some(function(x){ return x.id===v; });
   if(!exists) pd[dk].push({id:v,sets:3,reps:'10'});
   save(); toast(exists?'موجود في تمرين النهاردة':'اتضاف لتمرين النهاردة'); GM.open=''; render(); return; }
 if(a==='ltab'){ GM.ltab=v; GM.day=-1; render(); return; }
 if(a==='setdel'){ var t2=CUR, arr2=((S.gym.sessions[t2]||{})[el.getAttribute('data-id')])||[];
   if(arr2.length){ arr2.splice(+el.getAttribute('data-i'),1); if(!arr2.length) delete (S.gym.sessions[t2]||{})[el.getAttribute('data-id')]; save(); render(); toast('اتشالت'); }
   return; }
 if(a==='goday'){ CUR=v; render(); return; }
 if(a==='rest'){ gmRest(+v||0); return; }
}
function gmRest(sec){
 if(GM.timer){ clearInterval(GM.timer); GM.timer=null; }
 GM.left=sec;
 var box=document.getElementById('gmRest'); if(box) box.textContent=gmClock(GM.left);
 if(!sec) return;
 GM.timer=setInterval(function(){
  GM.left--;
  var b=document.getElementById('gmRest');
  if(!b){ clearInterval(GM.timer); GM.timer=null; return; }
  b.textContent=gmClock(GM.left);
  if(GM.left<=0){ clearInterval(GM.timer); GM.timer=null; if(navigator.vibrate) try{navigator.vibrate(220);}catch(e){} toast('خلص وقت الراحة'); }
 },1000);
}
function gmForm(f){
 var a=f.getAttribute('data-a');
 if(a==='set'){
  var id=f.getAttribute('data-id'),t=CUR,s=session(t);
  if(!S.gym.sessions[t]) S.gym.sessions[t]={};
  s=S.gym.sessions[t];
  if(!s[id]) s[id]=[];
  var rp=num(f.elements.reps.value,0),wt=num(f.elements.weight.value,0);
  if(!rp){ toast('اكتب عدد العدات'); return; }
  s[id].push({r:rp,w:wt}); save(); render(); toast('تم تسجيل المجموعة'); gmRest(90);
 }
}
/* live search + plan inputs */
document.addEventListener('input',function(e){
 var el=e.target; if(!el||!el.getAttribute) return;
 var g=el.getAttribute('data-gm');
 if(g==='q'){ GM.q=el.value||''; GM.limit=12; var grid=document.getElementById('gmGrid'); if(grid){ grid.innerHTML=gmGridHTML(); }
   var c=document.getElementById('gmCount'); if(c) c.textContent=gmFiltered().length+' تمرين'; return; }
 if(g==='pq'){ GM.pq=el.value||''; GM.plimit=12; render(); return; }
 if(g==='cname'){ gmCustom().name=el.value||''; save(); return; }
 if(g==='csets'||g==='creps'){
  var c=gmCustom(),ci=+el.getAttribute('data-i'); if(!c.items[ci]) return;
  if(g==='csets') c.items[ci].sets=Math.max(1,num(el.value,3)); else c.items[ci].reps=(el.value||'').trim()||'10';
  save(); return;
 }
 if(g==='psets'||g==='preps'){
  var p=S.gym.plan||gmPlan(),k=String(GM.day),i=+el.getAttribute('data-i');
  if(!p[k]||!p[k][i]) return;
  if(g==='psets') p[k][i].sets=Math.max(1,num(el.value,3));
  else p[k][i].reps=(el.value||'').trim()||'10';
  save();
 }
});

R.exprog=function(){
 var id=arg,st=exStats(id),h='';
 h+='<section class="card"><div class="cardhead"><h2>'+esc(exName(id))+'</h2><span class="pill">'+st.length+' مرة</span></div>';
 if(!st.length){ h+='<div class="empty">لسه ما سجلتش التمرين ده</div>'; }
 else{
  var bw=0,bv=0;
  st.forEach(function(r){ if(r.top>bw)bw=r.top; if(r.vol>bv)bv=r.vol; });
  h+='<div class="kv"><span>أفضل وزن وصلت له</span><b>'+bw+' كجم</b></div>'
   +'<div class="kv"><span>أعلى حجم في يوم</span><b>'+bv+' كجم</b></div>'
   +'<div class="kv"><span>آخر مرة</span><b>'+fmtD(st[0].d)+'</b></div>';
 }
 h+='</section><div class="sechead"><span class="dm"></span><h2>المرات اللي فاتت</h2></div>';
 st.slice(0,25).forEach(function(r){
  h+='<div class="row"><div class="txt"><span class="t">'+fmtL(r.d)+'</span><span class="s">'+r.sets+' مجموعة · أعلى وزن '+r.top+' كجم · حجم '+r.vol+' كجم</span></div></div>';
 });
 return h;
};
