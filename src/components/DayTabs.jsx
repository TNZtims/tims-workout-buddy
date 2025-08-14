export default function DayTabs({ days, selectedDay, setSelectedDay }) {
  // Calculate centering for last row if needed
  const cols = 3;
  const total = days.length;
  const fullRows = Math.floor(total / cols);
  const lastRowCount = total % cols;
  const buttons = days.map((d, i) => (
    <button
      key={d.day}
      className={`w-full h-11 rounded-xl px-1.5 py-1 text-base font-semibold transition-all duration-150 shadow-md border flex items-center justify-center
        ${i === selectedDay
          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-blue-400 scale-105 drop-shadow-lg'
          : 'bg-white/80 text-gray-700 border-gray-200 hover:bg-blue-100'}
      `}
      style={i === selectedDay ? { background: d.color } : {}}
      onClick={() => setSelectedDay(i)}
    >
      {d.day.split(':')[0].split('–')[0]}
    </button>
  ));

  // If last row is not full, split empty cells before and after to center
  let gridItems = [...buttons];
  if (lastRowCount !== 0) {
    const emptyCells = cols - lastRowCount;
    const insertAt = fullRows * cols;
    const before = Math.floor(emptyCells / 2);
    const after = emptyCells - before;
    for (let i = 0; i < before; i++) {
      gridItems.splice(insertAt, 0, <div key={`empty-start-${i}`} />);
    }
    for (let i = 0; i < after; i++) {
      gridItems.splice(insertAt + lastRowCount + i, 0, <div key={`empty-end-${i}`} />);
    }
  }

  return (
    <nav className="grid grid-cols-3 gap-2 mb-5 px-1 w-full">
      {gridItems}
    </nav>
  );
}
