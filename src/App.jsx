import StudentCard from './StudentCard.jsx'
import Counter from './counter.jsx'
import './App.css'

function App() {
  return (
    <main className="student-page">
      <header className="page-heading">
        <p className="eyebrow">STUDENT DIRECTORY</p>
        <h1>Meet our students</h1>
        <p className="page-description">
          A quick look at a student&apos;s course and current level.
        </p>
      </header>

      <div className="student-page__content">
        <StudentCard
          name="Alex Johnson"
          course="Computer Science"
          level="Year 2"
        />
        <Counter />
      </div>
    </main>
  )
}

export default App
