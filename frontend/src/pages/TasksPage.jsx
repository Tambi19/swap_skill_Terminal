import { useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import '../styles/Tasks.css'

function TasksPage() {
  const { token } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  async function loadTasks() {
    try {
      setError('')
      const data = await api.getTasks(token)
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  async function handleCreate(text) {
    const created = await api.createTask({ title: text }, token)
    setTasks((prev) => [created, ...prev])
  }

  async function handleToggle(taskId, completed) {
    const updated = await api.updateTask(taskId, { completed }, token)
    setTasks((prev) => prev.map((t) => (t._id === taskId ? updated : t)))
  }

  async function handleDelete(taskId) {
    await api.deleteTask(taskId, token)
    setTasks((prev) => prev.filter((t) => t._id !== taskId))
  }

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed)
    if (filter === 'completed') return tasks.filter((t) => t.completed)
    return tasks
  }, [tasks, filter])

  return (
    <div className="tasks-root">
      <div className="tasks-header">
        <h1 className="tasks-title">Your Tasks</h1>
        <div className="tasks-filters">
          <button className={`chip${filter === 'all' ? ' chip-active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`chip${filter === 'active' ? ' chip-active' : ''}`} onClick={() => setFilter('active')}>Active</button>
          <button className={`chip${filter === 'completed' ? ' chip-active' : ''}`} onClick={() => setFilter('completed')}>Completed</button>
        </div>
      </div>

      <TaskForm onCreate={handleCreate} />

      {error ? <div className="tasks-error">{error}</div> : null}
      {loading ? (
        <div className="tasks-loading">Loading…</div>
      ) : (
        <TaskList tasks={filteredTasks} onToggle={handleToggle} onDelete={handleDelete} />
      )}
    </div>
  )
}

export default TasksPage


