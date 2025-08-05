const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Teacher = require('../models/Teacher'); // You'll create this
const multer = require('multer');
const jwt = require('jsonwebtoken');

// Multer setup to handle degree certificate uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// POST /api/teacher/register
router.post('/register', upload.single('degreeCertificate'), async (req, res) => {
  const {
    salutation,
    firstName,
    lastName,
    mobile,
    timezone,
    email,
    password,
    preferredSubjects
  } = req.body;

  try {
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle preferredSubjects as array
    let subjectsArray = [];
    if (preferredSubjects) {
      if (Array.isArray(preferredSubjects)) {
        subjectsArray = preferredSubjects;
      } else if (typeof preferredSubjects === 'string') {
        subjectsArray = preferredSubjects.split(',').map(s => s.trim()).filter(s => s);
      }
    }

    const newTeacher = new Teacher({
      salutation,
      firstName,
      lastName,
      email,
      mobile,
      timezone,
      password: hashedPassword,
      preferredSubjects: subjectsArray,
      proof: req.file ? req.file.filename : null,
      isActive: true
    });

    await newTeacher.save();
    res.status(200).json({ message: 'Registration successful. Await admin approval.' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/teacher/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const teacher = await Teacher.findOne({ email });
    if (!teacher) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    // You can create a token if needed
    // const token = jwt.sign({ id: teacher._id }, 'your_jwt_secret', { expiresIn: '1h' });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      teacher: {
        id: teacher._id,
        email: teacher.email,
        isApproved: teacher.isApproved, // used in frontend
        name: teacher.firstName + ' ' + teacher.lastName,
      }
    });
  } catch (error) {
    console.error('Error in teacher login:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


module.exports = router;
