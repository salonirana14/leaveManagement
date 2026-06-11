import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import socket from "../socket";
import Navbar from "../components/Navbar";
import ApplyLeave from "../components/ApplyLeave";
import Filter from "../components/Filter";
import LeaveList from "../components/LeaveList";
import "./Dashboard.css";

function Dashboard() {
  const [leaves, setLeaves] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  const upsertLeave = useCallback((updatedLeave) => {
    setLeaves((currentLeaves) => {
      const exists = currentLeaves.some((leave) => leave._id === updatedLeave._id);

      if (exists) {
        return currentLeaves.map((leave) =>
          leave._id === updatedLeave._id ? updatedLeave : leave
        );
      }

      if (user?.role === "employee" && updatedLeave.user?._id !== user._id) {
        return currentLeaves;
      }

      return [updatedLeave, ...currentLeaves];
    });
  }, [user]);

  useEffect(() => {
    if (!user || !localStorage.getItem("token")) {
      navigate("/");
    }
  }, [navigate, user]);

  useEffect(() => {
    if (!user || !localStorage.getItem("token")) {
      return;
    }

    const fetchLeaves = async () => {
      try {
        const res = await API.get("/leaves");
        setLeaves(res.data);
      } catch (err) {
        setMessage(err.response?.data?.message || "Unable to load leave requests");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaves();
  }, [user]);

  useEffect(() => {
    if (!user) return undefined;

    socket.connect();
    socket.on("new_leave", upsertLeave);
    socket.on("leave_updated", upsertLeave);

    return () => {
      socket.off("new_leave", upsertLeave);
      socket.off("leave_updated", upsertLeave);
      socket.disconnect();
    };
  }, [upsertLeave, user]);

  const applyLeave = async (payload) => {
    try {
      setMessage("");
      const res = await API.post("/leaves", payload);
      upsertLeave(res.data);
      setMessage("Leave request submitted");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to submit leave request");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setMessage("");
      const res = await API.put(`/leaves/${id}`, { status });
      upsertLeave(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to update leave request");
    }
  };

  const filteredLeaves =
    filter === "All"
      ? leaves
      : leaves.filter((l) => l.status === filter);

  const counts = leaves.reduce(
    (acc, leave) => {
      acc[leave.status] += 1;
      return acc;
    },
    { Pending: 0, Approved: 0, Rejected: 0 }
  );

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-shell">
        <section className="dashboard-hero">
          <div>
            <p className="eyebrow">{user?.role === "manager" ? "Manager desk" : "Employee portal"}</p>
            <h1>Hello, {user?.name}</h1>
            <p>
              {user?.role === "manager"
                ? "Review, approve, and reject leave requests as they arrive."
                : "Apply for leave and track every request in one clean place."}
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Pending</span>
              <strong>{counts.Pending}</strong>
            </div>
            <div className="stat-card">
              <span>Approved</span>
              <strong>{counts.Approved}</strong>
            </div>
            <div className="stat-card">
              <span>Rejected</span>
              <strong>{counts.Rejected}</strong>
            </div>
          </div>
        </section>

        {message && <div className="notice">{message}</div>}

        <section className="dashboard-grid">
          {user?.role === "employee" && (
            <ApplyLeave applyLeave={applyLeave} />
          )}

          <div className="requests-panel">
            <div className="panel-header">
              <div>
                <h2>Leave Requests</h2>
                <p>{filteredLeaves.length} shown from {leaves.length} total</p>
              </div>
              <Filter filter={filter} setFilter={setFilter} />
            </div>

            {loading ? (
              <p className="empty-state">Loading requests...</p>
            ) : (
              <LeaveList
                leaves={filteredLeaves}
                user={user}
                updateStatus={updateStatus}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
