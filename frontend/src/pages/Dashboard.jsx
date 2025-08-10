import React from "react";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";
import AdminTasks from "./AdminTasks";
import WorkerTasks from "./WorkerTasks";

export default function Dashboard() {
  const user = authService.getUser();
  const nav = useNavigate();

  const logout = () => {
    authService.logout();
    nav("/login");
  };

  if (!user) return null;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Welcome, {user?.name}</h3>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </div>

      {user.role === "admin" ? (
        <AdminTasks />
      ) : (
        <WorkerTasks />
      )}
    </div>
  );
}
