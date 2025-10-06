const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ errors: messages });
  }

  if (err.code === 11000) { // Duplicate email
    return res.status(400).json({ message: "Email already exists" });
  }

  res.status(500).json({ message: "Server Error" });
};

module.exports = errorHandler;
