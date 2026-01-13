const express = require('express');
const CourseController = require('../controllers/CourseController');
const router = express.Router();


router.get('/course', CourseController.getAllCourses);
router.post('/create', CourseController.addCourse);
router.put('/update/:id', CourseController.updateCourse);
router.delete('/delete/:id', CourseController.deleteCourse);


module.exports = router;