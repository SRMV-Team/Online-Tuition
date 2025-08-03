const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const Teacher = require("../models/Teacher");
const nodemailer = require("nodemailer");

// Utility: Create transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ✅ Register Admin
router.post("/register", upload.single("logo"), async (req, res) => {
  const { instituteName, email, password } = req.body;
  const logoFile = req.file;

  try {
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      instituteName,
      email,
      password: hashedPassword,
      logo: logoFile ? logoFile.filename : null
    });

    await newAdmin.save();

    res.status(200).json({ message: "Admin registered successfully" });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Login Admin
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name
      }
    });
  } catch (error) {
    console.error("Error in admin login:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Get pending teachers
router.get("/teachers/pending", async (req, res) => {
  try {
    const unapproved = await Teacher.find({ isApproved: false });
    res.json(unapproved);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch teachers" });
  }
});

// ✅ Get teacher by ID
router.get("/teachers/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: "Error fetching teacher" });
  }
});

// ✅ Approve or Reject Teacher + send approval email
router.put("/teachers/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const teacher = await Teacher.findByIdAndUpdate(
      id,
      { isApproved: status },
      { new: true }
    );

    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    // Send email if approved
    if (status === true) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: teacher.email,
        subject: "Approval as Teacher – Welcome Onboard!",
        text: `Dear ${teacher.salutation} ${teacher.firstName},

We are pleased to inform you that your application has been reviewed and approved. Welcome to our teaching team!

At this stage, your account has been activated and is now eligible for class and subject assignment by the admin.

Next Steps:
- Please wait while your teaching class and subjects are assigned.
- You will receive a separate confirmation email with the full details of your teaching responsibilities.

We are excited to have you onboard and look forward to your contributions in shaping young minds.

If you have any questions or require assistance, feel free to reach out to us at ${process.env.EMAIL_USER}.

Warm regards,  
Admin Team  
[Your Tuition Platform Name]`
      };

      await transporter.sendMail(mailOptions);
    }

    res.json({ message: `Teacher ${status ? "approved" : "rejected"}`, teacher });
  } catch (error) {
    console.error("Approval error:", error);
    res.status(500).json({ message: "Failed to update status or send email" });
  }
});

// ✅ Assign class + subjects to teacher & send assignment email
router.post("/teachers/:id/assign", async (req, res) => {
  const { id } = req.params;
  const { classAssigned, subjects } = req.body;

  try {
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    teacher.classAssigned = classAssigned;
    teacher.subjects = subjects;
    await teacher.save();
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: teacher.email,
      subject: "Teaching Assignment Confirmation",
      text: `Dear ${teacher.salutation} ${teacher.firstName},

Congratulations!

We are pleased to inform you that your application has been approved. You have officially been onboarded as a teacher on our platform.

Please find your teaching assignment details below:

📚 Assigned Class: ${classAssigned}
📖 Assigned Subject${subjects.length > 1 ? 's' : ''}: ${subjects.join(", ")}

We believe your expertise in ${subjects.join(", ")} will greatly benefit the students, and we are excited to have you join our dedicated faculty team.

Next Steps:
- You may now log in to your dashboard to view class schedules.
- A coordinator will reach out to you shortly regarding onboarding instructions and resource materials.

If you have any questions, feel free to reach out to the admin team at ${process.env.EMAIL_USER}.

We look forward to a great academic journey together.

Warm regards,  
Admin Team  
[Your Tuition Platform Name]`
    };


    await transporter.sendMail(mailOptions);

    res.json({ message: "Assignment confirmed and email sent", teacher });
  } catch (error) {
    console.error("Assignment email error:", error);
    res.status(500).json({ message: "Failed to assign or send email" });
  }
});

// Get approved and assigned teachers
router.get('/teachers/approved', async (req, res) => {
  try {
    const approved = await Teacher.find({
      isApproved: true,
      classAssigned: { $exists: true, $ne: null },
      subjects: { $exists: true, $not: { $size: 0 } }
    });

    res.json(approved);
  } catch (err) {
    console.error("Error fetching approved teachers:", err);
    res.status(500).json({ message: "Failed to fetch approved teachers" });
  }
});

module.exports = router;


