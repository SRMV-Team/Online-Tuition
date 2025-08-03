// const mongoose = require('mongoose');

// const teacherSchema = new mongoose.Schema({
//   salutation: String,
//   firstName: String,
//   lastName: String,
//   mobile: String,
//   timezone: String,
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   isApproved: { type: Boolean, default: false } // Admin approval
// });

// module.exports = mongoose.model('Teacher', teacherSchema);


// models/Teacher.js
const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  salutation: String,
  firstName: String,
  lastName: String,
  email: String,
  mobile: String,
  timezone: String,
  password: String,
  preferredSubject: String,
  proof: String, // stores uploaded file name
  isApproved: {
    type: Boolean,
    default: false
  },
  classAssigned: String,
  subjects: [String]
});

module.exports = mongoose.model('Teacher', teacherSchema);
