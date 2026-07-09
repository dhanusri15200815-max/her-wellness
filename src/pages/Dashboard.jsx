import React, { useState } from 'react';
import { useWellness } from '../context/WellnessContext';
import OnboardingModal from '../components/OnboardingModal';
import { 
  Calendar, 
  Sparkles, 
  Heart, 
  Activity, 
  FileText, 
  ChevronRight, 
  ArrowRight, 
  Smile, 
  CheckCircle,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, getCycleStats, logMood, moods, fitnessLogs, cycles } = useWellness();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const cycleStats = getCycleStats();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayMood = moods[todayStr];

  // Landing Page Render (if not onboarded)
  if (!user.onboarded) {
    return (
      <div className="space-y-20 py-8">
        {/* Onboarding Modal Overlay */}
        {showOnboarding && <OnboardingModal />}

        {/* Hero Section */}
        <section className="relative text-center max-w-4xl mx-auto space-y-8 px-4 py-12 md:py-20 rounded-3xl overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-wellness-pink-200/40 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-wellness-lavender-200/40 rounded-full blur-3xl -z-10" />
          <div className="absolute top-1/3 right-10 w-48 h-48 bg-wellness-teal-200/30 rounded-full blur-3xl -z-10" />

          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-wellness-pink-600 bg-wellness-pink-100 rounded-full uppercase">
            Introducing HerWellness
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold font-serif tracking-tight text-slate-800 leading-tight">
            Your wellness, <br />
            <span className="bg-gradient-to-r from-wellness-pink-500 via-wellness-lavender-500 to-wellness-teal-500 bg-clip-text text-transparent">
              your way.
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
            A compassionate, privacy-focused space built to support your reproductive cycle, mental clarity, fitness logs, and maternal milestones. 
          </p>

          <div className="pt-4">
            <button
              onClick={() => setShowOnboarding(true)}
              className="px-8 py-4 bg-gradient-to-r from-wellness-pink-500 to-wellness-pink-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-105 active:scale-100 transition duration-300 flex items-center space-x-2.5 mx-auto"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold font-serif text-slate-800">Designed For Every Stage</h2>
            <p className="text-slate-500 max-w-md mx-auto text-sm">
              Discover intuitive tools crafted to simplify health tracking and self-care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1: Cycle Tracker */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-wellness-pink-50 border border-wellness-pink-100 flex items-center justify-center text-wellness-pink-500">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">Reproductive Health</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Log your cycle dates, track daily physical symptoms, flow levels, and predict your fertile and ovulation windows.
                </p>
              </div>
              <button 
                onClick={() => setShowOnboarding(true)}
                className="flex items-center text-wellness-pink-600 font-semibold text-sm hover:translate-x-1 transition self-start"
              >
                <span>Explore tracker</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 2: Mental Wellness */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-wellness-lavender-50 border border-wellness-lavender-100 flex items-center justify-center text-wellness-lavender-500">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">Mindfulness & Journal</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Log daily moods, track trends over time, practice breathing exercises, read affirmations, and write reflective journal entries.
                </p>
              </div>
              <button 
                onClick={() => setShowOnboarding(true)}
                className="flex items-center text-wellness-lavender-600 font-semibold text-sm hover:translate-x-1 transition self-start"
              >
                <span>Explore wellness</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 3: Maternal Care */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">Maternal Milestones</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Calculate baby's growth week-by-week, monitor prenatal checkup milestones, and browse personalized health tips.
                </p>
              </div>
              <button 
                onClick={() => setShowOnboarding(true)}
                className="flex items-center text-rose-600 font-semibold text-sm hover:translate-x-1 transition self-start"
              >
                <span>Explore pregnancy</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 4: Fitness */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-wellness-teal-50 border border-wellness-teal-100 flex items-center justify-center text-wellness-teal-500">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">Active Logging</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Plan routines including cardio, strength, yoga, and postpartum-friendly exercises, then log minutes directly to tracking logs.
                </p>
              </div>
              <button 
                onClick={() => setShowOnboarding(true)}
                className="flex items-center text-wellness-teal-600 font-semibold text-sm hover:translate-x-1 transition self-start"
              >
                <span>Explore fitness</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature 5: Info Hub */}
            <div className="p-6 rounded-3xl glass-panel border border-white/60 hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-500">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">Healthcare Info Hub</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Browse curated, verified FAQ articles covering cycle health, nutrition guides, and debasing common wellness myths.
                </p>
              </div>
              <button 
                onClick={() => setShowOnboarding(true)}
                className="flex items-center text-sky-600 font-semibold text-sm hover:translate-x-1 transition self-start"
              >
                <span>Explore articles</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* CTA Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-tr from-wellness-pink-500 to-wellness-lavender-600 text-white flex flex-col justify-between space-y-6 shadow-lg">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-serif">Join Today</h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Start tracking without accounts. All data is saved on your local device, keeping it strictly private to you.
                </p>
              </div>
              <button
                onClick={() => setShowOnboarding(true)}
                className="w-full py-3 bg-white text-wellness-pink-600 font-bold rounded-2xl shadow hover:bg-slate-50 transition"
              >
                Get Started
              </button>
            </div>

          </div>
        </section>
      </div>
    );
  }

  // Dashboard Page Render (if onboarded)
  // Calculate Pregnancy Week if due date is provided
  const calculatePregnancyWeek = () => {
    if (!user.pregnancyDueDate) return null;
    const due = new Date(user.pregnancyDueDate);
    const today = new Date();
    
    // Gestation is 280 days total (40 weeks) from LMP.
    // Weeks pregnant = 40 - (Due Date - Today in Weeks)
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 280 || diffDays < 0) return null; // out of range
    
    const weeksRemaining = diffDays / 7;
    const currentWeek = Math.floor(40 - weeksRemaining);
    return Math.max(1, Math.min(40, currentWeek));
  };

  const currentPregnancyWeek = calculatePregnancyWeek();

  // Baby size approximations
  const getBabySizeInfo = (week) => {
    if (!week) return null;
    const sizes = [
      { size: 'seed', desc: 'Poppy Seed' },
      { size: 'seed', desc: 'Poppy Seed' }, // W2
      { size: 'seed', desc: 'Poppy Seed' }, // W3
      { size: 'seed', desc: 'Poppy Seed' }, // W4
      { size: 'seed', desc: 'Apple Seed' }, // W5
      { size: 'pea', desc: 'Sweet Pea' }, // W6
      { size: 'blueberry', desc: 'Blueberry' }, // W7
      { size: 'raspberry', desc: 'Raspberry' }, // W8
      { size: 'olive', desc: 'Green Olive' }, // W9
      { size: 'prune', desc: 'Prune' }, // W10
      { size: 'lime', desc: 'Lime' }, // W11
      { size: 'plum', desc: 'Plum' }, // W12
      { size: 'lemon', desc: 'Lemon' }, // W13
      { size: 'peach', desc: 'Peach' }, // W14
      { size: 'apple', desc: 'Apple' }, // W15
      { size: 'avocado', desc: 'Avocado' }, // W16
      { size: 'pomegranate', desc: 'Pomegranate' }, // W17
      { size: 'artichoke', desc: 'Artichoke' }, // W18
      { size: 'mango', desc: 'Mango' }, // W19
      { size: 'banana', desc: 'Banana' }, // W20
      { size: 'carrot', desc: 'Carrot' }, // W21
      { size: 'spaghetti-squash', desc: 'Spaghetti Squash' }, // W22
      { size: 'grapefruit', desc: 'Grapefruit' }, // W23
      { size: 'cantaloupe', desc: 'Cantaloupe' }, // W24
      { size: 'cauliflower', desc: 'Cauliflower' }, // W25
      { size: 'lettuce', desc: 'Head of Lettuce' }, // W26
      { size: 'rutabaga', desc: 'Rutabaga' }, // W27
      { size: 'eggplant', desc: 'Eggplant' }, // W28
      { size: 'butternut', desc: 'Butternut Squash' }, // W29
      { size: 'cabbage', desc: 'Cabbage' }, // W30
      { size: 'coconut', desc: 'Coconut' }, // W31
      { size: 'jicama', desc: 'Jicama' }, // W32
      { size: 'pineapple', desc: 'Pineapple' }, // W33
      { size: 'cantaloupe', desc: 'Cantaloupe' }, // W34
      { size: 'honeydew', desc: 'Honeydew Melon' }, // W35
      { size: 'papaya', desc: 'Papaya' }, // W36
      { size: 'swiss-chard', desc: 'Swiss Chard' }, // W37
      { size: 'leek', desc: 'Leek' }, // W38
      { size: 'watermelon', desc: 'Watermelon' }, // W39
      { size: 'pumpkin', desc: 'Pumpkin' }, // W40
    ];
    return sizes[week - 1] || { size: 'unknown', desc: 'Small Miracle' };
  };

  const babySize = getBabySizeInfo(currentPregnancyWeek);

  const quickMoodCheck = (emoji, label) => {
    logMood(todayStr, { emoji, label });
  };

  // Workout metrics
  const getTodayFitnessMins = () => {
    const todayLogs = fitnessLogs.filter(log => log.date === todayStr);
    return todayLogs.reduce((acc, curr) => acc + Number(curr.duration), 0);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">
            Hello, {user.name}
          </h1>
          <p className="text-slate-400 text-sm">
            Here's an overview of your wellness priorities today.
          </p>
        </div>
        <div className="px-4 py-2 bg-white/60 border border-slate-200/40 rounded-full text-xs font-semibold text-slate-500 shadow-sm flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-wellness-teal-500 animate-pulse" />
          <span>Local Device Storage Active</span>
        </div>
      </div>

      {/* Grid of interest widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Widget 1: Cycle Prediction (if interested) */}
        {user.interests.includes('cycle') && (
          <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-wellness-pink-600">Cycle Status</span>
                <Calendar className="w-5 h-5 text-wellness-pink-500" />
              </div>
              
              {cycles.length === 0 ? (
                <div className="space-y-2 py-2">
                  <h3 className="text-lg font-bold text-slate-700">No Cycles Logged</h3>
                  <p className="text-xs text-slate-400">Log your cycle to view dates and fertility windows.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-slate-400">Next Estimated Period</span>
                    <h3 className="text-2xl font-extrabold text-slate-700 font-serif">
                      {new Date(cycleStats.nextStartDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-200/30 pt-3">
                    <div>
                      <span className="text-slate-400 block">Fertile Window</span>
                      <span className="font-semibold text-slate-600">
                        {new Date(cycleStats.fertileStart).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(cycleStats.fertileEnd).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Ovulation Day</span>
                      <span className="font-semibold text-slate-600">
                        {new Date(cycleStats.ovulationDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <Link 
              to="/cycle" 
              className="w-full py-2.5 bg-wellness-pink-50 border border-wellness-pink-100 hover:bg-wellness-pink-100/60 font-semibold text-wellness-pink-600 rounded-xl text-center text-xs transition duration-200 block"
            >
              Open Cycle Tracker
            </Link>
          </div>
        )}

        {/* Widget 2: Daily Mood Check-in (if interested) */}
        {user.interests.includes('mental') && (
          <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-wellness-lavender-600">Daily Mood Check-in</span>
                <Sparkles className="w-5 h-5 text-wellness-lavender-500" />
              </div>

              {todayMood ? (
                <div className="space-y-2 py-2 text-center">
                  <div className="text-4xl">{todayMood.emoji}</div>
                  <div className="text-sm font-semibold text-slate-600">You logged feeling {todayMood.label} today</div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400">How are you feeling today?</p>
                  <div className="grid grid-cols-6 gap-2">
                    {[
                      { emoji: '😊', label: 'Joyful' },
                      { emoji: '😌', label: 'Calm' },
                      { emoji: '😐', label: 'Neutral' },
                      { emoji: '😢', label: 'Sad' },
                      { emoji: '😴', label: 'Tired' },
                      { emoji: '😠', label: 'Irritated' }
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => quickMoodCheck(item.emoji, item.label)}
                        className="py-2 bg-white/40 border border-slate-200/50 hover:bg-wellness-lavender-50 hover:border-wellness-lavender-200 text-lg rounded-xl transition duration-150"
                        title={item.label}
                      >
                        {item.emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link 
              to="/mental" 
              className="w-full py-2.5 bg-wellness-lavender-50 border border-wellness-lavender-100 hover:bg-wellness-lavender-100/60 font-semibold text-wellness-lavender-600 rounded-xl text-center text-xs transition duration-200 block"
            >
              Open Mental Wellness
            </Link>
          </div>
        )}

        {/* Widget 3: Maternal Tracker (if interested & pregnancy details loaded) */}
        {user.interests.includes('maternal') && (
          <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Pregnancy Progress</span>
                <Heart className="w-5 h-5 text-rose-500" />
              </div>

              {currentPregnancyWeek ? (
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-slate-400">Current Progress</span>
                    <h3 className="text-2xl font-extrabold text-slate-700 font-serif">
                      Week {currentPregnancyWeek}
                    </h3>
                  </div>
                  
                  {babySize && (
                    <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-2xl flex items-center space-x-3">
                      <div className="text-2xl">🧸</div>
                      <div>
                        <div className="text-xs text-slate-400">Baby Size Comparison</div>
                        <div className="text-sm font-semibold text-rose-600">{babySize.desc}</div>
                      </div>
                    </div>
                  )}

                  {/* Progress bar */}
                  <div className="w-full bg-slate-200/50 h-2 rounded-full overflow-hidden">
                    <div className="bg-rose-400 h-full rounded-full" style={{ width: `${(currentPregnancyWeek / 40) * 100}%` }} />
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-2">
                  <h3 className="text-sm font-bold text-slate-700">Track Pregnancy</h3>
                  <p className="text-xs text-slate-400">Input due date in Maternal Care tab to start week progress logs.</p>
                </div>
              )}
            </div>
            <Link 
              to="/maternal" 
              className="w-full py-2.5 bg-rose-50 border border-rose-100 hover:bg-rose-100/60 font-semibold text-rose-600 rounded-xl text-center text-xs transition duration-200 block"
            >
              Open Maternal Care
            </Link>
          </div>
        )}

        {/* Widget 4: Fitness Minutes Tracker (if interested) */}
        {user.interests.includes('fitness') && (
          <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-wellness-teal-600">Fitness Today</span>
                <Activity className="w-5 h-5 text-wellness-teal-500" />
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-xs text-slate-400">Activity Logged Today</span>
                  <h3 className="text-3xl font-extrabold text-slate-700 font-serif">
                    {getTodayFitnessMins()} <span className="text-sm font-normal text-slate-400">mins</span>
                  </h3>
                </div>

                <div className="text-xs text-slate-400 flex items-center space-x-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-wellness-teal-500" />
                  <span>
                    {fitnessLogs.length > 0 
                      ? `${fitnessLogs.length} total logged sessions` 
                      : 'No exercises logged yet'
                    }
                  </span>
                </div>
              </div>
            </div>
            <Link 
              to="/fitness" 
              className="w-full py-2.5 bg-wellness-teal-50 border border-wellness-teal-100 hover:bg-wellness-teal-100/60 font-semibold text-wellness-teal-600 rounded-xl text-center text-xs transition duration-200 block"
            >
              Log A Workout
            </Link>
          </div>
        )}

        {/* Info card (always visible) */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Daily Health Byte</span>
              <FileText className="w-5 h-5 text-sky-500" />
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-slate-700 text-sm">Myth: "Cramps are always normal."</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Mild discomfort is common, but severe debilitating pain is not normal and could indicate underlying conditions like endometriosis. Always seek advice from gynecological specialists if cramps disrupt daily life.
              </p>
            </div>
          </div>
          <Link 
            to="/info" 
            className="w-full py-2.5 bg-sky-50 border border-sky-100 hover:bg-sky-100/60 font-semibold text-sky-600 rounded-xl text-center text-xs transition duration-200 block"
          >
            Browse Health Hub
          </Link>
        </div>

        {/* Quick Links Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-tr from-slate-700 to-slate-800 text-white flex flex-col justify-between space-y-6 shadow-md">
          <div>
            <h3 className="text-lg font-bold font-serif mb-2">HerWellness Settings</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Reset cached data or change tracking options at any time. Your settings remain secure in local device cookies.
            </p>
          </div>
          <div className="flex space-x-2 text-xs">
            <button 
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all tracked logs? This will delete all cycle logs, moods, and fitness files permanently.")) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
              className="flex-1 py-2 border border-slate-500 hover:bg-slate-700/50 rounded-xl font-medium transition"
            >
              Reset Logs
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
