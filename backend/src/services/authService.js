import User from '../models/User.js';

export const createUser = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new Error('Email already in use');
  }

  const user = new User(userData);
  await user.save();

  // Return user without password
  return user.toObject({ versionKey: false });
};

export const getUserByEmail = async (email) => {
  return await User.findOne({ email }).select('+password');
};

export const getUserById = async (id) => {
  return await User.findById(id);
};

export const updateUser = async (id, updateData) => {
  // Prevent password updates through this method
  delete updateData.password;

  const user = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  return user;
};
