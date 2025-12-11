const express = require("express");
const router = express.Router();
const db = require("../data/db");

router.post("/:courseId/lessons/:lessonId/complete", (req, res) => {
  const { courseId, lessonId } = req.params;
  const { userId } = req.body;

  const exists = db.completions.find(
    c =>
      c.userId === userId &&
      c.courseId === courseId &&
      c.lessonId === lessonId
  );

  if (exists) {
    return res.status(200).json({ message: "Lesson already completed (idempotent)" });
  }

  db.completions.push({ userId, courseId, lessonId });

  return res.status(201).json({ message: "Lesson marked as completed" });
});

module.exports = router;
