import { useState, useEffect } from 'react';
import PlanSelector from './components/PlanSelector';
import DayTabs from './components/DayTabs';
import ExerciseList from './components/ExerciseList';
import TimerPopup from './components/TimerPopup';


import { PLANS } from './data/plans';


function getInitialProgress(planKey) {
  const saved = localStorage.getItem('workout-progress-' + planKey);
  if (saved) return JSON.parse(saved);
  return PLANS[planKey].map(day => day.exercises.map(() => false));
}

export default function App() {
  const [planKey, setPlanKey] = useState('5day');
  const [selectedDay, setSelectedDay] = useState(0);
  const [progress, setProgress] = useState(() => getInitialProgress('5day'));
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    setProgress(getInitialProgress(planKey));
    setSelectedDay(0);
  }, [planKey]);

  useEffect(() => {
    localStorage.setItem('workout-progress-' + planKey, JSON.stringify(progress));
  }, [progress, planKey]);

  useEffect(() => {
    let interval;
    if (timerActive && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timer]);

  const handleCheck = (exIdx) => {
    setProgress(prev => {
      const updated = prev.map(arr => [...arr]);
      updated[selectedDay][exIdx] = !updated[selectedDay][exIdx];
      return updated;
    });
  };

  const startRest = (seconds = 60) => {
    setTimer(seconds);
    setTimerActive(true);
  };

  const resetDay = () => {
    setProgress(prev => {
      const updated = prev.map(arr => [...arr]);
      updated[selectedDay] = updated[selectedDay].map(() => false);
      return updated;
    });
  };

  const dayData = PLANS[planKey][selectedDay];

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white px-3 pb-6 rounded-lg shadow-2xl border border-gray-800">
      <header className="pt-8 pb-4 mb-2">
        <h2 className="text-3xl font-extrabold text-center mb-3 tracking-tight drop-shadow-lg bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Tim's Workout Buddy
        </h2>
        <PlanSelector planKey={planKey} setPlanKey={setPlanKey} />
        <DayTabs days={PLANS[planKey]} selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
      </header>
      <main className="flex-1">
        <h3 className="text-xl font-bold text-center mb-4" style={{ color: dayData.color }}>{dayData.day}</h3>
        <ExerciseList
          exercises={dayData.exercises}
          progress={progress[selectedDay]}
          onCheck={handleCheck}
          onRest={startRest}
        />
        <div className="text-center mt-6">
          <button
            onClick={resetDay}
            className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-full px-8 py-2 text-base font-bold shadow-lg transition-all duration-200"
          >
            Reset Day
          </button>
        </div>
        {timerActive && (
          <TimerPopup timer={timer} onStop={() => setTimerActive(false)} />
        )}
      </main>
      <footer className="text-center text-gray-400 text-xs mt-8 opacity-80">
        Progress saved per plan • Mobile-friendly
      </footer>
    </div>
  );
}