import React, { useState } from "react";

function ApplyLeave({ applyLeave }) {
  const [reason, setReason] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!reason || !fromDate || !toDate) return;

    applyLeave({ reason, fromDate, toDate });
    setReason("");
    setFromDate("");
    setToDate("");
  };

  return (
    <form className="apply-panel" onSubmit={handleSubmit}>
      <div className="panel-title">
        <h2>Apply Leave</h2>
        <p>Submit a request for manager approval.</p>
      </div>

      <label>
        From
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          required
        />
      </label>

      <label>
        To
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          required
        />
      </label>

      <label>
        Reason
        <textarea
          placeholder="Family event, medical appointment, personal work..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
        />
      </label>

      <button type="submit">Submit request</button>
    </form>
  );
}

export default ApplyLeave;
