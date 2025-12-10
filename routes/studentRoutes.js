const express = require('express')
const requireAuth = require('../middleware/requireAuth')
const { readStudents,
    createStudent,
    updateStudent,
    deleteStudent } =
    require('../controllers/studentController')
const router = express.Router()
router.use(requireAuth)

// Get only user's students
router.get("/students", readStudents);

// Create student with userId
router.post("/students", createStudent);

// Delete only your own student
router.delete("/students/:id", deleteStudent);

// Update only your own student
router.put("/students/:id", updateStudent);
module.exports = router