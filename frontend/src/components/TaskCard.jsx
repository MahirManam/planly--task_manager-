export default function TaskCard({ task, onToggle, onEdit, onDelete, busy }) {
  return (
    <div className={`task-row ${task.is_completed ? "is-done" : ""}`}>
      <button
        className="task-check"
        onClick={() => onToggle(task)}
        disabled={busy}
        aria-label={task.is_completed ? "Mark as open" : "Mark as done"}
      >
        {task.is_completed ? "✓" : ""}
      </button>

      <div className="task-body">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-description">{task.description}</p>}
      </div>

      <div className="task-actions">
        <button className="btn btn-ghost btn-small" onClick={() => onEdit(task)} disabled={busy}>
          Edit
        </button>
        <button
          className="btn btn-ghost btn-small btn-danger"
          onClick={() => onDelete(task)}
          disabled={busy}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
