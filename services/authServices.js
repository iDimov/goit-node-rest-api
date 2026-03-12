import { User } from "../db/sequelize.js";

async function findUserByEmail(email) {
  return User.findOne({ where: { email } });
}

async function findUserById(id) {
  return User.findByPk(id);
}

async function findUserByVerificationToken(verificationToken) {
  return User.findOne({ where: { verificationToken } });
}

async function createUser(email, hashedPassword, avatarURL, verificationToken) {
  return User.create({ email, password: hashedPassword, avatarURL, verificationToken });
}

async function updateToken(userId, token) {
  return User.update({ token }, { where: { id: userId } });
}

async function updateSubscription(userId, subscription) {
  const user = await User.findByPk(userId);
  if (!user) return null;
  return user.update({ subscription });
}

async function updateAvatar(userId, avatarURL) {
  const user = await User.findByPk(userId);
  if (!user) return null;
  return user.update({ avatarURL });
}

async function verifyUser(userId) {
  return User.update({ verify: true, verificationToken: null }, { where: { id: userId } });
}

export default {
  findUserByEmail,
  findUserById,
  findUserByVerificationToken,
  createUser,
  updateToken,
  updateSubscription,
  updateAvatar,
  verifyUser,
};
