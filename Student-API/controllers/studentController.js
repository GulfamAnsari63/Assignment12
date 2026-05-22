const Student = require('../models/Student');

// 1. Get all students AND Search features
exports.getAllStudents = async (req, res) => {
  try {
    const { name, course, city } = req.query;
    let query = {};

    // Implement Search filter if query parameters are provided
    if (name) query.name = { $regex: name, $options: 'i' };     
    if (course) query.course = { $regex: course, $options: 'i' };
    if (city) query.city = { $regex: city, $options: 'i' };

    const students = await Student.find(query);
    return res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Create Student
exports.createStudent = async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    return res.status(201).json({ success: true, message: "Student registered successfully", data: newStudent });
  } catch (error) {
    // Handling MongoDB unique roll number constraint or Mongoose validations
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Roll number must be unique." });
    }
    return res.status(400).json({ success: false, message: error.message });
  }
};

// 3. View Single Student
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, data: student });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }
};

// 4. Update Student
exports.updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } // runValidators ensures updates respect schema rules
    );
    
    if (!updatedStudent) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, message: "Student updated successfully", data: updatedStudent });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Roll number must be unique." });
    }
    return res.status(400).json({ success: false, message: error.message });
  }
};

// 5. Delete Student
exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, message: "Student record deleted successfully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }
};