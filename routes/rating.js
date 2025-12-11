const express = require("express");
const router = express.Router();
const db = require("../data/db");

// POST /courses/:courseId/rating
router.post("/:courseId/rating", (req, res) => {
  const { courseId } = req.params;
  const { userId, rating } = req.body;

  // Check valid rating
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  // Check if user is enrolled
  const isEnrolled = db.enrollments.some(
    e => e.userId === userId && e.courseId === courseId
  );

  if (!isEnrolled) {
    return res.status(403).json({ message: "User must be enrolled to rate" });
  }

  // Check if already rated
  const alreadyRated = db.ratings.find(
    r => r.userId === userId && r.courseId === courseId
  );

  if (alreadyRated) {
    return res.status(409).json({ message: "User already rated this course" });
  }

  // Save rating
  db.ratings.push({ userId, courseId, rating });

  return res.status(201).json({ message: "Rating added successfully" });
});

// GET /courses/:courseId/rating
router.get("/:courseId/rating", (req, res) => {
  const { courseId } = req.params;

  const courseRatings = db.ratings.filter(r => r.courseId === courseId);

  if (courseRatings.length === 0) {
    return res.json({
      courseId,
      averageRating: 0,
      ratings: []
    });
  }

  const avg =
    courseRatings.reduce((sum, r) => sum + r.rating, 0) /
    courseRatings.length;

  return res.json({
    courseId,
    averageRating: avg.toFixed(2),
    ratings: courseRatings
  });
});

module.exports = router;
