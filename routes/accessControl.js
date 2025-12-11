const express = require("express");
const router = express.Router();
const db = require("../data/db");

// GET /courses/:courseId/lessons
router.get("/:courseId/lessons", (req, res) => {
  const { courseId } = req.params;
  // why in query? because it's a GET request
  const { userId } = req.query; // userId sent as query parameter 

  // Check if user is enrolled
  const isEnrolled = db.enrollments.some(
    e => e.userId === userId && e.courseId === courseId
  );

  if (!isEnrolled) {
    return res.status(403).json({ message: "Forbidden: User not enrolled" });
  }

  // Get lessons for the course
  const lessons = db.lessons[courseId] || [];

  return res.json({
    courseId,
    lessons
  });
});

module.exports = router;
