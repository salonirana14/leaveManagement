import React from "react";

function LeaveItem({ leave, user, updateStatus }) {
  const formatDate = (value) => {
    if (!value) return "Not set";

    return new Date(value).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <article className="leave-card">
      <div className="leave-main">
        <div>
          <span className={`status-pill ${leave.status.toLowerCase()}`}>
            {leave.status}
          </span>
          <h3>{leave.reason}</h3>
          <p>
            {formatDate(leave.fromDate)} to {formatDate(leave.toDate)}
          </p>
        </div>

        <div className="requester">
          <span>Requested by</span>
          <strong>{leave.user?.name || user?.name}</strong>
          <small>{leave.user?.email || user?.email}</small>
        </div>
      </div>

      {user?.role === "manager" && (
        <div className="action-row">
          <button
            className="approve-btn"
            type="button"
            disabled={leave.status === "Approved"}
            onClick={() => updateStatus(leave._id, "Approved")}
          >
            Approve
          </button>

          <button
            className="reject-btn"
            type="button"
            disabled={leave.status === "Rejected"}
            onClick={() => updateStatus(leave._id, "Rejected")}
          >
            Reject
          </button>
        </div>
      )}
    </article>
  );
}

export default LeaveItem;
