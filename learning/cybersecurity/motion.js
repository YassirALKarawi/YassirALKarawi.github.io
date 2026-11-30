'use strict';
const pages = [
  {
    "id": "overview",
    "title": "الأمن السيبراني: تحليل التهديدات الرقمية، تقنيات التصدّي، والحوكمة",
    "section": "موضوع المحاضرة",
    "body": "يحمي الأمن السيبراني سرية المعلومات وسلامتها وتوافرها. ولتحقيق ذلك، تحتاج المؤسسة إلى فهم ما يهدد أعمالها، واختيار تدابير تناسب الخطر، وتحديد من يملك القرار ويتابع نتائجه.",
    "example": "تتصل المحاور الثلاثة في قرار واحد: يحدد التحليل الخطر، وتقلل الضوابط أثره، وتضمن الحوكمة وجود مسؤول عن النتيجة.",
    "icon": "ShieldCheck",
    "caption": "من فهم الخطر إلى اختيار الضابط ثم مساءلة صاحب القرار."
  },
  {
    "id": "threats",
    "title": "مصادر التهديد وأشكاله",
    "section": "المحور الأول · تحليل التهديدات الرقمية",
    "body": "يستهدف التصيد الإنسان بطلب يبدو موثوقا. وقد تمنع برمجيات الفدية الوصول إلى الملفات، بينما يستهدف حجب الخدمة قدرة النظام على تلبية الطلبات المشروعة. تختلف هذه التهديدات في الوسيلة والأثر.",
    "example": "من المفيد وصف التهديد بذكر الأصل المتأثر والضرر المتوقع: سرقة حساب بريد، أو تعطل ملفات المؤسسة، أو انقطاع خدمة عامة.",
    "icon": "MailWarning",
    "caption": "ثلاثة أمثلة مستقلة: رسالة تصيد، وملفات مقيدة، وخدمة غير متاحة."
  },
  {
    "id": "risk",
    "title": "من التهديد إلى تقدير الخطر",
    "section": "المحور الأول · تحليل التهديدات الرقمية",
    "body": "الأصل هو ما تعتمد عليه المؤسسة، والثغرة نقطة ضعف، والتهديد مصدر ضرر محتمل. يجمع تقدير الخطر بين احتمال وقوع الضرر وحجم أثره في الأعمال، مع مراعاة الضوابط القائمة.",
    "example": "إذا كان نظام قديم متاحا عبر الإنترنت ويدعم خدمة أساسية، تؤثر قابلية تعرضه للهجوم وكلفة توقف الخدمة في أولوية معالجته.",
    "icon": "ScanLine",
    "caption": "أصل رقمي، ونقطة ضعف، وتقدير لأثر تعطل الخدمة."
  },
  {
    "id": "evidence",
    "title": "تحليل المؤشرات وبناء الاستنتاج",
    "section": "المحور الأول · تحليل التهديدات الرقمية",
    "body": "يبدأ التحليل بإشارة مثل ارتفاع عدد محاولات الدخول. يقارن المحلل النشاط بالنمط المعتاد، ويربط سجلات الهوية والأجهزة والخدمات، ثم يحدد نطاق التأثر ودرجة الثقة في الاستنتاج.",
    "example": "فشل الدخول المتكرر بعد تغيير كلمة مرور قد ينتج عن جهاز يحتفظ بكلمة قديمة. يفيد فحص الجهاز والتوقيت ونجاح المحاولات اللاحقة في تفسير التنبيه.",
    "icon": "History",
    "caption": "التنبيه الأولي يمر بالمقارنة والتحقق قبل توثيق الاستنتاج."
  },
  {
    "id": "defence",
    "title": "الوقاية وحماية الوصول",
    "section": "المحور الثاني · تقنيات التصدّي",
    "body": "تقلل التحديثات المدروسة التعرض للثغرات المعروفة. وتضيف المصادقة متعددة العوامل حماية للحساب، ويحصر مبدأ أقل صلاحية ما يمكن للحساب فعله بعد الدخول. ويحمي التشفير البيانات عند النقل والتخزين بحسب موضع تطبيقه.",
    "example": "في نظام الرواتب، تتيح صلاحية القراءة للمراجع الاطلاع على السجل، بينما يقتصر التعديل على الموظف المخوّل.",
    "icon": "KeyRound",
    "caption": "طلب تعديل من حساب للقراءة فقط يتوقف عند فحص الصلاحية."
  },
  {
    "id": "containment",
    "title": "الكشف والاحتواء",
    "section": "المحور الثاني · تقنيات التصدّي",
    "body": "تجمع أدوات المراقبة أحداث الأجهزة والشبكة والحسابات. عندما يتحقق الفريق من نشاط ضار، يحدد مدى انتشاره، ويعزل الأنظمة المتأثرة أو يبطل الجلسات ذات الصلة وفق خطة الاستجابة، ويوثق الأدلة.",
    "example": "إذا استمر الحساب نفسه بالعمل من جهاز آخر بعد عزل المحطة، يحتاج الفريق إلى احتواء جلسة الحساب أيضا.",
    "icon": "Unplug",
    "caption": "عزل محطة متأثرة يمنع اتصالها المعتاد بالخادم."
  },
  {
    "id": "restore",
    "title": "المعالجة والتعافي",
    "section": "المحور الثاني · تقنيات التصدّي",
    "body": "بعد احتواء الحادث، يعالج الفريق سببه ويزيل آثاره، ثم يستعيد الخدمة من حالة موثوقة. يشمل التحقق فحص صحة البيانات وتشغيل الوظائف الأساسية ومراقبة عودة النشاط غير المعتاد.",
    "example": "النسخة الاحتياطية أقوى حين تُختبر استعادتها دوريا. تكشف التجربة ما إذا كانت الملفات والتطبيقات والصلاحيات تصلح للاستخدام الفعلي.",
    "icon": "ArchiveRestore",
    "caption": "نسخة احتياطية تنتقل إلى بيئة معزولة ثم تخضع للتحقق."
  },
  {
    "id": "governance",
    "title": "السياسات وملكية القرار",
    "section": "المحور الثالث · الحوكمة",
    "body": "تحدد الحوكمة أهداف الأمن، والسياسات الملزمة، ومسؤوليات الإدارة ومالكي المخاطر والفرق التقنية. وتحدد المؤسسة حدود المخاطر التي تقبلها وأسلوب التصعيد عندما تتجاوز المخاطر هذه الحدود.",
    "example": "في سياسة الوصول، يحدد مالك البيانات من يحق له الاطلاع، وينفذ فريق الهوية الصلاحيات، وتراجع جهة رقابية الالتزام بالسياسة.",
    "icon": "BadgeCheck",
    "caption": "تنتقل السياسة المعتمدة إلى مسؤول التنفيذ ثم إلى المراجعة."
  },
  {
    "id": "treatment",
    "title": "معالجة المخاطر والمخاطر المتبقية",
    "section": "المحور الثالث · الحوكمة",
    "body": "يمكن للمؤسسة تقليل الخطر بضوابط إضافية، أو تجنب النشاط المسبب له، أو مشاركة جزء من تبعاته بعقد مناسب، أو قبوله ضمن صلاحيات محددة. يوثق سجل المخاطر القرار ومالكه وموعد مراجعته.",
    "example": "إذا تأجل تحديث نظام حرج، يوثق المسؤول سبب التأجيل والضابط المؤقت والخطر الذي يظل قائما، ويحدد تاريخا لإعادة التقييم.",
    "icon": "ClipboardCheck",
    "caption": "تقدير موثق يتبعه قرار معالجة وموعد للمراجعة."
  },
  {
    "id": "assurance",
    "title": "الرقابة والتحسين المستمر",
    "section": "المحور الثالث · الحوكمة",
    "body": "تقارن الإدارة بين ما تنص عليه السياسة وما يحدث فعلا. تستخدم نتائج التدقيق، واختبارات الاستعادة، ومؤشرات زمن الكشف والاحتواء لتقييم فعالية الضوابط وإعادة توجيه الموارد.",
    "example": "إذا نُفذ النسخ الاحتياطي يوميا لكن اختبار الاستعادة أخفق، تكشف الحوكمة الفجوة، وتكلف مسؤولا بإصلاحها، ثم تطلب دليلا على نجاح الاختبار التالي.",
    "icon": "FileCheck",
    "caption": "دليل على الأداء، ومراجعة للنتيجة، وإجراء تصحيحي قابل للتحقق."
  }
];
const iconPaths = {"ShieldCheck":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","FileCheck":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"m9 15 2 2 4-4\"/>","MailWarning":"<path d=\"M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/><path d=\"M20 14v4\"/><path d=\"M20 22v.01\"/>","ScanLine":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>","KeyRound":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","Unplug":"<path d=\"m19 5 3-3\"/><path d=\"m2 22 3-3\"/><path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\"/><path d=\"M7.5 13.5 10 11\"/><path d=\"M10.5 16.5 13 14\"/><path d=\"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z\"/>","ArchiveRestore":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h2\"/><path d=\"M20 8v11a2 2 0 0 1-2 2h-2\"/><path d=\"m9 15 3-3 3 3\"/><path d=\"M12 12v9\"/>","BadgeCheck":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","UserRound":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","LockKeyhole":"<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","Phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","Fingerprint":"<path d=\"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4\"/><path d=\"M14 13.12c0 2.38 0 6.38-1 8.88\"/><path d=\"M17.29 21.02c.12-.6.43-2.3.5-3.02\"/><path d=\"M2 12a10 10 0 0 1 18-6\"/><path d=\"M2 16h.01\"/><path d=\"M21.8 16c.2-2 .131-5.354 0-6\"/><path d=\"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2\"/><path d=\"M8.65 22c.21-.66.45-1.32.57-2\"/><path d=\"M9 6.8a6 6 0 0 1 9 5.2v2\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","Minimize":"<path d=\"M8 3v3a2 2 0 0 1-2 2H3\"/><path d=\"M21 8h-3a2 2 0 0 1-2-2V3\"/><path d=\"M3 16h3a2 2 0 0 1 2 2v3\"/><path d=\"M16 21v-3a2 2 0 0 1 2-2h3\"/>","Maximize":"<path d=\"M8 3H5a2 2 0 0 0-2 2v3\"/><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"/><path d=\"M3 16v3a2 2 0 0 0 2 2h3\"/><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>"};
const ui = n => '<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24">'+iconPaths[n]+'</svg>';
const svgIcon=(n,x,y,size,color='#94e7cf')=>'<svg x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[n]+'</svg>';
const smallText=(x,y,s,color='#b4d6cf',sz=13)=>'<text direction="rtl" class="screenText" x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+sz+'" fill="'+color+'">'+s+'</text>';
const led=(x,y,color='#83f2cd',delay=0)=>'<circle class="indicator" style="animation-delay:'+delay+'s" cx="'+x+'" cy="'+y+'" r="2.6" fill="'+color+'"/>';
const defs='<defs><linearGradient id="metal" x2=".85" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#698084"/><stop offset=".27" stop-color="#374e54"/><stop offset=".62" stop-color="#233940"/><stop offset="1" stop-color="#536b6d"/></linearGradient><linearGradient id="slate" x2=".9" y2="1"><stop stop-color="#425b61"/><stop offset=".5" stop-color="#2b4147"/><stop offset="1" stop-color="#1b2d35"/></linearGradient><linearGradient id="glass" x2=".8" y2="1"><stop stop-color="#174752"/><stop offset="1" stop-color="#10232f"/></linearGradient><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#efe7cd"/><stop offset=".6" stop-color="#d6d9c9"/><stop offset="1" stop-color="#a1b6ac"/></linearGradient><linearGradient id="badge" x2=".9" y2="1"><stop stop-color="#a6f4d3"/><stop offset=".4" stop-color="#48ae99"/><stop offset="1" stop-color="#255a61"/></linearGradient><pattern id="mesh" width="6" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#0b1d25"/></pattern><radialGradient id="floor"><stop stop-color="#2d5555"/><stop offset="1" stop-color="#153137"/></radialGradient></defs>';
function platform(){let lines='';for(let x=-350;x<750;x+=34)lines+='<path d="M'+x+' 190l400 200m-400 0l400-200"/>';return '<defs><clipPath id="baseCut"><path d="M17 254L331 96l337 173-310 152Z"/></clipPath></defs><path d="M17 254L331 96l337 173v10L358 431 17 264Z" fill="#142b31" stroke="#28464b"/><path d="M17 254L331 96l337 173-310 152Z" fill="url(#floor)" stroke="#3d5e60"/><g clip-path="url(#baseCut)" fill="none" stroke="#43615f" stroke-width=".65" opacity=".42">'+lines+'</g>'}
function packet(d,color='#9bffdb',dur=3){if(reduce.matches)return '';return [0,1].map(j=>'<circle r="4" fill="'+color+'"><animateMotion path="'+d+'" dur="'+dur+'s" begin="-'+(j*dur/2)+'s" repeatCount="indefinite"/></circle>').join('')}
function route(d,kind='ok'){const c=kind==='stop'?'#f3b178':'#72d9bc';return '<path d="'+d+'" fill="none" stroke="#0c2329" stroke-width="11"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.8" opacity=".85"/>'+packet(d,c)}
const loc=(x,y,size,body)=>'<g transform="translate('+x+' '+y+') scale('+size+')">'+body+'</g>';
// Keep each component in a useful resting pose when reduced motion is requested.
function part(shape, type, values, duration=4, delay=0){
 const animation=reduce.matches?'':'<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" dur="'+duration+'s" begin="-'+delay+'s" repeatCount="indefinite"/>';
 return '<g>'+animation+shape+'</g>';
}
function morph(path, poses, duration, attrs){
 const animation=reduce.matches?'':'<animate attributeName="d" values="'+poses.join(';')+'" dur="'+duration+'s" repeatCount="indefinite"/>';
 return '<path d="'+path+'" '+attrs+'>'+animation+'</path>';
}
function animatedIcon(name,x,y,size,color){
 const ink=color||'#9be8d1';
 if(name==='LockKeyhole'){
  const shackle=morph('M6 11V8a6 6 0 0 1 12 0v3',['M6 11V8a6 6 0 0 1 12 0v3','M6 11V4a6 6 0 0 1 12 0v1','M6 11V4a6 6 0 0 1 12 0v1','M6 11V8a6 6 0 0 1 12 0v3','M6 11V8a6 6 0 0 1 12 0v3'],4,'fill="none" stroke="'+ink+'" stroke-width="2.4"');
  return loc(x,y,size/24,shackle+'<rect x="2" y="10" width="20" height="14" rx="3" fill="'+ink+'"/><path d="M12 15v4" stroke="#193e43" stroke-width="2.4"/>');
 }
 if(name==='Unplug'){
  const end='<path d="M-9-5h9v10h-9zm9 2h4m-4 6h4" fill="none" stroke="'+ink+'" stroke-width="2"/>';
  return loc(x+size/2,y+size/2,size/30,part(loc(-2,0,1,end),'translate','-4 0;-4 0;-9 0;-9 0;-4 0',3.8)+'<g transform="rotate(180)">'+part(loc(-3,0,1,end),'translate','-4 0;-4 0;-9 0;-9 0;-4 0',3.8)+'</g>');
 }
 if(name==='Activity'){
  return loc(x,y,size/30,morph('M0 17L6 17L10 7L15 26L20 12L24 17L30 17',['M0 17L6 17L10 7L15 26L20 12L24 17L30 17','M0 17L6 17L10 14L15 18L20 15L24 17L30 17','M0 17L6 17L10 3L15 28L20 10L24 17L30 17','M0 17L6 17L10 7L15 26L20 12L24 17L30 17'],2.4,'fill="none" stroke="'+ink+'" stroke-width="2.2"'));
 }
 if(['BadgeCheck','FileCheck','ClipboardCheck'].includes(name)){
  return part(svgIcon(name,x,y,size,ink),'translate','0 -12;0 -12;0 3;0 0;0 0;0 -12',4.8);
 }
 return part(svgIcon(name,x,y,size,ink),'translate','0 0;4 -4;0 -7;-4 -3;0 0',4.8);
}
function laptop(sym='UserRound'){let keys='';for(let j=0;j<3;j++)for(let k=0;k<9;k++)keys+='<rect x="'+(-54+k*12+j*2)+'" y="'+(11+j*5)+'" width="9" height="3" rx=".8" fill="#182d35"/>';return '<ellipse cx="0" cy="34" rx="98" ry="12" fill="#081a21" opacity=".6"/>'+part('<path d="M-76 5v-100q0-7 7-7H67q7 0 7 7V5Z" fill="url(#metal)" stroke="#829796" stroke-width="2"/><rect x="-69" y="-94" width="135" height="91" rx="3" fill="url(#glass)"/>'+animatedIcon(sym,-25,-79,45)+smallText(0,-13,'نظام المؤسسة','#bddecf',10)+'<circle cx="0" cy="-98" r="1.8" fill="#172629"/>','scale','1 1;1 .79;1 .79;1 1;1 1',5.4)+'<path d="M-76 5H74l23 26q0 5-6 6H-89q-7 0-7-6Z" fill="url(#metal)" stroke="#7c9392"/>'+keys+'<path d="M-22 27h41l4 5h-50Z" fill="#33494e"/>'}
function server(){let bays='';for(let j=0;j<4;j++){let y=-127+j*30;bays+=part('<rect x="-53" y="'+y+'" width="102" height="25" rx="3" fill="url(#slate)" stroke="#688082"/><rect x="-46" y="'+(y+5)+'" width="59" height="15" rx="1" fill="url(#mesh)"/><path d="M23 '+(y+8)+'h12" stroke="#8ba7a2"/>'+led(40,y+13,'#77ebc6',-j*.32),'translate','0 0;0 0;-9 5;-9 5;0 0;0 0',5.4,j*1.18)}return '<ellipse cy="14" rx="74" ry="13" fill="#091d22" opacity=".7"/><path d="M-60-136l22-15H73l-20 15Z" fill="#6a8281" stroke="#788e8a"/><path d="M53-136l20-15V-4L53 11Z" fill="#20383d" stroke="#52686a"/><rect x="-60" y="-136" width="113" height="147" rx="3" fill="url(#metal)" stroke="#839593"/>'+bays}
function documentCard(icon='FileText',label='سجل البيانات'){return part('<path d="M-48-113h75l21 23V21h-96Z" fill="#859f98" transform="translate(5 4)"/><path d="M-48-113h75l21 23V21h-96Z" fill="url(#paper)" stroke="#faf4dd"/><path d="M27-113v23h21" fill="#97ada4"/>'+animatedIcon(icon,-20,-96,35,'#2b655d')+smallText(0,-38,label,'#1e4544',13)+'<path d="M-30-23h60m-60 10h47m-47 10h54" stroke="#80958a" stroke-width="3"/><path class="scan" d="M-44-27h87" stroke="#1a9c81" stroke-width="2" opacity=".8"/>','rotate','-3 0 15;0 0 15;2 0 15;0 0 15;-3 0 15',6)}
function consoleUnit(icon,label){return '<ellipse cy="20" rx="65" ry="10" fill="#0c2025" opacity=".7"/><path d="M-49-100l12-10h86l-8 10Z" fill="#87928c"/><path d="M41-100l8-10v117l-8 8Z" fill="#263d42"/><rect x="-49" y="-100" width="90" height="115" rx="8" fill="url(#metal)" stroke="#90a7a0"/><rect x="-42" y="-90" width="76" height="77" rx="5" fill="url(#glass)"/>'+animatedIcon(icon,-27,-81,46)+led(22,0)+smallText(-6,-22,label,'#d1e4d6',9)+'<path d="M-37 1h23" stroke="#192d33" stroke-width="3"/>'}
function shield(){return '<g class="hovering"><path d="M0-86l46 17v36c0 31-23 51-46 60-23-9-46-29-46-60v-36Z" fill="#245b57" transform="translate(5 3)"/><path d="M0-86l46 17v36c0 31-23 51-46 60-23-9-46-29-46-60v-36Z" fill="url(#badge)" stroke="#b7f5d9" stroke-width="2"/>'+animatedIcon('LockKeyhole',-18,-54,36,'#113e40')+'</g>'}
function disk(){return '<ellipse cy="17" rx="66" ry="11" fill="#092027"/>'+[0,1,2].map(j=>{let y=-15-j*27;return part('<path d="M-51 '+(y-16)+'a51 15 0 0 0 102 0v21a51 15 0 0 1-102 0Z" fill="url(#metal)" stroke="#72938f"/><ellipse cy="'+(y-16)+'" rx="51" ry="15" fill="#638583" stroke="#92aaa0"/>'+led(33,y+9),'translate','0 0;0 '+(-j*8)+';0 '+(-j*8)+';0 0;0 0',4.5)}).join('')}
function mail(){
 const shut='M-63-78L0-29L63-78Z',open='M-63-78L0-125L63-78Z';
 const rear=morph(open,[open,open,shut,shut,open],5.4,'fill="#c8ab7e" stroke="#e7d7b8"');
 const note=part('<rect x="-49" y="-76" width="98" height="72" rx="4" fill="#fff3d6"/><path d="M-36-62h61m-61 10h49m-49 10h54" stroke="#80938b" stroke-width="3"/>','translate','0 -28;0 -25;0 10;0 10;0 -28',5.4);
 const pocket='<path d="M-63-78L0-30l63-48v88H-63Z" fill="url(#paper)" stroke="#e7d7b8"/><path d="M-62 10l48-40m76 40L15-30" fill="none" stroke="#87998c" stroke-width="2"/>';
 return rear+note+pocket+part('<circle cx="50" cy="-54" r="15" fill="#f2ad6d"/>'+smallText(50,-49,'!','#243136',20),'translate','0 0;0 -5;0 0;0 0',2.7);
}
function label(x,y,t){return '<g>'+smallText(x,y,t,'#e0eee5',17)+'</g>'}
const amber='#efb270';
function artwork(i){
 let wires='',objects='',labels='';
 const item=(x,y,z,b,t,ly)=>{objects+=loc(x,y,z,b);labels+=label(x,ly,t)};
 const chain=(a,b,c)=>{wires=route('M130 250L225 298 335 247')+route('M335 247L435 298 551 247');item(124,229,.91,a[0],a[1],305);item(338,229,.96,b[0],b[1],305);item(555,229,.94,c[0],c[1],305)};
 if(i===0)chain([consoleUnit('ScanLine','التهديد'),'تحليل التهديدات'],[shield(),'تقنيات التصدّي'],[documentCard('BadgeCheck','السياسة'),'الحوكمة']);
 if(i===1){item(124,229,.84,mail(),'التصيد الاحتيالي',305);item(338,229,.92,documentCard('LockKeyhole','ملف مقيد'),'برمجيات الفدية',305);item(555,229,.94,server(),'حجب الخدمة',305);objects+=smallText(555,255,'خدمة متوقفة','#f4bc78',14)}
 if(i===2)chain([server(),'أصل حرج'],[consoleUnit('ScanLine','نقطة ضعف'),'التعرض للتهديد'],[documentCard('Activity','تقدير الخطر'),'احتمال وأثر']);
 if(i===3)chain([consoleUnit('Activity','تنبيه'),'مؤشر أولي'],[documentCard('History','سجل الأحداث'),'مقارنة السياق'],[documentCard('ScanLine','نتيجة التحليل'),'استنتاج موثق']);
 if(i===4||i===5){let end=i===4?335:271;wires=route('M126 257L210 298 '+end+' 246','stop')+'<path d="M'+(end+28)+' 246L445 300 560 243" fill="none" stroke="#687e7a" stroke-width="3" stroke-dasharray="5 9"/>';item(120,241,.9,laptop(i===4?'UserRound':'Activity'),'محطة العمل',318);item(346,230,.96,consoleUnit(i===4?'LockKeyhole':'Unplug',i===4?'قراءة فقط':'اتصال معزول'),i===4?'بوابة الصلاحيات':'نقطة العزل',308);item(561,220,.94,server(),'خادم السجلات',288);objects+='<g transform="translate('+end+' 246)"><circle class="ripple" r="12" fill="none" stroke="'+amber+'"/><circle r="10" fill="#713e2b" stroke="'+amber+'"/><path d="M-4 0h8" stroke="#ffe2ae" stroke-width="2"/></g>'}
 if(i===6){wires=route('M133 245L229 296 332 245')+route('M332 245L444 302 556 246');item(130,228,1,disk(),'نسخة احتياطية',285);item(334,231,.91,laptop('ArchiveRestore'),'بيئة اختبار معزولة',310);item(555,222,.94,documentCard('FileCheck','نسخة مطابقة'),'مرجع معتمد',287)}
 if(i===7)chain([documentCard('FileText','سياسة الوصول'),'تحديد السياسة'],[consoleUnit('Fingerprint','إدارة الهوية'),'تنفيذ المسؤولية'],[documentCard('ClipboardCheck','مراجعة الالتزام'),'الرقابة']);
 if(i===8)chain([documentCard('ScanLine','سجل المخاطر'),'تقدير الخطر'],[consoleUnit('BadgeCheck','قرار المعالجة'),'قرار مخوّل'],[documentCard('History','موعد المراجعة'),'متابعة الخطر المتبقي']);
 if(i===9)chain([consoleUnit('Activity','مؤشر الأداء'),'قياس الأداء'],[documentCard('ClipboardCheck','نتيجة التدقيق'),'مراجعة الفجوة'],[consoleUnit('FileCheck','إعادة الاختبار'),'التحقق من التحسن']);
 return '<svg viewBox="0 50 690 289" role="img" aria-label="'+pages[i].caption+'">'+defs+platform()+wires+objects+labels+'</svg>'
}
const $=id=>document.getElementById(id);
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const digits=n=>n.toLocaleString('ar-IQ');
const hashIndex=()=>Math.max(0,pages.findIndex(p=>p.id===location.hash.slice(1)));
let index=hashIndex();
function display(){
 const page=pages[index];$('heading').classList.toggle('long-title',index===0);
 $('heading').textContent=page.title;$('subject').textContent=page.section;$('body').textContent=page.body;
 $('exampleText').textContent=page.example;$('exampleIcon').innerHTML=ui(page.icon);
 $('caption').textContent=page.caption;$('illustration').innerHTML=artwork(index);
 $('count').textContent=digits(index+1)+' / '+digits(pages.length);
 $('previous').disabled=index===0;
 $('next').innerHTML=(index===pages.length-1?'البداية':'التالي')+ui(index===pages.length-1?'RotateCcw':'ArrowLeft');
 document.title=page.title+' · الأمن السيبراني | د. ياسر الأمين';
 Array.from($('progress').children).forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'));
 Array.from($('list').children).forEach((b,i)=>b.setAttribute('aria-current',i===index?'page':'false'));
 const example=document.querySelector('.example');example.open=false;const main=$('screen');main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter');main.scrollTop=0;
}
function go(i){if(i<0||i>=pages.length||i===index)return;index=i;history.pushState(null,'','#'+pages[i].id);display()}
pages.forEach((page,i)=>{
 const dot=document.createElement('button');dot.setAttribute('aria-label',page.title);dot.title=page.title;dot.onclick=()=>go(i);$('progress').append(dot);
 const item=document.createElement('button');item.textContent=digits(i+1)+'  ·  '+page.title;item.onclick=()=>{$('menu').close();go(i)};$('list').append(item);
});
$('previous').innerHTML=ui('ArrowRight');$('previous').onclick=()=>go(index-1);$('next').onclick=()=>go((index+1)%pages.length);
$('contents').onclick=()=>$('menu').showModal();$('close').onclick=()=>$('menu').close();
$('menu').addEventListener('click',e=>{if(e.target===$('menu')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}});
const full=$('full');if(document.fullscreenEnabled){full.hidden=false;const sync=()=>{full.innerHTML=ui(document.fullscreenElement?'Minimize':'Maximize');full.title=full.ariaLabel=document.fullscreenElement?'إنهاء ملء الشاشة':'ملء الشاشة'};sync();document.addEventListener('fullscreenchange',sync);full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.hidden=true}}}
addEventListener('keydown',e=>{if($('menu').open||e.ctrlKey||e.altKey||e.metaKey)return;const map={ArrowLeft:index+1,PageDown:index+1,ArrowRight:index-1,PageUp:index-1,Home:0,End:pages.length-1};if(e.key in map){e.preventDefault();go(map[e.key])}});
addEventListener('hashchange',()=>{index=hashIndex();display()});reduce.addEventListener?.('change',display);
display();
