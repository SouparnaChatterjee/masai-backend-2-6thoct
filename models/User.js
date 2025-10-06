const mongoose = require('mongoose');
const validator = require('validator');

// Profile schema (nested)
const profileSchema = new mongoose.Schema({
  profileName: {
    type: String,
    required: [true, "Profile name is required"],
    enum: {
      values: ["fb", "twitter", "github", "instagram"],
      message: "{VALUE} is not a valid profile"
    }
  },
  url: {
    type: String,
    required: [true, "Profile URL is required"],
    validate: [validator.isURL, "Invalid URL format"]
  }
});

// User schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"] },
  email: { 
    type: String, 
    required: [true, "Email is required"], 
    unique: true, 
    validate: [validator.isEmail, "Invalid email format"]
  },
  password: { 
    type: String, 
    required: [true, "Password is required"], 
    minlength: [6, "Password must be at least 6 characters"] 
  },
  profiles: [profileSchema]
});

const User = mongoose.model("User", userSchema);
module.exports = User;
