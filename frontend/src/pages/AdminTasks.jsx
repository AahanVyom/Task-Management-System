import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function AdminTasks() {
  const [tasks, setTasks] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    due_date: "",
    assigned_to: []
  });

  useEffect(() => {
    fetchTasks();
    fetchWorkers();
  }, []);

  const fetchTasks = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  const fetchWorkers = async () => {
    try {
      const { data } = await API.get("/auth/users");
      setWorkers(data.filter(u => u.role === "worker"));
    } catch (e) {
      console.error("Could not fetch users", e);
      setWorkers([]);
    }
  };

  const toggleWorker = (workerId) => {
    setForm(form => {
      const assigned = new Set(form.assigned_to);
      if (assigned.has(workerId)) {
        assigned.delete(workerId);
      } else {
        assigned.add(workerId);
      }
      return { ...form, assigned_to: Array.from(assigned) };
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", form);
      alert("Task Created");
      fetchTasks();
      setForm({ title: "", description: "", priority: "Low", due_date: "", assigned_to: [] });
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete?")) return;
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const activeTasks = tasks.filter(t => t.status !== "Completed");
  const completedTasks = tasks.filter(t => t.status === "Completed");

  return (
    <div className="container py-4">
      <h3 className="mb-4 fw-bold">Admin Task Management</h3>
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 p-4 rounded-4">
            <h5 className="mb-3">Create New Task</h5>
            <form onSubmit={submit} className="d-flex flex-column gap-3">
              <input
                name="title"
                placeholder="Title"
                className="form-control"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                className="form-control"
                rows={3}
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                required
              />
              <select
                name="priority"
                className="form-select"
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <input
                name="due_date"
                type="date"
                className="form-control"
                value={form.due_date}
                onChange={e => setForm({ ...form, due_date: e.target.value })}
              />
              <div>
                <label className="form-label fw-semibold mb-2">Assign to Workers</label>
                <div className="d-flex flex-column" style={{ maxHeight: "150px", overflowY: "auto" }}>
                  {workers.map(worker => {
                    const selected = form.assigned_to.includes(worker.id);
                    return (
                      <div
                        key={worker.id}
                        onClick={() => toggleWorker(worker.id)}
                        className={`d-flex align-items-center mb-1 p-2 rounded ${selected ? "bg-primary text-white" : "bg-light"}`}
                        style={{ cursor: "pointer", userSelect: "none" }}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          readOnly
                          className="me-2"
                        />
                        <span>{worker.name} ({worker.email})</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <button className="btn btn-success w-100">Create Task</button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <h5 className="mb-3 fw-semibold">Active Tasks</h5>
          <div className="d-flex flex-column gap-3 mb-5">
            {activeTasks.length > 0 ? activeTasks.map(t => (
              <div key={t.id} className="card border-0 shadow-sm p-3 rounded-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="fw-bold mb-1">{t.title}</h6>
                    <div className="small text-muted mb-1">
                      <span
                        className={`badge me-2 ${t.priority === "High"
                          ? "bg-danger"
                          : t.priority === "Medium"
                            ? "bg-warning text-dark"
                            : "bg-success"
                          }`}
                      >
                        {t.priority}
                      </span>
                      Status: <strong>{t.status}</strong> | Due: {t.due_date}
                    </div>
                    <div>
                      Assigned to:{" "}
                      {t.assigned_to.map(wid => {
                        const w = workers.find(w => w.id === wid);
                        return w ? (
                          <span key={wid} className="me-2">
                            {w.name} <span className="text-success">&#10003;</span>
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                  <div className="btn-group">
                    <Link to={`/tasks/${t.id}`} className="btn btn-sm btn-outline-primary">
                      View
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTask(t.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-muted fst-italic">No active tasks.</div>
            )}
          </div>

          <h5 className="mb-3 fw-semibold">Completed Tasks</h5>
          <div className="d-flex flex-column gap-3">
            {completedTasks.length > 0 ? completedTasks.map(t => (
              <div key={t.id} className="card border-0 shadow-sm p-3 rounded-4 bg-light">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="fw-bold mb-1">{t.title}</h6>
                    <div className="small text-muted mb-1">
                      <span className="badge bg-success me-2">Completed</span> Due: {t.due_date}
                    </div>
                    <div>
                      Assigned to:{" "}
                      {t.assigned_to.map(wid => {
                        const w = workers.find(w => w.id === wid);
                        return w ? (
                          <span key={wid} className="me-2">
                            {w.name} <span className="text-success">&#10003;</span>
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                  <div className="btn-group">
                    <Link to={`/tasks/${t.id}`} className="btn btn-sm btn-outline-primary">
                      View
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTask(t.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-muted fst-italic">No completed tasks.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
