import React, { useState, useEffect } from 'react';
import { useWellness } from '../context/WellnessContext';
import { 
  Sparkles, 
  BookOpen, 
  Wind, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  RotateCcw,
  Plus,
  Bookmark
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from 'recharts';

export default function MentalWellness() {
  const { moods, logMood, journal, saveJournal } = useWellness();

  const [selectedDate, setSelectedDate] = useState(new Date());
  const selectedDateStr = selectedDate.toISOString().split('T')[0];

  // Affirmations list
  const affirmations = [
    "I am worthy of peace, patience, and love.",
    "My feelings are valid, and it is okay to rest when I need to.",
    "I trust the wisdom of my body and honor its needs.",
    "I am growing, learning, and doing my best every single day.",
    "I inhale calm, and exhale overwhelm.",
    "My mind is clear, my heart is warm, and my spirit is strong.",
    "I deserve to occupy space and prioritize my own well-being.",
    "I choose kindness toward myself and others today."
  ];

  const [currentAffirmation, setCurrentAffirmation] = useState(affirmations[0]);

  // Breathing exercise state
  const [breathingState, setBreathingState] = useState('idle'); // idle, inhale, hold, exhale
  const [breathingTimer, setBreathingTimer] = useState(0);
  const [breathingCycle, setBreathingCycle] = useState(0);

  // Journal text state
  const [journalText, setJournalText] = useState(journal[selectedDateStr] || '');
  const [journalSavedStatus, setJournalSavedStatus] = useState(false);

  // Sync journal text when selected date changes
  useEffect(() => {
    setJournalText(journal[selectedDateStr] || '');
    setJournalSavedStatus(false);
  }, [selectedDateStr, journal]);

  // Randomize affirmation
  const handleNextAffirmation = () => {
    const remaining = affirmations.filter(a => a !== currentAffirmation);
    const random = remaining[Math.floor(Math.random() * remaining.length)];
    setCurrentAffirmation(random);
  };

  // Breathing loop control
  useEffect(() => {
    let interval = null;
    if (breathingState !== 'idle') {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (breathingState === 'inhale' && prev >= 4) {
            setBreathingState('hold');
            return 0;
          }
          if (breathingState === 'hold' && prev >= 7) {
            setBreathingState('exhale');
            return 0;
          }
          if (breathingState === 'exhale' && prev >= 8) {
            setBreathingState('inhale');
            setBreathingCycle((c) => c + 1);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setBreathingTimer(0);
    }
    return () => clearInterval(interval);
  }, [breathingState]);

  const startBreathing = () => {
    setBreathingState('inhale');
    setBreathingTimer(0);
    setBreathingCycle(1);
  };

  const stopBreathing = () => {
    setBreathingState('idle');
  };

  const handleJournalSubmit = (e) => {
    e.preventDefault();
    saveJournal(selectedDateStr, journalText);
    setJournalSavedStatus(true);
    setTimeout(() => setJournalSavedStatus(false), 2000);
  };

  // Mood data parsing for charts
  const getMoodChartData = () => {
    const data = [];
    const today = new Date();
    const moodValues = {
      'Joyful': 5,
      'Calm': 4,
      'Neutral': 3,
      'Sad': 2,
      'Tired': 2,
      'Irritated': 1
    };

    // Gather last 10 days of mood data
    for (let i = 9; i >= 0; i--) {
      const dObj = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      const dStr = dObj.toISOString().split('T')[0];
      const log = moods[dStr];

      if (log) {
        data.push({
          date: dObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          Score: moodValues[log.label] || 3,
          label: log.label,
          emoji: log.emoji
        });
      }
    }
    return data;
  };

  const moodChartData = getMoodChartData();

  const handleMoodSelect = (emoji, label) => {
    logMood(selectedDateStr, { emoji, label });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-wellness-lavender-500">Mind & Body Harmony</span>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">Mental Wellness Support</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Mood Log & Journal */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Mood Check-In Card */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-5">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold font-serif text-slate-800">How are you feeling?</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 24 * 60 * 60 * 1000))}
                  className="p-1.5 border border-slate-200/50 rounded-xl bg-white/40 hover:bg-white/80 transition text-slate-500"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  {new Date(selectedDateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
                <button
                  disabled={selectedDateStr === new Date().toISOString().split('T')[0]}
                  onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000))}
                  className="p-1.5 border border-slate-200/50 rounded-xl bg-white/40 hover:bg-white/80 transition text-slate-500 disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
              {[
                { emoji: '😊', label: 'Joyful', color: 'hover:bg-amber-50 hover:border-amber-200 text-amber-500' },
                { emoji: '😌', label: 'Calm', color: 'hover:bg-wellness-teal-50 hover:border-wellness-teal-200 text-wellness-teal-500' },
                { emoji: '😐', label: 'Neutral', color: 'hover:bg-slate-50 hover:border-slate-200 text-slate-400' },
                { emoji: '😢', label: 'Sad', color: 'hover:bg-blue-50 hover:border-blue-200 text-blue-500' },
                { emoji: '😴', label: 'Tired', color: 'hover:bg-indigo-50 hover:border-indigo-200 text-indigo-500' },
                { emoji: '😠', label: 'Irritated', color: 'hover:bg-rose-50 hover:border-rose-200 text-rose-500' }
              ].map((item) => {
                const isSelected = moods[selectedDateStr]?.label === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => handleMoodSelect(item.emoji, item.label)}
                    className={`flex flex-col items-center p-3 border rounded-2xl transition duration-200 ${item.color} ${
                      isSelected 
                        ? 'bg-wellness-lavender-50 border-wellness-lavender-400 shadow-sm font-bold scale-105' 
                        : 'bg-white/40 border-slate-200/60'
                    }`}
                  >
                    <span className="text-3xl mb-1.5">{item.emoji}</span>
                    <span className="text-xs text-slate-600 font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Journal Entry Card */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
            <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-wellness-lavender-500" />
              <span>Reflective Journal</span>
            </h2>
            <p className="text-xs text-slate-400">Pour your thoughts, challenges, or gratitude logs here. Saved only to this device.</p>

            <form onSubmit={handleJournalSubmit} className="space-y-4">
              <textarea
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder="Write down what is on your mind today..."
                className="w-full h-44 p-4 border border-slate-200/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-wellness-lavender-500/20 focus:border-wellness-lavender-500 bg-white/70 text-sm leading-relaxed text-slate-700"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Logs for {new Date(selectedDateStr).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-wellness-lavender-500 text-white font-semibold rounded-xl text-xs hover:bg-wellness-lavender-600 transition shadow-sm"
                >
                  {journalSavedStatus ? 'Journal Saved!' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Right Column: Quick Relief & Affirmations */}
        <div className="space-y-8">
          
          {/* Quick Relief Breathing Exercise */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-6 text-center flex flex-col items-center">
            <div className="w-full flex justify-between items-center text-left">
              <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
                <Wind className="w-5 h-5 text-wellness-teal-500" />
                <span>Quick Relief</span>
              </h2>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full uppercase">4-7-8 Method</span>
            </div>

            {/* Breathing Circle Container */}
            <div className="relative w-48 h-48 flex items-center justify-center py-4">
              {/* Expanding visual circle */}
              <div 
                className={`absolute w-36 h-36 rounded-full flex items-center justify-center transition-all duration-[1000ms] ${
                  breathingState === 'inhale' ? 'scale-[1.25] bg-wellness-pink-200/60' :
                  breathingState === 'hold' ? 'scale-[1.25] bg-wellness-teal-200/60' :
                  breathingState === 'exhale' ? 'scale-[0.85] bg-wellness-lavender-200/60' :
                  'scale-100 bg-slate-100 border border-slate-200'
                }`}
              />
              
              {/* Text indicator inside */}
              <div className="z-10 space-y-1">
                <div className="font-bold text-slate-700 text-base md:text-lg uppercase tracking-wide">
                  {breathingState === 'idle' && 'Breathe'}
                  {breathingState === 'inhale' && 'Inhale'}
                  {breathingState === 'hold' && 'Hold'}
                  {breathingState === 'exhale' && 'Exhale'}
                </div>
                <div className="text-xs text-slate-400">
                  {breathingState !== 'idle' ? `${breathingTimer}s` : 'Start below'}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-3 w-full">
              <div className="flex justify-center space-x-2.5">
                {breathingState === 'idle' ? (
                  <button
                    onClick={startBreathing}
                    className="px-5 py-2.5 bg-wellness-teal-500 hover:bg-wellness-teal-600 text-white rounded-xl font-semibold text-xs transition duration-200 flex items-center space-x-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Begin Breathing</span>
                  </button>
                ) : (
                  <button
                    onClick={stopBreathing}
                    className="px-5 py-2.5 bg-slate-600 hover:bg-slate-700 text-white rounded-xl font-semibold text-xs transition duration-200 flex items-center space-x-1.5"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Exercise</span>
                  </button>
                )}
              </div>
              {breathingState !== 'idle' && (
                <div className="text-[10px] text-slate-400">
                  Completed cycles: <span className="font-semibold text-slate-600">{breathingCycle}</span>
                </div>
              )}
            </div>
          </div>

          {/* Guided Affirmations Card */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-wellness-pink-100/30 rounded-full blur-2xl -z-10" />
            
            <h2 className="text-lg font-bold font-serif text-slate-800 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-wellness-lavender-500" />
              <span>Affirmation of the Day</span>
            </h2>

            <div className="py-4">
              <p className="font-serif italic text-slate-600 text-lg leading-relaxed text-center px-2">
                "{currentAffirmation}"
              </p>
            </div>

            <button
              onClick={handleNextAffirmation}
              className="w-full py-2.5 bg-white border border-slate-200 hover:bg-slate-50 font-semibold text-slate-500 rounded-xl text-[11px] uppercase tracking-wider transition"
            >
              Show Another Affirmation
            </button>
          </div>

        </div>

      </div>

      {/* Mood History Chart */}
      <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold font-serif text-slate-800">Mood Trends Over Time</h2>
          <p className="text-xs text-slate-400">Visual mapping of daily emotional check-ins (10-day history).</p>
        </div>

        {moodChartData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl bg-white/30">
            Please log moods over a few days to view history trends.
          </div>
        ) : (
          <div className="h-64 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moodChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(229, 228, 231, 0.5)" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis 
                  domain={[1, 5]} 
                  ticks={[1, 2, 3, 4, 5]} 
                  tickFormatter={(val) => {
                    const labels = { 1: '😢', 2: '😴', 3: '😐', 4: '😌', 5: '😊' };
                    return labels[val] || '';
                  }}
                  tick={{ fontSize: 14 }} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' 
                  }} 
                  formatter={(val, name, props) => [`Feeling ${props.payload.label}`, 'Status']}
                />
                <Line 
                  type="monotone" 
                  dataKey="Score" 
                  stroke="#a855f7" 
                  strokeWidth={3}
                  activeDot={{ r: 8 }} 
                  dot={{ stroke: '#a855f7', strokeWidth: 2, r: 4, fill: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
