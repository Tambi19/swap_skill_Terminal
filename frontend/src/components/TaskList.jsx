import TaskListItem from './TaskListItem'
import '../styles/TaskList.css'

function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return <div className="tasklist-empty">No tasks yet. Add your first one!</div>
  }

  return (
    <ul className="tasklist">
      {tasks.map((task) => (
        <TaskListItem key={task._id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default TaskList


