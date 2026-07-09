import React, { useState } from 'react';
import { useWellness } from '../context/WellnessContext';
import { 
  Heart, 
  Calendar, 
  CheckSquare, 
  Square, 
  Info, 
  ChevronRight, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';

export default function MaternalCare() {
  const { user, maternalChecklist, toggleMaternalChecklist, completeOnboarding } = useWellness();
  const [dueDateInput, setDueDateInput] = useState(user.pregnancyDueDate || '');
  const [editingDueDate, setEditingDueDate] = useState(!user.pregnancyDueDate);

  const handleSaveDueDate = (e) => {
    e.preventDefault();
    if (!dueDateInput) return;
    
    // We update the context user details (interests remain unchanged, just update due date)
    completeOnboarding(user.name, user.interests, dueDateInput, false);
    setEditingDueDate(false);
  };

  const calculatePregnancyWeek = () => {
    if (!user.pregnancyDueDate) return null;
    const due = new Date(user.pregnancyDueDate);
    const today = new Date();
    
    // LMP is roughly due date - 280 days
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 280 || diffDays < -14) return null; // allow up to 2 weeks overdue
    
    const weeksRemaining = diffDays / 7;
    const currentWeek = Math.floor(40 - weeksRemaining);
    return Math.max(1, Math.min(42, currentWeek));
  };

  const week = calculatePregnancyWeek();

  // Helper values for trimester
  const getTrimesterInfo = (currentWeek) => {
    if (!currentWeek) return null;
    if (currentWeek <= 12) {
      return {
        trimester: 1,
        title: 'First Trimester',
        range: 'Weeks 1 - 12',
        tips: [
          'Take your prenatal vitamins daily (especially folic acid).',
          'Stay hydrated; sip water or ginger tea if feeling nauseous.',
          'Honor your body and sleep when you are feeling fatigued.',
          'Schedule your first prenatal checkup appointment.'
        ]
      };
    } else if (currentWeek <= 26) {
      return {
        trimester: 2,
        title: 'Second Trimester',
        range: 'Weeks 13 - 26',
        tips: [
          'Focus on balanced nutrition with iron-rich foods.',
          'Start sleeping on your side with supportive pregnancy pillows.',
          'Begin light prenatal yoga or walking exercises.',
          'Schedule the mid-pregnancy anatomy scan.'
        ]
      };
    } else {
      return {
        trimester: 3,
        title: 'Third Trimester',
        range: 'Weeks 27 - 42',
        tips: [
          'Pack your hospital bag with comfortable clothing and baby items.',
          'Draft your birth plan and review it with your doctor/midwife.',
          'Track fetal movements regularly (kick counts).',
          'Practice breathing techniques for labor and childbirth.'
        ]
      };
    }
  };

  const trimesterInfo = getTrimesterInfo(week);

  // Baby size list
  const babySizes = [
    { size: 'seed', desc: 'Poppy Seed', metric: '1 mm' },
    { size: 'seed', desc: 'Poppy Seed', metric: '2 mm' },
    { size: 'seed', desc: 'Poppy Seed', metric: '3 mm' },
    { size: 'seed', desc: 'Poppy Seed', metric: '4 mm' },
    { size: 'seed', desc: 'Apple Seed', metric: '5 mm' },
    { size: 'pea', desc: 'Sweet Pea', metric: '6 mm' },
    { size: 'blueberry', desc: 'Blueberry', metric: '1.3 cm' },
    { size: 'raspberry', desc: 'Raspberry', metric: '1.6 cm' },
    { size: 'olive', desc: 'Green Olive', metric: '2.3 cm' },
    { size: 'prune', desc: 'Prune', metric: '3.1 cm' },
    { size: 'lime', desc: 'Lime', metric: '4.1 cm' },
    { size: 'plum', desc: 'Plum', metric: '5.4 cm' },
    { size: 'lemon', desc: 'Lemon', metric: '7.4 cm' },
    { size: 'peach', desc: 'Peach', metric: '8.7 cm' },
    { size: 'apple', desc: 'Apple', metric: '10.1 cm' },
    { size: 'avocado', desc: 'Avocado', metric: '11.6 cm' },
    { size: 'pomegranate', desc: 'Pomegranate', metric: '13 cm' },
    { size: 'artichoke', desc: 'Artichoke', metric: '14.2 cm' },
    { size: 'mango', desc: 'Mango', metric: '15.3 cm' },
    { size: 'banana', desc: 'Banana', metric: '25.6 cm' },
    { size: 'carrot', desc: 'Carrot', metric: '26.7 cm' },
    { size: 'spaghetti-squash', desc: 'Spaghetti Squash', metric: '27.8 cm' },
    { size: 'grapefruit', desc: 'Grapefruit', metric: '28.9 cm' },
    { size: 'cantaloupe', desc: 'Cantaloupe', metric: '30 cm' },
    { size: 'cauliflower', desc: 'Cauliflower', metric: '34.6 cm' },
    { size: 'lettuce', desc: 'Head of Lettuce', metric: '35.6 cm' },
    { size: 'rutabaga', desc: 'Rutabaga', metric: '36.6 cm' },
    { size: 'eggplant', desc: 'Eggplant', metric: '37.6 cm' },
    { size: 'butternut', desc: 'Butternut Squash', metric: '38.6 cm' },
    { size: 'cabbage', desc: 'Cabbage', metric: '39.9 cm' },
    { size: 'coconut', desc: 'Coconut', metric: '41.1 cm' },
    { size: 'jicama', desc: 'Jicama', metric: '42.4 cm' },
    { size: 'pineapple', desc: 'Pineapple', metric: '43.7 cm' },
    { size: 'cantaloupe', desc: 'Cantaloupe', metric: '45 cm' },
    { size: 'honeydew', desc: 'Honeydew Melon', metric: '46.2 cm' },
    { size: 'papaya', desc: 'Papaya', metric: '47.4 cm' },
    { size: 'swiss-chard', desc: 'Swiss Chard', metric: '48.6 cm' },
    { size: 'leek', desc: 'Leek', metric: '49.8 cm' },
    { size: 'watermelon', desc: 'Watermelon', metric: '50.7 cm' },
    { size: 'pumpkin', desc: 'Pumpkin', metric: '51.2 cm' },
    { size: 'melon', desc: 'Honeydew', metric: '51.8 cm' },
    { size: 'watermelon', desc: 'Large Watermelon', metric: '52.5 cm' },
  ];

  const currentBabySize = week ? babySizes[week - 1] : null;

  // Checklist of key milestones
  const checklistItems = [
    { id: 'appointment-1', label: 'First Prenatal Appointment', timeline: 'Weeks 8 - 12' },
    { id: 'milestone-1', label: 'First Trimester Screening & NIPT', timeline: 'Weeks 10 - 13' },
    { id: 'appointment-2', label: 'Mid-Pregnancy Anatomy Ultrasound Scan', timeline: 'Weeks 18 - 22' },
    { id: 'milestone-2', label: 'Glucose Challenge Test (Gestational Diabetes)', timeline: 'Weeks 24 - 28' },
    { id: 'appointment-3', label: 'Select Pediatrician / Tour Hospital Birth Center', timeline: 'Weeks 30 - 35' },
    { id: 'milestone-3', label: 'Group B Strep (GBS) Screening', timeline: 'Weeks 35 - 37' },
    { id: 'appointment-4', label: 'Pack Hospital Bag / Birth Plan Finalized', timeline: 'Weeks 36 - 38' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-rose-500">Maternal Health</span>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-800">Maternal Care Center</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Tracker Status or Setup */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Pregnancy Week Card */}
          <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold font-serif text-slate-800">Pregnancy Week Tracker</h2>
                <p className="text-xs text-slate-400">Week-by-week growth overview based on estimated due date.</p>
              </div>
              {!editingDueDate && (
                <button
                  onClick={() => setEditingDueDate(true)}
                  className="text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100/60 px-3 py-1.5 rounded-lg border border-rose-100 transition"
                >
                  Edit Due Date
                </button>
              )}
            </div>

            {editingDueDate ? (
              <form onSubmit={handleSaveDueDate} className="space-y-4 max-w-md bg-white/40 p-4 rounded-2xl border border-slate-200/50">
                <div className="space-y-1">
                  <label htmlFor="maternal-due-date" className="text-xs font-bold text-slate-400 uppercase">Estimated Due Date</label>
                  <input
                    id="maternal-due-date"
                    type="date"
                    required
                    value={dueDateInput}
                    onChange={(e) => setDueDateInput(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 text-slate-700 bg-white/70"
                  />
                </div>
                <div className="flex space-x-2 pt-1">
                  {user.pregnancyDueDate && (
                    <button
                      type="button"
                      onClick={() => setEditingDueDate(false)}
                      className="w-1/3 py-2 border border-slate-200 text-xs font-semibold text-slate-600 rounded-lg hover:bg-slate-50 transition"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-rose-500 text-white text-xs font-semibold rounded-lg hover:bg-rose-600 transition"
                  >
                    Save & Track Week
                  </button>
                </div>
              </form>
            ) : week ? (
              <div className="space-y-6">
                {/* Week metrics */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-1 text-center sm:text-left">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-500">Gestation Progress</span>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-slate-800 font-serif">
                      Week {week}
                    </h3>
                    <p className="text-sm font-semibold text-slate-500">
                      Trimester {trimesterInfo?.trimester} ({trimesterInfo?.title})
                    </p>
                  </div>

                  {/* Baby size display card */}
                  {currentBabySize && (
                    <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl flex items-center space-x-4 w-full sm:w-auto sm:min-w-[200px]">
                      <div className="w-12 h-12 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-3xl shadow-sm">
                        👶
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Baby's Size</div>
                        <div className="font-serif font-bold text-slate-700 text-base">{currentBabySize.desc}</div>
                        <div className="text-xs text-rose-500 font-semibold mt-0.5">~ {currentBabySize.metric}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Conception</span>
                    <span className="font-semibold text-slate-600">{Math.round((week / 40) * 100)}% Complete</span>
                    <span>Due Date</span>
                  </div>
                  <div className="w-full bg-slate-200/50 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-rose-400 to-rose-500 h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${(week / 40) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Due Date Display footer */}
                <div className="text-xs text-slate-400 pt-2 flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4 text-rose-400" />
                  <span>Estimated Arrival: <strong className="text-slate-600">{new Date(user.pregnancyDueDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</strong></span>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-rose-50/30 border border-rose-100 rounded-2xl flex items-center space-x-3 text-slate-600 text-xs">
                <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                <span>The entered due date appears to be outside of the standard 40 weeks gestation window. Please check the date and configure again.</span>
              </div>
            )}
          </div>

          {/* Trimester Tips Panel */}
          {week && trimesterInfo && (
            <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-4">
              <h3 className="text-lg font-bold font-serif text-slate-800 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Trimester Tips & Health Advice</span>
              </h3>
              <p className="text-xs text-slate-400">Care recommendations specific to Trimester {trimesterInfo.trimester} to ensure comfort and health.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {trimesterInfo.tips.map((tip, idx) => (
                  <div key={idx} className="p-4 bg-white/40 border border-slate-200/40 rounded-2xl flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[10px] font-bold text-rose-500 mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-xs text-slate-600 leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Appointment Checklist */}
        <div className="p-6 rounded-3xl glass-panel border border-white/60 space-y-5">
          <div>
            <h2 className="text-xl font-bold font-serif text-slate-800 flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-rose-500" />
              <span>Prenatal Milestones</span>
            </h2>
            <p className="text-xs text-slate-400">Crucial medical tests and milestones recommended during pregnancy.</p>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto no-scrollbar py-1">
            {checklistItems.map((item) => {
              const isChecked = maternalChecklist.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleMaternalChecklist(item.id)}
                  className={`w-full p-3 border rounded-2xl text-left flex items-start space-x-3 transition duration-150 ${
                    isChecked 
                      ? 'bg-rose-50/40 border-rose-200' 
                      : 'bg-white/40 border-slate-200/60 hover:bg-white/60'
                  }`}
                >
                  <div className={`mt-0.5 flex-shrink-0 text-rose-500`}>
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className={`text-xs font-semibold ${isChecked ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                      {item.label}
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-300" />
                      <span>{item.timeline}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
