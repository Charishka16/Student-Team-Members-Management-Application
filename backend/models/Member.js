const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  roll: {
    type: String,
    required: [true, 'Roll Number is required'],
    trim: true
  },
  year: {
    type: String,
    required: [true, 'Year is required']
  },
  degree: {
    type: String,
    required: [true, 'Degree is required']
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true
  },
  project: {
    type: String,
    trim: true
  },
  hobbies: {
    type: String,
    trim: true
  },
  certificate: {
    type: String,
    trim: true
  },
  internship: {
    type: String,
    trim: true
  },
  aboutAim: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
