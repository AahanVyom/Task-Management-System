import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";
import authService from "../services/authService";

export default function TaskDetail(){
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const user = authService.getUser();

  useEffect(()=>{ fetch(); },[id]);

  const fetch = async () => {
    try {
      const { data } = await API.get(`/tasks/${id}`);
      setTask(data);
    } catch(e){
      alert("Cannot fetch task");
    }
  };

  const addComment = async () => {
    const status = task.status;
    const note = prompt("Add note/comment:");
    if(!note) return;
    await API.patch(`/tasks/${id}/status`, {status, note});
    fetch();
  };

  return (
    <div className="container mt-4">
      {!task ? <div>Loading...</div> :
        <div>
          <h3>{task.title}</h3>
          <div className="mb-2">{task.description}</div>
          <div>Priority: {task.priority} | Status: {task.status} | Due: {task.due_date}</div>
          <hr />
          <h5>Timeline</h5>
          <ul className="list-group">
            {task.timeline && [...task.timeline].reverse().map((t, idx)=>(
              <li className="list-group-item" key={idx}>
                <div><strong>{t.status}</strong> — {t.note}</div>
                <small>By: {t.updated_by} at {t.timestamp}</small>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <button className="btn btn-outline-primary me-2" onClick={addComment}>Add note</button>
          </div>
        </div>
      }
    </div>
  );
}
