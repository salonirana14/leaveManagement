const Leave = require("../models/Leave");

const populateLeave = (query) => query.populate("user", "name email role");

exports.applyLeave = async (req, res) => {
  try {
    const { reason, fromDate, toDate } = req.body;

    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Only employees can apply for leave" });
    }

    if (!reason || !fromDate || !toDate) {
      return res.status(400).json({ message: "Reason, from date and to date are required" });
    }

    if (new Date(fromDate) > new Date(toDate)) {
      return res.status(400).json({ message: "From date cannot be after to date" });
    }

    const createdLeave = await Leave.create({
      user: req.user._id,
      reason,
      fromDate,
      toDate,
      status: "Pending",
    });

    const leave = await populateLeave(Leave.findById(createdLeave._id));
    req.io.emit("new_leave", leave);

    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLeaves = async (req, res) => {
  try {
    let leaves;

    if (req.user.role === "manager") {
      leaves = await populateLeave(Leave.find()).sort({ createdAt: -1 });
    } else {
      leaves = await populateLeave(Leave.find({ user: req.user._id })).sort({ createdAt: -1 });
    }

    res.json(leaves);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateLeave = async (req, res) => {
  try {
    const { status } = req.body;

    if (req.user.role !== "manager") {
      return res.status(403).json({ message: "Only managers can approve or reject leave" });
    }

    if (!["Approved", "Rejected", "Pending"].includes(status)) {
      return res.status(400).json({ message: "Invalid leave status" });
    }

    const leave = await populateLeave(Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ));

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    req.io.emit("leave_updated", leave);

    res.json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
