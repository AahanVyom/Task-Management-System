import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function WorkerTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data } = await API.get("/my-tasks");
    setTasks(data);
  };

  const updateStatus = async (id, status) => {
    const note = prompt("Optional note for this update:");
    await API.patch(`/tasks/${id}/status`, { status, note });
    fetchTasks();
  };

  const activeTasks = tasks.filter(t => t.status !== "Completed");
  const completedTasks = tasks.filter(t => t.status === "Completed");

  return (
    <div className="container mt-4">
      <h3>My Tasks</h3>

      <h5 className="mt-4">Active Tasks</h5>
      {activeTasks.length > 0 ? activeTasks.map(t => (
        <div className="card p-3 mb-2" key={t.id}>
          <div className="d-flex justify-content-between">
            <div>
              <h6>{t.title}</h6>
              <div>{t.description}</div>
              <div>Priority: {t.priority} | Status: {t.status} | Due: {t.due_date}</div>
            </div>
            <div>
              <Link to={`/tasks/${t.id}`} className="btn btn-sm btn-primary me-2">Details</Link>
              <div className="btn-group">
                <button className="btn btn-outline-secondary btn-sm" onClick={() => updateStatus(t.id, "Pending")}>Pending</button>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => updateStatus(t.id, "In Progress")}>In Progress</button>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => updateStatus(t.id, "Completed")}>Completed</button>
              </div>
            </div>
          </div>
        </div>
      )) : (
        <div className="text-muted fst-italic">No active tasks.</div>
      )}

      <h5 className="mt-5">Completed Tasks</h5>
      {completedTasks.length > 0 ? completedTasks.map(t => (
        <div key={t.id} className="card p-3 mb-2 bg-light">
          <div className="d-flex justify-content-between">
            <div>
              <h6>{t.title}</h6>
              <div>{t.description}</div>
              <div>Priority: {t.priority} | Status: {t.status} | Due: {t.due_date}</div>
            </div>
            <div>
              <Link to={`/tasks/${t.id}`} className="btn btn-sm btn-primary me-2">Details</Link>
            </div>
          </div>
        </div>
      )) : (
        <div className="text-muted fst-italic">No completed tasks.</div>
      )}
    </div>
  );
}
