(() => {
  const KEY = 'codepath-learning-path-v1';
  const lessons = {
    cpp: [
      [
        { title:['أول مخرَج','Your first output'], body:['تستخدم cout لعرض نص على شاشة البرنامج. ضع النص بين علامتي اقتباس وأنهِ السطر بفاصلة منقوطة.','Use cout to show text in the program console. Put text inside quotation marks and end the statement with a semicolon.'], code:'cout << "Hello, world!" << endl;', question:['أي أمر يعرض النص في C++؟','Which statement prints text in C++?'], choices:[['cout','cout'],['cin','cin'],['return','return']], answer:0, explain:['cout يعرض المخرجات، بينما cin يقرأ مدخلات المستخدم.','cout prints output, while cin reads user input.'] },
        { title:['المتغيرات','Variables'], body:['المتغير يخزن قيمة باسم واضح. اختر نوع البيانات المناسب، مثل int للأعداد الصحيحة وstring للنص.','A variable stores a value under a name. Choose a suitable type, such as int for whole numbers and string for text.'], code:'int score = 10;\ncout << score;', question:['ما القيمة المخزنة في score؟','What value is stored in score?'], choices:[['10','10'],['score','score'],['0','0']], answer:0, explain:['المتغير score يحمل العدد 10.','The score variable contains 10.'] }
      ],
      [
        { title:['اقرأ قيمة من المستخدم','Read user input'], body:['يقرأ cin القيم التي يكتبها المستخدم. تقدر تربطه بمتغير ثم تستخدم القيمة بالحساب أو العرض.','cin reads values typed by the user. Store them in variables, then use those values in calculations or output.'], code:'int age;\ncin >> age;\ncout << "Age: " << age;', question:['أي أمر يقرأ القيمة من المستخدم؟','Which statement reads a value from the user?'], choices:[['cin','cin'],['cout','cout'],['int','int']], answer:0, explain:['cin يأخذ القيمة من نافذة الإدخال ويربطها بالمتغير.','cin takes a value from the input box and stores it in the variable.'] },
        { title:['اتخذ قراراً','Make a decision'], body:['تسمح if بتنفيذ جزء من البرنامج عندما يتحقق شرط. استخدم == للمقارنة بين قيمتين.','An if statement runs code when a condition is true. Use == to compare two values.'], code:'if (score >= 50) {\n  cout << "Passed";\n}', question:['ماذا تعني score >= 50؟','What does score >= 50 mean?'], choices:[['score is at least 50','score is at least 50'],['score is exactly 50','score is exactly 50'],['score is less than 50','score is less than 50']], answer:0, explain:['الرمز >= يعني أكبر من أو يساوي.','The >= operator means greater than or equal to.'] }
      ],
      [
        { title:['كرّر عملاً بحلقة','Repeat with a loop'], body:['تكرر for مجموعة أوامر بعدد مرات محدد. راقب قيمة العداد وشرط التوقف حتى لا تتكرر الحلقة بلا نهاية.','A for loop repeats statements a set number of times. Check its counter and stopping condition to avoid an endless loop.'], code:'for (int i = 1; i <= 3; i++) {\n  cout << i << endl;\n}', question:['كم مرة تطبع الحلقة الأرقام؟','How many times does this loop print a number?'], choices:[['3','3'],['2','2'],['4','4']], answer:0, explain:['تبدأ i من 1 وتستمر حتى 3، لذلك تتكرر ثلاث مرات.','i starts at 1 and continues through 3, so the loop runs three times.'] },
        { title:['اكتب دالة','Write a function'], body:['الدالة تجمع أوامر مرتبطة باسم واحد. تقدر تستدعيها من main وتعيد نتيجة باستخدام return.','A function groups related statements under one name. Call it from main and return a result when needed.'], code:'int add(int a, int b) {\n  return a + b;\n}', question:['أي كلمة تعيد نتيجة الدالة؟','Which keyword returns a function result?'], choices:[['return','return'],['cout','cout'],['break','break']], answer:0, explain:['return ترسل قيمة النتيجة إلى المكان الذي استدعى الدالة.','return sends a result value back to the caller.'] }
      ],
      [
        { title:['استخدم المصفوفة','Use an array'], body:['تخزن المصفوفة عدة قيم من النوع نفسه تحت اسم واحد. يبدأ فهرس أول عنصر عادة من الصفر.','An array stores several values of the same type under one name. Its first index is usually zero.'], code:'int scores[3] = {8, 9, 10};\ncout << scores[0];', question:['ما فهرس أول عنصر؟','What is the index of the first item?'], choices:[['0','0'],['1','1'],['-1','-1']], answer:0, explain:['العنصر الأول في المصفوفة يقع عند الفهرس 0.','The first array item is at index 0.'] },
        { title:['مشروع: آلة جمع','Project: addition tool'], body:['اربط المدخلات والمخرجات والحساب. اقرأ عددين ثم اطبع مجموعهما. تقدر تجرب المثال في محرر CodePath.','Bring input, output, and arithmetic together. Read two numbers and print their sum. Try the example in the CodePath editor.'], code:'#include <iostream>\nusing namespace std;\nint main(){ int a,b; cin >> a >> b; cout << a+b; }', question:['إذا أدخلنا 12 ثم 8، كم يكون الناتج؟','If we enter 12 and then 8, what is the result?'], choices:[['20','20'],['128','128'],['4','4']], answer:0, explain:['تُجمع القيمتان: 12 + 8 = 20.','The two values are added: 12 + 8 = 20.'] }
      ],
      [
        { title:['المؤشرات','Pointers'], body:['المؤشر يخزن عنوان متغير في الذاكرة. استخدم & للحصول على العنوان و* لقراءة القيمة من خلال المؤشر.','A pointer stores a variable address. Use & to get the address and * to read the value through a pointer.'], code:'int score = 10;\nint* scorePointer = &score;\ncout << *scorePointer;', question:['ماذا تعني *scorePointer؟','What does *scorePointer mean?'], choices:[['القيمة التي يشير إليها المؤشر','The value the pointer refers to'],['عنوان الملف','The file name'],['نوع البيانات فقط','Only the data type']], answer:0, explain:['النجمة قبل اسم المؤشر تقرأ القيمة الموجودة في العنوان الذي يشير إليه.','The star before the pointer reads the value at the address it refers to.'] },
        { title:['مشروع: قائمة مهام','Project: task list'], body:['اجمع المتغيرات والحلقات والدوال لبناء برنامج صغير يطبع عناصر قائمة. هذه آخر خطوة في مسار C++.','Combine variables, loops, and functions in a small program that prints a list. This is the final step in the C++ path.'], code:'#include <iostream>\n#include <string>\nusing namespace std;\nint main(){\n  string tasks[3] = {"Study", "Practice", "Review"};\n  for (int i = 0; i < 3; i++) cout << tasks[i] << endl;\n}', question:['كم عنصراً تطبع الحلقة؟','How many items does the loop print?'], choices:[['3','3'],['2','2'],['4','4']], answer:0, explain:['تتكرر الحلقة للفهرس 0 و1 و2، أي ثلاث مرات.','The loop uses indexes 0, 1, and 2, so it runs three times.'] }
      ]
    ],
    html: [
      [
        { title:['هيكل الصفحة','Page structure'], body:['يحدد HTML بنية الصفحة. ابدأ بعناصر html وbody، ثم أضف المحتوى داخل body.','HTML defines page structure. Start with html and body elements, then place page content inside body.'], code:'<!doctype html>\n<html>\n  <body>\n    <h1>Hello</h1>\n  </body>\n</html>', question:['أين يوضع المحتوى الظاهر للزائر؟','Where does visible page content go?'], choices:[['داخل body','Inside body'],['داخل head فقط','Only inside head'],['بعد html','After html']], answer:0, explain:['عنصر body يحتوي المحتوى الذي يظهر ضمن الصفحة.','The body element contains the content shown on the page.'] },
        { title:['العناوين والفقرات','Headings and paragraphs'], body:['استخدم h1 للعنوان الرئيسي وp للفقرة. اختر عناصر HTML حسب معنى المحتوى.','Use h1 for the main heading and p for a paragraph. Choose HTML elements based on content meaning.'], code:'<h1>My page</h1>\n<p>A short introduction.</p>', question:['أي عنصر يمثل فقرة؟','Which element represents a paragraph?'], choices:[['p','p'],['h1','h1'],['img','img']], answer:0, explain:['عنصر p مخصص للفقرات النصية.','The p element is for text paragraphs.'] }
      ],
      [
        { title:['الروابط والصور','Links and images'], body:['ينشئ a رابطاً باستخدام href. وتستخدم img لعرض صورة مع وصف alt يساعد على فهمها.','An a element creates a link using href. An img element displays an image with alt text describing it.'], code:'<a href="https://example.com">Visit</a>\n<img src="photo.jpg" alt="A garden">', question:['أي خاصية تحدد وجهة الرابط؟','Which attribute sets a link destination?'], choices:[['href','href'],['src','src'],['alt','alt']], answer:0, explain:['تحدد href العنوان الذي يفتحه الرابط.','href sets the address opened by a link.'] },
        { title:['حقول الإدخال','Input fields'], body:['تسمح input باستقبال قيمة من الزائر. اختر نوع الحقل المناسب وأضف label واضحاً له.','An input lets a visitor enter a value. Choose a suitable input type and give it a clear label.'], code:'<label>Email <input type="email"></label>', question:['ما النوع المناسب للبريد الإلكتروني؟','Which input type suits an email address?'], choices:[['email','email'],['image','image'],['range','range']], answer:0, explain:['يساعد type=email المتصفح على التحقق من شكل البريد.','type=email lets the browser validate the address format.'] }
      ],
      [
        { title:['عناصر ذات معنى','Semantic elements'], body:['توضح عناصر مثل header وmain وfooter وظيفة كل جزء للمتصفح ومطوري الموقع.','Elements such as header, main, and footer describe the purpose of each page region to browsers and developers.'], code:'<header>Site title</header>\n<main>Page content</main>\n<footer>Contact details</footer>', question:['أي عنصر يحوي المحتوى الرئيسي؟','Which element contains the main content?'], choices:[['main','main'],['footer','footer'],['header','header']], answer:0, explain:['يمثل main المحتوى الأساسي والفريد للصفحة.','main represents the page’s primary content.'] },
        { title:['القوائم المرتبة','Organized lists'], body:['استخدم ul لقائمة غير مرتبة وli لكل عنصر. القوائم تجعل المعلومات المتشابهة أسهل للقراءة.','Use ul for an unordered list and li for each item. Lists make related information easier to scan.'], code:'<ul>\n  <li>Plan</li>\n  <li>Build</li>\n</ul>', question:['أي عنصر يمثل كل بند؟','Which element represents each list item?'], choices:[['li','li'],['ul','ul'],['p','p']], answer:0, explain:['يحيط li بكل عنصر داخل القائمة.','li wraps each item in the list.'] }
      ],
      [
        { title:['تحسين الوصول','Accessibility basics'], body:['اكتب نصاً بديلاً مفيداً للصور، واستخدم labels للحقول. هذا يساعد مستخدمي قارئات الشاشة.','Write useful alt text for images and labels for fields. This helps people using screen readers.'], code:'<img src="logo.png" alt="CodePath logo">\n<label>Name <input></label>', question:['لماذا نكتب alt للصورة؟','Why add alt text to an image?'], choices:[['لوصف الصورة عند تعذر رؤيتها','To describe it when it cannot be seen'],['لتكبير الصورة','To enlarge it'],['لتغيير لونها','To change its color']], answer:0, explain:['يصف alt محتوى الصورة عندما لا تكون مرئية أو لم تُحمّل.','alt describes an image when it is not visible or cannot load.'] },
        { title:['مشروع: بطاقة تعريف','Project: profile card'], body:['اجمع عنواناً وفقرة ورابطاً وصورة موصوفة لبناء بطاقة تعريف صغيرة.','Combine a heading, paragraph, link, and described image to build a small profile card.'], code:'<article>\n  <h1>My profile</h1>\n  <p>I am learning web design.</p>\n  <a href="#work">My work</a>\n</article>', question:['ما العنصر المناسب لتجميع بطاقة مستقلة؟','Which element suits a standalone card?'], choices:[['article','article'],['br','br'],['meta','meta']], answer:0, explain:['article مناسب لمحتوى مستقل يمكن فهمه وحده.','article is suitable for standalone content.'] }
      ]
    ],
    css: [
      [
        { title:['المحددات والألوان','Selectors and colors'], body:['يختار CSS عناصر الصفحة باستخدام محدد مثل p أو .card. وتحدد color لون النص.','CSS targets page elements with selectors such as p or .card. The color property sets text color.'], code:'.card {\n  color: #9b1c24;\n}', question:['ما الذي يحدده .card؟','What does .card select?'], choices:[['عناصر class="card"','Elements with class="card"'],['كل العناوين','All headings'],['الصور فقط','Images only']], answer:0, explain:['النقطة قبل card تعني أن المحدد يبحث عن class بهذا الاسم.','The dot means the selector targets an element with that class.'] },
        { title:['المسافات والصندوق','Spacing and the box model'], body:['لكل عنصر محتوى وحواف داخلية padding وحدود ومسافة خارجية margin. ضبطها يساعد على ترتيب الواجهة.','Each element has content, padding, borders, and outer margin. Adjust them to organize the interface.'], code:'.card {\n  padding: 16px;\n  margin: 12px;\n  border: 1px solid #ddd;\n}', question:['أي خاصية تضيف مساحة داخل الحدود؟','Which property adds space inside the border?'], choices:[['padding','padding'],['margin','margin'],['outline','outline']], answer:0, explain:['padding هي المساحة بين المحتوى والحدود.','padding is the space between content and the border.'] }
      ],
      [
        { title:['رتّب العناصر بـ Flexbox','Arrange with Flexbox'], body:['فعّل display:flex داخل الحاوية حتى ترتب العناصر على محور. استخدم gap لإضافة مسافة بينها.','Set display:flex on a container to arrange items along an axis. Use gap to space them.'], code:'.row {\n  display: flex;\n  gap: 12px;\n}', question:['أي خاصية تفعّل Flexbox؟','Which property enables Flexbox?'], choices:[['display: flex','display: flex'],['position: fixed','position: fixed'],['float: left','float: left']], answer:0, explain:['display:flex يحول العنصر إلى حاوية Flexbox.','display:flex turns the element into a Flexbox container.'] },
        { title:['الحالات والتفاعل','States and interaction'], body:['تسمح :hover بتغيير الشكل عند مرور المؤشر. استخدم انتقالاً قصيراً حتى يكون التغيير سلساً.','The :hover state changes styling when a pointer is over an element. Add a short transition for a smooth change.'], code:'.card { transition: transform .2s; }\n.card:hover { transform: translateY(-3px); }', question:['متى تعمل :hover؟','When does :hover apply?'], choices:[['عند مرور المؤشر','When the pointer is over the element'],['عند تحميل الصفحة فقط','Only on page load'],['عند الطباعة','When printing']], answer:0, explain:['تُفعّل حالة hover عندما يكون المؤشر فوق العنصر.','The hover state applies while the pointer is over the element.'] }
      ],
      [
        { title:['شبكات CSS','CSS grid'], body:['تستخدم CSS Grid لتوزيع العناصر في صفوف وأعمدة. غيّر عدد الأعمدة حسب عرض الصفحة.','CSS Grid places items in rows and columns. Adjust the column count to fit the page width.'], code:'.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}', question:['أي خاصية تحدد الأعمدة؟','Which property defines the columns?'], choices:[['grid-template-columns','grid-template-columns'],['align-items','align-items'],['font-size','font-size']], answer:0, explain:['grid-template-columns تحدد أحجام الأعمدة وعددها.','grid-template-columns sets the number and size of columns.'] },
        { title:['تصميم متجاوب','Responsive design'], body:['تغير media query بعض القواعد حسب عرض الشاشة. ابدأ بتصميم مناسب للهاتف ثم وسّعه للشاشات الكبيرة.','A media query changes rules based on screen width. Start with a mobile-friendly layout and expand it for larger screens.'], code:'@media (max-width: 600px) {\n  .grid { grid-template-columns: 1fr; }\n}', question:['متى تعمل هذه القاعدة؟','When does this rule apply?'], choices:[['عندما يكون العرض 600px أو أقل','When the width is 600px or less'],['على الطابعات فقط','Only on printers'],['عندما يكون العرض أكبر من 600px','When the width is greater than 600px']], answer:0, explain:['max-width:600px يطبق القواعد عند هذا العرض أو أقل.','max-width:600px applies at that width and below.'] }
      ],
      [
        { title:['حركة محسوبة','Motion with purpose'], body:['استخدم transition لتلطيف تغير صغير مثل اللون أو موضع البطاقة. اجعل الحركة قصيرة ولا تعق الوصول للمحتوى.','Use transition for small changes such as color or card position. Keep motion brief and do not hide content behind it.'], code:'.button {\n  transition: background-color .2s ease, transform .2s ease;\n}', question:['ما فائدة transition؟','What does transition do?'], choices:[['يجعل تغير القيم سلساً','It smooths changes between values'],['يغير HTML','It changes HTML'],['يرسل بيانات للخادم','It sends data to a server']], answer:0, explain:['تضيف transition انتقالاً تدريجياً عند تغير الخاصية.','transition animates a property change over a short duration.'] },
        { title:['مشروع: بطاقة متجاوبة','Project: responsive card'], body:['أنشئ بطاقة ذات حواف ومسافة داخلية، ثم غير عرضها أو ترتيبها على الهاتف باستخدام media query.','Create a card with a border and padding, then change its width or layout on phones with a media query.'], code:'.card {\n  padding: 20px;\n  border: 1px solid #ddd;\n  border-radius: 12px;\n}\n@media (max-width: 600px) { .card { padding: 14px; } }', question:['أين تُكتب القواعد الخاصة بالشاشات الصغيرة؟','Where do small-screen rules go?'], choices:[['داخل @media','Inside @media'],['داخل html','Inside html'],['داخل href','Inside href']], answer:0, explain:['@media تجمع قواعد تطبق عند تحقق شرط الشاشة.','@media groups rules that apply when a screen condition matches.'] }
      ]
    ]
  };

  const $ = id => document.getElementById(id);
  const t = (ar,en) => document.documentElement.lang === 'en' ? en : ar;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const ranks = [
    {ar:'البداية',en:'Getting started'}, {ar:'الأساسيات',en:'Fundamentals'},
    {ar:'التطبيق',en:'Practice'}, {ar:'المستوى المتقدم',en:'Advanced'},
    {ar:'مشروعك الأول',en:'First project'}
  ];
  const levelChoices = [
    {ar:'أبدأ من الصفر',en:'I am starting from zero',descAr:'ما عندي خبرة سابقة بالبرمجة.',descEn:'I have no previous programming experience.'},
    {ar:'أعرف بعض الأساسيات',en:'I know a few basics',descAr:'أعرف كلمات وأوامر بسيطة وأحتاج أرتب معلوماتي.',descEn:'I know a few terms and simple commands.'},
    {ar:'أكتب برامج صغيرة',en:'I can write small programs',descAr:'أفهم المتغيرات وأقدر أكتب مثالاً بسيطاً.',descEn:'I understand variables and can write a simple example.'},
    {ar:'أستخدم الشروط والحلقات',en:'I use conditions and loops',descAr:'أقدر أحل مسائل قصيرة وأتعامل مع أكثر من فكرة.',descEn:'I can solve short problems using several concepts.'},
    {ar:'عندي خبرة جيدة',en:'I have solid experience',descAr:'كتبت مشاريع وأريد أتحدى نفسي بمواضيع متقدمة.',descEn:'I have built projects and want to tackle advanced topics.'}
  ];
  const timeChoices=[
    {minutes:5,ar:'خفيف',en:'Light',descAr:'وقت قصير كل يوم',descEn:'A short daily session'},
    {minutes:10,ar:'معتدل',en:'Steady',descAr:'توازن مناسب للاستمرار',descEn:'A steady, sustainable pace'},
    {minutes:15,ar:'جاد',en:'Focused',descAr:'تقدم أسرع بالتدريب',descEn:'More focused practice'},
    {minutes:20,ar:'مكثف',en:'Intensive',descAr:'وقت إضافي للتعمق',descEn:'Extra time to go deeper'}
  ];
  let openIndex=-1,feedbackIndex=-1,feedbackChoice=-1;
  function readDb(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}}
  let db=readDb(); if(!db.profiles)db.profiles={};
  function lang(){return $('path-language').value}
  function profile(){const id=lang();if(!db.profiles[id])db.profiles[id]={setupComplete:false,setupStep:0,level:null,minutes:null,startMode:null,startIndex:0,startTier:0,done:[],badges:[]};const p=db.profiles[id];if(!Array.isArray(p.done))p.done=[];if(!Array.isArray(p.badges))p.badges=[];if(p.startIndex===undefined)p.startIndex=(Number(p.startTier)||0)*2;if(p.startTier===undefined)p.startTier=0;if(p.level===undefined)p.level=null;if(p.minutes===undefined)p.minutes=null;if(p.startMode===undefined)p.startMode=null;if(p.setupComplete===undefined)p.setupComplete=false;if(p.setupStep===undefined)p.setupStep=0;return p}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}}
  function currentStreak(){return Number(db.streak)||0}
  function lessonsForCurrent(){return lessons[lang()].flat()}
  function rankName(i){return t(ranks[i].ar,ranks[i].en)}
  function unlockedIndex(p){const last=lessonsForCurrent().length-1;let i=Math.max(0,Math.min(last,Number(p.startIndex)||0));while(i<=last&&p.done.includes(i))i++;return i}
  function renderSetup(p){
    const step=Math.max(0,Math.min(2,Number(p.setupStep)||0));
    $('path-onboarding').hidden=!!p.setupComplete;$('path-config-summary').hidden=!p.setupComplete;
    $('path-progress').hidden=!p.setupComplete;$('path-road').hidden=!p.setupComplete;
    if(p.setupComplete){
      const rating=levelChoices[p.level??0],minutes=Number(p.minutes)||10,source=p.startMode==='zero'?t('من البداية','from the beginning'):t('من مستواي الحالي','from my current level');
      $('path-plan-kicker').textContent=t('إعداد مسارك','Your study plan');
      $('path-plan-text').textContent=t(`${rating.ar} · ${minutes} دقائق باليوم · ${source}`,`${rating.en} · ${minutes} minutes a day · ${source}`);
      $('path-edit-plan').textContent=t('تعديل الخطة','Edit plan');
      $('path-email-label').textContent=t('البريد الجامعي (اختياري)','University email (optional)');
      $('path-local-note').textContent=t('تقدمك وبريدك يُحفظان على هذا الجهاز. إرسال تذكيرات فعلية بالبريد يحتاج ربط الموقع بخادم.','Your progress and email are stored on this device. Sending email reminders requires a server connection.');
      $('path-email').placeholder='name@university.edu.iq';if(document.activeElement!==$('path-email'))$('path-email').value=db.email||'';
      return;
    }
    $('path-language-label').textContent=t('اختار اللغة اللي تريد تتعلمها','Choose a language');
    $('path-step-count').textContent=t(`الخطوة ${step+1} من 3`,`Step ${step+1} of 3`);
    $('path-onboarding-fill').style.width=((step+1)/3*100)+'%';
    const levelCards=levelChoices.map((option,i)=>`<button type="button" class="path-option-card ${p.level===i?'selected':''}" data-level-choice="${i}"><span class="path-option-index">${String(i+1).padStart(2,'0')}</span><span class="path-option-copy"><strong>${escapeHtml(t(option.ar,option.en))}</strong><small>${escapeHtml(t(option.descAr,option.descEn))}</small></span><span class="path-option-radio" aria-hidden="true"></span></button>`).join('');
    const minuteCards=timeChoices.map(option=>`<button type="button" class="path-option-card path-minute-option ${p.minutes===option.minutes?'selected':''}" data-minute-choice="${option.minutes}"><span class="path-minute-value">${option.minutes}<small>${escapeHtml(t('دقيقة','min'))}</small></span><span class="path-option-copy"><strong>${escapeHtml(t(option.ar,option.en))}</strong><small>${escapeHtml(t(option.descAr,option.descEn))}</small></span><span class="path-option-radio" aria-hidden="true"></span></button>`).join('');
    const startCards=[
      {id:'zero',ar:'أبدأ من الصفر',en:'Start from zero',descAr:'أمشي بكل الدروس من أول خطوة.',descEn:'Follow every lesson from the very first step.'},
      {id:'placement',ar:'عندي معرفة سابقة',en:'I already know some',descAr:'أبدأ من مرحلة تناسب المستوى اللي اخترته.',descEn:'Start at a stage that matches the level you selected.'}
    ].map(option=>`<button type="button" class="path-option-card path-start-option ${p.startMode===option.id?'selected':''}" data-start-choice="${option.id}"><span class="path-option-index">${option.id==='zero'?'01':'02'}</span><span class="path-option-copy"><strong>${escapeHtml(t(option.ar,option.en))}</strong><small>${escapeHtml(t(option.descAr,option.descEn))}</small></span><span class="path-option-radio" aria-hidden="true"></span></button>`).join('');
    const stepInfo=[
      [t('وين وصلت بتعلم البرمجة؟','How much programming do you know?'),t('اختار الوصف الأقرب لمعرفتك الحالية. تقدر تبدأ من الصفر حتى لو تعرف شوية.','Choose the description closest to your experience. You can still start from zero if you prefer.'),levelCards,p.level!==null],
      [t('كم دقيقة باليوم؟','How many minutes a day?'),t('اختار وقت تگدر تلتزم بيه. نستخدمه كهدف يومي لمسارك.','Choose a daily goal that feels realistic for you.'),minuteCards,p.minutes!==null],
      [t('شلون تحب تبدأ؟','Where would you like to start?'),t('نرتب الدروس على اختيارك ونفتح المراحل بالتدريج.','We will set your starting point and unlock lessons step by step.'),startCards,!!p.startMode]
    ][step];
    $('path-step-title').textContent=stepInfo[0];$('path-step-description').textContent=stepInfo[1];$('path-step-content').innerHTML=stepInfo[2];
    $('path-back').hidden=step===0;$('path-back').textContent=t('رجوع','Back');
    $('path-next').textContent=step===2?t('ابدأ المسار','Start learning'):t('التالي','Continue');$('path-next').disabled=!stepInfo[3];
    $('path-step-kicker').textContent=t('جهّز خطتك','Set up your path');
  }
  function badgeIcon(type){
    if(type==='chest')return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h13l-2.5 4.5L18 13H5"/></svg>';
    if(type==='trophy')return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg>';
  }
  function renderLessonPanel(item,index,done){
    const body=t(item.body[0],item.body[1]),question=t(item.question[0],item.question[1]);
    const choices=item.choices.map((pair,n)=>`<button type="button" class="path-choice ${feedbackIndex===index&&feedbackChoice===n?'wrong':''}" data-answer="${n}" data-lesson="${index}">${escapeHtml(t(pair[0],pair[1]))}</button>`).join('');
    return `<div class="path-node-panel"><p>${escapeHtml(body)}</p><pre class="path-code"><code>${escapeHtml(item.code)}</code></pre><button type="button" class="path-try-code" data-try-code="${index}">${escapeHtml(t('جرّب المثال في المحرر','Try this in the editor'))}</button>${done?`<p class="path-feedback success">${escapeHtml(t(item.explain[0],item.explain[1]))}</p>`:`<div class="path-question"><h4>${escapeHtml(question)}</h4><div class="path-choices">${choices}</div>${feedbackIndex===index?`<p class="path-feedback error">${escapeHtml(t('مو صحيح بعد، جرّب مرة ثانية.','Not quite. Try again.'))}</p>`:''}</div>`}</div>`;
  }
  function renderRoad(p,start,next){
    const sequence=[];
    lessons[lang()].forEach((group,tier)=>{group.forEach((lesson,within)=>sequence.push({type:'lesson',index:tier*2+within,tier,lesson}));sequence.push({type:'chest',tier})});
    sequence.push({type:'trophy'});
    return `<div class="path-trail">${sequence.map((node,nodePosition)=>{
      const side=nodePosition%2?'right':'left';
      if(node.type==='lesson'){
        const i=node.index,done=p.done.includes(i),skipped=i<start,locked=i>next&&!done&&!skipped,active=i===next&&!done&&!skipped,open=openIndex===i||(openIndex===-1&&active),state=done?'complete':skipped?'placed':locked?'locked':'active';
        const lesson=node.lesson,title=t(lesson.title[0],lesson.title[1]),status=done?t('مكتمل','Completed'):skipped?t('تم تجاوزه حسب تقييمك','Skipped at placement'):locked?t('يفتح بعد المرحلة السابقة','Locked until earlier lessons'):active?t('الدرس التالي','Next lesson'):t('جاهز','Ready');
        const label=`<div class="path-node-label"><span class="path-node-rank">${escapeHtml(rankName(node.tier))} · ${String(i+1).padStart(2,'0')}</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(status)}</small></div>`;
        const button=`<button type="button" class="path-node-button ${state}" data-open-lesson="${i}" ${locked||skipped?'disabled':''} aria-label="${escapeHtml(title)}">${badgeIcon('star')}</button>`;
        return `<div class="path-node-row side-${side} lesson-${state}">${label}<div class="path-node-center">${button}</div>${open&&!locked&&!skipped?renderLessonPanel(lesson,i,done):''}</div>`;
      }
      if(node.type==='chest'){
        const tier=node.tier,earned=p.badges.includes(tier),skipped=tier<p.startTier,ready=tier===p.startTier&&!earned&&!skipped;
        const state=earned?'earned':skipped?'placed':ready?'ready':'locked';
        const name=t(`جائزة ${rankName(tier)}`,`${rankName(tier)} reward`),desc=earned?t('جائزة المرحلة مكتملة','Stage reward earned'):skipped?t('تخطيت هذه المرحلة حسب تقييمك','Skipped based on your placement'):ready?t('أكمل دروس المرحلة للحصول عليها','Complete this stage to earn it'):t('تفتح بعد إكمال الدروس','Unlocks after completing lessons');
        return `<div class="path-node-row side-${side} path-special-row ${state}"><div class="path-node-label"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(desc)}</small></div><div class="path-node-center"><div class="path-special-node chest ${state}">${badgeIcon('chest')}</div></div></div>`;
      }
      const finished=next>=lessonsForCurrent().length;
      return `<div class="path-node-row trophy-row"><div class="path-node-label"><strong>${escapeHtml(t('إتقان المسار','Path complete'))}</strong><small>${escapeHtml(finished?t('أكملت جميع الدروس','You completed every lesson'):t('تظهر بعد إكمال كل المراحل','Earn this after all stages'))}</small></div><div class="path-node-center"><div class="path-special-node trophy ${finished?'earned':'locked'}">${badgeIcon('trophy')}</div></div></div>`;
    }).join('')}</div>`;
  }
  function updateDailyStreak(){
    const now=new Date(),today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`,yesterdayDate=new Date(now);yesterdayDate.setDate(yesterdayDate.getDate()-1);const yesterday=`${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth()+1).padStart(2,'0')}-${String(yesterdayDate.getDate()).padStart(2,'0')}`;
    if(db.lastDay!==today){db.streak=db.lastDay===yesterday?(Number(db.streak)||0)+1:1;db.lastDay=today}
  }
  function render(){
    const currentLang=lang(),p=profile(),lessonCount=lessonsForCurrent().length,start=p.setupComplete?Math.max(0,Math.min(lessonCount-1,Number(p.startIndex)||0)):0,next=unlockedIndex({...p,startIndex:start}),total=lessonCount-start,complete=Math.max(0,Math.min(total,next-start));
    $('path-language-label').textContent=t('لغة البرمجة','Programming language');$('path-streak').textContent=String(Number(db.streak)||0);
    $('path-streak-label').textContent=t('أيام الاستمرار','Day streak');$('path-progress-eyebrow').textContent=t('تقدمك','Your progress');$('path-page-title').textContent=t('مسارك نحو إتقان البرمجة','Your path to confident coding');
    $('path-progress-label').textContent=t(`${complete} من ${total} دروس`,`${complete} of ${total} lessons`);$('path-progress-fill').style.width=(total?Math.min(100,Math.round(complete/total*100)):100)+'%';
    $('path-badges').innerHTML=ranks.map((rank,i)=>`<div class="path-badge ${p.badges.includes(i)?'earned':''} ${i<p.startTier?'skipped':''}"><span class="path-badge-mark">${String(i+1).padStart(2,'0')}</span><span>${escapeHtml(t(rank.ar,rank.en))}</span></div>`).join('');
    const pathNav=document.querySelector('.nav[data-v="path"]');if(pathNav){pathNav.title=t('مسار التعلم','Learning path');pathNav.setAttribute('aria-label',pathNav.title)}
    renderSetup(p);
    $('path-road').innerHTML=renderRoad(p,start,next);
  }
  function completeLesson(index){
    const p=profile();if(p.done.includes(index))return;p.done.push(index);p.done.sort((a,b)=>a-b);updateDailyStreak();const tier=Math.floor(index/2);
    if(index%2===1&&p.done.includes(index-1)&&!p.badges.includes(tier))p.badges.push(tier);save();openIndex=-1;feedbackIndex=-1;feedbackChoice=-1;render();
  }
  $('path-language').addEventListener('change',()=>{db.activeLanguage=lang();openIndex=-1;feedbackIndex=-1;save();render()});
  $('path-step-content').addEventListener('click',event=>{
    const level=event.target.closest('[data-level-choice]');if(level){profile().level=Number(level.dataset.levelChoice);save();render();return}
    const minutes=event.target.closest('[data-minute-choice]');if(minutes){profile().minutes=Number(minutes.dataset.minuteChoice);save();render();return}
    const start=event.target.closest('[data-start-choice]');if(start){profile().startMode=start.dataset.startChoice;save();render()}
  });
  $('path-back').addEventListener('click',()=>{const p=profile();p.setupStep=Math.max(0,p.setupStep-1);save();render()});
  $('path-next').addEventListener('click',()=>{
    const p=profile();if(p.setupStep<2){p.setupStep++;save();render();return}
    p.setupComplete=true;p.startIndex=p.startMode==='zero'?0:[0,0,2,4,8][Number(p.level)||0];p.startIndex=Math.min(lessonsForCurrent().length-1,p.startIndex);p.startTier=Math.floor(p.startIndex/2);openIndex=-1;save();render();
  });
  $('path-edit-plan').addEventListener('click',()=>{const p=profile();p.setupComplete=false;p.setupStep=0;save();render()});
  $('path-email').addEventListener('change',()=>{db.email=$('path-email').value.trim();save()});
  $('path-road').addEventListener('click',event=>{
    const tryCode=event.target.closest('[data-try-code]');if(tryCode){const item=lessonsForCurrent()[Number(tryCode.dataset.tryCode)];if(item){window.openLanguageInCompiler(lang());cInput.value=item.code;updateEditorUI()}return}
    const toggle=event.target.closest('[data-open-lesson]');if(toggle&&!toggle.disabled){const i=Number(toggle.dataset.openLesson),activeNow=unlockedIndex(profile());openIndex=(openIndex===i||(openIndex===-1&&i===activeNow))?-1:i;feedbackIndex=-1;render();return}
    const answer=event.target.closest('[data-answer]');if(!answer)return;const lessonIndex=Number(answer.dataset.lesson),choice=Number(answer.dataset.answer),item=lessonsForCurrent()[lessonIndex];if(!item)return;
    if(choice===item.answer){completeLesson(lessonIndex)}else{feedbackIndex=lessonIndex;feedbackChoice=choice;render()}
  });
  const observer=new MutationObserver(records=>{if(records.some(record=>record.attributeName==='lang')){openIndex=-1;render()}});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if(db.activeLanguage&&lessons[db.activeLanguage])$('path-language').value=db.activeLanguage;
  render();
})();
