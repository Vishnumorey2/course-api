const express = require("express");
const router = express.Router();
const db = require("../data/db");

router.get("/:userId/courses/:courseId/progress", (req, res) => {
  const { userId, courseId } = req.params;

  const completedLessons = db.completions.filter(
    c => c.userId === userId && c.courseId === courseId
  );

  return res.json({
    userId,
    courseId,
    completedLessonsCount: completedLessons.length,
    lessons: completedLessons
  });
});

module.exports = router;
