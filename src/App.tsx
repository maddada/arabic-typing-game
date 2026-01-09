import { useState, useEffect, useCallback, useRef } from 'react';

const arabicWords = {
  easy: [
    'في', 'من', 'على', 'إلى', 'هذا', 'أن', 'ما', 'هو', 'كان', 'قد', 'لا', 'عن', 'مع', 'هي', 'بين', 'ذلك', 'كل', 'أو', 'بعد', 'لم', 'حتى', 'إذا', 'ثم', 'أي', 'قبل', 'منذ', 'لكن', 'نحن', 'أنت', 'هم',
    'بيت', 'ماء', 'يوم', 'وقت', 'أمر', 'عمل', 'قلب', 'عين', 'يد', 'رأس', 'باب', 'أب', 'أم', 'أخ', 'أخت', 'ابن', 'بنت', 'رجل', 'طفل', 'ولد',
    'أرض', 'سما', 'بحر', 'نهر', 'جبل', 'شمس', 'قمر', 'نجم', 'ليل', 'صبح', 'ظهر', 'عصر', 'فجر', 'غرب', 'شرق', 'شمال', 'جنوب', 'فوق', 'تحت', 'أمام',
    'خلف', 'يمين', 'يسار', 'قرب', 'بعيد', 'كبير', 'صغير', 'طويل', 'قصير', 'جديد', 'قديم', 'حار', 'بارد', 'سهل', 'صعب', 'جيد', 'سيء', 'حلو', 'مر', 'حاد',
    'أكل', 'شرب', 'نام', 'قام', 'جلس', 'وقف', 'مشى', 'ركض', 'قفز', 'سبح', 'طار', 'سقط', 'رفع', 'وضع', 'أخذ', 'أعطى', 'فتح', 'أغلق', 'دخل', 'خرج',
    'قال', 'سأل', 'جاب', 'سمع', 'رأى', 'شم', 'لمس', 'ذاق', 'حس', 'فكر', 'عرف', 'فهم', 'تعلم', 'علم', 'قرأ', 'كتب', 'رسم', 'غنى', 'رقص', 'لعب',
    'ضحك', 'بكى', 'صرخ', 'همس', 'نادى', 'أحب', 'كره', 'خاف', 'فرح', 'حزن', 'غضب', 'تعب', 'نشط', 'مرض', 'شفي', 'عاش', 'مات', 'ولد', 'نما', 'كبر',
    'واحد', 'اثنان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثمان', 'تسع', 'عشر', 'مئة', 'ألف', 'نصف', 'ربع', 'ثلث', 'أول', 'آخر', 'بعض', 'كثير', 'قليل',
    'أنا', 'هما', 'هن', 'أنتم', 'أنتن', 'هذه', 'هؤلاء', 'ذاك', 'تلك', 'أين', 'متى', 'كيف', 'لماذا', 'ماذا', 'من', 'كم', 'أيها', 'نعم', 'كلا', 'ربما',
    'لون', 'أحمر', 'أزرق', 'أخضر', 'أصفر', 'أبيض', 'أسود', 'بني', 'رمادي', 'وردي', 'برتقالي', 'بنفسجي', 'ذهبي', 'فضي', 'شكل', 'دائرة', 'مربع', 'مثلث', 'خط', 'نقطة',
    'صوت', 'ضوء', 'ظل', 'لمعة', 'رائحة', 'طعم', 'ملمس', 'وزن', 'حجم', 'طول', 'عرض', 'عمق', 'سرعة', 'قوة', 'ضعف', 'صحة', 'مرض', 'ألم', 'راحة', 'نوم'
  ],
  medium: [
    'ذي', 'تي', 'عام', 'أول', 'آن', 'ناس', 'كتاب', 'مدرسة', 'طريق', 'سوق', 'صباح', 'مساء', 'نهار', 'شجرة', 'حديقة', 'مدينة', 'قرية', 'شارع', 'سيارة', 'طائرة', 'قطار',
    'مكتب', 'كرسي', 'طاولة', 'سرير', 'خزانة', 'مرآة', 'ساعة', 'هاتف', 'حاسوب', 'تلفاز', 'راديو', 'ثلاجة', 'فرن', 'غسالة', 'مكنسة', 'صحن', 'كوب', 'ملعقة', 'شوكة', 'سكين',
    'قميص', 'بنطال', 'فستان', 'تنورة', 'معطف', 'جاكيت', 'حذاء', 'جورب', 'قبعة', 'وشاح', 'قفاز', 'حقيبة', 'محفظة', 'نظارة', 'خاتم', 'سوار', 'قلادة', 'ساعة', 'حزام', 'ربطة',
    'تفاح', 'برتقال', 'موز', 'عنب', 'فراولة', 'بطيخ', 'خوخ', 'مشمش', 'كرز', 'تين', 'رمان', 'ليمون', 'جوز', 'لوز', 'فستق', 'تمر', 'زبيب', 'توت', 'أناناس', 'مانجو',
    'طماطم', 'خيار', 'بصل', 'ثوم', 'جزر', 'بطاطا', 'باذنجان', 'فلفل', 'كوسا', 'ملفوف', 'خس', 'سبانخ', 'بقدونس', 'نعناع', 'ريحان', 'زعتر', 'فجل', 'شمندر', 'قرع', 'ذرة',
    'دجاج', 'لحم', 'سمك', 'بيض', 'حليب', 'جبن', 'زبدة', 'عسل', 'سكر', 'ملح', 'فلفل', 'زيت', 'خل', 'خبز', 'أرز', 'معكرونة', 'شوربة', 'سلطة', 'حلوى', 'كعكة',
    'قهوة', 'شاي', 'عصير', 'حساء', 'مربى', 'طحين', 'خميرة', 'بهار', 'كمون', 'كركم', 'قرفة', 'زنجبيل', 'هيل', 'قرنفل', 'فانيلا', 'كاكاو', 'شوكولاتة', 'بسكويت', 'رقائق', 'مكسرات',
    'أسد', 'نمر', 'فيل', 'زرافة', 'قرد', 'دب', 'ذئب', 'ثعلب', 'أرنب', 'غزال', 'حصان', 'حمار', 'بقرة', 'خروف', 'ماعز', 'جمل', 'كلب', 'قطة', 'فأر', 'طائر',
    'عصفور', 'حمامة', 'نسر', 'صقر', 'بومة', 'ببغاء', 'ديك', 'دجاجة', 'بطة', 'إوزة', 'سمكة', 'حوت', 'دلفين', 'سلحفاة', 'تمساح', 'ضفدع', 'ثعبان', 'سحلية', 'عنكبوت', 'نملة',
    'نحلة', 'فراشة', 'ذبابة', 'بعوضة', 'صرصور', 'خنفساء', 'دودة', 'حلزون', 'عقرب', 'يرقة', 'جرادة', 'نمل', 'نحل', 'دبور', 'يعسوب', 'سرطان', 'روبيان', 'محار', 'أخطبوط', 'قنديل',
    'طبيب', 'مهندس', 'معلم', 'محامي', 'طيار', 'شرطي', 'جندي', 'ممرض', 'صيدلي', 'محاسب', 'مدير', 'سكرتير', 'عامل', 'فلاح', 'صياد', 'طباخ', 'نجار', 'حداد', 'خياط', 'حلاق',
    'رسام', 'موسيقي', 'مغني', 'ممثل', 'كاتب', 'شاعر', 'صحفي', 'مصور', 'مخرج', 'منتج', 'رياضي', 'مدرب', 'حكم', 'لاعب', 'سائق', 'ميكانيكي', 'كهربائي', 'سباك', 'بناء', 'مزارع',
    'عائلة', 'زوج', 'زوجة', 'جد', 'جدة', 'عم', 'عمة', 'خال', 'خالة', 'ابن عم', 'صديق', 'جار', 'زميل', 'رئيس', 'موظف', 'عميل', 'ضيف', 'مضيف', 'شريك', 'منافس',
    'مدرسة', 'جامعة', 'كلية', 'معهد', 'روضة', 'فصل', 'درس', 'امتحان', 'واجب', 'كتاب', 'دفتر', 'قلم', 'ممحاة', 'مسطرة', 'حقيبة', 'سبورة', 'طباشير', 'خريطة', 'كرة', 'ملعب',
    'مستشفى', 'عيادة', 'صيدلية', 'مختبر', 'عملية', 'دواء', 'حبوب', 'شراب', 'حقنة', 'ضمادة', 'جبيرة', 'كرسي', 'نقالة', 'أشعة', 'تحليل', 'وصفة', 'موعد', 'علاج', 'شفاء', 'مرض',
    'سينما', 'مسرح', 'متحف', 'مكتبة', 'ملعب', 'حديقة', 'شاطئ', 'جبل', 'غابة', 'صحراء', 'واحة', 'نهر', 'بحيرة', 'شلال', 'كهف', 'جزيرة', 'ميناء', 'مطار', 'محطة', 'جسر',
    'شقة', 'فيلا', 'قصر', 'كوخ', 'خيمة', 'غرفة', 'صالة', 'مطبخ', 'حمام', 'شرفة', 'سطح', 'قبو', 'مرآب', 'حديقة', 'سور', 'بوابة', 'درج', 'مصعد', 'ممر', 'نافذة',
    'حكومة', 'وزارة', 'سفارة', 'قنصلية', 'بلدية', 'محكمة', 'سجن', 'مركز', 'قسم', 'إدارة', 'مجلس', 'برلمان', 'رئاسة', 'ملكية', 'جمهورية', 'دولة', 'وطن', 'شعب', 'أمة', 'قبيلة'
  ],
  hard: [
    'مستقبل', 'جامعة', 'مستشفى', 'اقتصاد', 'سياسة', 'ثقافة', 'تكنولوجيا', 'اجتماعي', 'ديمقراطية', 'مسؤولية', 'استراتيجية', 'تطوير', 'مشاركة', 'اتصالات', 'معلومات', 'إنترنت', 'برنامج', 'مشروع', 'استثمار', 'تعليم',
    'اختراع', 'اكتشاف', 'تجربة', 'بحث', 'دراسة', 'تحليل', 'إحصاء', 'نظرية', 'فرضية', 'برهان', 'استنتاج', 'استقراء', 'منهجية', 'موضوعية', 'ذاتية', 'حيادية', 'مصداقية', 'موثوقية', 'صلاحية', 'دقة',
    'فلسفة', 'منطق', 'أخلاق', 'جمال', 'وجود', 'معرفة', 'حقيقة', 'واقع', 'خيال', 'وهم', 'شك', 'يقين', 'إيمان', 'إلحاد', 'لاأدرية', 'روحانية', 'مادية', 'مثالية', 'واقعية', 'عدمية',
    'اجتماع', 'اقتصاد', 'سياسة', 'قانون', 'تاريخ', 'جغرافيا', 'أنثروبولوجيا', 'علم نفس', 'تربية', 'إعلام', 'اتصال', 'لغويات', 'ترجمة', 'أدب', 'نقد', 'بلاغة', 'عروض', 'نحو', 'صرف', 'معجم',
    'رياضيات', 'جبر', 'هندسة', 'حساب', 'إحصاء', 'احتمالات', 'تفاضل', 'تكامل', 'مصفوفة', 'متجه', 'دالة', 'معادلة', 'متباينة', 'نسبة', 'تناسب', 'أس', 'جذر', 'لوغاريتم', 'مثلثات', 'تحويل',
    'فيزياء', 'كيمياء', 'أحياء', 'جيولوجيا', 'فلك', 'طب', 'صيدلة', 'هندسة', 'زراعة', 'بيطرة', 'تمريض', 'علاج', 'تشخيص', 'وقاية', 'تطعيم', 'مناعة', 'وراثة', 'تطور', 'بيئة', 'مناخ',
    'ذكاء', 'اصطناعي', 'آلي', 'روبوت', 'خوارزمية', 'برمجة', 'تطبيق', 'موقع', 'شبكة', 'سحابة', 'بيانات', 'تشفير', 'أمان', 'اختراق', 'فيروس', 'نظام', 'تشغيل', 'واجهة', 'مستخدم', 'تفاعل',
    'استدامة', 'تجديد', 'إعادة', 'تدوير', 'طاقة', 'شمسية', 'رياح', 'نووية', 'حرارية', 'كهربائية', 'هيدروجين', 'وقود', 'انبعاثات', 'تلوث', 'احتباس', 'حراري', 'تصحر', 'انقراض', 'تنوع', 'حيوي',
    'عولمة', 'خصخصة', 'تأميم', 'احتكار', 'منافسة', 'تضخم', 'انكماش', 'ركود', 'نمو', 'تنمية', 'فقر', 'ثراء', 'عدالة', 'مساواة', 'حرية', 'ديمقراطية', 'استبداد', 'ثورة', 'إصلاح', 'تغيير',
    'دبلوماسية', 'معاهدة', 'اتفاقية', 'تحالف', 'صراع', 'حرب', 'سلام', 'مفاوضات', 'وساطة', 'تحكيم', 'عقوبات', 'حصار', 'احتلال', 'تحرير', 'استقلال', 'سيادة', 'حدود', 'لاجئين', 'هجرة', 'لجوء',
    'إنسانية', 'حقوق', 'واجبات', 'مواطنة', 'هوية', 'انتماء', 'تعددية', 'تسامح', 'تعايش', 'حوار', 'تفاهم', 'احترام', 'تقدير', 'اعتراف', 'اعتذار', 'مصالحة', 'عفو', 'غفران', 'رحمة', 'شفقة',
    'إبداع', 'ابتكار', 'أصالة', 'تقليد', 'تراث', 'حداثة', 'معاصرة', 'كلاسيكية', 'رومانسية', 'واقعية', 'سريالية', 'تجريد', 'تعبيرية', 'انطباعية', 'تكعيبية', 'مستقبلية', 'بساطة', 'تعقيد', 'تناغم', 'تباين',
    'موسيقى', 'إيقاع', 'لحن', 'نغمة', 'مقام', 'أوركسترا', 'كورال', 'سيمفونية', 'كونشيرتو', 'سوناتا', 'أوبرا', 'باليه', 'فولكلور', 'جاز', 'روك', 'بوب', 'راب', 'إلكتروني', 'كلاسيكي', 'شرقي',
    'سينما', 'إخراج', 'تصوير', 'مونتاج', 'سيناريو', 'حوار', 'تمثيل', 'إنتاج', 'توزيع', 'عرض', 'مهرجان', 'جائزة', 'نقد', 'جمهور', 'شباك', 'تذاكر', 'بوستر', 'تريلر', 'دبلجة', 'ترجمة',
    'رياضة', 'بطولة', 'مسابقة', 'تصفيات', 'نهائي', 'ميدالية', 'كأس', 'درع', 'تتويج', 'فوز', 'خسارة', 'تعادل', 'هدف', 'نقطة', 'شوط', 'جولة', 'تدريب', 'لياقة', 'إحماء', 'استشفاء',
    'تغذية', 'فيتامين', 'معدن', 'بروتين', 'كربوهيدرات', 'دهون', 'ألياف', 'سعرات', 'حمية', 'صيام', 'نباتي', 'عضوي', 'طبيعي', 'صناعي', 'معالج', 'طازج', 'مجمد', 'معلب', 'مجفف', 'مخلل',
    'سياحة', 'سفر', 'رحلة', 'إجازة', 'حجز', 'تأشيرة', 'جواز', 'فندق', 'منتجع', 'شاليه', 'مخيم', 'جولة', 'مرشد', 'خريطة', 'بوصلة', 'تذكار', 'صور', 'ذكريات', 'مغامرة', 'استكشاف',
    'تجارة', 'استيراد', 'تصدير', 'جمارك', 'ضرائب', 'رسوم', 'فاتورة', 'إيصال', 'ضمان', 'صيانة', 'إرجاع', 'استبدال', 'خصم', 'عرض', 'تخفيض', 'موسم', 'تصفية', 'مزاد', 'مناقصة', 'عطاء',
    'مصرف', 'حساب', 'إيداع', 'سحب', 'تحويل', 'قرض', 'رهن', 'فائدة', 'أقساط', 'ضمانات', 'تأمين', 'استثمار', 'أسهم', 'سندات', 'صناديق', 'محفظة', 'أرباح', 'خسائر', 'ميزانية', 'تدقيق',
    'عقار', 'ملكية', 'إيجار', 'شراء', 'بيع', 'رهن', 'تمويل', 'تقييم', 'معاينة', 'عقد', 'توثيق', 'تسجيل', 'نقل', 'ملكية', 'صك', 'رخصة', 'تصريح', 'موافقة', 'اعتماد', 'ترخيص'
  ]
};

interface FallingWord { id: number; word: string; x: number; y: number; speed: number; }
type Difficulty = 'easy' | 'medium' | 'hard';

const difficultySettings = {
  easy: { speed: 0.3, spawnInterval: 3000, maxWords: 3 },
  medium: { speed: 0.5, spawnInterval: 2000, maxWords: 5 },
  hard: { speed: 0.8, spawnInterval: 1200, maxWords: 7 }
};

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'gameover'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [words, setWords] = useState<FallingWord[]>([]);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(5);
  const [explosions, setExplosions] = useState<{id: number, x: number, y: number}[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wordIdRef = useRef(0);
  const explosionIdRef = useRef(0);

  const getRandomWord = useCallback(() => {
    const wordList = arabicWords[difficulty];
    return wordList[Math.floor(Math.random() * wordList.length)];
  }, [difficulty]);

  const spawnWord = useCallback(() => {
    const settings = difficultySettings[difficulty];
    setWords(prev => {
      if (prev.length >= settings.maxWords) return prev;
      const newWord: FallingWord = {
        id: wordIdRef.current++,
        word: getRandomWord(),
        x: 10 + Math.random() * 70,
        y: -5,
        speed: settings.speed * (0.8 + Math.random() * 0.4)
      };
      return [...prev, newWord];
    });
  }, [difficulty, getRandomWord]);

  const createExplosion = (x: number, y: number) => {
    const id = explosionIdRef.current++;
    setExplosions(prev => [...prev, { id, x, y }]);
    setTimeout(() => setExplosions(prev => prev.filter(e => e.id !== id)), 500);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;
    const gameLoop = setInterval(() => {
      setWords(prev => {
        const updated = prev.map(w => ({ ...w, y: w.y + w.speed }));
        const survived = updated.filter(w => w.y <= 95);
        const missedCount = updated.length - survived.length;
        if (missedCount > 0) {
          setLives(l => {
            const newLives = l - 1;
            if (newLives <= 0) setGameState('gameover');
            return newLives;
          });
        }
        return survived;
      });
    }, 50);
    return () => clearInterval(gameLoop);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'playing') return;
    const settings = difficultySettings[difficulty];
    const spawnTimer = setInterval(spawnWord, settings.spawnInterval);
    spawnWord();
    return () => clearInterval(spawnTimer);
  }, [gameState, difficulty, spawnWord]);

  useEffect(() => {
    if (!input || gameState !== 'playing') return;
    const matchedWord = words.find(w => w.word === input);
    if (matchedWord) {
      createExplosion(matchedWord.x, matchedWord.y);
      setWords(prev => prev.filter(w => w.id !== matchedWord.id));
      setScore(s => s + 1);
      setInput('');
    }
  }, [input, words, gameState]);

  const startGame = () => {
    setGameState('playing');
    setWords([]);
    setInput('');
    setScore(0);
    setLives(5);
    wordIdRef.current = 0;
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const getHighlightedWord = (word: string) => {
    if (!input) return <span className="text-white">{word}</span>;
    if (word.startsWith(input)) {
      return (<><span className="text-emerald-400">{input}</span><span className="text-white">{word.slice(input.length)}</span></>);
    }
    return <span className="text-white">{word}</span>;
  };

  const isPartialMatch = (word: string) => input && word.startsWith(input);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      <div className="flex items-center justify-between bg-black/30 p-4 backdrop-blur-sm">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-2xl transition-all duration-300 ${i < lives ? 'text-red-500 scale-100' : 'text-gray-700 scale-75'}`}>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </span>
          ))}
        </div>
        <div className="text-3xl font-bold text-white"><span className="text-purple-400">النتيجة:</span> {score}</div>
      </div>

      <div className="relative flex-1 overflow-hidden" onClick={() => inputRef.current?.focus()}>

        {words.map(w => (
          <div key={w.id} className={`absolute transform -translate-x-1/2 transition-all duration-75 ${isPartialMatch(w.word) ? 'scale-110' : 'scale-100'}`} style={{ left: `${w.x}%`, top: `${w.y}%` }}>
            <div className={`px-4 py-2 rounded-2xl text-2xl font-bold shadow-lg backdrop-blur-sm border-2 transition-all duration-200 ${isPartialMatch(w.word) ? 'bg-emerald-500/30 border-emerald-400 shadow-emerald-500/50' : 'bg-purple-500/30 border-purple-400 shadow-purple-500/50'}`}>
              {getHighlightedWord(w.word)}
            </div>
          </div>
        ))}

        {explosions.map(e => (
          <div key={e.id} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transform" style={{ left: `${e.x}%`, top: `${e.y}%` }}>
            <div className="animate-ping"><div className="h-20 w-20 rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 opacity-75" /></div>
          </div>
        ))}

        {gameState === 'menu' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="max-w-md rounded-3xl border-2 border-purple-500 bg-slate-800/90 p-8 text-center shadow-2xl shadow-purple-500/30">
              <h1 className="mb-2 text-4xl font-bold text-white">تعلم الكتابة</h1>
              <p className="mb-6 text-purple-300">Arabic Typing Game</p>
              <div className="mb-6">
                <p className="mb-3 text-gray-300">اختر المستوى</p>
                <div className="flex justify-center gap-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => (
                    <button key={d} onClick={() => setDifficulty(d)} className={`px-4 py-2 rounded-xl font-bold transition-all ${difficulty === d ? 'bg-purple-500 text-white scale-105' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'}`}>
                      {d === 'easy' ? 'سهل' : d === 'medium' ? 'متوسط' : 'صعب'}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={startGame} className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-3 text-xl font-bold text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105">ابدأ اللعب</button>
              <div className="mt-6 text-sm text-gray-400"><p>اكتب الكلمات العربية قبل أن تصل للأسفل</p></div>
            </div>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="rounded-3xl border-2 border-red-500 bg-slate-800/90 p-8 text-center shadow-2xl shadow-red-500/30">
              <h2 className="mb-4 text-4xl font-bold text-red-400">انتهت اللعبة!</h2>
              <p className="mb-2 text-6xl font-bold text-white">{score}</p>
              <p className="mb-6 text-purple-300">كلمة صحيحة</p>
              <button onClick={startGame} className="rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 text-xl font-bold text-white shadow-lg transition-transform hover:scale-105">العب مرة أخرى</button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-black/30 p-4 backdrop-blur-sm">
        <input ref={inputRef} type="text" value={input} onChange={e => setInput(e.target.value)} disabled={gameState !== 'playing'} placeholder={gameState === 'playing' ? 'اكتب هنا...' : ''} className="w-full rounded-2xl border-2 border-purple-500 bg-slate-800/80 px-6 py-4 text-center text-2xl text-white placeholder-gray-500 transition-all focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" dir="rtl" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} />
      </div>
    </div>
  );
}
