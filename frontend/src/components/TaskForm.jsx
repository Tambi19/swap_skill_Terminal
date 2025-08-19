import { useState } from 'react'
import '../styles/TaskForm.css'

function TaskForm({ onCreate }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    setBusy(true)
    try {
      await onCreate(text.trim())
      setText('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        placeholder="Add a new task…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="task-submit" disabled={busy || !text.trim()}>
        Add
      </button>
    </form>
  )
}

export default TaskForm


