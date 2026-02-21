const jwt = require("jsonwebtoken");
const authModel = require('../models/authModel');

const login = async (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', email);

  // Admin login
  if (email === "admin@gmail.com" && password === "123456") {
    const token = jwt.sign(
      { id: 1, role: "admin", email, name: "Sovan Subedi" },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "Admin login successful",
      token,
      role: "admin",
      name: "Sovan Subedi"
    });
  }

  // Check if writer exists in database
  try {
    const writer = await authModel.findOne({ email, role: 'writer' });
    if (writer) {
      const token = jwt.sign(
        { id: writer._id, role: "writer", email, name: writer.name },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "1d" }
      );

      return res.json({
        success: true,
        message: "Writer login successful",
        token,
        role: "writer",
        name: writer.name
      });
    }
  } catch (error) {
    console.log('Database error:', error);
  }

  // User login
  if (email === "user@gmail.com" && password === "user123") {
    const token = jwt.sign(
      { id: 3, role: "user", email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      message: "User login successful",
      token,
      role: "user"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
};

const add_writer = async (req, res) => {
  try {
    const { name, email, role, category } = req.body;
    console.log('Adding writer to database:', { name, email, role, category });
    
    const newWriter = new authModel({
      name,
      email,
      role,
      category,
      password: '123456' // Default password
    });
    
    await newWriter.save();
    console.log('Writer saved to database:', newWriter._id);
    
    res.json({ message: "Writer added successfully", writer: newWriter });
  } catch (error) {
    console.log('Error adding writer:', error);
    res.status(500).json({ message: "Failed to add writer", error: error.message });
  }
};

const get_writers = async (req, res) => {
  console.log('=== GET_WRITERS CALLED ===');
  try {
    const writers = await authModel.find({ role: 'writer' }).select('-password');
    console.log('Found writers:', writers.length);
    res.json({ writers });
  } catch (error) {
    console.log('Error in get_writers:', error);
    res.status(500).json({ message: "Failed to fetch writers", error: error.message });
  }
};

const getWriterById = async (req, res) => {
  try {
    const { id } = req.params;
    const writer = await authModel.findById(id).select('-password');
    
    if (!writer) {
      return res.status(404).json({ message: "Writer not found" });
    }
    
    res.json({ writer });
  } catch (error) {
    console.log('Error fetching writer:', error);
    res.status(500).json({ message: "Failed to fetch writer", error: error.message });
  }
};

const update_writer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, category } = req.body;
    
    const updatedWriter = await authModel.findByIdAndUpdate(
      id,
      { name, email, role, category },
      { new: true }
    ).select('-password');
    
    if (!updatedWriter) {
      return res.status(404).json({ message: "Writer not found" });
    }
    
    res.json({ message: "Writer updated successfully", writer: updatedWriter });
  } catch (error) {
    console.log('Error updating writer:', error);
    res.status(500).json({ message: "Failed to update writer", error: error.message });
  }
};

const delete_writer = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedWriter = await authModel.findByIdAndDelete(id);
    
    if (!deletedWriter) {
      return res.status(404).json({ message: "Writer not found" });
    }
    
    res.json({ message: "Writer deleted successfully" });
  } catch (error) {
    console.log('Error deleting writer:', error);
    res.status(500).json({ message: "Failed to delete writer", error: error.message });
  }
};

const update_profile = (req, res) => {
  const { id } = req.params;
  const { name, email, category } = req.body;
  
  const updatedUser = { id, name, email, category, image: 'https://via.placeholder.com/150' };
  
  res.json({ 
    message: "Profile updated successfully", 
    updatedUser 
  });
};

const get_profile = (req, res) => {
  const { id } = req.params;
  
  const user = {
    name: 'Sovan Subedi',
    email: 'admin@gmail.com',
    category: 'Technology',
    image: 'https://via.placeholder.com/150'
  };
  
  res.json({ user });
};

const changePassword = (req, res) => res.json({ message: "Change password" });

module.exports = {
  login,
  add_writer,
  get_writers,
  getWriterById,
  update_writer,
  delete_writer,
  update_profile,
  get_profile,
  changePassword
};