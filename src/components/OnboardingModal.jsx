import React, { useState } from 'react';
import { useWellness } from '../context/WellnessContext';
import { Heart, Calendar, Sparkles, Activity, FileText, CheckCircle2 } from 'lucide-react';

export default function OnboardingModal() {
  const { user, completeOnboarding } = useWellness();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [dueDate, setDueDate] = useState('');
  const [trackPregnancy, setTrackPregnancy] = useState(false);
  const [prefill, setPrefill] = useState(true);

  if (user.onboarded) return null;

  const interestsList = [
    { id: 'cycle', label: 'Menstrual & Reproductive Tracker', icon: Calendar, color: 'text-wellness-pink-500 bg-wellness-pink-50 border-wellness-pink-200' },
    { id: 'mental', label: 'Mental Wellness & Affirmations', icon: Sparkles, color: 'text-wellness-lavender-500 bg-wellness-lavender-50 border-wellness-lavender-200' },
    { id: 'maternal', label: 'Maternal Care & Pregnancy Tracking', icon: Heart, color: 'text-rose-500 bg-rose-50 border-rose-200' },
    { id: 'fitness', label: 'Female-focused Fitness Logging', icon: Activity, color: 'text-wellness-teal-500 bg-wellness-teal-50 border-wellness-teal-200' },
    { id: 'info', label: 'Accessible Healthcare Info Hub', icon: FileText, color: 'text-sky-500 bg-sky-50 border-sky-200' },
  ];

  const handleInterestToggle = (id) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 1 && !name.trim()) return;
    
    if (step === 2) {
      // If maternal care is selected, go to pregnancy step
      if (selectedInterests.includes('maternal')) {
        setStep(3);
      } else {
        setStep(4);
      }
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step === 3) {
      setStep(2);
    } else if (step === 4) {
      if (selectedInterests.includes('maternal')) {
        setStep(3);
      } else {
        setStep(2);
      }
    } else {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    completeOnboarding(name, selectedInterests, trackPregnancy ? dueDate : '', prefill);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      <div className="w-full max-w-lg overflow-hidden transition-all duration-300 rounded-3xl glass-panel shadow-2xl border border-white/60">
        
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-200/50 flex">
          <div 
            className="h-full bg-gradient-to-r from-wellness-pink-500 via-wellness-lavender-500 to-wellness-teal-500 transition-all duration-500" 
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          {/* Step 1: Name */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <span className="px-3 py-1 text-xs font-semibold tracking-wider text-wellness-pink-600 uppercase rounded-full bg-wellness-pink-100/60">
                  Welcome to HerWellness
                </span>
                <h2 className="text-3xl font-bold tracking-tight font-serif text-slate-800">
                  Your wellness, your way.
                </h2>
                <p className="text-sm text-slate-500">
                  Let's personalize your self-care companion. What should we call you?
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="name-input" className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  First Name or Nickname
                </label>
                <input
                  id="name-input"
                  type="text"
                  required
                  placeholder="e.g. Maya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-wellness-pink-500/30 focus:border-wellness-pink-500 bg-white/70 text-slate-800 text-lg transition"
                />
              </div>

              <button
                type="button"
                disabled={!name.trim()}
                onClick={handleNext}
                className="w-full py-4 text-white font-semibold rounded-2xl bg-gradient-to-r from-wellness-pink-500 to-wellness-pink-600 hover:shadow-lg disabled:opacity-50 disabled:shadow-none hover:from-wellness-pink-600 hover:to-wellness-pink-700 transition duration-300"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold font-serif text-slate-800">What are you focusing on?</h2>
                <p className="text-sm text-slate-500">Choose all areas you would like to track on your dashboard.</p>
              </div>

              <div className="space-y-2.5 max-h-[300px] overflow-y-auto no-scrollbar py-1">
                {interestsList.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedInterests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleInterestToggle(item.id)}
                      className={`w-full flex items-center justify-between p-4 border rounded-2xl text-left transition duration-200 ${
                        isSelected 
                          ? 'border-wellness-lavender-500 bg-wellness-lavender-50/50 shadow-sm' 
                          : 'border-slate-200/80 bg-white/40 hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className={`p-2.5 rounded-xl border ${item.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-slate-700 text-sm md:text-base">
                          {item.label}
                        </span>
                      </div>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition ${
                        isSelected ? 'border-wellness-lavender-500 bg-wellness-lavender-500 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-1/3 py-3.5 border border-slate-200 font-semibold text-slate-600 rounded-2xl hover:bg-slate-50 transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={selectedInterests.length === 0}
                  onClick={handleNext}
                  className="flex-1 py-3.5 text-white font-semibold rounded-2xl bg-gradient-to-r from-wellness-pink-500 to-wellness-pink-600 hover:shadow-lg disabled:opacity-50 disabled:shadow-none hover:from-wellness-pink-600 hover:to-wellness-pink-700 transition"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Maternal Care Details (Only if Maternal selected) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold font-serif text-slate-800">Maternal & Pregnancy Care</h2>
                <p className="text-sm text-slate-500">Would you like to track a current pregnancy?</p>
              </div>

              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border border-slate-200 rounded-2xl bg-white/40 cursor-pointer">
                  <span className="font-medium text-slate-700">Yes, track my pregnancy</span>
                  <input
                    type="checkbox"
                    checked={trackPregnancy}
                    onChange={(e) => setTrackPregnancy(e.target.checked)}
                    className="w-5 h-5 rounded text-wellness-pink-500 focus:ring-wellness-pink-500 border-slate-300"
                  />
                </label>

                {trackPregnancy && (
                  <div className="space-y-2 animate-fadeIn">
                    <label htmlFor="due-date-input" className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Estimated Due Date
                    </label>
                    <input
                      id="due-date-input"
                      type="date"
                      required={trackPregnancy}
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-wellness-pink-500/30 focus:border-wellness-pink-500 bg-white/70 text-slate-800"
                    />
                    <p className="text-xs text-slate-400">If unsure, select standard 40 weeks from the start of your last period.</p>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-1/3 py-3.5 border border-slate-200 font-semibold text-slate-600 rounded-2xl hover:bg-slate-50 transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={trackPregnancy && !dueDate}
                  onClick={handleNext}
                  className="flex-1 py-3.5 text-white font-semibold rounded-2xl bg-gradient-to-r from-wellness-pink-500 to-wellness-pink-600 hover:shadow-lg disabled:opacity-50 disabled:shadow-none hover:from-wellness-pink-600 hover:to-wellness-pink-700 transition"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Prefill Sample Data */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold font-serif text-slate-800">Ready to begin!</h2>
                <p className="text-sm text-slate-500">How would you like to initialize your dashboard?</p>
              </div>

              <div className="space-y-4">
                <div 
                  onClick={() => setPrefill(true)}
                  className={`p-4 border rounded-2xl text-left cursor-pointer transition ${
                    prefill 
                      ? 'border-wellness-teal-500 bg-wellness-teal-50/50 shadow-sm' 
                      : 'border-slate-200 bg-white/40 hover:bg-white/60'
                  }`}
                >
                  <div className="font-semibold text-slate-700">Explore with Demo Data (Recommended)</div>
                  <div className="text-xs text-slate-400 mt-1">Pre-fills the past 3 months of menstrual cycles, sample fitness workouts, mood history, and journal notes. Perfect for seeing how charts look immediately.</div>
                </div>

                <div 
                  onClick={() => setPrefill(false)}
                  className={`p-4 border rounded-2xl text-left cursor-pointer transition ${
                    !prefill 
                      ? 'border-wellness-teal-500 bg-wellness-teal-50/50 shadow-sm' 
                      : 'border-slate-200 bg-white/40 hover:bg-white/60'
                  }`}
                >
                  <div className="font-semibold text-slate-700">Start Fresh</div>
                  <div className="text-xs text-slate-400 mt-1">Blank slate. You will log your own logs from scratch starting today.</div>
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-1/3 py-3.5 border border-slate-200 font-semibold text-slate-600 rounded-2xl hover:bg-slate-50 transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 text-white font-semibold rounded-2xl bg-gradient-to-r from-wellness-pink-500 to-wellness-teal-500 hover:shadow-lg hover:brightness-105 transition"
                >
                  Finish & Open Dashboard
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
