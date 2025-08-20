const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../../src/models/User');
const Device = require('../../src/models/Device');

const sampleUserId = new mongoose.Types.ObjectId();
const sampleDeviceId = new mongoose.Types.ObjectId();

const sampleUser = {
  _id: sampleUserId,
  name: 'Test User',
  email: 'test@example.com',
  password: 'testpass123', 
};

const sampleDevice = {
  _id: sampleDeviceId,
  name: 'Sample Device',
  type: 'light',
  status: 'active',
  owner_id: sampleUserId
};

const setupDatabase = async () => {
  await User.deleteMany();
  await Device.deleteMany();

  // Hash password here
  sampleUser.password = await bcrypt.hash(sampleUser.password, 10);
  sampleUser.tokens = [jwt.sign({ id: sampleUserId }, process.env.JWT_SECRET)];

  const user = new User(sampleUser);
  await user.save();

  await new Device(sampleDevice).save();
};

module.exports = {
  sampleUserId,
  sampleUser,
  sampleDevice,
  setupDatabase
};
