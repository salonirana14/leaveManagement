import React from "react";
import LeaveItem from "./LeaveItem";

function LeaveList({ leaves, user, updateStatus }) {
  if (leaves.length === 0) {
    return <p className="empty-state">No leave requests found.</p>;
  }

  return (
    <div className="leave-list">
      {leaves.map((leave) => (
        <LeaveItem
          key={leave._id}
          leave={leave}
          user={user}
          updateStatus={updateStatus}
        />
      ))}
    </div>
  );
}

export default LeaveList;
