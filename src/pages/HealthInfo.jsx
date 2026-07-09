import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  Heart, 
  Sparkles, 
  ChevronRight, 
  AlertOctagon, 
  X,
  Clock,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Apple,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

export default function HealthInfo() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = ['All', 'Reproductive Health', 'Nutrition', 'Mental Health'];

  // Highly structured articles for beautiful component rendering instead of raw text paragraphs
  const articles = [
    {
      id: 'art-1',
      category: 'Reproductive Health',
      title: 'Demystifying the Menstrual Cycle Phases',
      readTime: '4 min read',
      summary: 'Your cycle consists of four distinct phases: menstrual, follicular, ovulatory, and luteal. Learn how hormones fluctuate during each.',
      layoutType: 'phases',
      introduction: 'The menstrual cycle is much more than just your period. It is a complex feedback loop involving the brain and ovaries, broken down into four distinct phases. Understanding what happens in each phase allows you to adapt your nutrition, energy, and workout routines accordingly.',
      phases: [
        {
          name: 'Menstrual Phase',
          days: 'Days 1 – 5',
          hormones: 'Estrogen & Progesterone Drop',
          description: 'This phase begins on the first day of bleeding. Because your hormone levels have plummeted, the uterus is signaled to shed its lining.',
          symptoms: ['Cramping', 'Fatigue', 'Low energy', 'Reflective mood'],
          tip: 'Gentle walking, restorative yoga, and warm heat pads are highly beneficial during this time.'
        },
        {
          name: 'Follicular Phase',
          days: 'Days 6 – 14',
          hormones: 'Rising Estrogen & FSH',
          description: 'Pituitary gland hormones stimulate the development of follicles in the ovaries, which in turn spikes estrogen. Your uterine lining begins to thicken again.',
          symptoms: ['Rising energy', 'High focus', 'Increased physical strength'],
          tip: 'Excellent phase for high-intensity workouts (HIIT), strength training, and tackling creative projects.'
        },
        {
          name: 'Ovulatory Phase',
          days: 'Days 14 – 17',
          hormones: 'LH Surge & Estrogen Peak',
          description: 'Estrogen peaks, triggering the release of a mature egg from the ovary. This corresponds to your peak fertile window.',
          symptoms: ['Peak energy', 'High confidence', 'Increased social desire'],
          tip: 'Perfect window to prioritize endurance activities, social events, and collaborative exercises.'
        },
        {
          name: 'Luteal Phase',
          days: 'Days 18 – 28',
          hormones: 'Progesterone Peaks, then Falls',
          description: 'Progesterone rises to prepare the uterine lining for potential pregnancy. If fertilization does not occur, hormone levels drop, triggering menstruation.',
          symptoms: ['Bloating', 'Mood changes / PMS', 'Food cravings', 'Decreased physical stamina'],
          tip: 'Shift your focus to low-intensity cardio, stretching, and eating warm, nourishing, magnesium-rich meals.'
        }
      ],
      icon: Heart,
      color: 'text-rose-500 bg-rose-50'
    },
    {
      id: 'art-2',
      category: 'Nutrition',
      title: 'Essential Nutrients for Women’s Wellness',
      readTime: '5 min read',
      summary: 'Folate, Iron, Calcium, and Vitamin D play pivotal roles in women’s biological development. Discover which foods are rich in these minerals.',
      layoutType: 'nutrients',
      introduction: 'A woman\'s nutritional requirements shift dynamically throughout her life due to menstruation, pregnancy, and aging. Incorporating specific micronutrients ensures sustained vitality, hormonal balance, and bone density.',
      nutrients: [
        {
          name: 'Folate / Folic Acid',
          dailyIntake: '400 mcg daily',
          whyNeeded: 'Vital for healthy red blood cell production, cellular repair, and preventing major neural tube birth defects in early fetal development.',
          foodSources: ['Spinach', 'Lentils', 'Citrus Fruits', 'Avocado', 'Fortified Cereals']
        },
        {
          name: 'Iron',
          dailyIntake: '18 mg daily (8 mg post-menopause)',
          whyNeeded: 'Essential for producing hemoglobin, which carries oxygen throughout the body. Premenopausal women are at higher risk of iron-deficiency anemia due to monthly blood loss.',
          foodSources: ['Lean Beef', 'Spinach', 'Lentils', 'Pumpkin Seeds', 'Shellfish']
        },
        {
          name: 'Calcium & Vitamin D',
          dailyIntake: '1,000 mg Calcium / 600 IU Vitamin D',
          whyNeeded: 'Synergistic nutrients essential for bone health. Estrogen decreases post-menopause, causing rapid bone density loss; Calcium rebuilds bone structures while Vitamin D aids its absorption.',
          foodSources: ['Greek Yogurt', 'Tofu', 'Almond Milk', 'Salmon', 'Fortified Orange Juice']
        },
        {
          name: 'Omega-3 Fatty Acids',
          dailyIntake: '1.1 g daily',
          whyNeeded: 'Anti-inflammatory fats that support cardiovascular health, alleviate severity of menstrual cramps, and promote brain health.',
          foodSources: ['Salmon', 'Walnuts', 'Chia Seeds', 'Flaxseeds', 'Sardines']
        }
      ],
      icon: BookOpen,
      color: 'text-wellness-teal-500 bg-wellness-teal-50'
    },
    {
      id: 'art-3',
      category: 'Mental Health',
      title: 'Common Myths About Women’s Mental Wellbeing',
      readTime: '3 min read',
      summary: 'Debunking common misconceptions about postpartum depression, stress responses, and PMS to reduce stigma.',
      layoutType: 'myths',
      introduction: 'Societal misconceptions often pathologize women\'s emotions, leading to shame and delayed healthcare interventions. By debunking these myths with clinical research, we can create supportive environments for self-care.',
      myths: [
        {
          myth: 'PMS is just moodiness, and women exaggerate the symptoms.',
          reality: 'Premenstrual Syndrome (PMS) and Premenstrual Dysphoric Disorder (PMDD) are biological conditions. Fluctuating progesterone levels interact directly with neurotransmitters in the brain, causing actual physical pain, anxiety, and depression. It is a neurological sensitivity, not an exaggeration.'
        },
        {
          myth: 'Postpartum depression is just the baby blues and will pass on its own.',
          reality: 'While the "baby blues" affect 80% of mothers and clear up in two weeks, Postpartum Depression (PPD) is a serious clinical illness. Driven by massive drops in hormones and sleep deprivation, it requires therapeutic counseling or medical care.'
        },
        {
          myth: 'Stress is purely psychological and does not impact your physical cycle.',
          reality: 'The brain and reproductive system are directly linked. Stress increases cortisol, which instructs the hypothalamus to suppress reproductive hormones. This can delay ovulation, worsen menstrual cramps, or cause periods to stop entirely (hypothalamic amenorrhea).'
        }
      ],
      icon: Sparkles,
      color: 'text-wellness-lavender-500 bg-wellness-lavender-50'
    },
    {
      id: 'art-4',
      category: 'Reproductive Health',
      title: 'When to Consult a Gynecologist About Cramps',
      readTime: '3 min read',
      summary: 'Distinguishing typical menstrual discomfort from signs of conditions like Endometriosis and PCOS.',
      layoutType: 'cramps-guide',
      introduction: 'Dysmenorrhea (painful menstruation) is common, but it should never be debilitating. Knowing how to differentiate typical period pain from symptoms of underlying gynecological disorders empowers you to advocate for your health.',
      typicalCramps: {
        title: 'Typical Period Cramping',
        symptoms: [
          'Dull, aching pain concentrated in the lower abdomen.',
          'Pain starts 1–2 days before bleeding and subsides by day 3.',
          'Mild lower back discomfort or loose stools.',
          'Pain is manageable with mild pain relievers or heat patches.'
        ]
      },
      atypicalCramps: {
        title: 'Atypical / Warning Symptoms',
        symptoms: [
          'Debilitating pain that causes you to miss school, work, or social plans.',
          'Severe pain during intercourse, urination, or bowel movements.',
          'Cramps that do not improve with anti-inflammatory medications.',
          'Heavy menstrual bleeding (soaking through a pad/tampon every hour).'
        ]
      },
      conditions: [
        {
          name: 'Endometriosis',
          description: 'A condition where tissue similar to the lining of the uterus grows outside of it, causing severe inflammation and scarring.'
        },
        {
          name: 'PCOS (Polycystic Ovary Syndrome)',
          description: 'Hormonal disorder causing enlarged ovaries with small cysts, leading to irregular periods, pelvic pain, and excessive androgen levels.'
        },
        {
          name: 'Adenomyosis',
          description: 'Occurs when the endometrial tissue grows into the muscular wall of the uterus, leading to heavy, painful periods and uterine enlargement.'
        }
      ],
      icon: Heart,
      color: 'text-rose-500 bg-rose-50'
    },
    {
      id: 'art-5',
      category: 'Nutrition',
      title: 'Nutrition Guidelines During Pregnancy',
      readTime: '5 min read',
      summary: 'Managing calorie increments, avoiding foodborne bacteria, and satisfying cravings with nutritious choices.',
      layoutType: 'pregnancy-nutrition',
      introduction: 'Nourishing your body during pregnancy is about density and quality rather than quantity. Eating well provides the micro-nutritional building blocks necessary for fetal development.',
      caloriesList: [
        { trimester: '1st Trimester (Weeks 1 - 12)', requirement: '0 Additional Calories', note: 'Focus entirely on quality, vitamin intake, and staying hydrated to counter morning sickness.' },
        { trimester: '2nd Trimester (Weeks 13 - 26)', requirement: '+340 Calories / Day', note: 'Equivalent to an apple with almond butter or a Greek yogurt bowl with honey.' },
        { trimester: '3rd Trimester (Weeks 27 - 40)', requirement: '+450 Calories / Day', note: 'Provides energy for baby\'s rapid weight-gain and lung development phase.' }
      ],
      safeFoods: [
        'Lean cooked meats & poultry (essential proteins)',
        'Pasteurized milk, cheeses, and yogurt (skeletal calcium)',
        'Well-washed raw fruits & vegetables (fiber, vitamins)',
        'Fully cooked eggs (choline for baby\'s brain development)'
      ],
      unsafeFoods: [
        'Raw or undercooked seafood (sushi) & meats (bacteria risk)',
        'Unpasteurized soft cheeses (Feta, Brie, Blue Cheese) due to Listeria risk',
        'Raw or runny eggs (Salmonella risk)',
        'High-mercury fish (Swordfish, King Mackerel, Shark)',
        'Excessive caffeine (keep below 200 mg daily)'
      ],
      icon: BookOpen,
      color: 'text-wellness-teal-500 bg-wellness-teal-50'
    }
  ];

  // Filter logic
  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Render article layout dynamically based on layoutType
  const renderArticleContent = (art) => {
    switch (art.layoutType) {
      
      case 'phases':
        return (
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg border-l-4 border-rose-300 pl-4 italic">
              {art.introduction}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {art.phases.map((phase) => (
                <div key={phase.name} className="p-5 border border-rose-100 bg-white/60 hover:bg-white rounded-2xl transition duration-200 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-800 text-lg">{phase.name}</h3>
                      <span className="px-3 py-1 bg-rose-50 text-rose-500 text-xs font-bold rounded-full border border-rose-100">
                        {phase.days}
                      </span>
                    </div>

                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-rose-400" />
                      <span>{phase.hormones}</span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      {phase.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {phase.symptoms.map((s) => (
                        <span key={s} className="px-2 py-0.5 bg-slate-100 text-[10px] text-slate-600 rounded-md">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-rose-50/50 rounded-xl text-xs text-rose-700 leading-snug flex items-start space-x-2">
                    <Lightbulb className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span>{phase.tip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'nutrients':
        return (
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg border-l-4 border-wellness-teal-300 pl-4 italic">
              {art.introduction}
            </p>

            <div className="space-y-4">
              {art.nutrients.map((n) => (
                <div key={n.name} className="p-5 border border-wellness-teal-100 bg-white/60 hover:bg-white rounded-2xl transition duration-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2 md:w-2/3">
                    <div className="flex items-center space-x-2.5">
                      <h3 className="font-bold text-slate-800 text-lg">{n.name}</h3>
                      <span className="px-2 py-0.5 bg-wellness-teal-50 text-[10px] text-wellness-teal-600 border border-wellness-teal-100 rounded-md font-bold">
                        Target: {n.dailyIntake}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {n.whyNeeded}
                    </p>
                  </div>

                  <div className="md:w-1/3 flex flex-col items-start md:items-end space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Top Food Sources</span>
                    <div className="flex flex-wrap gap-1 md:justify-end">
                      {n.foodSources.map((food) => (
                        <span key={food} className="px-2.5 py-1 bg-white border border-slate-200 text-xs text-slate-600 rounded-lg flex items-center space-x-1">
                          <Apple className="w-3.5 h-3.5 text-wellness-teal-500" />
                          <span>{food}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'myths':
        return (
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg border-l-4 border-wellness-lavender-300 pl-4 italic">
              {art.introduction}
            </p>

            <div className="space-y-6">
              {art.myths.map((m, idx) => (
                <div key={idx} className="border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm">
                  {/* Myth Block */}
                  <div className="bg-rose-50/60 p-4 border-b border-slate-100 flex items-start space-x-3 text-rose-800">
                    <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">Myth:</span>
                      <p className="font-semibold text-sm md:text-base">{m.myth}</p>
                    </div>
                  </div>

                  {/* Reality Block */}
                  <div className="bg-white p-5 flex items-start space-x-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-wellness-teal-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-wellness-teal-600 uppercase tracking-widest block">The Medical Reality:</span>
                      <p className="text-xs md:text-sm leading-relaxed mt-1">{m.reality}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cramps-guide':
        return (
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg border-l-4 border-rose-300 pl-4 italic">
              {art.introduction}
            </p>

            {/* Comparison panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Typical */}
              <div className="p-5 border border-wellness-teal-100 bg-wellness-teal-50/30 rounded-2xl space-y-4">
                <h3 className="font-bold text-slate-800 text-base flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-wellness-teal-500" />
                  <span>{art.typicalCramps.title}</span>
                </h3>
                <ul className="space-y-2">
                  {art.typicalCramps.symptoms.map((s, idx) => (
                    <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start space-x-2">
                      <span className="text-wellness-teal-500 mt-0.5">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warning */}
              <div className="p-5 border border-rose-100 bg-rose-50/30 rounded-2xl space-y-4">
                <h3 className="font-bold text-slate-800 text-base flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
                  <span>{art.atypicalCramps.title}</span>
                </h3>
                <ul className="space-y-2">
                  {art.atypicalCramps.symptoms.map((s, idx) => (
                    <li key={idx} className="text-xs text-rose-700 leading-relaxed flex items-start space-x-2 font-medium">
                      <span className="text-rose-500 mt-0.5">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Medical Conditions list */}
            <div className="p-5 border border-slate-200/50 bg-white/40 rounded-2xl space-y-4">
              <h3 className="font-bold text-slate-800 text-base flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-slate-400" />
                <span>Associated Reproductive Disorders</span>
              </h3>
              <p className="text-xs text-slate-400">If you match warning signs, doctors typically screen for the following conditions:</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {art.conditions.map((c) => (
                  <div key={c.name} className="p-3.5 border border-slate-100 bg-white rounded-xl space-y-1 shadow-sm">
                    <span className="font-bold text-slate-800 text-xs">{c.name}</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'pregnancy-nutrition':
        return (
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg border-l-4 border-wellness-teal-300 pl-4 italic">
              {art.introduction}
            </p>

            {/* Energy steps */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-base flex items-center space-x-2">
                <Clock className="w-5 h-5 text-wellness-teal-500" />
                <span>Daily Calorie Recommendations</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {art.caloriesList.map((item, idx) => (
                  <div key={idx} className="p-4 border border-slate-100 bg-white rounded-2xl shadow-sm flex flex-col justify-between space-y-2">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.trimester}</span>
                      <h4 className="font-bold text-wellness-teal-600 text-sm md:text-base">{item.requirement}</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Safe / Avoid foods comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Safe */}
              <div className="p-5 border border-wellness-teal-100 bg-wellness-teal-50/20 rounded-2xl space-y-4">
                <h3 className="font-bold text-slate-800 text-sm md:text-base flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-wellness-teal-500" />
                  <span>Nourishing Choices (Safe to Eat)</span>
                </h3>
                <ul className="space-y-2.5">
                  {art.safeFoods.map((s, idx) => (
                    <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start space-x-2">
                      <span className="text-wellness-teal-500 mt-0.5">✔</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unsafe */}
              <div className="p-5 border border-rose-100 bg-rose-50/20 rounded-2xl space-y-4">
                <h3 className="font-bold text-slate-800 text-sm md:text-base flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <span>Foods to Limit or Avoid</span>
                </h3>
                <ul className="space-y-2.5">
                  {art.unsafeFoods.map((s, idx) => (
                    <li key={idx} className="text-xs text-rose-700 leading-relaxed flex items-start space-x-2 font-medium">
                      <span className="text-rose-500 mt-0.5">✘</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="prose max-w-3xl text-sm md:text-base text-slate-600 leading-relaxed space-y-4 whitespace-pre-line">
            {art.content}
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Accessible Education</span>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">Healthcare Info Hub</h1>
      </div>

      {/* Critical Medical Disclaimer Banner */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-3xl flex items-start space-x-3 text-amber-800 shadow-sm">
        <AlertOctagon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-bold text-xs md:text-sm">Important Health Advisory</h3>
          <p className="text-[11px] md:text-xs leading-relaxed text-amber-700">
            The articles and summaries provided here are compiled for educational and informational purposes only. This information does not replace diagnostic medical testing, clinical assessment, or treatment plans from licensed gynecologists or clinicians. Consult your doctor regarding specific concerns.
          </p>
        </div>
      </div>

      {/* Single Article Detailed View */}
      {activeArticle ? (
        <div className="p-6 md:p-8 rounded-3xl glass-panel border border-white/60 space-y-6 animate-fadeIn">
          <button
            onClick={() => setActiveArticle(null)}
            className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 hover:text-slate-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Articles</span>
          </button>

          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wide text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md">
                {activeArticle.category}
              </span>
              <span>•</span>
              <span className="flex items-center space-x-0.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{activeArticle.readTime}</span>
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-extrabold font-serif text-slate-800 leading-tight">
              {activeArticle.title}
            </h2>
            <p className="text-sm italic text-slate-500 leading-relaxed max-w-3xl">
              {activeArticle.summary}
            </p>
          </div>

          <div className="border-t border-slate-200/50 pt-6">
            {renderArticleContent(activeArticle)}
          </div>
        </div>
      ) : (
        /* Grid Articles List */
        <div className="space-y-6">
          {/* Controls: Search and Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-sm bg-white/70 text-slate-700"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Category Chips */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl border transition ${
                    selectedCategory === cat
                      ? 'bg-sky-500 border-sky-500 text-white shadow-sm'
                      : 'bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles list */}
          {filteredArticles.length === 0 ? (
            <div className="py-20 text-center text-slate-400 text-sm border border-dashed border-slate-200 rounded-3xl bg-white/30">
              No matching articles found. Try a different search query or filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((art) => {
                const Icon = art.icon;
                return (
                  <div
                    key={art.id}
                    onClick={() => setActiveArticle(art)}
                    className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md hover:-translate-y-0.5 transition duration-200 cursor-pointer flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="font-bold uppercase tracking-wide text-sky-600">
                          {art.category}
                        </span>
                        <span className="flex items-center space-x-0.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{art.readTime}</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-bold font-serif text-slate-700 group-hover:text-sky-600 transition">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {art.summary}
                      </p>
                    </div>

                    <div className="flex items-center text-xs font-bold text-sky-600 space-x-1 hover:translate-x-1 transition self-start pt-2">
                      <span>Read Full Article</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
