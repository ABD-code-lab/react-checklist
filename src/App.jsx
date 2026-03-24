import { useState } from 'react'
import './App.css'

function App() {
  const [habits, setHabits] = useState({
    '2026-03-25': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-26': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-27': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-28': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-29': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-30': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false },
    '2026-03-31': { noporn: false, brush: false, pray: false, quran: false, work: false, jobs: false }
  })

  const toggleHabit = (date, habit) => {
    setHabits(prev => ({
      ...prev,
      [date]: {
        ...prev[date],
        [habit]: !prev[date][habit]
      }
    }))
  }

  const habitList = [
    { id: 'noporn', label: 'No Porn' },
    { id: 'brush', label: 'Brush Twice' },
    { id: 'pray', label: 'Pray 5 times' },
    { id: 'quran', label: 'Recite Quran' },
    { id: 'work', label: '1 hour work in morning' },
    { id: 'jobs', label: 'Job & Scholarships checkings' }
  ]

  const dates = [
    'March 25, 2026',
    'March 26, 2026',
    'March 27, 2026',
    'March 28, 2026',
    'March 29, 2026',
    'March 30, 2026',
    'March 31, 2026'
  ]

  const dateKeys = [
    '2026-03-25',
    '2026-03-26',
    '2026-03-27',
    '2026-03-28',
    '2026-03-29',
    '2026-03-30',
    '2026-03-31'
  ]

  const getCompletedCount = (dateKey) => {
    const dayHabits = habits[dateKey]
    return habitList.filter(habit => dayHabits[habit.id]).length
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Daily Habit Tracker</h1>
        <p style={styles.subtitle}>March 25 - 31, 2026</p>
      </div>

      <div style={styles.grid}>
        {dates.map((date, index) => {
          const dateKey = dateKeys[index]
          const completedCount = getCompletedCount(dateKey)
          
          return (
            <div key={index} style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.dateTitle}>{date}</h2>
                <div style={styles.progressBadge}>
                  <span style={styles.progressText}>{completedCount}/6</span>
                </div>
              </div>

              <div style={styles.habitList}>
                {habitList.map(habit => (
                  <label key={habit.id} style={styles.habitItem}>
                    <input
                      type="checkbox"
                      checked={habits[dateKey][habit.id]}
                      onChange={() => toggleHabit(dateKey, habit.id)}
                      style={styles.checkbox}
                    />
                    <span style={{
                      ...styles.habitLabel,
                      textDecoration: habits[dateKey][habit.id] ? 'line-through' : 'none',
                      opacity: habits[dateKey][habit.id] ? 0.7 : 1
                    }}>
                      {habit.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '48px'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #2c3e50, #27ae60)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '8px',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    color: '#5a6e7a',
    fontSize: '1rem',
    fontWeight: '500'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    gap: '24px'
  },
  card: {
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer'
  },
  cardHeader: {
    background: 'linear-gradient(135deg, #2c3e50, #27ae60)',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  dateTitle: {
    color: 'white',
    fontSize: '1.25rem',
    fontWeight: '600',
    margin: 0
  },
  progressBadge: {
    background: 'rgba(255,255,255,0.2)',
    padding: '6px 12px',
    borderRadius: '20px'
  },
  progressText: {
    color: 'white',
    fontSize: '0.875rem',
    fontWeight: '600'
  },
  habitList: {
    padding: '20px'
  },
  habitItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #eef2f6',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  checkbox: {
    width: '20px',
    height: '20px',
    marginRight: '12px',
    cursor: 'pointer',
    accentColor: '#27ae60'
  },
  habitLabel: {
    fontSize: '0.95rem',
    color: '#2c3e50',
    fontWeight: '500'
  }
}

export default App