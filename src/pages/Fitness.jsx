import React, { useState } from 'react';
import { useWellness } from '../context/WellnessContext';
import { 
  Activity, 
  Plus, 
  Trash2, 
  Calendar, 
  Clock, 
  Sparkles, 
  BookOpen, 
  Award,
  ChevronRight
} from 'lucide-react';

export default function Fitness() {
  const { fitnessLogs, addFitnessLog, deleteFitnessLog } = useWellness();

  // Form States
  const [exercise, setExercise] = useState('');
  const [category, setCategory] = useState('Yoga');
  const [duration, setDuration] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const [filterCategory, setFilterCategory] = useState('All');

  const categories = [
    { 
      name: 'Yoga', 
      desc: 'Focus on flexibility, mindfulness, and breathing. Ideal for stress relief, pelvic stretching, and muscle tone.', 
      tips: 'Recommended: 20-40 mins, 3x per week. Focus on slow, controlled stretches.',
      color: 'bg-wellness-pink-50 border-wellness-pink-100 text-wellness-pink-600'
    },
    { 
      name: 'Strength', 
      desc: 'Moderate resistance and weight bearing. Promotes bone density, supports joints, and maintains metabolic health.', 
      tips: 'Recommended: 15-30 mins. Focus on form. Ensure core stability and appropriate rest.',
      color: 'bg-wellness-lavender-50 border-wellness-lavender-100 text-wellness-lavender-600'
    },
    { 
      name: 'Cardio', 
      desc: 'Heart-rate elevating routines like brisk walking, cycling, or swimming. Boosts mood, blood pressure health, and stamina.', 
      tips: 'Recommended: 30-45 mins. Keep pace at a conversational rate (Talk Test). Stay hydrated.',
      color: 'bg-sky-50 border-sky-100 text-sky-600'
    },
    { 
      name: 'Postpartum-Safe', 
      desc: 'Low-impact movements tailored for postpartum recovery, focusing on core rehab, pelvic floor strength (Kegels), and spine alignment.', 
      tips: 'Important: Consult your doctor before beginning. Avoid crunches, heavy lifting, or high-impact jumping.',
      color: 'bg-wellness-teal-50 border-wellness-teal-100 text-wellness-teal-600'
    }
  ];

  const handleLogSubmit = (e) => {
    e.preventDefault();
    if (!exercise || !duration) return;

    const newLog = {
      id: 'fit-' + Date.now(),
      exercise,
      category,
      duration: Number(duration),
      date,
      notes
    };

    addFitnessLog(newLog);
    
    // Reset Form
    setExercise('');
    setDuration('');
    setNotes('');
  };

  // Filter logs
  const filteredLogs = fitnessLogs.filter(log => 
    filterCategory === 'All' || log.category === filterCategory
  );

  // Statistics calculations
  const calculateStats = () => {
    const totalMins = fitnessLogs.reduce((sum, item) => sum + Number(item.duration), 0);
    const totalSessions = fitnessLogs.length;

    // Sessions in the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentSessions = fitnessLogs.filter(log => new Date(log.date) >= sevenDaysAgo).length;

    return { totalMins, totalSessions, recentSessions };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-wellness-teal-500">Active Living</span>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">Fitness for Women</h1>
      </div>

      {/* Overview Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="p-5 rounded-2xl glass-panel border border-white/60 flex items-center space-x-4">
          <div className="p-3 bg-wellness-teal-50 rounded-xl text-wellness-teal-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Time Active</div>
            <div className="text-2xl font-bold font-serif text-slate-700">{stats.totalMins} <span className="text-xs font-normal text-slate-400">mins</span></div>
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-white/60 flex items-center space-x-4">
          <div className="p-3 bg-wellness-pink-50 rounded-xl text-wellness-pink-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Sessions Logged</div>
            <div className="text-2xl font-bold font-serif text-slate-700">{stats.totalSessions} <span className="text-xs font-normal text-slate-400">workouts</span></div>
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-white/60 flex items-center space-x-4">
          <div className="p-3 bg-wellness-lavender-50 rounded-xl text-wellness-lavender-600">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active past 7 days</div>
            <div className="text-2xl font-bold font-serif text-slate-700">{stats.recentSessions} <span className="text-xs font-normal text-slate-400">sessions</span></div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Workouts categories & Logger Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Logger Form */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
            <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
              <Plus className="w-5 h-5 text-wellness-teal-500" />
              <span>Log A Workout Session</span>
            </h2>
            <p className="text-xs text-slate-400">Record your physical achievements to track consistency.</p>

            <form onSubmit={handleLogSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label htmlFor="exercise-input" className="text-xs font-bold text-slate-400 uppercase">Workout Name</label>
                <input
                  id="exercise-input"
                  type="text"
                  required
                  placeholder="e.g. Hatha Yoga Stretch"
                  value={exercise}
                  onChange={(e) => setExercise(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-teal-500/20 text-slate-700 bg-white/70 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="category-select" className="text-xs font-bold text-slate-400 uppercase">Category</label>
                <select
                  id="category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-teal-500/20 text-slate-600 bg-white/70 text-sm"
                >
                  <option value="Yoga">Yoga</option>
                  <option value="Strength">Strength</option>
                  <option value="Cardio">Cardio</option>
                  <option value="Postpartum-Safe">Postpartum-Safe</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="duration-input" className="text-xs font-bold text-slate-400 uppercase">Duration (Minutes)</label>
                <input
                  id="duration-input"
                  type="number"
                  required
                  min="1"
                  placeholder="e.g. 30"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-teal-500/20 text-slate-700 bg-white/70 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="date-input" className="text-xs font-bold text-slate-400 uppercase">Date</label>
                <input
                  id="date-input"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-teal-500/20 text-slate-700 bg-white/70 text-sm"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label htmlFor="notes-input" className="text-xs font-bold text-slate-400 uppercase">Notes / How did it feel? (Optional)</label>
                <input
                  id="notes-input"
                  type="text"
                  placeholder="e.g. Felt highly energetic, focused on deep stretches"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-teal-500/20 text-slate-700 bg-white/70 text-sm"
                />
              </div>

              <button
                type="submit"
                className="md:col-span-2 py-3 bg-wellness-teal-500 hover:bg-wellness-teal-600 text-white rounded-xl font-semibold text-xs hover:shadow-md transition"
              >
                Log Workout
              </button>

            </form>
          </div>

          {/* Curated Guides Panel */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
            <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-wellness-teal-500" />
              <span>Curated Exercise Guides</span>
            </h2>
            <p className="text-xs text-slate-400">Discover guidelines and tips appropriate for women's physiology.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map((cat) => (
                <div key={cat.name} className="p-4 border border-slate-200/50 bg-white/40 rounded-2xl space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border inline-block ${cat.color}`}>
                      {cat.name}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-xl text-[10px] text-slate-400 leading-snug">
                    <span className="font-bold text-slate-500 uppercase block mb-0.5">Focus:</span>
                    {cat.tips}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: History list */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4 flex flex-col">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
                <Activity className="w-5 h-5 text-wellness-teal-500" />
                <span>Workout Logs</span>
              </h2>
              <p className="text-xs text-slate-400">Previous logged exercises.</p>
            </div>

            {/* Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="text-xs font-semibold px-2 py-1.5 border border-slate-200 rounded-lg text-slate-500 bg-white/60 focus:outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Yoga">Yoga</option>
              <option value="Strength">Strength</option>
              <option value="Cardio">Cardio</option>
              <option value="Postpartum-Safe">Postpartum-Safe</option>
            </select>
          </div>

          {/* List of workout logs */}
          <div className="flex-1 overflow-y-auto max-h-[500px] no-scrollbar space-y-3 py-1">
            {filteredLogs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl py-8 bg-white/30">
                No logs matching filter category.
              </div>
            ) : (
              filteredLogs.map((log) => {
                const colors = {
                  'Yoga': 'bg-wellness-pink-50 text-wellness-pink-600 border-wellness-pink-200',
                  'Strength': 'bg-wellness-lavender-50 text-wellness-lavender-600 border-wellness-lavender-200',
                  'Cardio': 'bg-sky-50 text-sky-600 border-sky-200',
                  'Postpartum-Safe': 'bg-wellness-teal-50 text-wellness-teal-600 border-wellness-teal-200'
                };
                return (
                  <div key={log.id} className="p-4 bg-white/50 border border-slate-200/50 hover:bg-white rounded-2xl flex items-start justify-between transition">
                    <div className="flex items-start space-x-3.5">
                      <div className={`p-2 rounded-xl border ${colors[log.category] || 'bg-slate-50'}`}>
                        <Activity className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-bold text-slate-700 text-sm">{log.exercise}</div>
                        <div className="flex flex-wrap items-center gap-x-2 text-[10px] text-slate-400">
                          <span className="font-bold uppercase tracking-wider text-slate-500">{log.category}</span>
                          <span>•</span>
                          <span className="flex items-center space-x-0.5">
                            <Clock className="w-3 h-3 text-slate-300" />
                            <span>{log.duration} mins</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center space-x-0.5">
                            <Calendar className="w-3 h-3 text-slate-300" />
                            <span>{new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                          </span>
                        </div>
                        {log.notes && (
                          <p className="text-xs italic text-slate-500 leading-snug bg-slate-50 p-2 rounded-lg border border-slate-100/50 mt-1.5">
                            "{log.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteFitnessLog(log.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition"
                      title="Delete activity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
