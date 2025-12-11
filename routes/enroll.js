const express = require("express");
const router = express.Router();
const db = require("../data/db");

router.post("/:courseId/enroll", (req, res) => {
  const { courseId } = req.params;
  const { userId } = req.body;

  const exists = db.enrollments.find(
    e => e.userId === userId && e.courseId === courseId
  );

  if (exists) {
    return res.status(200).json({ message: "User already enrolled (idempotent)" });
  }

  db.enrollments.push({ userId, courseId });

  return res.status(201).json({ message: "Enrolled successfully" });
});

module.exports = router;
