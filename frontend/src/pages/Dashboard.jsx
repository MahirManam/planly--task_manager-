import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import StatsStrip from "../components/StatsStrip";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { getAllTasks, createTask, updateTask, deleteTask } from "../api/tasks";

const FILTERS = ["all", "open", "done"];

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [filter, setFilter] = useState("all");

  const loadTasks = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const visibleTasks = useMemo(() => {
    if (filter === "open") return tasks.filter((t) => !t.is_completed);
    if (filter === "done") return tasks.filter((t) => t.is_completed);
    return tasks;
  }, [tasks, filter]);

  const openCreateModal = () => {
    setEditingTask(null);
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setFormError(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setModalOpen(false);
  };

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setFormError(null);
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, form);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        const created = await createTask(form);
        setTasks((prev) => [created, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (task) => {
    setBusyId(task.id);
    try {
      const updated = await updateTask(task.id, {
        title: task.title,
        description: task.description,
        is_completed: !task.is_completed,
      });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    setBusyId(task.id);
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Your Tasks</h1>
            <p className="dashboard-subtitle">Every task, tracked and completed.</p>
          </div>
          <button className="btn btn-primary" onClick={openCreateModal}>
            + New task
          </button>
        </div>

        <StatsStrip tasks={tasks} />

        <div className="filter-row">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-chip ${filter === f ? "is-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {loadError && <p className="form-error">{loadError}</p>}

        {loading ? (
          <div className="screen-center">
            <div className="spinner" aria-label="Loading tasks" />
          </div>
        ) : visibleTasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">Nothing here yet</p>
            <p className="empty-subtitle">
              {filter === "all"
                ? "Add your first entry to start the ledger."
                : `No ${filter} entries right now.`}
            </p>
          </div>
        ) : (
          <div className="task-list">
            {visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onEdit={openEditModal}
                onDelete={handleDelete}
                busy={busyId === task.id}
              />
            ))}
          </div>
        )}
      </main>

      <TaskModal
        open={modalOpen}
        initialTask={editingTask}
        onClose={closeModal}
        onSubmit={handleSubmit}
        submitting={submitting}
        error={formError}
      />
    </div>
  );
}
