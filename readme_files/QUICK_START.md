# 🚀 Quick Start Guide

## First Time Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the App**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Go to http://localhost:5173
   - Bookmark this page for easy access!

## Daily Use

1. **Open the app** (http://localhost:5173)
2. **Click your name** (Tim or Gwen)
3. **Select today's workout day**
4. **Start tracking!**

## Key Features at a Glance

### 👤 Switch Users
Click the name buttons at the top to switch between Tim and Gwen's workouts.

### 📝 Workout Notes
Click "📝 Workout Notes" to expand and add notes about how you're feeling, goals, or any observations.

### 📊 Progress Tracking
- Enter **Sets Completed** and **Reps Completed** for each exercise
- Add **Notes** for specific exercises (weight used, form notes, etc.)
- Progress saves automatically!

### ⏱️ Rest Timer
- **Quick Start**: Click the timer button (shows time like "1m" or "90s")
- **Custom Time**: Click "⋮" for more options (30s, 45s, 60s, 90s, 2m, 3m, 5m)
- **Sound Alert**: Hear a beep when time's up!

### 📈 Progress Bar
Watch your completion percentage grow as you finish exercises!

### 🧹 Clear Progress
Click "Clear Progress" at the top to reset the day's workout (careful - this can't be undone!)

## Tips for Best Experience

### Mobile Use
- Add to home screen for quick access
- Works offline - no internet needed!
- Portrait mode recommended

### Desktop Use
- Keep the window open during your workout
- Use a second monitor if available
- Keyboard navigation supported

### Tracking Tips
1. **Before workout**: Add notes about how you're feeling
2. **During workout**: Track sets/reps as you go
3. **After workout**: Review your progress and add final notes

### Rest Timer Best Practices
- **30-45s**: Isolation exercises (curls, raises)
- **60-90s**: Moderate exercises (most machines)
- **2-3m**: Heavy compounds (squats, deadlifts, bench)
- **3-5m**: Max effort sets

## Customizing Your Workouts

Want to change exercises or add new ones?

Edit these files:
- Tim's workout: `src/data/tim-workout.json`
- Gwen's workout: `src/data/gwen-workout.json`

Then refresh the browser!

## Troubleshooting

### App won't start?
```bash
# Try reinstalling dependencies
rm -rf node_modules
npm install
npm run dev
```

### Progress not saving?
- Make sure cookies/localStorage is enabled
- Try a different browser
- Check browser console for errors (F12)

### Port already in use?
```bash
# Kill the process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5173 | xargs kill
```

## Building for Production

Want to host it online?

```bash
npm run build
```

Then upload the `dist` folder to:
- Netlify (drag & drop)
- Vercel (connect GitHub)
- GitHub Pages
- Any static hosting service

## Need More Help?

Check out:
- `README.md` - Full documentation
- `WORKOUT_GUIDE.md` - Detailed workout guide
- Browser console (F12) - For technical errors

---

**Ready to get started? Let's go! 💪**

```bash
npm run dev
```
