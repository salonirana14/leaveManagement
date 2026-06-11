import React from "react";

function Filter({ filter, setFilter }) {
  return (
    <div className="filter-tabs" aria-label="Filter leave requests by status">
      {["All", "Pending", "Approved", "Rejected"].map((status) => (
        <button
          key={status}
          className={filter === status ? "active" : ""}
          type="button"
          onClick={() => setFilter(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

export default Filter;
