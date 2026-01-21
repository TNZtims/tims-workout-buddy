# 💪 Tim & Gwen's Workout Guide

A clean, simple workout reference guide for Tim and Gwen. No tracking, no inputs - just a beautiful guide showing what exercises to do and what machines to use!

## ✨ Features

- **👤 Dual User Support**: Separate workout plans for Tim and Gwen
- **📅 Weekly View**: Days organized by day of week (Monday - Sunday)
- **📋 Exercise Details**: Clear information for each exercise:
  - Target muscles
  - Sets and reps
  - Equipment needed
  - Rest time recommendations
- **🎨 Beautiful UI**: Modern gradient design with color-coded workout days
- **📱 Responsive**: Works great on mobile and desktop
- **⚡ Fast & Simple**: No database, no tracking - just pure reference

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to the URL shown in the terminal (usually http://localhost:5173)

## 📖 How to Use

1. **Select Your Profile**: Click on either "Tim's Workout" or "Gwen's Workout" at the top
2. **Choose Your Day**: Click on the day tabs (Monday - Sunday) to view exercises
3. **View Exercise Details**: See all the information you need:
   - Exercise name
   - Target muscles
   - Sets × Reps
   - Equipment needed
   - Rest time between sets
4. **Follow Along**: Use this as your reference guide at the gym!

## 🏋️ Workout Plans

### Tim's 6-Day Split
- **Monday**: Push (Chest, Shoulders, Triceps)
- **Tuesday**: Pull (Back, Biceps, Rear Delts)
- **Wednesday**: Legs (Quads Focus)
- **Thursday**: Rest
- **Friday**: Upper (Chest, Back, Shoulders, Arms)
- **Saturday**: Lower (Posterior + Deadlift)
- **Sunday**: Rest

### Gwen's 4-Day Split
- **Monday**: Rest
- **Tuesday**: Upper (Chest, Back, Shoulders, Arms)
- **Wednesday**: Lower (Quads, Hamstrings, Glutes, Calves, Core)
- **Thursday**: Rest
- **Friday**: Upper (Chest, Back, Shoulders, Arms)
- **Saturday**: Lower (Posterior Chain, Glutes, Hamstrings, Core)
- **Sunday**: Rest

## 🎨 Customizing Workouts

To modify workout plans, edit the JSON files:

- **Tim's Plan**: `src/data/tim-workout.json`
- **Gwen's Plan**: `src/data/gwen-workout.json`

### JSON Structure

```json
{
  "name": "Your Name's Workout Plan",
  "person": "yourname",
  "days": [
    {
      "id": "day1",
      "dayOfWeek": "Monday",
      "name": "Day 1 – Push",
      "focus": "Chest, Shoulders, Triceps",
      "color": "#ef4444",
      "exercises": [
        {
          "id": "ex1-1",
          "name": "Bench Press",
          "targetMuscles": "Chest",
          "equipment": "Barbell",
          "sets": 4,
          "reps": "8-10",
          "restTime": 90
        }
      ]
    }
  ]
}
```

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.)

## 💡 Tips for Using This Guide

### At the Gym
- Open the app on your phone
- Add to home screen for quick access
- Works offline - no internet needed!
- Reference it between sets

### Understanding the Info
- **Target Muscles**: What you're working
- **Sets × Reps**: How many sets and reps to do
- **Equipment**: What machine or equipment to use
- **Rest Time**: How long to rest between sets
  - 30-60s: Light isolation exercises
  - 60-90s: Moderate exercises
  - 90-120s: Heavy compound movements

### Rest Days
- Days marked as "Rest" show a relaxing message
- Use for recovery, light cardio, or stretching
- Essential for muscle growth!

## 🎯 Color Coding

Each day has its own color for easy identification:
- **Red**: Push/Upper body pressing
- **Blue**: Pull/Upper body pulling
- **Green**: Legs/Lower body
- **Purple**: Upper body balanced
- **Orange**: Lower body posterior
- **Gray**: Rest days

## 📱 Mobile Tips

- Add to home screen for app-like experience
- Portrait mode recommended
- Swipe through days easily
- Perfect gym companion!

## 📄 License

Personal use only for Tim and Gwen 😊

## 💡 Workout Tips

1. **Warm up**: 5-10 minutes before starting
2. **Form first**: Always prioritize proper form
3. **Progressive overload**: Gradually increase weight over time
4. **Stay hydrated**: Drink water between sets
5. **Rest properly**: Follow the suggested rest times
6. **Cool down**: Stretch after your workout
7. **Be consistent**: Show up regularly for best results

---

Made with 💪 and ❤️ for better gains!
