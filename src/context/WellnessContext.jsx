import React, { createContext, useContext, useState, useEffect } from 'react';

const WellnessContext = createContext();

const initialUserState = {
  name: '',
  onboarded: false,
  interests: [], // 'cycle', 'mental', 'maternal', 'fitness', 'info'
  pregnancyDueDate: '',
};

// Generates some mock data for demo purposes if the user chooses to prefill
const generateMockData = () => {
  const today = new Date();
  
  // 1. Past 3 menstrual cycles (averaging 28 days)
  const cycles = [
    {
      id: 'cycle-mock-1',
      startDate: new Date(today.getTime() - 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 12 weeks ago
      endDate: new Date(today.getTime() - 79 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      cycleLength: 28,
    },
    {
      id: 'cycle-mock-2',
      startDate: new Date(today.getTime() - 56 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 8 weeks ago
      endDate: new Date(today.getTime() - 51 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      cycleLength: 28,
    },
    {
      id: 'cycle-mock-3',
      startDate: new Date(today.getTime() - 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 4 weeks ago
      endDate: new Date(today.getTime() - 23 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      cycleLength: 28,
    }
  ];

  // 2. Daily symptoms keyed by YYYY-MM-DD
  const symptoms = {};
  // Log symptoms for the last cycle
  const lastCycleStart = new Date(cycles[2].startDate);
  for (let i = 0; i < 5; i++) {
    const d = new Date(lastCycleStart.getTime() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    symptoms[d] = {
      cramps: i === 0 || i === 1 ? 'Moderate' : 'Mild',
      mood: i === 0 ? 'Tired' : i === 1 ? 'Irritated' : 'Calm',
      flow: i === 0 || i === 1 ? 'Heavy' : i === 2 ? 'Medium' : 'Light',
    };
  }

  // 3. Daily Moods & Journals for last 10 days
  const moods = {};
  const journal = {};
  const moodsList = ['😊', '😌', '😐', '😢', '😴', '😠'];
  const moodNames = ['Joyful', 'Calm', 'Neutral', 'Sad', 'Tired', 'Irritated'];
  const journalEntries = [
    "Had a peaceful morning walk today. Feeling energized.",
    "A bit overwhelmed at work, took a 5-minute breathing break.",
    "Cooked a nutritious meal. Self-care feels good.",
    "Felt tired in the afternoon. Rested early.",
    "Excited about starting my new yoga routine tomorrow!",
  ];

  for (let i = 9; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const mIdx = Math.floor(Math.random() * moodsList.length);
    moods[d] = {
      emoji: moodsList[mIdx],
      label: moodNames[mIdx]
    };
    if (i % 2 === 0) {
      journal[d] = journalEntries[Math.floor(Math.random() * journalEntries.length)];
    }
  }

  // 4. Fitness logs
  const fitnessLogs = [
    {
      id: 'fit-mock-1',
      exercise: 'Vinyasa Flow Yoga',
      category: 'Yoga',
      duration: 30,
      date: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: 'Felt very flexible and grounded today.'
    },
    {
      id: 'fit-mock-2',
      exercise: 'Postpartum Safe Core Rehab',
      category: 'Postpartum-Safe',
      duration: 15,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: 'Focused on deep belly breathing.'
    },
    {
      id: 'fit-mock-3',
      exercise: 'Brisk Walking',
      category: 'Cardio',
      duration: 45,
      date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: 'Perfect sunny afternoon.'
    }
  ];

  // 5. Pregnancy Checklist
  const maternalChecklist = [
    'appointment-1',
    'milestone-1'
  ];

  return { cycles, symptoms, moods, journal, fitnessLogs, maternalChecklist };
};

export const WellnessProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('herwellness_user');
    return saved ? JSON.parse(saved) : initialUserState;
  });

  const [cycles, setCycles] = useState(() => {
    const saved = localStorage.getItem('herwellness_cycles');
    return saved ? JSON.parse(saved) : [];
  });

  const [symptoms, setSymptoms] = useState(() => {
    const saved = localStorage.getItem('herwellness_symptoms');
    return saved ? JSON.parse(saved) : {};
  });

  const [moods, setMoods] = useState(() => {
    const saved = localStorage.getItem('herwellness_moods');
    return saved ? JSON.parse(saved) : {};
  });

  const [journal, setJournal] = useState(() => {
    const saved = localStorage.getItem('herwellness_journal');
    return saved ? JSON.parse(saved) : {};
  });

  const [fitnessLogs, setFitnessLogs] = useState(() => {
    const saved = localStorage.getItem('herwellness_fitness');
    return saved ? JSON.parse(saved) : [];
  });

  const [maternalChecklist, setMaternalChecklist] = useState(() => {
    const saved = localStorage.getItem('herwellness_maternal_checklist');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('herwellness_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('herwellness_cycles', JSON.stringify(cycles));
  }, [cycles]);

  useEffect(() => {
    localStorage.setItem('herwellness_symptoms', JSON.stringify(symptoms));
  }, [symptoms]);

  useEffect(() => {
    localStorage.setItem('herwellness_moods', JSON.stringify(moods));
  }, [moods]);

  useEffect(() => {
    localStorage.setItem('herwellness_journal', JSON.stringify(journal));
  }, [journal]);

  useEffect(() => {
    localStorage.setItem('herwellness_fitness', JSON.stringify(fitnessLogs));
  }, [fitnessLogs]);

  useEffect(() => {
    localStorage.setItem('herwellness_maternal_checklist', JSON.stringify(maternalChecklist));
  }, [maternalChecklist]);

  // Complete onboarding
  const completeOnboarding = (name, interests, pregnancyDueDate, prefill = false) => {
    const updatedUser = {
      name,
      interests,
      pregnancyDueDate,
      onboarded: true
    };
    setUser(updatedUser);

    if (prefill) {
      const mock = generateMockData();
      setCycles(mock.cycles);
      setSymptoms(mock.symptoms);
      setMoods(mock.moods);
      setJournal(mock.journal);
      setFitnessLogs(mock.fitnessLogs);
      setMaternalChecklist(mock.maternalChecklist);
    }
  };

  // Reset/Clear Data
  const resetAllData = () => {
    setUser(initialUserState);
    setCycles([]);
    setSymptoms({});
    setMoods({});
    setJournal({});
    setFitnessLogs([]);
    setMaternalChecklist([]);
    localStorage.clear();
  };

  // Cycle tracking actions
  const addCycle = (newCycle) => {
    setCycles((prev) => {
      const filtered = prev.filter(c => c.startDate !== newCycle.startDate);
      const updated = [...filtered, newCycle];
      // Sort by start date ascending
      return updated.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    });
  };

  const deleteCycle = (id) => {
    setCycles((prev) => prev.filter(c => c.id !== id));
  };

  // Daily symptom logging
  const logSymptom = (date, symptomData) => {
    setSymptoms((prev) => ({
      ...prev,
      [date]: symptomData
    }));
  };

  // Mood checking
  const logMood = (date, moodData) => {
    setMoods((prev) => ({
      ...prev,
      [date]: moodData
    }));
  };

  // Journal entry saving
  const saveJournal = (date, content) => {
    setJournal((prev) => ({
      ...prev,
      [date]: content
    }));
  };

  // Fitness logger
  const addFitnessLog = (log) => {
    setFitnessLogs((prev) => [log, ...prev]);
  };

  const deleteFitnessLog = (id) => {
    setFitnessLogs((prev) => prev.filter(item => item.id !== id));
  };

  // Maternal Checklist toggle
  const toggleMaternalChecklist = (id) => {
    setMaternalChecklist((prev) => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Predictions Helper: Calculations based on cycle logs
  const getCycleStats = () => {
    if (cycles.length === 0) {
      return {
        avgLength: 28,
        lastStartDate: null,
        nextStartDate: null,
        ovulationDate: null,
        fertileStart: null,
        fertileEnd: null,
      };
    }

    const sortedCycles = [...cycles].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    
    // Calculate average cycle length if we have at least 2 cycles
    let avgLength = 28;
    if (sortedCycles.length >= 2) {
      let totalDiff = 0;
      for (let i = 1; i < sortedCycles.length; i++) {
        const startCurrent = new Date(sortedCycles[i].startDate);
        const startPrev = new Date(sortedCycles[i - 1].startDate);
        const diffTime = Math.abs(startCurrent - startPrev);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        totalDiff += diffDays;
      }
      avgLength = Math.round(totalDiff / (sortedCycles.length - 1));
    }

    const lastCycle = sortedCycles[sortedCycles.length - 1];
    const lastStartDate = new Date(lastCycle.startDate);

    // Predict next start date
    const nextStartDate = new Date(lastStartDate.getTime() + avgLength * 24 * 60 * 60 * 1000);
    
    // Ovulation is roughly 14 days before next period
    const ovulationDate = new Date(nextStartDate.getTime() - 14 * 24 * 60 * 60 * 1000);
    
    // Fertile window is ovulation date and the 5 days before it
    const fertileStart = new Date(ovulationDate.getTime() - 5 * 24 * 60 * 60 * 1000);
    const fertileEnd = ovulationDate;

    const formatDateStr = (dateObj) => dateObj.toISOString().split('T')[0];

    return {
      avgLength,
      lastStartDate: lastCycle.startDate,
      nextStartDate: formatDateStr(nextStartDate),
      ovulationDate: formatDateStr(ovulationDate),
      fertileStart: formatDateStr(fertileStart),
      fertileEnd: formatDateStr(fertileEnd),
    };
  };

  return (
    <WellnessContext.Provider
      value={{
        user,
        cycles,
        symptoms,
        moods,
        journal,
        fitnessLogs,
        maternalChecklist,
        completeOnboarding,
        resetAllData,
        addCycle,
        deleteCycle,
        logSymptom,
        logMood,
        saveJournal,
        addFitnessLog,
        deleteFitnessLog,
        toggleMaternalChecklist,
        getCycleStats,
      }}
    >
      {children}
    </WellnessContext.Provider>
  );
};

export const useWellness = () => {
  const context = useContext(WellnessContext);
  if (!context) {
    throw new Error('useWellness must be used within a WellnessProvider');
  }
  return context;
};
