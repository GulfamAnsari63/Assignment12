const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController'); // [cite: 75, 76]

 
router.get('/', studentController.getAllStudents); // 


router.get('/add', (req, res) => {
    res.status(200).json({ message: "Ready to accept POST data at /students/add" }); // 
});


router.post('/add', studentController.createStudent); // 


router.get('/view/:id', studentController.getStudentById); // 


router.get('/edit/:id', (req, res) => {
    res.status(200).json({ message: `Ready to accept update data via POST at /students/update/${req.params.id}` }); // 
});


router.post('/update/:id', studentController.updateStudent); // 


router.get('/delete/:id', studentController.deleteStudent); // 

module.exports = router;


// GET /students
// GET /students/add 
// GET /students/view/:id 
// GET /students/edit/:id
// POST /students/update/:id 
// GET /students/delete/:id 
// search  GET http://localhost:6900/students?city=Boston