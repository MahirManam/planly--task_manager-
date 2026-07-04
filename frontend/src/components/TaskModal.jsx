import { useEffect, useState } from "react";

const emptyForm = { title: "", description: "", is_completed: false };

export default function TaskModal({ open, initialTask, onClose, onSubmit, submitting, error }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        is_completed: Boolean(initialTask.is_completed),
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialTask, open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{initialTask ? "Edit Task" : "New Task"}</h2>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span className="field-label">Title</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="What needs to be done?"
              required
              autoFocus
            />
          </label>

          <label className="field">
            <span className="field-label">Description</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Add description"
              rows={4}
              required
            />
          </label>

          <label className="field field-checkbox">
            <input
              type="checkbox"
              checked={form.is_completed}
              onChange={(e) => setForm({ ...form, is_completed: e.target.checked })}
            />
            <span>Mark as completed</span>
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving…" : initialTask ? "Save changes" : "Add task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
