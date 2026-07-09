import React, { useState } from 'react';
import { useWellness } from '../context/WellnessContext';
import { 
  Plus, 
  Trash2, 
  Info, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Smile,
  Activity,
  Heart
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from 'recharts';

export default function CycleTracker() {
  const { 
    cycles, 
    addCycle, 
    deleteCycle, 
    symptoms, 
    logSymptom, 
    getCycleStats 
  } = useWellness();

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(new Date().toISOString().split('T')[0]);
  
  // Modal/Form States
  const [showLogCycleForm, setShowLogCycleForm] = useState(false);
  const [cycleStart, setCycleStart] = useState('');
  const [cycleEnd, setCycleEnd] = useState('');

  // Daily symptom form state (for selectedDateStr)
  const todaySymptom = symptoms[selectedDateStr] || { cramps: 'None', mood: 'Calm', flow: 'None' };
  const [dailyCramps, setDailyCramps] = useState(todaySymptom.cramps);
  const [dailyMood, setDailyMood] = useState(todaySymptom.mood);
  const [dailyFlow, setDailyFlow] = useState(todaySymptom.flow);

  // Sync state when selected date changes
  React.useEffect(() => {
    const existing = symptoms[selectedDateStr] || { cramps: 'None', mood: 'Calm', flow: 'None' };
    setDailyCramps(existing.cramps);
    setDailyMood(existing.mood);
    setDailyFlow(existing.flow);
  }, [selectedDateStr, symptoms]);

  const cycleStats = getCycleStats();

  // Helper: check if a date is within a logged cycle
  const getCycleStatusForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    
    // Check if within any logged period
    for (const c of cycles) {
      if (c.startDate && c.endDate) {
        if (dateStr >= c.startDate && dateStr <= c.endDate) {
          return 'period-logged';
        }
      } else if (c.startDate === dateStr) {
        return 'period-logged';
      }
    }

    // Check if within predicted period (next start date to + 5 days)
    if (cycleStats.nextStartDate) {
      const nextStart = new Date(cycleStats.nextStartDate);
      const nextEnd = new Date(nextStart.getTime() + 5 * 24 * 60 * 60 * 1000);
      const nextStartStr = nextStart.toISOString().split('T')[0];
      const nextEndStr = nextEnd.toISOString().split('T')[0];
      
      if (dateStr >= nextStartStr && dateStr <= nextEndStr) {
        return 'period-predicted';
      }
    }

    // Check fertile window
    if (cycleStats.fertileStart && cycleStats.fertileEnd) {
      if (dateStr >= cycleStats.fertileStart && dateStr <= cycleStats.fertileEnd) {
        // If ovulation day specifically
        if (dateStr === cycleStats.ovulationDate) {
          return 'ovulation';
        }
        return 'fertile';
      }
    }

    return null;
  };

  // Handle logging standard cycle
  const handleAddCycle = (e) => {
    e.preventDefault();
    if (!cycleStart) return;
    
    const newCycle = {
      id: 'cycle-' + Date.now(),
      startDate: cycleStart,
      endDate: cycleEnd || cycleStart, // default same day if no end date
    };

    addCycle(newCycle);
    setCycleStart('');
    setCycleEnd('');
    setShowLogCycleForm(false);
  };

  // Handle logging symptoms
  const handleSaveSymptoms = (e) => {
    e.preventDefault();
    logSymptom(selectedDateStr, {
      cramps: dailyCramps,
      mood: dailyMood,
      flow: dailyFlow
    });
  };

  // Calendar generation helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const prevMonthDays = new Date(year, month, 0).getDate();
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Prepare chart data (cycle length history over past 3-6 cycles)
  const getChartData = () => {
    if (cycles.length < 2) return [];
    
    const chartData = [];
    const sorted = [...cycles].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    
    for (let i = 1; i < sorted.length; i++) {
      const current = new Date(sorted[i].startDate);
      const prev = new Date(sorted[i - 1].startDate);
      const diffDays = Math.ceil(Math.abs(current - prev) / (1000 * 60 * 60 * 24));
      
      chartData.push({
        name: new Date(sorted[i - 1].startDate).toLocaleDateString(undefined, { month: 'short', year: '2-digit' }),
        'Cycle Length (Days)': diffDays,
        'Period Duration': sorted[i - 1].endDate 
          ? Math.ceil(Math.abs(new Date(sorted[i - 1].endDate) - new Date(sorted[i - 1].startDate)) / (1000 * 60 * 60 * 24)) + 1 
          : 5
      });
    }
    return chartData;
  };

  const chartData = getChartData();

  // Rendering monthly days grid
  const renderCalendarDays = () => {
    const cells = [];
    
    // Previous Month padding days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const prevDate = new Date(year, month - 1, prevMonthDays - i);
      const dateStr = prevDate.toISOString().split('T')[0];
      const status = getCycleStatusForDate(prevDate);
      cells.push(
        <button
          key={`prev-${i}`}
          onClick={() => setSelectedDateStr(dateStr)}
          className={`h-11 md:h-12 text-slate-300 hover:bg-slate-50 border border-slate-100/50 rounded-xl relative flex items-center justify-center text-xs md:text-sm font-medium ${
            selectedDateStr === dateStr ? 'ring-2 ring-wellness-pink-500/50' : ''
          }`}
        >
          <span className="opacity-60">{prevMonthDays - i}</span>
          {status && renderStatusDot(status)}
        </button>
      );
    }

    // Current Month days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      const dateStr = dateObj.toISOString().split('T')[0];
      const status = getCycleStatusForDate(dateObj);
      
      let statusClasses = 'bg-white hover:bg-slate-50 text-slate-700';
      if (status === 'period-logged') {
        statusClasses = 'bg-wellness-pink-100/80 text-wellness-pink-600 border border-wellness-pink-200';
      } else if (status === 'period-predicted') {
        statusClasses = 'border-2 border-dashed border-wellness-pink-300 text-wellness-pink-500 bg-wellness-pink-50/30';
      } else if (status === 'fertile') {
        statusClasses = 'bg-wellness-teal-50/70 text-wellness-teal-600 border border-wellness-teal-100';
      } else if (status === 'ovulation') {
        statusClasses = 'bg-wellness-teal-500 text-white font-bold shadow-sm';
      }

      cells.push(
        <button
          key={`curr-${d}`}
          onClick={() => setSelectedDateStr(dateStr)}
          className={`h-11 md:h-12 border border-slate-100/80 rounded-xl relative flex items-center justify-center text-xs md:text-sm font-medium transition duration-150 ${statusClasses} ${
            selectedDateStr === dateStr ? 'ring-2 ring-wellness-pink-500/80 shadow-md scale-105 z-10' : ''
          }`}
        >
          <span>{d}</span>
          {status && status !== 'ovulation' && renderStatusDot(status)}
        </button>
      );
    }

    // Next Month padding days
    const totalRendered = cells.length;
    const remaining = totalRendered % 7 === 0 ? 0 : 7 - (totalRendered % 7);
    for (let i = 1; i <= remaining; i++) {
      const nextDate = new Date(year, month + 1, i);
      const dateStr = nextDate.toISOString().split('T')[0];
      const status = getCycleStatusForDate(nextDate);
      cells.push(
        <button
          key={`next-${i}`}
          onClick={() => setSelectedDateStr(dateStr)}
          className={`h-11 md:h-12 text-slate-300 hover:bg-slate-50 border border-slate-100/50 rounded-xl relative flex items-center justify-center text-xs md:text-sm font-medium ${
            selectedDateStr === dateStr ? 'ring-2 ring-wellness-pink-500/50' : ''
          }`}
        >
          <span className="opacity-60">{i}</span>
          {status && renderStatusDot(status)}
        </button>
      );
    }

    return cells;
  };

  const renderStatusDot = (status) => {
    let dotColor = 'bg-slate-400';
    if (status === 'period-logged') dotColor = 'bg-wellness-pink-500';
    if (status === 'period-predicted') dotColor = 'bg-wellness-pink-400 animate-pulse';
    if (status === 'fertile') dotColor = 'bg-wellness-teal-400';
    if (status === 'ovulation') return null; // already fully colored circle

    return (
      <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${dotColor}`} />
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-wellness-pink-500">Reproductive Health</span>
          <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">Menstrual & Cycle Tracker</h1>
        </div>
        <button
          onClick={() => setShowLogCycleForm(!showLogCycleForm)}
          className="px-5 py-3 bg-gradient-to-r from-wellness-pink-500 to-wellness-pink-600 text-white font-semibold rounded-2xl shadow hover:shadow-lg transition duration-200 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Log Period Dates</span>
        </button>
      </div>

      {/* Log Period Modal Overlay (Conditional) */}
      {showLogCycleForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl glass-panel p-6 border border-white/60 shadow-xl relative animate-fadeIn">
            <h3 className="text-xl font-bold font-serif text-slate-800 mb-4">Log Period Dates</h3>
            <form onSubmit={handleAddCycle} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Start Date</label>
                <input
                  type="date"
                  required
                  value={cycleStart}
                  onChange={(e) => setCycleStart(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-pink-500/20 text-slate-700 bg-white/70"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">End Date (Optional)</label>
                <input
                  type="date"
                  value={cycleEnd}
                  onChange={(e) => setCycleEnd(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-pink-500/20 text-slate-700 bg-white/70"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLogCycleForm(false)}
                  className="w-1/2 py-3 border border-slate-200 rounded-xl font-semibold text-slate-600 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-wellness-pink-500 text-white rounded-xl font-semibold hover:bg-wellness-pink-600 transition"
                >
                  Save Period
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Grid: Calendar & Logging side-by-side with charts below */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Interactive Month Calendar */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-white/60 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
              <CalendarIcon className="w-5 h-5 text-wellness-pink-500" />
              <span>{monthNames[month]} {year}</span>
            </h2>
            <div className="flex space-x-1.5">
              <button
                onClick={handlePrevMonth}
                className="p-2 border border-slate-200/60 rounded-xl bg-white/40 hover:bg-white/70 text-slate-600 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 border border-slate-200/60 rounded-xl bg-white/40 hover:bg-white/70 text-slate-600 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Calendar Grid Header */}
          <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-slate-400 uppercase tracking-wider">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="py-1">{day}</div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1.5">
            {renderCalendarDays()}
          </div>

          {/* Color Legend */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 border-t border-slate-200/40 pt-4">
            <div className="flex items-center space-x-1.5">
              <div className="w-3.5 h-3.5 rounded bg-wellness-pink-100 border border-wellness-pink-200" />
              <span>Logged Period</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3.5 h-3.5 rounded border-2 border-dashed border-wellness-pink-300 bg-wellness-pink-50/20" />
              <span>Predicted Period</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3.5 h-3.5 rounded bg-wellness-teal-50 border border-wellness-teal-100" />
              <span>Fertile Window</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3.5 h-3.5 rounded-full bg-wellness-teal-500" />
              <span>Ovulation Day</span>
            </div>
          </div>
        </div>

        {/* Right Column: Day details and symptom logging */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div>
              <span className="text-xs text-slate-400 block">Selected Date</span>
              <h2 className="text-xl font-bold font-serif text-slate-800">
                {new Date(selectedDateStr).toLocaleDateString(undefined, { 
                  weekday: 'long', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </h2>
            </div>

            {/* Daily symptom log form */}
            <form onSubmit={handleSaveSymptoms} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase block">Cramps Intensity</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {['None', 'Mild', 'Moderate', 'Severe'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDailyCramps(lvl)}
                      className={`py-2 text-xs font-medium border rounded-xl transition ${
                        dailyCramps === lvl 
                          ? 'bg-wellness-pink-100/70 border-wellness-pink-400 text-wellness-pink-600 font-bold' 
                          : 'bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase block">Flow Level</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {['None', 'Light', 'Medium', 'Heavy'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDailyFlow(lvl)}
                      className={`py-2 text-xs font-medium border rounded-xl transition ${
                        dailyFlow === lvl 
                          ? 'bg-wellness-pink-100/70 border-wellness-pink-400 text-wellness-pink-600 font-bold' 
                          : 'bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="mood-select" className="text-xs font-bold text-slate-400 uppercase block">Predominant Mood</label>
                <select
                  id="mood-select"
                  value={dailyMood}
                  onChange={(e) => setDailyMood(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wellness-pink-500/20 text-slate-600 bg-white/70"
                >
                  {['Calm', 'Happy', 'Neutral', 'Sad', 'Tired', 'Anxious', 'Irritated', 'Sensitive'].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white border border-wellness-pink-200 text-wellness-pink-600 font-bold rounded-xl text-xs hover:bg-wellness-pink-50/50 hover:shadow-sm transition"
              >
                Save Daily Logs
              </button>
            </form>
          </div>

          {/* Quick cycle stats */}
          <div className="p-4 bg-wellness-pink-50/40 border border-wellness-pink-100 rounded-2xl space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-wellness-pink-600 flex items-center space-x-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>Predictions Overview</span>
            </h3>
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Avg Cycle Length:</span>
                <span className="font-semibold text-slate-700">{cycleStats.avgLength} days</span>
              </div>
              {cycleStats.nextStartDate && (
                <div className="flex justify-between">
                  <span>Next Est. Period:</span>
                  <span className="font-semibold text-slate-700">{cycleStats.nextStartDate}</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Grid: Historical trends and logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Trend Chart */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold font-serif text-slate-800">Cycle Length Trends</h2>
            <p className="text-xs text-slate-400">Length in days between period starts over past cycles.</p>
          </div>

          {chartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl bg-white/30">
              Please log at least 2 cycles to generate history trends.
            </div>
          ) : (
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCycle" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(229, 228, 231, 0.5)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis domain={['dataMin - 3', 'dataMax + 3']} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' 
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Cycle Length (Days)" 
                    stroke="#f43f5e" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorCycle)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Previous Period Logs */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4 flex flex-col">
          <div className="space-y-1">
            <h2 className="text-xl font-bold font-serif text-slate-800">Menstrual History</h2>
            <p className="text-xs text-slate-400">List of previously recorded menstrual logs.</p>
          </div>

          <div className="flex-1 overflow-y-auto max-h-64 no-scrollbar space-y-2.5">
            {cycles.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl py-8 bg-white/30">
                No logs recorded yet.
              </div>
            ) : (
              [...cycles].reverse().map((c) => {
                const start = new Date(c.startDate);
                const end = new Date(c.endDate);
                const diffTime = Math.abs(end - start);
                const duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

                return (
                  <div key={c.id} className="p-4 bg-white/50 border border-slate-200/50 hover:bg-white rounded-2xl flex items-center justify-between transition">
                    <div className="flex items-center space-x-3.5">
                      <div className="w-9 h-9 rounded-xl bg-wellness-pink-50 border border-wellness-pink-200 flex items-center justify-center text-wellness-pink-600">
                        <CalendarIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-700 text-sm">
                          {start.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                          {c.endDate && c.endDate !== c.startDate && ` - ${end.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`}
                        </div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wide">
                          Duration: {duration} {duration === 1 ? 'day' : 'days'}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteCycle(c.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 rounded-lg transition"
                      title="Delete log"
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
