import '../styles/TaskListItem.css'

function TaskListItem({ task, onToggle, onDelete }) {
  return (
    <li className={`taskitem${task.completed ? ' taskitem-completed' : ''}`}>
      <label className="taskitem-content">
        <input
          className="taskitem-checkbox"
          type="checkbox"
          checked={Boolean(task.completed)}
          onChange={(e) => onToggle(task._id, e.target.checked)}
        />
        <span className="taskitem-title">{task.title}</span>
      </label>
      <button className="taskitem-delete" onClick={() => onDelete(task._id)}>Delete</button>
    </li>
  )
}

export default TaskListItem


