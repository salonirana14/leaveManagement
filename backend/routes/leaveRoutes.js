const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getLeaves,
  updateLeave,
} = require("../controllers/leaveController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, applyLeave);

router.get("/", authMiddleware, getLeaves);

router.put("/:id", authMiddleware, updateLeave);

module.exports = router;
