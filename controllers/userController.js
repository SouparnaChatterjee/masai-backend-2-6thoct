const User = require("../models/User");

// Create a new user
exports.addUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    next(err);
  }
};

// Add a profile to user
exports.addProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { profileName, url } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.profiles.push({ profileName, url });
    await user.save();
    res.status(200).json({ message: "Profile added", user });
  } catch (err) {
    next(err);
  }
};

// Get all users (optional filter by profile)
exports.getUsers = async (req, res, next) => {
  try {
    const { profile } = req.query;
    let users;
    if (profile) {
      users = await User.find({ "profiles.profileName": profile });
    } else {
      users = await User.find();
    }
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// Search user and profile
exports.searchUser = async (req, res, next) => {
  try {
    const { name, profile } = req.query;
    const user = await User.findOne({ name });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (profile) {
      const prof = user.profiles.find(p => p.profileName === profile);
      if (prof) return res.json({ user, profile: prof });
      return res.json({ message: "User found, but profile not found", user });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// Update profile URL
exports.updateProfile = async (req, res, next) => {
  try {
    const { userId, profileName } = req.params;
    const { url } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const profile = user.profiles.find(p => p.profileName === profileName);
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    profile.url = url;
    await user.save();
    res.json({ message: "Profile updated", user });
  } catch (err) {
    next(err);
  }
};

// Delete a profile
exports.deleteProfile = async (req, res, next) => {
  try {
    const { userId, profileName } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.profiles = user.profiles.filter(p => p.profileName !== profileName);
    await user.save();
    res.json({ message: "Profile deleted", user });
  } catch (err) {
    next(err);
  }
};
