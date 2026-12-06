// ============================================================
// ⚙️ ڕێکخستنی بەشی گەڕان بەدوای فەنکشنەکان
// 1 = لە وێبسایتەکەدا دەربکەوێت
// 2 = لە وێبسایتەکەدا دەرنەکەوێت
// ============================================================
const SHOW_FUNCTIONS_SEARCH = 2;

const translations = {
    ckb: {
        dir: 'rtl',
        mainTitle: 'بینەر زانا خدر',
        eduTitle: 'بڕوانامە و شارەزاییەکان',
        tutorTitle: 'مامۆستای تایبەت بە وانە وتنەوە',
        tutorPoints: ["بۆ <b>وانە وتنەوە</b> لە <b>فێرگەکان</b> بە <b>مەنهەجی تایبەت</b> بەخۆم.", "مەنهەجەکەم <b>دروستکراوی بازاڕی کاری کوردستانە</b> و لە <b>ئەزموونی خۆمەوە</b> هاتۆتە بوون."],
        badges: [
            '<i class="fa-solid fa-graduation-cap" style="color: #7c3aed; background: #f3e8ff;"></i> <span>دەرچووی کارگــێڕی کار</span>',
            '<i class="fa-solid fa-users-gear" style="color: #9333ea; background: #fae8ff;"></i> <span>سەرچاوە مرۆییەکان (HR)</span>',
            '<i class="fa-solid fa-coins" style="color: #d97706; background: #fef3c7;"></i> <span>ژمێریاری (Accounting)</span>',
            '<i class="fa-solid fa-laptop-code" style="color: #0284c7; background: #e0f2fe;"></i> <span>پەرەپێدەری داتابەیس و IT</span>',
            '<i class="fa-solid fa-palette" style="color: #db2777; background: #fce7f3;"></i> <span>گرافیک دیزاینەر</span>',
            '<i class="fa-solid fa-language" style="color: #0d9488; background: #ccfbf1;"></i> <span>وەرگێڕ (Translator)</span>'
        ],
        voiceLabel: 'تەواوی زانیاریی کۆرسەکە',
        mainSubtitle: 'کۆرسی پرۆفێشناڵی دروستکردنی سیستەم و داتابەیس بە ئێکسڵ',
        offerBadge: '⚡ ئۆفەری کاتی',
        offerTitle: 'کۆرسی ئاستی باڵای ئێکسڵ',
        offerSub: 'ئەم کۆرسە بۆ کەسێكە کە بیەوێت خۆی پڕۆفشناڵ بکات و عرضی تواناکانی بکات لە کۆمپانیا و شەریکاتەکان',
        lblOldPrice: 'نرخی پێشوو',
        lblNewPrice: 'نرخی ئێستا',
        lblCurrency: 'دینار',
        courseTitle: 'بەشی سیستەمەکان',
        courseSub: 'بینینی ئەو سیستەمانەی کە دروستیان دەکەیت',
        btnGo: 'بچۆ ژوورەوە',
        secSuitable: 'گونجاوە بۆ:',
        suitable: [
            '<i class="fa-solid fa-building-columns"></i> کارمەندی بانک',
            '<i class="fa-solid fa-building"></i> کارمەندی کۆمپانیا',
            '<i class="fa-solid fa-house-user"></i> کارمەندی عەقارات',
            '<i class="fa-solid fa-helmet-safety"></i> بەڵێندەرایەتی',
            '<i class="fa-solid fa-cart-shopping"></i> کارمەندی فرۆشگا',
            '<i class="fa-solid fa-boxes-packing"></i> ڕێکخەری کۆگا',
            '<i class="fa-solid fa-calculator"></i> ژمێریار (Accountant)',
            '<i class="fa-solid fa-user-tie"></i> بەڕێوەبەری HR'
        ],
        secLearn: 'لە ناو کۆرسەکەدا فێردەبیت:',
        learn: [
            '<i class="fa-solid fa-check-circle"></i> VBA لە ئاستی پڕۆفشناڵ',
            '<i class="fa-solid fa-check-circle"></i> دروستکردنی Database',
            '<i class="fa-solid fa-check-circle"></i> MySQL Workbench',
            '<i class="fa-solid fa-check-circle"></i> C# .NET Development',
            '<i class="fa-solid fa-check-circle"></i> UserForm ـە پڕۆفشناڵەکان',
            '<i class="fa-solid fa-check-circle"></i> Login System',
            '<i class="fa-solid fa-check-circle"></i> Backup & Restore Data',
            '<i class="fa-solid fa-check-circle"></i> چاپکردنی Report & Invoice'
        ],
        feature: '✨ شتانێکت فێردەکەین کە ڕۆژێک لە ڕۆژان بیرت نەکردبێتەوە کە ئاستت بگاتە ئەو ئاستە بەرزەی داواکاری کۆمپانیاکان وەربگریت و سیستەمیان بۆ دروست بکەیت بە ئاستێکی تەواو پڕۆفشناڵ.<br><br>🎯 لە کۆرسی ئاستی باڵادا، یانزە سیستەمی داتابەیسی پێشکەوتوو و پڕۆفشناڵ دروست دەکەین لەسفرەوە بۆ سەد.',
        secContact: 'پەیوەندی بە ئێمەوە:',
        btnMsg: 'پەیام بنێرە',
        waSub: 'واتسئاپ (نامە و پەیوەندی)',
        btnWaChat: 'نامە',
        btnWaCall: 'پەیوەندی',
        footerText: '© ئامادەین بۆ دروستکردنی هەمان شێوازی پلاتفۆڕم بۆ کارەکانت',
        fbBtn: 'فیدباکەکانی کۆرسی ئاستی باڵای ئێکسڵ',
        fbHeader: 'ڕاو بۆچوونی فێرخوازانی کۆرسی ئاستی باڵای ئێکسڵ',
        systemsTitle: 'خەریتەی ڕێگەی دەستپێکردن (سیستەمەکان)',
        systemsSub: '🔹 کلیک بکە بۆ بینینی نەخشەی تەواوی خولەکە',
        branch1Title: 'ڕێگەی یەکەم: (Relations)',
        branch2Title: 'ڕێگەی دووەم: سیستەمەکان',
        systemsList: [
            'سیستەمی ژمێریاری پارە هاتن و ڕۆیشتن',
            'سیستەمی دەفتەر قەرز و مەسروفات',
            'سیستەمی کاشێری',
            'سیستەمی بەس عددی کۆگا',
            'سیستەمی کڕین و فرۆشتن و قەرز و مەسروفات'
        ]
    },
    bah: {
        dir: 'rtl',
        mainTitle: 'بینەر زانا خدر',
        eduTitle: 'باوەرنامە و شارەزایی',
        tutorTitle: 'مامۆستایێ تایبەت بۆ وانەگوتنێ',
        tutorPoints: ["بۆ <b>وانەگوتنێ</b> د <b>فێرگەهان</b> دا ب <b>مەنهەجێ تایبەت</b> یێ خۆ.", "مەنهەجێ من <b>بۆ بازارێ کارێ یێ کوردستانێ</b> هاتیە چێکرن و ژ <b>ئەزموونا من</b> یا تایبەت پەیدا بوویە."],
        badges: [
            '<i class="fa-solid fa-graduation-cap" style="color: #7c3aed; background: #f3e8ff;"></i> <span>دەرچوویێ رێڤەبەرییا کار</span>',
            '<i class="fa-solid fa-users-gear" style="color: #9333ea; background: #fae8ff;"></i> <span>ژێدەرێن مرۆڤی (HR)</span>',
            '<i class="fa-solid fa-coins" style="color: #d97706; background: #fef3c7;"></i> <span>ژمێریاری (Accounting)</span>',
            '<i class="fa-solid fa-laptop-code" style="color: #0284c7; background: #e0f2fe;"></i> <span>پەرەپێدەرێ داتابەیس و IT</span>',
            '<i class="fa-solid fa-palette" style="color: #db2777; background: #fce7f3;"></i> <span>گرافیک دیزاینەر</span>',
            '<i class="fa-solid fa-language" style="color: #0d9488; background: #ccfbf1;"></i> <span>وەرگێڕ (Translator)</span>'
        ],
        voiceLabel: 'تەماما زانیاریێن خولێ',
        mainSubtitle: 'خولا پراکتیکی بۆ دروستکرنا سیستەم و داتابەیسێ ب ئێکسڵ',
        offerBadge: '⚡ پێشکێشا دەمکی',
        offerTitle: 'خولا ئاستێ بلند یێ ئێکسڵ',
        offerSub: 'ڤەگوهاستنا شاقاڤ و شیانێن خۆ بۆ ئاستەکێ پڕۆفیشناڵ د کۆمپانیا و دەزگەهاندا',
        lblOldPrice: 'بهایێ بەرێ',
        lblNewPrice: 'بهایێ نوو',
        lblCurrency: 'دینار',
        courseTitle: 'بەشێ سیستەمان',
        courseSub: 'دیتنا ئەو سیستەمێن کو تو دروست دکەی',
        btnGo: 'چۆ ژوورڤە',
        secSuitable: 'گونجایە بۆ:',
        suitable: [
            '<i class="fa-solid fa-building-columns"></i> کارمەندێ بانکی',
            '<i class="fa-solid fa-building"></i> کارمەندێ کۆمپانیایێ',
            '<i class="fa-solid fa-house-user"></i> کارمەندێ عەقاراتێ',
            '<i class="fa-solid fa-helmet-safety"></i> ئاڤاکردن و گرێبەست',
            '<i class="fa-solid fa-cart-shopping"></i> کارمەندێ مارکێتێ',
            '<i class="fa-solid fa-boxes-packing"></i> رێکخەرێ کۆگا',
            '<i class="fa-solid fa-calculator"></i> ژمێریار (Accountant)',
            '<i class="fa-solid fa-user-tie"></i> رێڤەبەرێ HR'
        ],
        secLearn: 'د ناڤ خولێ دا دێ فێربی:',
        learn: [
            '<i class="fa-solid fa-check-circle"></i> VBA ل ئاستێ پڕۆفیشناڵ',
            '<i class="fa-solid fa-check-circle"></i> دروستکرنا Database',
            '<i class="fa-solid fa-check-circle"></i> MySQL Workbench',
            '<i class="fa-solid fa-check-circle"></i> C# .NET Development',
            '<i class="fa-solid fa-check-circle"></i> UserForm ێن پڕۆفیشناڵ',
            '<i class="fa-solid fa-check-circle"></i> Login System',
            '<i class="fa-solid fa-check-circle"></i> Backup & Restore Data',
            '<i class="fa-solid fa-check-circle"></i> چاپکرنا Report & Invoice'
        ],
        feature: '✨ هندەک تشتان فێردەکەین کو گەلەک جاران تە بیر ژێ نەکربوو، دا کو شیانێن تە بگەهنە ئاستەکێ بلنکو کۆمپانیا داخوازا تە بکەن و بۆ پەیداکرنا کارەکی ب شێوەیەکێ پڕۆفیشناڵ.<br><br>🎯 د خولا ئاستێ بلند دا، ١١ سیستەمێن داتابەیسێ یێن پێشکەفتی ژ نۆکە و هەتا داویێ دروست دەکەین.',
        secContact: 'پەیوەندی ب مە ڤە:',
        btnMsg: 'پەیامەکێ بنێرە',
        waSub: 'واتسئاپ (پەیام و پەیوەندی)',
        btnWaChat: 'پەیام',
        btnWaCall: 'پەیوەندی',
        footerText: '© ئەم ئامادەین بۆ دروستکرنا هەمان شێوازێ پلاتفۆرمێ بۆ کارێن تە',
        fbBtn: 'فیدباکێن خولا ئاستێ بلند یا ئێکسڵ',
        fbHeader: 'ڕا و بۆچوونێن فێرخوازێن خولا ئاستێ بلند یا ئێکسڵ',
        systemsTitle: 'نەخشەیا رێکا دەستپێکرنێ (سیستەم)',
        systemsSub: '🔹 کلیک بکە بۆ دیتنا نەخشەیا تەمامیا خولێ',
        branch1Title: 'رێکا ئێکێ: (Relations)',
        branch2Title: 'رێکا دووێ: سیستەم',
        systemsList: [
            'سیستەمێ ژمێریاریا پارە هاتن و چوونێ',
            'سیستەمێ دەفتەرا قەرز و خەرجیان',
            'سیستەمێ کاشێری',
            'سیستەمێ ب تنێ ژمارەیا کۆگایێ',
            'سیستەمێ کڕین و فرۆتن و قەرز و خەرجیان'
        ]
    },
    ara: {
        dir: 'rtl',
        mainTitle: 'بينر زانا خدر',
        eduTitle: 'التعليم والمهارات',
        tutorTitle: 'مدرّس خصوصي لتقديم الدروس',
        tutorPoints: ["لتدريس <b>الدروس</b> في <b>المدارس</b> بـ<b>منهج خاص</b> من تصميمي.", "منهجي <b>مبني على سوق العمل في كردستان</b>، وقد نشأ من <b>تجربتي الشخصية</b>."],
        badges: [
            '<i class="fa-solid fa-graduation-cap" style="color: #7c3aed; background: #f3e8ff;"></i> <span>خريج إدارة أعمال</span>',
            '<i class="fa-solid fa-users-gear" style="color: #9333ea; background: #fae8ff;"></i> <span>الموارد البشرية (HR)</span>',
            '<i class="fa-solid fa-coins" style="color: #d97706; background: #fef3c7;"></i> <span>المحاسبة (Accounting)</span>',
            '<i class="fa-solid fa-laptop-code" style="color: #0284c7; background: #e0f2fe;"></i> <span>مطور قواعد بيانات وتقنية معلومات</span>',
            '<i class="fa-solid fa-palette" style="color: #db2777; background: #fce7f3;"></i> <span>مصمم جرافيك</span>',
            '<i class="fa-solid fa-language" style="color: #0d9488; background: #ccfbf1;"></i> <span>مترجم (Translator)</span>'
        ],
        voiceLabel: 'كافة تفاصيل الدورة التدريبية',
        mainSubtitle: 'الدورة الاحترافية لبناء الأنظمة وقواعد البيانات من الصفر حتى الاحتراف',
        offerBadge: '⚡ عرض لفترة محدودة',
        offerTitle: 'دورة إكسل المستوى المتقدم',
        offerSub: 'شرح كامل وتطبيقات عملية بمستوى احترافي عالي',
        lblOldPrice: 'السعر السابق',
        lblNewPrice: 'السعر الحالي',
        lblCurrency: 'دينار',
        courseTitle: 'التسجيل في الدورة',
        courseSub: 'شاهد جميع الدروس على قناة التليجرام',
        btnGo: 'دخول',
        secSuitable: 'مناسب لـ:',
        suitable: [
            '<i class="fa-solid fa-building-columns"></i> موظفي البنوك',
            '<i class="fa-solid fa-building"></i> موظفي الشركات',
            '<i class="fa-solid fa-house-user"></i> موظفي العقارات',
            '<i class="fa-solid fa-helmet-safety"></i> المقاولين والإنشاءات',
            '<i class="fa-solid fa-cart-shopping"></i> موظفي المبيعات',
            '<i class="fa-solid fa-boxes-packing"></i> أمناء المستودعات',
            '<i class="fa-solid fa-calculator"></i> المحاسبين (Accountants)',
            '<i class="fa-solid fa-user-tie"></i> مدراء الموارد البشرية'
        ],
        secLearn: 'ستتعلم في هذه الدورة:',
        learn: [
            '<i class="fa-solid fa-check-circle"></i> برمجة VBA بالمستوى الاحترافي',
            '<i class="fa-solid fa-check-circle"></i> تصميم وإنشاء Database',
            '<i class="fa-solid fa-check-circle"></i> إدارة MySQL Workbench',
            '<i class="fa-solid fa-check-circle"></i> تطوير باستخدام C# .NET',
            '<i class="fa-solid fa-check-circle"></i> بناء UserForms احترافية',
            '<i class="fa-solid fa-check-circle"></i> نظام تسجيل الدخول (Login System)',
            '<i class="fa-solid fa-check-circle"></i> النسخ الاحتياطي واستعادة البيانات',
            '<i class="fa-solid fa-check-circle"></i> طباعة الفواتير والتقارير'
        ],
        feature: '✨ سنعلمك مهارات متقدمة تجعلك مؤهلاً لتلبية متطلبات كبرى الشركات وبناء أنظمة متكاملة بمستوى احترافي عالي.<br><br>🎯 في دورة التدريب المتقدمة، سنقوم ببناء 11 نظام قاعدة بيانات متكامل من الصفر.',
        secContact: 'التواصل مع المدرب:',
        btnMsg: 'إرسال رسالة',
        waSub: 'واتساب (رسائل واتصال)',
        btnWaChat: 'رسالة',
        btnWaCall: 'اتصال',
        footerText: 'أنشئ التدريب الاحترافي لإكسل وقواعد البيانات 2026 ©',
        fbBtn: 'آراء المتدربين في دورة إكسل المتقدمة',
        fbHeader: 'تقييمات وآراء المتدربين',
        systemsTitle: 'خريطة طريق البداية (الأنظمة)',
        systemsSub: '🔹 انقر لعرض الخريطة الكاملة للدورة',
        branch1Title: 'المسار الأول: (Relations)',
        branch2Title: 'المسار الثاني: الأنظمة',
        systemsList: [
            'نظام محاسبة الوارد والصادر',
            'نظام دفتر الديون والمصروفات',
            'نظام الكاشير',
            'نظام جرد المخزن بالكمية فقط',
            'نظام المشتريات والمبيعات والديون والمصروفات'
        ]
    },
    fa: {
        dir: 'rtl',
        mainTitle: 'بینر زانا خدر',
        eduTitle: 'تحصیلات و مهارت‌ها',
        tutorTitle: 'مدرس خصوصی تدریس',
        tutorPoints: ["برای <b>تدریس</b> در <b>مدارس</b> با <b>برنامه‌ی ویژه‌ی</b> خودم.", "برنامه‌ی من <b>بر اساس بازار کار کردستان</b> طراحی شده و از <b>تجربه‌ی شخصی‌ام</b> شکل گرفته است."],
        badges: [
            '<i class="fa-solid fa-graduation-cap" style="color: #7c3aed; background: #f3e8ff;"></i> <span>فارغ التحصیل مدیریت بازرگانی</span>',
            '<i class="fa-solid fa-users-gear" style="color: #9333ea; background: #fae8ff;"></i> <span>منابع انسانی (HR)</span>',
            '<i class="fa-solid fa-coins" style="color: #d97706; background: #fef3c7;"></i> <span>حسابداری (Accounting)</span>',
            '<i class="fa-solid fa-laptop-code" style="color: #0284c7; background: #e0f2fe;"></i> <span>توسعه‌دهنده پایگاه داده و IT</span>',
            '<i class="fa-solid fa-palette" style="color: #db2777; background: #fce7f3;"></i> <span>طراح گرافیک</span>',
            '<i class="fa-solid fa-language" style="color: #0d9488; background: #ccfbf1;"></i> <span>مترجم (Translator)</span>'
        ],
        voiceLabel: 'اطلاعات کامل دوره آموزشی',
        mainSubtitle: 'دوره تخصصی طراحی سیستم و پایگاه داده با اکسل',
        offerBadge: '⚡ تخفیف محدود',
        offerTitle: 'دوره سطح پیشرفته اکسل',
        offerSub: 'این دوره برای کسانی است که می‌خواهند مهارت خود را در شرکت‌ها و سازمان‌ها حرفه‌ای نشان دهند',
        lblOldPrice: 'قیمت قبلی',
        lblNewPrice: 'قیمت فعلی',
        lblCurrency: 'دینار',
        courseTitle: 'بخش سیستم‌ها',
        courseSub: 'مشاهده سیستم‌هایی که طراحی می‌کنید',
        btnGo: 'ورود به بخش',
        secSuitable: 'مناسب برای:',
        suitable: [
            '<i class="fa-solid fa-building-columns"></i> کارمندان بانک',
            '<i class="fa-solid fa-building"></i> کارمندان شرکت',
            '<i class="fa-solid fa-house-user"></i> املاک و مستغلات',
            '<i class="fa-solid fa-helmet-safety"></i> پیمانکاران',
            '<i class="fa-solid fa-cart-shopping"></i> فروشگاه‌ها',
            '<i class="fa-solid fa-boxes-packing"></i> انبارداران',
            '<i class="fa-solid fa-calculator"></i> حسابداران',
            '<i class="fa-solid fa-user-tie"></i> مدیران منابع انسانی'
        ],
        secLearn: 'در این دوره چه چیزی یاد می‌گیرید:',
        learn: [
            '<i class="fa-solid fa-check-circle"></i> برنامه‌نویسی پیشرفته VBA',
            '<i class="fa-solid fa-check-circle"></i> طراحی و ساخت Database',
            '<i class="fa-solid fa-check-circle"></i> مدیریت MySQL Workbench',
            '<i class="fa-solid fa-check-circle"></i> توسعه نرم‌افزار C# .NET',
            '<i class="fa-solid fa-check-circle"></i> فرم‌های کاربری حرفه‌ای UserForm',
            '<i class="fa-solid fa-check-circle"></i> سیستم ورود امن (Login System)',
            '<i class="fa-solid fa-check-circle"></i> پشتیبان‌گیری و بازیابی اطلاعات',
            '<i class="fa-solid fa-check-circle"></i> چاپ فاکتور و گزارشات (Report)'
        ],
        feature: '✨ مهارت‌هایی را به شما می‌آموزیم که روزی تصورش را هم نمی‌کردید؛ به گونه‌ای که به راحتی می‌توانید تقاضای شرکت‌ها را پذیرفته و سیستم‌های کاملاً حرفه‌ای برایشان طراحی کنید.<br><br>🎯 در دوره پیشرفته، ۱۱ سیستم پایگاه داده کامل و پیشرفته را از صفر تا صد می‌سازیم.',
        secContact: 'ارتباط با ما:',
        btnMsg: 'ارسال پیام',
        waSub: 'واتساپ (پیام و تماس)',
        btnWaChat: 'پیام',
        btnWaCall: 'تماس',
        footerText: '© آماده طراحی پلتفرم‌های مشابه برای کسب‌وکار شما',
        fbBtn: 'نظرات دانشجویان دوره پیشرفته اکسل',
        fbHeader: 'نظرات و بازخورد دانشجویان',
        systemsTitle: 'نقشه راه شروع (سیستم‌ها)',
        systemsSub: '🔹 برای مشاهده نقشه کامل دوره کلیک کنید',
        branch1Title: 'مسیر اول: (Relations)',
        branch2Title: 'مسیر دوم: سیستم‌ها',
        systemsList: [
            'سیستم حسابداری دریافت و پرداخت',
            'سیستم دفتر بدهی و هزینه‌ها',
            'سیستم صندوق (کاشر)',
            'سیستم انبارداری (فقط تعداد)',
            'سیستم خرید و فروش، بدهی و هزینه‌ها'
        ]
    },
    eng: {
        dir: 'ltr',
        mainTitle: 'Binar Zana Khdir',
        eduTitle: 'Education & Skills',
        tutorTitle: 'Private Tutor',
        tutorPoints: ["Teaching <b>lessons</b> in <b>schools</b> with my own <b>special curriculum</b>.", "My curriculum is <b>built around the Kurdistan job market</b> and comes from <b>my own experience</b>."],
        badges: [
            '<i class="fa-solid fa-graduation-cap" style="color: #7c3aed; background: #f3e8ff;"></i> <span>Business Administration Graduate</span>',
            '<i class="fa-solid fa-users-gear" style="color: #9333ea; background: #fae8ff;"></i> <span>Human Resources (HR)</span>',
            '<i class="fa-solid fa-coins" style="color: #d97706; background: #fef3c7;"></i> <span>Accounting</span>',
            '<i class="fa-solid fa-laptop-code" style="color: #0284c7; background: #e0f2fe;"></i> <span>IT & Database Systems Developer</span>',
            '<i class="fa-solid fa-palette" style="color: #db2777; background: #fce7f3;"></i> <span>Graphic Designer</span>',
            '<i class="fa-solid fa-language" style="color: #0d9488; background: #ccfbf1;"></i> <span>Translator</span>'
        ],
        voiceLabel: 'Full Course Information',
        mainSubtitle: 'Professional System & Database Development Course (Zero to Hero)',
        offerBadge: '⚡ Limited Time Offer',
        offerTitle: 'Advanced Level Excel Course',
        offerSub: 'Full tutorials presented in a practical & professional manner',
        lblOldPrice: 'Original Price',
        lblNewPrice: 'Current Price',
        lblCurrency: 'IQD',
        courseTitle: 'Enroll in Course',
        courseSub: 'Watch full tutorials on Telegram Group',
        btnGo: 'Enter',
        secSuitable: 'Suitable For:',
        suitable: [
            '<i class="fa-solid fa-building-columns"></i> Bank Employees',
            '<i class="fa-solid fa-building"></i> Corporate Staff',
            '<i class="fa-solid fa-house-user"></i> Real Estate Agents',
            '<i class="fa-solid fa-helmet-safety"></i> Contractors',
            '<i class="fa-solid fa-cart-shopping"></i> Store Staff',
            '<i class="fa-solid fa-boxes-packing"></i> Warehouse Managers',
            '<i class="fa-solid fa-calculator"></i> Accountants',
            '<i class="fa-solid fa-user-tie"></i> HR Managers'
        ],
        secLearn: 'What You Will Learn:',
        learn: [
            '<i class="fa-solid fa-check-circle"></i> Professional VBA Programming',
            '<i class="fa-solid fa-check-circle"></i> Relational Database Design',
            '<i class="fa-solid fa-check-circle"></i> MySQL Workbench Integration',
            '<i class="fa-solid fa-check-circle"></i> C# .NET Application Dev',
            '<i class="fa-solid fa-check-circle"></i> Advanced Custom UserForms',
            '<i class="fa-solid fa-check-circle"></i> Secure Login Systems',
            '<i class="fa-solid fa-check-circle"></i> Data Backup & Restore',
            '<i class="fa-solid fa-check-circle"></i> Report & Invoice Printing'
        ],
        feature: '✨ Learn high-demand skills to build complete enterprise-grade solutions and qualify for professional roles.<br><br>🎯 Build 11 complete advanced database systems step-by-step from scratch.',
        secContact: 'Contact Instructor:',
        btnMsg: 'Send Message',
        waSub: 'WhatsApp (Chat & Call)',
        btnWaChat: 'Chat',
        btnWaCall: 'Call',
        footerText: 'Created for Professional Excel & Database Training 2026 ©',
        fbBtn: 'Advanced Excel Course Feedback',
        fbHeader: 'Students’ Feedback & Reviews',
        systemsTitle: 'Getting Started Roadmap (Systems)',
        systemsSub: '🔹 Click to view the full course roadmap',
        branch1Title: 'Path 1: (Relations)',
        branch2Title: 'Path 2: Systems',
        systemsList: [
            'Cash In & Out Accounting System',
            'Debt & Expenses Ledger System',
            'Cashier (POS) System',
            'Warehouse Quantity-Only System',
            'Purchase, Sales, Debt & Expenses System'
        ]
    }
};

const subtitlesData = {
    ckb: [
        { time: 0, text: " بەڕێزم سڵاوت لێ بێت تەندروستی بەڕێزت چۆنە؟" },
        { time: 3, text: " لە کۆرسی ئاستی باڵای Excel دا یانزە سیستەمی داتابەیسی پێشکەوتوو و پڕۆفێشناڵ دروست دەکەین" },
        { time: 8, text: "🚀 🎓 ئەم کۆرسە بۆ کەسێکە کە بیەوێت عەرزی تواناکانی بکات لە کۆمپانیا و نووسینگە و فرۆشگاکان. " },
        { time: 14, text: "بەتەواوەتی فێری Visual Basic ئەکرێیت، فێری Excel بەتەواوەتی ئەکرێیت وە فێری MySQLیش ئەکرێیت کە بازاڕی کار هەمووی پێویستی پێیەتی" },
        { time: 23, text: "لە سفرەوە بۆ سەد فێری هەموو شتێک دەکرێیت بەبێ کەم و کوڕی و بە بەرزترین ئاستی سەردەمییانە. " },
        { time: 30, text: " 🎓 ئەو سیستەمانە دروست دەکەین کە خودی خۆم بۆ کۆمپانییا و شەریکات و موحاسب و HR و نووسینگە و فرۆشگا و دوکانەکانم دروست کردووە. " },
        { time: 38.5, text: "وە شتانێکت فێر دەکەین کە ڕۆژێک لە ڕۆژان بیرت نەکربێتەوە کە ئاستت بگاتە ئەو ئاستە بەرزەی داواکاری کۆمپانیاکان وەربگریت و سیستەمیان بۆ دروست بکەیت بە ئاستێکی تەواو و پڕۆفێشناڵ. " },
        { time: 49, text: "چونکە ئەم کۆرسە لە سفرەوە بۆ سەد فێر دەکرێیت و هیچمان جێ نەهێشتووە تۆ بتوانی پرسیار بکەیت و گلەیی بکەیت. " },
        { time: 55.5, text: "کۆرسەکە ئاستی باڵایە و تەنانەت فێری ئەوەشت دەکەین کە چۆن سیستەم بکەیت بە ئۆنلاین و یاخوود چۆن بە ئۆفلاین چەند کۆمپیوتەرێک پێکەوە ببەستیتەوە و داتایان لەگەڵ یەکتردا بێت. وە چەندین کەس بەکاری بهێنیت لەسەر چەند کۆمپیوتەرێکی جیاواز.  " },
        { time: 71, text: "وەک مارکێتەکان کە چەند کۆمپیوتەرێکی كاشێری لەسەر یەك داتا ئیش دەکەن و داتایان دەچێت بۆ یەکتری.  " },
        { time: 77, text: "وە هەر شەریکاتێک بزانێ ئەم توانایانەت هەیە، دڵنیابە دەسبەردارت نابێت.  " },
        { time: 82, text: "ئەم کۆرسە ڤیدیۆی تۆمارکراوە لە گروپی Telegram دانراون. بە پێی مەجالی خۆت دەتوانی سەیری وانەکان بکەیت.  " },
        { time: 89, text: "هەر سیستەمێک لە گروپێکی تایبەت بە خۆی دا دانراوە بۆ ئەوەی تێکەڵاوبوون ڕوو نەدات و بە ئاسانی بتوانی هەر سیستەمێک درست بکەیتەوە بەبێ قەرەباڵغی  " },
        { time: 98.5, text: " وە سەرجەم پێداویستیەکانت پێ دەدرێت و گرنگترین بەشی کۆرسەکەم ئەوەیە کە هەمیشە یارمەتی خۆمت لەگەڵدایە  " },
        { time: 105, text: " کە تووشی هەر کێشەیەک ببیت ڕاستەخۆ یارمەتیت دەدەم و بۆت چارەسەر دەکەم و پێشت ئەڵێم هەڵەکەشت لەکوێ دابووە  " },
        { time: 111, text: " بە مانای ئەوەی هیچ وانەیەک بەبێ فێربوون تێناپەڕێنی " }
    ],
    bah: [
        { time: 0, text: "رێزدار سڵاڤ ل تە بن، تەندرووستا تە چەوا یە؟" },
        { time: 3, text: "د خولا ئاستێ بلند یا Excel دا، ١١ سیستەمێن داتابەیسێ یێن پێشکەفتی و پڕۆفیشناڵ دروست دەکەین." },
        { time: 8, text: "🚀 🎓 ئەڤ خولە بۆ کەسەکییە یێ بڤێت شیانێن خۆ ل کۆمپانیا و دەزگەهـ و مارکێتان دیار بکەت." },
        { time: 14, text: "ب تەمامی دێ فێری Visual Basic و Excel بی، هەروەسا دێ فێری MySQL ژی بی کو بازاڕێ کار گەلەک پێدڤی ب وێ هەیە." },
        { time: 23, text: "ژ نۆکە و هەتا داویێ دێ هەمی تشتان فێربی ب بلنترین ئاست." },
        { time: 30, text: " 🎓 ئەو سیستەمێن ئەم دروست دەکەین، یێن من خۆ بۆ کۆمپانیا، مۆڵ، و ژمێریاران دروست کرین." },
        { time: 38.5, text: "و هندەک تشتان فێردەکەین کو تە باوەر نەدکر تو بگەهیە وێ چەندێ کو سیستەمان بۆ کۆمپانیان دروست بکەی." },
        { time: 49, text: "چنکو ئەڤ خولە ژ سەفرێ هەتا داویێ یە و مە چ تشت نەهێلاینە بێ باش تێگەهشتن." },
        { time: 55.5, text: "خول یا ئاستێ بلندە و تەنانەت فێردەکەین چەوا سیستەمی ل سەر ئۆنلاین دانای یان چەوا چەند کۆمپیوتەران ب ئۆفلاین ب ئێخە ڤە گرێدەی." },
        { time: 71, text: "وەک مارکێتان کو چەند کۆمپیوتەرێن کاشێرێ ل سەر ئێک داتای کار دکەن." },
        { time: 77, text: "و هەر کۆمپانیایەک بزانە تو ڤان شیانان هەی، دڵنیابە دێ تە هێلیت." },
        { time: 82, text: "ئەڤ خولە ڤیدیۆیێن تۆمارکری نە د گرووپێن Telegram دانە، ل دەمێ خۆ سەیری وانەکان بکە." },
        { time: 89, text: "هەر سیستەمەک د گرووپەکا تایبەت دایە دا کو تێکەل نەبن و ب ساناهی دەستکاریێ تێدا بکەی." },
        { time: 98.5, text: "و هەمی پێدڤی بۆ تە دابینکری نە، و خالا هەرە گرنگ ئەوە کو هاریکاریا من هەمیشە دگەل تە یا بەردەوامە." },
        { time: 105, text: "گەر تو تووشی چ کێشەی ببەی، من ڕاستەخۆ هاریکاریا تە دکەم و بۆت چارەسەر دکەم." },
        { time: 111, text: "ب وێ رامانێ کو تو چ وانەیێ بێ فێربوون دەرباز ناکەی." }
    ],
    ara: [
        { time: 0, text: "أهلاً بك يا أخي العزيز، كيف حالك وأتمنى أن تكون بأحسن صحة؟" },
        { time: 3, text: "في دورة إكسل للمستوى المتقدم، نقوم ببناء أحد عشر نظام قواعد بيانات متطور واحترافي" },
        { time: 8, text: "🚀 🎓 هذه الدورة مخصصة لمن يريد إبراز مهاراته وإمكانياته في الشركات والمكاتب والمحلات التجارية." },
        { time: 14, text: "ستتعلم البرمجة بلغة Visual Basic بشكل كامل، وتتقن إكسل تماماً، بالإضافة إلى تعلم MySQL التي يحتاجها سوق العمل بقوة" },
        { time: 23, text: "ستتعلم كل شيء من الصفر إلى الاحتراف بدون أي نقص وبأرقى المعايير الحديثة." },
        { time: 30, text: " 🎓 سنقوم ببناء نفس الأنظمة التي صممتها بنفسي للشركات، والمؤسسات، والمحاسبين، والموارد البشرية (HR)، والمكاتب والمتاجر." },
        { time: 38.5, text: "سنعطيك مهارات لم تتخيل يوماً أن تصل إليها، لكي تتمكن من تلبية طلبات الشركات الكبرى وبناء أنظمة متكاملة واحترافية لهم." },
        { time: 49, text: "لأن هذه الدورة تبحر معك من الصفر للاحتراف ولم نترك أي شين ناقص، فلن يكون لديك أي مجال للأسئلة أو الاعتراض." },
        { time: 55.5, text: "الدورة بمستوى متقدم جداً؛ بل نعلمك أيضاً كيف ترفع النظام أونلاين، أو كيف تربط عدة حواسيب معاً أوفلاين لتعمل على قاعدة بيانات واحدة مشتركة ليستخدمها عدة أشخاص على أجهزة مختلفة." },
        { time: 71, text: "تماماُ مثل الأسواق المركزية (الماركتات) التي تعمل فيها عدة حواسيب كاشير على قاعدة بيانات واحدة ومترابطة." },
        { time: 77, text: "وأي شركة تدرك أنك تمتلك هذه المهارات، كن على يقين أنها لن تستغني عنك أبداً." },
        { time: 82, text: "هذه الدورة عبارة عن فيديوهات مسجلة ومرفوعة في مجموعات تليجرام، ويمكنك مشاهدة الدروس وفقاً لوقت فراغك ومجالك." },
        { time: 89, text: "كل نظام مخصص له مجموعة مستقلة بذاتها لكي لا يحدث أي اختلاط، ولكي تستطيع بسهولة بناء أي نظام بدون أي إزعاج أو ازدحام." },
        { time: 98.5, text: " سيتم تزويدك بكافة المتطلبات، والجزء الأهم في دورتي هو أن مساعدتي الشخصية مستمرة معك دائماً." },
        { time: 105, text: "حيثما تواجهك أي مشكلة سأقوم بمساعدتك مباشرة وحلها لك، وأوضح لك أين كان موضع خطئك." },
        { time: 111, text: "بمعنى أنك لن تجتاز أي درس على الإطلاق بدون أن تستوعبه وتتعلمه حقاً." }
    ],
    fa: [
        { time: 0, text: "سلام دوست عزیز، حال شما چطور است؟ امیدوارم در بهترین شرایط باشید." },
        { time: 3, text: "در دوره سطح پیشرفته اکسل، ۱۱ سیستم پایگاه داده پیشرفته و کاملاً حرفه‌ای می‌سازیم" },
        { time: 8, text: "🚀 🎓 این دوره برای کسانی است که می‌خواهند مهارت‌های خود را در شرکت‌ها و سازمان‌ها به نمایش بگذارند." },
        { time: 14, text: "شما برنامه‌نویسی Visual Basic را به طور کامل یاد می‌گیرید، اکسل را کاملاً مسلط می‌شوید و همچنین MySQL را که بازار کار به شدت به آن نیاز دارد فرا خواهید گرفت" },
        { time: 23, text: "از صفر تا صد تمام مطالب را بدون هیچ نقصی و با بالاترین استانداردهای روز یاد خواهید گرفت." },
        { time: 30, text: " 🎓 سیستم‌هایی را می‌سازیم که شخصاً برای شرکت‌ها، سازمان‌ها، حسابداران، منابع انسانی و فروشگاه‌ها طراحی کرده‌ام." },
        { time: 38.5, text: "مهارت‌هایی به شما آموزش می‌دهیم که روزی تصورش را نمی‌کردید، تا بتوانید نیاز شرکت‌ها را برطرف کرده و سیستم‌های کاملاً حرفه‌ای برایشان بسازید." },
        { time: 49, text: "چون این دوره از صفر تا صد است و هیچ چیزی جا نمانده است، به راحتی بر تمام مباحث مسلط خواهید شد." },
        { time: 55.5, text: "این دوره سطح پیشرفته است؛ حتی به شما یاد می‌دهیم چگونه سیستم را آنلاین کنید یا چگونه چند کامپیوتر را به صورت آفلاین به یک پایگاه داده متصل کنید تا چندین کاربر همزمان از آن استفاده کنند." },
        { time: 71, text: "دقیقاً مانند هایپرمارکت‌ها که چندین کامپیوتر صندوق‌داری روی یک دیتابیس واحد کار می‌کنند." },
        { time: 77, text: "و هر شرکتی که متوجه شود شما این مهارت‌ها را دارید، مطمئن باشید هرگز شما را از دست نخواهد داد." },
        { time: 82, text: "این دوره شامل ویدیوهای ضبط شده در گروه‌های تلگرامی است. می‌توانید بر اساس وقت آزاد خود ویدیوها را تماشا کنید." },
        { time: 89, text: "هر سیستم در یک گروه اختصاصی قرار دارد تا هیچ‌گونه تداخلی ایجاد نشود و به راحتی بتوانید هر سیستم را پیاده‌سازی کنید." },
        { time: 98.5, text: " تمام ملزومات در اختیار شما قرار می‌گیرد و مهم‌ترین بخش دوره من این است که پشتیبانی شخصی خودم همیشه همراه شماست." },
        { time: 105, text: "هر زمان که به مشکلی برخورد کنید، مستقیماً به شما کمک می‌کنم، آن را حل کرده و دلیل اشتباهتان را توضیح می‌دهم." },
        { time: 111, text: "به این معنا که هیچ درسی را بدون یادگیری کامل پشت سر نخواهید گذاشت." }
    ],
    eng: [
        { time: 0, text: "Hello my friend, how are you? I hope you are doing well." },
        { time: 3, text: "In this Advanced Excel Level Course, we build 11 advanced and professional database systems." },
        { time: 8, text: "🚀 🎓 This course is designed for anyone who wants to showcase their skills in companies, offices, and stores." },
        { time: 14, text: "You will learn Visual Basic completely, master Excel thoroughly, and also learn MySQL, which the job market heavily demands." },
        { time: 23, text: "You will be taught everything from scratch to 100%, without any flaws and at the highest modern standards." },
        { time: 30, text: " 🎓 We build the exact systems that I personally created for companies, corporations, accountants, HR, offices, stores, and shops." },
        { time: 38.5, text: "We will teach you things you never imagined you could achieve—allowing you to meet company demands and build fully professional systems for them." },
        { time: 49, text: "Because this course teaches you from zero to hero, leaving nothing out, you will have no room for questions or complaints." },
        { time: 55.5, text: "This is an advanced-level course; we even teach you how to put your system online, or how to network multiple computers offline so they share the same database, allowing multiple people to use it across different computers." },
        { time: 71, text: "Just like supermarkets where multiple cashier computers operate on a single shared database." },
        { time: 77, text: "And any company that realizes you have these skills will definitely never want to let you go." },
        { time: 82, text: "This course consists of pre-recorded videos hosted in Telegram groups. You can watch the lessons according to your own schedule and free time." },
        { time: 89, text: "Each system has its own dedicated group to prevent any confusion, allowing you to easily rebuild any system without clutter." },
        { time: 98.5, text: "You will be provided with all necessary requirements, and the best part of my course is that my personal support is always with you." },
        { time: 105, text: "Whenever you run into any issue, I will directly help you, solve it for you, and explain where you made the mistake." },
        { time: 111, text: "Meaning that you will never pass any lesson without truly learning it." }
    ]
};

let currentLang = 'ckb';

const audio = document.getElementById('courseAudio');
const playBtnIcon = document.getElementById('playBtnIcon');
const voiceSeekbar = document.getElementById('voiceSeekbar');
const voiceTimer = document.getElementById('voiceTimer');
const aiSubtitleText = document.getElementById('aiSubtitleText');
const voiceItem = document.querySelector('.voice-item');

function toggleVoice() {
    if (audio.paused) {
        audio.play();
        playBtnIcon.className = 'fas fa-pause';
        voiceItem.classList.add('playing');
    } else {
        audio.pause();
        playBtnIcon.className = 'fas fa-play';
        voiceItem.classList.remove('playing');
    }
}

function seekVoice(val) {
    if (audio.duration) {
        audio.currentTime = (val / 100) * audio.duration;
    }
}

if (audio) {
    audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;

        const pct = (audio.currentTime / audio.duration) * 100;
        voiceSeekbar.value = pct;
        voiceSeekbar.style.background = `linear-gradient(to left, #ff9034 ${pct}%, #e2e8f0 ${pct}%)`;

        const curMins = Math.floor(audio.currentTime / 60);
        const curSecs = Math.floor(audio.currentTime % 60);
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60);

        const curFormatted = `${curMins < 10 ? '0' : ''}${curMins}:${curSecs < 10 ? '0' : ''}${curSecs}`;
        const durFormatted = `${durMins < 10 ? '0' : ''}${durMins}:${durSecs < 10 ? '0' : ''}${durSecs}`;

        voiceTimer.innerText = `${curFormatted} / ${durFormatted}`;

        const curTime = audio.currentTime;
        const activeSubData = subtitlesData[currentLang];
        let activeSub = activeSubData[0].text;

        for (let i = 0; i < activeSubData.length; i++) {
            if (curTime >= activeSubData[i].time) {
                activeSub = activeSubData[i].text;
            }
        }
        if (aiSubtitleText.innerText !== activeSub) {
            aiSubtitleText.innerText = activeSub;
        }
    });

    audio.addEventListener('ended', () => {
        playBtnIcon.className = 'fas fa-play';
        voiceItem.classList.remove('playing');
        voiceSeekbar.value = 0;
        aiSubtitleText.innerText = (currentLang === 'eng') ? "Play to listen to information..." :
                                   (currentLang === 'ara') ? "اضغط للتشغيل والاستماع إلى المعلومات..." :
                                   (currentLang === 'fa') ? "برای شنیدن اطلاعات روی پخش کلیک کنید..." :
                                   (currentLang === 'bah') ? "بۆ گوهلێکرنا زانیاریان کلیک ل پەیڤا لێدانێ بکە..." :
                                   "دەستپێبکە بۆ بیستنی زانیارییەکان...";
    });
}

function setLanguage(lang) {
    currentLang = lang;
    const data = translations[lang];

    document.documentElement.setAttribute('dir', data.dir);
    document.documentElement.setAttribute('lang', lang);
    updateVideoSearchLang(lang);
    if (window.updateSystemsLang) window.updateSystemsLang(lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.className = 'lang-btn';
    });

    const activeBtn = document.getElementById(`btn-${lang}`);
    if (activeBtn) {
        activeBtn.classList.add(`active-${lang}`);
    }

    document.getElementById('main-title').innerText = data.mainTitle;
    document.getElementById('edu-section-title').innerText = data.eduTitle;
    document.getElementById('voice-label-text').innerText = data.voiceLabel;
    document.getElementById('main-subtitle').innerText = data.mainSubtitle;

    document.getElementById('offer-badge-text').innerText = data.offerBadge;
    document.getElementById('offer-main-title').innerText = data.offerTitle;
    document.getElementById('offer-main-sub').innerText = data.offerSub;
    document.getElementById('lbl-old-price').innerText = data.lblOldPrice;
    document.getElementById('lbl-new-price').innerText = data.lblNewPrice;
    document.getElementById('lbl-currency').innerText = data.lblCurrency;

    document.getElementById('course-link-title').innerText = data.courseTitle;
    document.getElementById('course-link-sub').innerText = data.courseSub;
    document.getElementById('btn-text-1').innerText = data.btnGo;
    document.getElementById('sec-suitable-title').innerText = data.secSuitable;
    document.getElementById('sec-learn-title').innerText = data.secLearn;
    document.getElementById('feature-description').innerHTML = data.feature;
    document.getElementById('sec-contact-title').innerText = data.secContact;
    document.getElementById('btn-text-2').innerText = data.btnMsg;
    document.getElementById('wa-subtitle').innerText = data.waSub;
    document.getElementById('btn-text-wa-chat').innerText = data.btnWaChat;
    document.getElementById('btn-text-wa-call').innerText = data.btnWaCall;
    document.getElementById('footer-text').innerText = data.footerText;

    // بەشی فیدباک
    const fbBtnText = document.getElementById('fb-btn-text');
    const fbHeaderText = document.getElementById('fb-header-text');
    if (fbBtnText) fbBtnText.innerText = data.fbBtn;
    if (fbHeaderText) fbHeaderText.innerText = data.fbHeader;

    // بەشی خەریتەی ڕێگە (Roadmap)
    document.getElementById('sec-systems-title').innerText = data.systemsTitle;
    document.getElementById('systems-sub-txt').innerText = data.systemsSub;
    document.getElementById('branch1-title').innerText = data.branch1Title;
    document.getElementById('branch2-title').innerText = data.branch2Title;
    document.querySelectorAll('#systems-list .chip-txt').forEach((el, i) => {
        if (data.systemsList[i]) el.innerText = data.systemsList[i];
    });

    const badgesContainer = document.getElementById('badges-container');
    const pointsHTML = (data.tutorPoints || []).map(t =>
        `<li><span class="pt-dot"></span><span class="pt-text">${t}</span></li>`).join('');
    const tutorHTML = data.tutorTitle ? `
        <div class="p-tutor">
            <div class="p-tutor-medal">
                <span class="p-tutor-ring"></span>
                <i class="fa-solid fa-chalkboard-user"></i>
            </div>
            <div class="p-tutor-ribbon">
                <span class="p-tutor-text">${data.tutorTitle}</span>
                <i class="fa-solid fa-circle-check p-tutor-check"></i>
            </div>
            <ul class="p-tutor-points">${pointsHTML}</ul>
        </div>` : '';
    badgesContainer.innerHTML = tutorHTML + data.badges.map(item => `<div class="p-badge-item">${item}</div>`).join('');

    const arrowIcons = document.querySelectorAll('.arrow-icon');
    arrowIcons.forEach(icon => {
        if (data.dir === 'ltr') {
            icon.className = 'fa-solid fa-arrow-right arrow-icon';
        } else {
            icon.className = 'fa-solid fa-arrow-left arrow-icon';
        }
    });

    const suitableContainer = document.getElementById('suitable-list');
    suitableContainer.innerHTML = data.suitable.map(item => `<div class="grid-item">${item}</div>`).join('');

    const learnContainer = document.getElementById('learn-list');
    learnContainer.innerHTML = data.learn.map(item => `<div class="grid-item">${item}</div>`).join('');

    if (aiSubtitleText) {
        aiSubtitleText.innerText = (lang === 'eng') ? "Play to listen to information..." :
                                   (lang === 'ara') ? "اضغط للتشغيل والاستماع إلى المعلومات..." :
                                   (lang === 'fa') ? "برای شنیدن اطلاعات روی پخش کلیک کنید..." :
                                   (lang === 'bah') ? "بۆ گوهلێکرنا زانیاریان کلیک ل پەیڤا لێدانێ بکە..." :
                                   "دەستپێبکە بۆ بیستنی زانیارییەکان...";
    }

    clearTimeout(twTimeout);
    twIndex = 0;
    isDeleting = false;
    runTypewriter();
}

document.addEventListener('DOMContentLoaded', () => {
    setLanguage('ckb');
    runTypewriter();
});

window.addEventListener('load', () => {
    const mainContent = document.body;

    if (mainContent) {
        mainContent.style.transition = 'filter 1.5s ease, opacity 1.5s ease';
        mainContent.style.filter = 'blur(6px)';
        mainContent.style.opacity = '0.7';
    }

    window.scrollTo({
        top: 650,
        behavior: 'instant'
    });

    setTimeout(() => {
        if (mainContent) {
            mainContent.style.filter = 'blur(0px)';
            mainContent.style.opacity = '1';
        }

        const targetPosition = 0;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let duration = 1800;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            let timeElapsed = currentTime - startTime;
            let run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        function easeInOutQuad(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }, 1000);
});

// وشەکانی نێوان ** ** بۆڵد دەبن
const typewriterTexts = {
    ckb: "تکایە کلیک لە هەر **ئایکۆنێکی خوارەوە** بکە بۆ **پەیوەندیکردن** بە منەوە",
    bah: "تکایە کلیک ل هەر **ئایکۆنەکەی ل خوارێ** بکە ژ بۆ **پەیوەندیکرنا** ب من ڕا",
    ara: "انقر على أي من **الأيقونات أدناه** من أجل **التواصل** معي",
    fa: "برای **ارتباط** با من روی یکی از **آیکون‌های زیر** کلیک کنید",
    eng: "Click any **icon below** to **connect** with me"
};

// دەقەکە دەکاتە پیتە بە پیت لەگەڵ زانیاری بۆڵد
function parseTypewriter(raw) {
    const chars = [];
    let bold = false;
    for (let i = 0; i < raw.length; i++) {
        if (raw.startsWith('**', i)) { bold = !bold; i++; continue; }
        chars.push({ ch: raw[i], bold });
    }
    return chars;
}
function escapeHTML(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function renderTypewriter(chars, count) {
    let html = '', buf = '', cur = null;
    const flush = () => { if (buf) html += cur ? `<b>${escapeHTML(buf)}</b>` : escapeHTML(buf); buf = ''; };
    for (let i = 0; i < count; i++) {
        if (cur !== chars[i].bold) { flush(); cur = chars[i].bold; }
        buf += chars[i].ch;
    }
    flush();
    return html;
}

let twIndex = 0;
let isDeleting = false;
let twTimeout = null;

const TW_TYPE_SPEED = 130;    // خێرایی تایپکردن (پێشتر ٨٠) - زیاتری بکەیت هێواشتر دەبێت
const TW_DELETE_SPEED = 55;   // خێرایی سڕینەوە (پێشتر ٤٠)
const TW_HOLD = 3200;         // ماوەی وەستان دوای تەواوبوونی دەقەکە

function runTypewriter() {
    const textEl = document.getElementById('typewriter-text');
    if (!textEl) return;

    const chars = parseTypewriter(typewriterTexts[currentLang] || typewriterTexts['ckb']);

    if (isDeleting) {
        twIndex--;
    } else {
        twIndex++;
    }

    textEl.innerHTML = renderTypewriter(chars, Math.max(0, Math.min(twIndex, chars.length)));

    let speed = isDeleting ? TW_DELETE_SPEED : TW_TYPE_SPEED;

    if (!isDeleting && twIndex >= chars.length) {
        speed = TW_HOLD;
        isDeleting = true;
    } else if (isDeleting && twIndex <= 0) {
        isDeleting = false;
        speed = 700;
    }

    twTimeout = setTimeout(runTypewriter, speed);
}

function toggleSystemsDropdown() {
    const wrapper = document.getElementById('systemsWrapper');
    if (wrapper) {
        wrapper.classList.toggle('open');
    }
}


// ============================================================
// 🔎 گەڕان بەدوای ڤیدیۆکان
// ============================================================

// لێرە ڤیدیۆکانت زیاد بکە. هەر ڤیدیۆیەک: ناونیشان + لینک + وشە دۆزەرەوەکان (keywords)
const videosData = [
    {
        title: 'فێربوونی وەصڵ لە ئێکسڵ',
        url: 'https://www.youtube.com/watch?v=xvxxXFb9tWo&t=2762s',
        keywords: ['invoice', 'وەصڵ', 'وصل قبض', 'وەسڵ', 'ژمارە وەصڵ']
    },
    {
        title: 'فێربوونی فەنکشنی بینەر لە ئێکسڵ',
        url: 'https://youtu.be/PAZzSKEnhxg?si=ym6kRyrkenHw6-Fw',
        keywords: ['count', 'countif', 'بینەر', 'ژماردن', 'کاونت']
    },
    {
        title: 'فەنکشنی VLOOKUP بە تەواوی',
        url: 'https://www.youtube.com/watch?v=YYYYYYYYYYY',
        keywords: ['vlookup', 'lookup', 'گەڕان', 'ڤیلووکئەپ']
    }
    // ڤیدیۆی نوێ لێرە زیاد بکە (لە دوای کۆمایەک)
];

// دەقی بەشەکە بۆ هەر زمانێک
const videoSearchText = {
    ckb: { title: 'گەڕان بەدوای فەنکشنەکان:', placeholder: 'ناوی فەنکشنێک بنووسە، بۆ نموونە: count', noResult: 'هیچ فەنکشنێک نەدۆزرایەوە' },
    bah: { title: 'گەڕان ل دویڤ فەنکشنان:', placeholder: 'ناڤێ فەنکشنەکێ بنڤیسە، ب نموونە: count', noResult: 'چ فەنکشن نەهاتنە دیتن' },
    ara: { title: 'ابحث عن الدوال:', placeholder: 'اكتب اسم دالة، مثال: count', noResult: 'لم يتم العثور على أي دالة' },
    fa:  { title: 'جستجوی توابع:', placeholder: 'نام یک تابع را بنویسید، مثلاً: count', noResult: 'هیچ تابعی پیدا نشد' },
    eng: { title: 'Search Functions:', placeholder: 'Type a function name, e.g. count', noResult: 'No functions found' }
};

// یەکسان‌کردنی نووسین (پیتی کوردی/عەرەبی + پیتی گەورە و بچووک)
function normalizeText(str) {
    return (str || '')
        .toLowerCase()
        .replace(/ي/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/ة/g, 'ە')
        .replace(/[\u064B-\u065F]/g, '')
        .trim();
}

function renderVideoResults() {
    const input = document.getElementById('videoSearchInput');
    const box = document.getElementById('videoResults');
    if (!input || !box) return;

    const query = normalizeText(input.value);

    // ئەگەر هیچ نەنووسرابێت، هیچ نیشان مەدە
    if (!query) {
        box.innerHTML = '';
        return;
    }

    const matches = videosData.filter(v => {
        const haystack = normalizeText(v.title + ' ' + v.keywords.join(' '));
        return haystack.includes(query);
    });

    if (matches.length === 0) {
        const noText = (videoSearchText[currentLang] || videoSearchText.ckb).noResult;
        box.innerHTML = `<div class="video-no-result">${noText}</div>`;
        return;
    }

    const arrow = (document.documentElement.getAttribute('dir') === 'ltr') ? 'fa-arrow-right' : 'fa-arrow-left';

    box.innerHTML = matches.map(v => `
        <a href="${v.url}" target="_blank" rel="noopener" class="video-card">
            <div class="yt-icon"><i class="fa-brands fa-youtube"></i></div>
            <div class="video-title">${v.title}</div>
            <i class="fa-solid ${arrow} video-arrow"></i>
        </a>
    `).join('');
}

function updateVideoSearchLang(lang) {
    const t = videoSearchText[lang] || videoSearchText.ckb;
    const title = document.getElementById('sec-video-title');
    const input = document.getElementById('videoSearchInput');
    if (title) title.innerText = t.title;
    if (input) input.placeholder = t.placeholder;
    renderVideoResults();
}

document.getElementById('videoSearchInput')?.addEventListener('input', renderVideoResults);

// پیشاندان یان شاردنەوەی بەشی گەڕان بەپێی SHOW_FUNCTIONS_SEARCH
const videoSearchSection = document.getElementById('videoSearchSection');
if (videoSearchSection) videoSearchSection.style.display = (SHOW_FUNCTIONS_SEARCH === 1) ? '' : 'none';


// ============================================================
// 💬 Feedback Section (Toggle + Pagination)
// ============================================================
let fbCurrentPage = 1;
const fbItemsPerPage = 3;

function toggleFeedback() {
    const content = document.getElementById('feedback-details');
    if (!content) return;

    if (content.style.display === 'block') {
        content.style.display = 'none';
    } else {
        content.style.display = 'block';
        renderFeedbackPagination();
    }
}

function renderFeedbackPagination() {
    const cards = document.querySelectorAll('#feedback-gallery .feedback-card');
    const totalPages = Math.ceil(cards.length / fbItemsPerPage);
    const controls = document.getElementById('pagination-controls');
    if (!controls) return;

    controls.style.display = totalPages <= 1 ? 'none' : 'flex';
    showFeedbackPage(fbCurrentPage, false);
}

function showFeedbackPage(page, shouldScroll = true) {
    const cards = document.querySelectorAll('#feedback-gallery .feedback-card');
    const totalPages = Math.ceil(cards.length / fbItemsPerPage);
    if (!totalPages) return;

    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    fbCurrentPage = page;

    const start = (page - 1) * fbItemsPerPage;
    const end = start + fbItemsPerPage;

    cards.forEach((card, index) => {
        card.classList.toggle('active-img', index >= start && index < end);
    });

    let html = '';
    html += `<button class="page-btn" type="button" onclick="showFeedbackPage(${fbCurrentPage - 1})" ${fbCurrentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;

    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === fbCurrentPage ? 'active-page' : ''}" type="button" onclick="showFeedbackPage(${i})">${i}</button>`;
    }

    html += `<button class="page-btn" type="button" onclick="showFeedbackPage(${fbCurrentPage + 1})" ${fbCurrentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;

    document.getElementById('pagination-controls').innerHTML = html;

    if (shouldScroll) {
        const gallery = document.getElementById('feedback-gallery');
        if (gallery) gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}


// ============================================================
// کارتەکانی سیستەمەکان
// ============================================================
(function () {
  // هەر سیستەمێک: لینک + ئایکۆنی سەرەکی + بۆ هەر زمانێک [ناو، خاڵی ١، خاڵی ٢، خاڵی ٣]
  const systems = [
    { url: 'https://youtu.be/FJXGJQPWTHs', main: 'acc',
      ckb: ['سیستەمی ژمێریاری', 'تۆماری پارەی هاتوو.', 'تۆماری پارەی ڕۆیشتوو.', 'بەڕێوەبردنی پارە بە وردی.'],
      bah: ['سیستەمێ ژمێریاریێ', 'تۆمارکرنا پارێ هاتی.', 'تۆمارکرنا پارێ چووی.', 'برێڤەبرنا پارەی ب هووری.'],
      ara: ['نظام المحاسبة', 'تسجيل الأموال الواردة.', 'تسجيل الأموال الصادرة.', 'إدارة دقيقة للأموال.'],
      fa: ['سیستم حسابداری', 'ثبت پول دریافتی.', 'ثبت پول پرداختی.', 'مدیریت دقیق پول.'],
      eng: ['Accounting System', 'Record money coming in.', 'Record money going out.', 'Precise money management.'],
    },
    { url: 'https://youtu.be/q5TrNUH-tMw', main: 'acc',
      ckb: ['سیستەمی دەفتەر قەرز', 'تۆماری قەرزەکان.', 'داتابەیسی دەفتەر قەرز.', 'دروستکردنی بە ئێکسڵ.'],
      bah: ['سیستەمێ دەفتەرا قەرزان', 'تۆمارکرنا قەرزان.', 'داتابەیسا دەفتەرا قەرزان.', 'دروستکرن ب ئێکسڵ.'],
      ara: ['نظام دفتر الديون', 'تسجيل الديون.', 'قاعدة بيانات الديون.', 'مبني بالإكسل.'],
      fa: ['سیستم دفتر بدهی', 'ثبت بدهی‌ها.', 'پایگاه داده بدهی.', 'ساخته‌شده با اکسل.'],
      eng: ['Debt Ledger System', 'Record debts.', 'Debt ledger database.', 'Built in Excel.'],
    },
    { url: 'https://youtu.be/b1NoJgYFklI', main: 'rep',
      ckb: ['سیستەمی دەفتەر وەصڵ', 'دروستکردنی وەصڵ.', 'گونجاو بۆ فرۆشگا.', 'دروستکردنی بە ئێکسڵ.'],
      bah: ['سیستەمێ دەفتەرا وەصڵان', 'دروستکرنا وەصڵان.', 'گونجایە بۆ فرۆشگەهێ.', 'دروستکرن ب ئێکسڵ.'],
      ara: ['نظام دفتر الوصولات', 'إنشاء الوصولات.', 'مناسب للمتاجر.', 'مبني بالإكسل.'],
      fa: ['سیستم دفتر رسید', 'صدور رسید.', 'مناسب فروشگاه.', 'ساخته‌شده با اکسل.'],
      eng: ['Receipt Book System', 'Create receipts.', 'Suited to shops.', 'Built in Excel.'],
    },
    { url: 'https://youtu.be/PwdOsSDaWyc', main: 'rep',
      ckb: ['سیستەمی بەسەرچوونی کاڵاکان', 'چاودێری بەسەرچوونی کاڵا.', 'داتابەیسی ئێکسڵ.', 'تایبەت بە فرۆشگاکەت.'],
      bah: ['سیستەمێ ب سەرچوونا کەلوپەلان', 'چاڤدێریا ب سەرچوونێ.', 'داتابەیسا ئێکسڵ.', 'تایبەت ب فرۆشگەها تە.'],
      ara: ['نظام انتهاء صلاحية البضائع', 'متابعة تواريخ الانتهاء.', 'قاعدة بيانات إكسل.', 'مخصص لمتجرك.'],
      fa: ['سیستم تاریخ انقضای کالا', 'پیگیری انقضای کالا.', 'پایگاه داده اکسل.', 'ویژه فروشگاه شما.'],
      eng: ['Product Expiry System', 'Track expiry dates.', 'Excel database.', 'Made for your shop.'],
    },
    { url: 'https://youtu.be/7uqRq2EPPt8', main: 'hr',
      ckb: ['سیستەمی بەڕێوەبردنی کارمەندان', 'قائیمەی مووچە.', 'ڕێکخستنی مۆڵەت.', 'بەڕێوەبردنی کارمەندان.'],
      bah: ['سیستەمێ برێڤەبرنا کارمەندان', 'لیستا مووچەی.', 'رێکخستنا مۆلەتان.', 'برێڤەبرنا کارمەندان.'],
      ara: ['نظام إدارة الموظفين', 'قائمة الرواتب.', 'تنظيم الإجازات.', 'إدارة شؤون الموظفين.'],
      fa: ['سیستم مدیریت کارمندان', 'لیست حقوق.', 'تنظیم مرخصی.', 'مدیریت کارکنان.'],
      eng: ['Employee Management System', 'Payroll list.', 'Leave tracking.', 'Staff management.'],
    },
    { url: 'https://youtu.be/EEpwy4B6uKc', main: 'hr',
      ckb: ['سیستەمی صادرە و واردە', 'تۆماری کتابی صادرە.', 'تۆماری کتابی واردە.', 'داتابەیسی کارگێڕی.'],
      bah: ['سیستەمێ صادرە و واردە', 'تۆمارکرنا نڤیسارێن صادرە.', 'تۆمارکرنا نڤیسارێن واردە.', 'داتابەیسا کارگێریێ.'],
      ara: ['نظام الصادر والوارد', 'تسجيل الكتب الصادرة.', 'تسجيل الكتب الواردة.', 'قاعدة بيانات إدارية.'],
      fa: ['سیستم نامه‌های صادره و وارده', 'ثبت نامه‌های صادره.', 'ثبت نامه‌های وارده.', 'پایگاه داده اداری.'],
      eng: ['Incoming & Outgoing Letters', 'Log outgoing letters.', 'Log incoming letters.', 'Administrative database.'],
    },
    { url: 'https://youtu.be/kMgMYoKXgew', main: 'acc',
      ckb: ['سیستەمی فرۆشگا', 'فرۆشتن و کۆگا.', 'مەسروفات و کرێی بینا.', 'تۆماری دەخیلە.'],
      bah: ['سیستەمێ فرۆشگەهێ', 'فرۆتن و کۆگە.', 'خەرجی و کرێیا ئاڤاهی.', 'تۆمارکرنا دەخیلێ.'],
      ara: ['نظام المتجر', 'المبيعات والمخزن.', 'المصروفات وإيجار المبنى.', 'تسجيل الدخيلة.'],
      fa: ['سیستم فروشگاه', 'فروش و انبار.', 'هزینه‌ها و اجاره.', 'ثبت دخل.'],
      eng: ['Shop System', 'Sales and stock.', 'Expenses and rent.', 'Cash drawer records.'],
    },
    { url: 'https://youtu.be/SiQlzTzedfY', main: 'acc',
      ckb: ['سیستەمی مقاول', 'ژمێریاری مقاول.', 'دروستکردنی بە ئێکسڵ.', 'بە شێوازێکی پڕۆفشناڵ.'],
      bah: ['سیستەمێ مقاولی', 'ژمێریاریا مقاولی.', 'دروستکرن ب ئێکسڵ.', 'ب شێوازەکێ پڕۆفیشناڵ.'],
      ara: ['نظام المقاول', 'محاسبة المقاولين.', 'مبني بالإكسل.', 'بأسلوب احترافي.'],
      fa: ['سیستم پیمانکاری', 'حسابداری پیمانکار.', 'ساخته‌شده با اکسل.', 'به شیوه حرفه‌ای.'],
      eng: ['Contractor System', 'Contractor accounting.', 'Built in Excel.', 'Professional design.'],
    },
    { url: 'https://youtu.be/4zoohhipFIM', main: 'rep',
      ckb: ['سیستەمی کۆگا', 'بەڕێوەبردنی کۆگا.', 'بەسەرچوونی کاڵاکانی مەغزەن.', 'بە شێوازێکی پڕۆفشناڵ.'],
      bah: ['سیستەمێ کۆگەهێ', 'برێڤەبرنا کۆگەهێ.', 'ب سەرچوونا کەلوپەلێن مەخزەنێ.', 'ب شێوازەکێ پڕۆفیشناڵ.'],
      ara: ['نظام المخزن', 'إدارة المخزن.', 'صلاحية بضائع المخزن.', 'بأسلوب احترافي.'],
      fa: ['سیستم انبار', 'مدیریت انبار.', 'انقضای کالاهای انبار.', 'به شیوه حرفه‌ای.'],
      eng: ['Warehouse System', 'Warehouse management.', 'Stock expiry tracking.', 'Professional design.'],
    },
    { url: 'https://youtu.be/gyQgYp9MV0M', main: 'rep',
      ckb: ['سیستەمی کاڵای داواکراو', 'تۆماری کاڵای داواکراو.', 'کاڵای هاتوو و گەیشتوو.', 'داتابەیسی ئاستی باڵا.'],
      bah: ['سیستەمێ کەلوپەلێن داخوازکری', 'تۆمارکرنا داخوازیان.', 'کەلوپەلێن هاتی و گەهشتی.', 'داتابەیسا ئاستێ بلند.'],
      ara: ['نظام البضائع المطلوبة', 'تسجيل الطلبيات.', 'البضائع القادمة والواصلة.', 'قاعدة بيانات متقدمة.'],
      fa: ['سیستم کالای سفارشی', 'ثبت سفارش‌ها.', 'کالای در راه و رسیده.', 'پایگاه داده پیشرفته.'],
      eng: ['Ordered Goods System', 'Record orders.', 'Incoming and arrived goods.', 'Advanced database.'],
    },
    { url: 'https://youtu.be/g6u7TzT9Lxg', main: 'acc',
      ckb: ['سیستەمی پارەی هاتوو و ڕۆیشتوو', 'تۆماری پارەی هاتوو.', 'تۆماری پارەی ڕۆیشتوو.', 'ژمێریاری بە ڕیڵەیشن.'],
      bah: ['سیستەمێ پارێ هاتی و چووی', 'تۆمارکرنا پارێ هاتی.', 'تۆمارکرنا پارێ چووی.', 'ژمێریاری ب ڕیلەیشن.'],
      ara: ['نظام الوارد والصادر المالي', 'تسجيل الأموال الواردة.', 'تسجيل الأموال الصادرة.', 'محاسبة بالعلاقات.'],
      fa: ['سیستم دریافت و پرداخت', 'ثبت پول دریافتی.', 'ثبت پول پرداختی.', 'حسابداری رابطه‌ای.'],
      eng: ['Cash In & Out System', 'Record money coming in.', 'Record money going out.', 'Relational accounting.'],
    },
    { url: 'https://youtu.be/N8mnPNTTLi4', main: 'acc',
      ckb: ['دەفتەر قەرزی دوو لایەنە', 'قەرزی خۆم و قەرزی خەڵک.', 'وەکیل و کەشف حساب.', 'ڕیڵەیشن و ڤیژواڵ بەیسک.'],
      bah: ['دەفتەرا قەرزێن دوو ئالی', 'قەرزێ من و قەرزێ خەلکی.', 'وەکیل و کەشف حساب.', 'ڕیلەیشن و ڤیژوال بەیسک.'],
      ara: ['دفتر الديون المزدوج', 'ديوني وديون الناس عندي.', 'الوكلاء وكشف الحساب.', 'علاقات وفيجوال بيسك.'],
      fa: ['دفتر بدهی دوطرفه', 'بدهی من و طلب من.', 'نماینده و صورت‌حساب.', 'رابطه‌ها و ویژوال بیسیک.'],
      eng: ['Two-Way Debt Ledger', 'What I owe and am owed.', 'Agents and statements.', 'Relations and Visual Basic.'],
    },
    { url: 'https://youtu.be/mqComnW3VMc', main: 'acc',
      ckb: ['سیستەمی ئاڵوگۆڕی دراو', 'ئاڵوگۆڕی دراو.', 'چەندین دراو لەخۆ دەگرێت.', 'داتابەیسی تایبەت.'],
      bah: ['سیستەمێ گوهۆڕینا دراڤی', 'گوهۆڕینا دراڤی.', 'گەلەک دراڤان ب خۆڤە دگریت.', 'داتابەیسا تایبەت.'],
      ara: ['نظام صرافة العملات', 'تبديل العملات.', 'يدعم عدة عملات.', 'قاعدة بيانات خاصة.'],
      fa: ['سیستم صرافی ارز', 'تبدیل ارز.', 'پشتیبانی چند ارز.', 'پایگاه داده ویژه.'],
      eng: ['Currency Exchange System', 'Exchange currencies.', 'Handles many currencies.', 'Dedicated database.'],
    },
    { url: 'https://youtu.be/31AnoiGHQ2c', main: 'rep',
      ckb: ['سیستەمی کۆگا و فرۆشتن بە وێنە', 'فرۆشتن و کۆگا.', 'وێنەی کاڵاکانیش هەیە.', 'ئاستێکی بەرزی ئێکسڵ.'],
      bah: ['سیستەمێ کۆگە و فرۆتنێ ب وێنە', 'فرۆتن و کۆگە.', 'وێنێن کەلوپەلان ژی هەنە.', 'ئاستەکێ بلند یێ ئێکسڵ.'],
      ara: ['نظام المخزن والمبيعات بالصور', 'المبيعات والمخزن.', 'يتضمن صور البضائع.', 'مستوى إكسل متقدم.'],
      fa: ['سیستم انبار و فروش با تصویر', 'فروش و انبار.', 'همراه با تصویر کالا.', 'سطح بالای اکسل.'],
      eng: ['Stock & Sales with Photos', 'Sales and stock.', 'Includes product photos.', 'Advanced Excel level.'],
    },
    { url: 'https://youtu.be/g-P6KoQUEnU', main: 'rep',
      ckb: ['سیستەمی وەصڵ بە ڕیڵەیشن', 'دەفتەر وەصڵ.', 'گەشەپێدراو بە ڕیڵەیشن.', 'ئاستێکی بەرزی ئێکسڵ.'],
      bah: ['سیستەمێ وەصڵان ب ڕیلەیشن', 'دەفتەرا وەصڵان.', 'پێشڤەبری ب ڕیلەیشن.', 'ئاستەکێ بلند یێ ئێکسڵ.'],
      ara: ['نظام الوصولات بالعلاقات', 'دفتر الوصولات.', 'مطور بالعلاقات.', 'مستوى إكسل متقدم.'],
      fa: ['سیستم رسید رابطه‌ای', 'دفتر رسید.', 'توسعه‌یافته با رابطه‌ها.', 'سطح بالای اکسل.'],
      eng: ['Relational Receipt System', 'Receipt book.', 'Built with relations.', 'Advanced Excel level.'],
    },
    { url: 'https://youtu.be/ZamePhsZ5nk', main: 'hr',
      ckb: ['سیستەمی کارمەندان و ژمێریاری', 'کاتی زیادە و پاداشت.', 'سزا و غیاب و مۆڵەت.', 'قائیمەی مووچەی مانگانە.'],
      bah: ['سیستەمێ کارمەند و ژمێریاریێ', 'دەمێ زێدە و خەلات.', 'سزا و غیاب و مۆلەت.', 'لیستا مووچێ هەیڤانە.'],
      ara: ['نظام الموظفين والمحاسبة', 'الوقت الإضافي والمكافآت.', 'العقوبات والغياب والإجازات.', 'قائمة الرواتب الشهرية.'],
      fa: ['سیستم کارمندان و حسابداری', 'اضافه‌کاری و پاداش.', 'جریمه، غیبت و مرخصی.', 'لیست حقوق ماهانه.'],
      eng: ['HR & Accounting System', 'Overtime and bonuses.', 'Penalties, absence, leave.', 'Monthly payroll.'],
    },
    { url: 'https://www.youtube.com/watch?v=9DGHrqSCtig&t=16s', main: 'acc',
      ckb: ['سیستەمی ژمێریاری کارگە', 'تۆماری داتای ڕۆژانە.', 'مەسروفات و دەخیلە.', 'بەڕێوەبردنی قاسە.'],
      bah: ['سیستەمێ ژمێریاریا کارگەهێ', 'تۆمارکرنا داتایێن ڕۆژانە.', 'خەرجی و دەخیلە.', 'برێڤەبرنا قاسێ.'],
      ara: ['نظام محاسبة المعمل', 'تسجيل البيانات اليومية.', 'المصروفات والدخيلة.', 'إدارة القاصة.'],
      fa: ['سیستم حسابداری کارگاه', 'ثبت داده روزانه.', 'هزینه‌ها و دخل.', 'مدیریت صندوق.'],
      eng: ['Factory Accounting System', 'Daily data entry.', 'Expenses and takings.', 'Cash safe management.'],
    },
    { url: 'https://www.youtube.com/watch?v=DOOo3NsTfAg&t=14s', main: 'acc',
      ckb: ['سیستەمی فاست فوود', 'تۆمار و فرۆشتنی خواردن.', 'فرۆشتن بە قەرز.', 'فرۆشتن بە کاش.'],
      bah: ['سیستەمێ فاست فوودێ', 'تۆمار و فرۆتنا خوارنێ.', 'فرۆتن ب قەرز.', 'فرۆتن ب کاش.'],
      ara: ['نظام الوجبات السريعة', 'تسجيل وبيع المأكولات.', 'البيع بالدين.', 'البيع النقدي.'],
      fa: ['سیستم فست فود', 'ثبت و فروش غذا.', 'فروش نسیه.', 'فروش نقدی.'],
      eng: ['Fast Food System', 'Record and sell food.', 'Credit sales.', 'Cash sales.'],
    },
    { url: 'https://www.youtube.com/watch?v=AoTc5_iRmQo', main: 'rep',
      ckb: ['سیستەمی بەنزینخانە', 'تۆماری عەداد.', 'دەفتەری ڕۆژانە و ڕاپۆرت.', 'کۆگا و خەزان.'],
      bah: ['سیستەمێ بەنزینخانێ', 'تۆمارکرنا عەدادی.', 'دەفتەرا ڕۆژانە و ڕاپۆرت.', 'کۆگە و خەزان.'],
      ara: ['نظام محطة الوقود', 'تسجيل العدادات.', 'اليومية والتقارير.', 'المخزن والخزانات.'],
      fa: ['سیستم پمپ بنزین', 'ثبت کنتور.', 'دفتر روزانه و گزارش.', 'انبار و مخازن.'],
      eng: ['Fuel Station System', 'Meter readings.', 'Daily book and reports.', 'Stock and tanks.'],
    },
    { url: 'https://youtu.be/gyQgYp9MV0M', main: 'acc',
      ckb: ['سیستەمی بەڕێوەبردنی پارە', 'بەڕێوەبردنی پارە.', 'پڕۆگرامی ئێکسڵ.', 'داتابەیسی MySQL Workbench.'],
      bah: ['سیستەمێ برێڤەبرنا پارەی', 'برێڤەبرنا پارەی.', 'پڕۆگرامێ ئێکسڵ.', 'داتابەیسا MySQL Workbench.'],
      ara: ['نظام إدارة الأموال', 'إدارة الأموال.', 'برنامج إكسل.', 'قاعدة MySQL Workbench.'],
      fa: ['سیستم مدیریت پول', 'مدیریت پول.', 'برنامه اکسل.', 'پایگاه MySQL Workbench.'],
      eng: ['Money Management System', 'Manage money.', 'Excel program.', 'MySQL Workbench database.'],
    },
    { url: 'https://youtu.be/g6u7TzT9Lxg', main: 'acc',
      ckb: ['دەفتەر قەرز و مەسروفات', 'تۆماری قەرز و مەسروفات.', 'پڕۆگرامی ئێکسڵ.', 'داتابەیسی MySQL Workbench.'],
      bah: ['دەفتەرا قەرز و خەرجیان', 'تۆمارکرنا قەرز و خەرجیان.', 'پڕۆگرامێ ئێکسڵ.', 'داتابەیسا MySQL Workbench.'],
      ara: ['دفتر الديون والمصروفات', 'تسجيل الديون والمصروفات.', 'برنامج إكسل.', 'قاعدة MySQL Workbench.'],
      fa: ['دفتر بدهی و هزینه‌ها', 'ثبت بدهی و هزینه.', 'برنامه اکسل.', 'پایگاه MySQL Workbench.'],
      eng: ['Debt & Expenses Ledger', 'Record debts and expenses.', 'Excel program.', 'MySQL Workbench database.'],
    },
    { url: 'https://youtu.be/g6u7TzT9Lxg', main: 'acc',
      ckb: ['سیستەمی کاشێری', 'فرۆشتن بە کاشێر.', 'پڕۆگرامی ئێکسڵ.', 'داتابەیسی MySQL Workbench.'],
      bah: ['سیستەمێ کاشێریێ', 'فرۆتن ب کاشێر.', 'پڕۆگرامێ ئێکسڵ.', 'داتابەیسا MySQL Workbench.'],
      ara: ['نظام الكاشير', 'البيع عبر الكاشير.', 'برنامج إكسل.', 'قاعدة MySQL Workbench.'],
      fa: ['سیستم صندوق فروش', 'فروش با صندوق.', 'برنامه اکسل.', 'پایگاه MySQL Workbench.'],
      eng: ['Cashier (POS) System', 'Cashier sales.', 'Excel program.', 'MySQL Workbench database.'],
    },
  ];

  const ui = {
    ckb: { acc: 'ژمێریاری', hr: 'HR', rep: 'ڕاپۆرت', go: 'بینینی وانەکە', sys: 'سیستەم', prev: 'پێشوو', next: 'دواتر', play: 'وەستان / دەستپێکردن' },
    bah: { acc: 'ژمێریاری', hr: 'HR', rep: 'ڕاپۆرت', go: 'دیتنا وانەیێ', sys: 'سیستەم', prev: 'یا بەرێ', next: 'یا دویڤدا', play: 'راوەستان / دەستپێکرن' },
    ara: { acc: 'المحاسبة', hr: 'HR', rep: 'التقارير', go: 'مشاهدة الدرس', sys: 'نظام', prev: 'السابق', next: 'التالي', play: 'إيقاف / تشغيل' },
    fa:  { acc: 'حسابداری', hr: 'HR', rep: 'گزارش', go: 'مشاهده درس', sys: 'سیستم', prev: 'قبلی', next: 'بعدی', play: 'توقف / پخش' },
    eng: { acc: 'Accounting', hr: 'HR', rep: 'Reports', go: 'Watch lesson', sys: 'Systems', prev: 'Previous', next: 'Next', play: 'Pause / Play' }
  };

  const icons = { acc: 'fa-calculator', hr: 'fa-users', rep: 'fa-chart-column' };
  const N = systems.length;
  const stage = document.getElementById('xbStage');
  const box = document.getElementById('xb');
  const count = document.getElementById('xbCount');
  const playBtn = document.getElementById('xbPlay');
  const leftBtn = document.getElementById('xbPrev');
  const rightBtn = document.getElementById('xbNext');
  if (!stage) return;

  const HOLD = 3400;     // ماوەی وەستان لەسەر هەر پەڕەیەک (میلی چرکە)
  const FIRST_GAP = 900; // دوای کردنەوەی بەرگ
  const pad = n => String(n).padStart(2, '0');

  // ---------- ڕووناکی و درەوشانەوە ----------
  const fx = document.createElement('div');
  fx.className = 'xb-fx';
  let sparks = '';
  for (let i = 0; i < 14; i++) {
    sparks += `<span class="xb-spark" style="left:${(i * 37 + 11) % 96 + 2}%;top:${(i * 53 + 17) % 80 + 8}%;animation-delay:${(i * 0.7) % 5}s;animation-duration:${3.5 + (i % 4)}s"></span>`;
  }
  fx.innerHTML = '<span class="xb-glow"></span><span class="xb-beam"></span>' + sparks;
  box.prepend(fx);

  // ---------- پەڕتووکەکە ----------
  const book = document.createElement('div');
  book.className = 'bk closed';
  book.dataset.dir = 'rtl';
  book.innerHTML = '<div class="bk-shadow"></div><div class="bk-pages"><div class="bk-board"></div><div class="bk-base l"></div><div class="bk-base r"></div></div>';
  stage.appendChild(book);
  const pagesEl = book.querySelector('.bk-pages');

  // هەر گەڵایەک دوو ڕووی هەیە: ڕووی پێشەوە (f) و ڕووی دواوە (b)
  const leaves = [];
  for (let k = 0; k <= N; k++) {
    const el = document.createElement('div');
    el.className = 'bk-leaf' + (k === 0 ? ' cov' : '');
    el.innerHTML = '<div class="bk-face f"></div><div class="bk-face b"></div>';
    pagesEl.appendChild(el);
    leaves.push({ el, f: el.children[0], b: el.children[1] });
  }

  function coverHTML(t) {
    return `<div class="cv"><span class="cv-brand">Excel Binar</span><span class="cv-22">${N}</span><span class="cv-lbl">${t.sys}</span><i class="fa-solid fa-book-open cv-ic"></i></div>`;
  }
  function introHTML(i, lang, t) {
    const { main } = systems[i];
    const name = systems[i][lang][0];
    return `<div class="pg-in">
      <span class="pg-wm">${pad(i + 1)}</span>
      <div class="pg-top"><span class="pg-brand">Excel Binar</span><span class="pg-orn"></span></div>
      <div class="pg-badge xb-${main}"><span class="pg-ring"></span><i class="fa-solid ${icons[main]}"></i></div>
      <div class="pg-name">${name}</div>
      <span class="pg-chip xb-${main}"><i class="fa-solid ${icons[main]}"></i>${t[main]}</span>
      <div class="pg-num">${pad(i + 1)}<small>/${N}</small></div>
    </div>`;
  }
  function detailHTML(i, lang, t) {
    const { url, main } = systems[i];
    const points = systems[i][lang].slice(1);
    return `<div class="pg-de">
      <span class="pg-ribbon"></span>
      <div class="pg-tabs">${Object.keys(icons).map(k =>
        `<span class="pg-tab xb-${k}${k === main ? ' on' : ''}"><i class="fa-solid ${icons[k]}"></i>${t[k]}</span>`).join('')}</div>
      <ul class="pg-list">${points.map(p => `<li><i class="fa-solid fa-check"></i><span>${p}</span></li>`).join('')}</ul>
      <a class="pg-go" href="${url}" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i> ${t.go}</a>
    </div>`;
  }

  let curLang = 'ckb';
  let p = 0;               // ژمارەی ئەو گەڵایانەی هەڵگەڕاونەتەوە (٠ = داخراو)
  let playing = true;   // هەمیشە ئۆن بێت و پەڕەکان خۆکار بگۆڕێن
  let hover = false, busy = false, timer = null;

  function fill(lang) {
    const t = ui[lang];
    leaves.forEach((L, k) => {
      L.f.innerHTML = k === 0 ? coverHTML(t) : detailHTML(k - 1, lang, t);
      L.b.innerHTML = k < N ? introHTML(k, lang, t) : '';
    });
  }

  function render() {
    leaves.forEach((L, k) => {
      const flipped = k < p;
      L.el.classList.toggle('flipped', flipped);
      L.el.style.zIndex = flipped ? k + 1 : N + 2 - k;
      const a = L.f.querySelector('a');
      if (a) a.tabIndex = (k === p) ? 0 : -1;
    });
    book.classList.toggle('closed', p === 0);
    count.textContent = `${Math.max(p, 1)} / ${N}`;
  }

  function layout() {
    const W = stage.clientWidth || 360;
    const P = Math.max(136, Math.min(196, (W - 56) / 2));
    const H = P * 1.45;
    book.style.setProperty('--P', P + 'px');
    book.style.setProperty('--u', P / 200);
    book.style.height = H + 'px';
    stage.style.height = (H + 56) + 'px';
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || hover || busy) return;
    timer = setTimeout(next, p === 0 ? FIRST_GAP : HOLD);
  }

  function next() {
    if (busy) return;
    if (p >= N) rewind(); else { p++; render(); }
    schedule();
  }
  function prev() {
    if (busy || p <= 0) return;
    p--; render(); schedule();
  }
  // دوای کۆتا پەڕە: پەڕەکان بە خێرایی دەگەڕێنەوە و بەرگەکە دادەخرێت، پاشان دووبارە دەکرێتەوە
  function rewind() {
    busy = true;
    book.classList.add('fast');
    const from = p;
    for (let i = from - 1; i >= 0; i--) {
      setTimeout(() => { p = i; render(); }, (from - 1 - i) * 80);
    }
    setTimeout(() => { book.classList.remove('fast'); busy = false; schedule(); }, (from - 1) * 80 + 1200);
  }

  function wireNav() {
    const t = ui[curLang];
    const rtl = book.dataset.dir === 'rtl';
    // لە زمانە ڕاست بۆ چەپەکان دوگمەی چەپ = پەڕەی دواتر
    leftBtn.onclick = rtl ? next : prev;
    rightBtn.onclick = rtl ? prev : next;
    leftBtn.setAttribute('aria-label', rtl ? t.next : t.prev);
    rightBtn.setAttribute('aria-label', rtl ? t.prev : t.next);
    playBtn.setAttribute('aria-label', t.play);
  }

  function updateSystemsLang(lang) {
    if (!ui[lang]) lang = 'ckb';
    curLang = lang;
    book.classList.add('noanim');
    book.dataset.dir = lang === 'eng' ? 'ltr' : 'rtl';
    fill(lang);
    wireNav();
    render();
    requestAnimationFrame(() => requestAnimationFrame(() => book.classList.remove('noanim')));
  }
  window.updateSystemsLang = updateSystemsLang;

  function setIcon() { playBtn.innerHTML = `<i class="fa-solid ${playing ? 'fa-pause' : 'fa-play'}"></i>`; }
  playBtn.onclick = () => { playing = !playing; setIcon(); schedule(); };

  // کلیک لەسەر پەڕە = گۆڕینی پەڕە
  stage.addEventListener('click', e => {
    if (moved) { moved = false; return; }
    if (e.target.closest('a')) return;
    const face = e.target.closest('.bk-face');
    if (!face) return;
    const k = leaves.findIndex(L => L.f === face || L.b === face);
    if (k < 0) return;
    (k < p ? prev : next)();
  });

  // ڕاکێشان بە پەنجە یان ماوس
  let sx = null, moved = false;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
  window.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) {
      moved = true;
      const rtl = book.dataset.dir === 'rtl';
      ((rtl ? dx > 0 : dx < 0) ? next : prev)();
    }
  });
  window.addEventListener('pointercancel', () => { sx = null; });

  // ماوس لەسەر پەڕتووکەکە = وەستان
  stage.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') { hover = true; clearTimeout(timer); } });
  stage.addEventListener('pointerleave', () => { hover = false; schedule(); });
  window.addEventListener('resize', layout);

  layout();
  updateSystemsLang(currentLang);
  setIcon();
  // یەکسەر دوای کردنەوەی وێبسایتەکە بەرگەکە دەکرێتەوە و پەڕەکان خۆکار دەگۆڕێن
  setTimeout(() => { p = 1; render(); schedule(); }, 450);
})();


// ============================================================
// 🌫️ دەرکەوتنی نەرمی بەشەکان (فەید) کاتێک بۆ خوارەوە دەچیتە خوارێ
// ============================================================
(function () {
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const targets = Array.from(document.querySelectorAll('.animate-up')).filter(el => {
      const r = el.getBoundingClientRect();
      return r.top > vh * 0.92 || r.bottom < 0;       // تەنها ئەوانەی هێشتا نەبینراون
    });
    if (!targets.length) return;

    targets.forEach(el => {
      el.classList.remove('animate-up');
      el.classList.add('reveal-on-scroll');
    });

    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting);
      visible.forEach((entry, i) => {
        const el = entry.target;
        const delay = i * 110;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('in-view');
        io.unobserve(el);
        // دوای تەواوبوونی فەیدەکە، چینەکان لادەبرێن تا ستایلی ئاسایی کار بکات
        setTimeout(() => {
          el.classList.remove('reveal-on-scroll', 'in-view');
          el.style.transitionDelay = '';
        }, 1300 + delay);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach(el => io.observe(el));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initScrollReveal);
  else initScrollReveal();
})();
