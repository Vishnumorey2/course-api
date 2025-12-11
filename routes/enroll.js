const express = require("express");// import express
const router = express.Router();//has all the api routes
const db = require("../data/db");// fake database

// creating post route for enrolling user in a course with courseId /enroll is appended to the path
router.post("/:courseId/enroll", (req, res) => {
  const { courseId } = req.params;// gets courseid from url params
  const { userId } = req.body;// gets user id from request body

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
