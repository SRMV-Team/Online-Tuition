// const mongoose = require("mongoose");

// const studentSchema = new mongoose.Schema({
//   salutation: String,
//   firstName: String,
//   lastName: String,
//   mobile: String,
//   timezone: String,
//   email: { type: String, unique: true },
//   password: String,
//   class: String,
//   group: String,
//   syllabus: String
// });

// module.exports = mongoose.model("Student", studentSchema);



const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  salutation: String,
  firstName: String,
  lastName: String,
  email: String,
  class: String,
  group: String,
  registeredAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Paid', 'Unpaid'],
    default: 'Unpaid'
  },
  approvalStatus: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  emisNumber: String,
  proof: String
});

module.exports = mongoose.model('Student', studentSchema);
