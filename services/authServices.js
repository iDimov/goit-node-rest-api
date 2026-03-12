import { User } from "../db/sequelize.js";

async function findUserByEmail(email) {
  return User.findOne({ where: { email } });
}

async function findUserById(id) {
  return User.findByPk(id);
}

async function createUser(email, hashedPassword, avatarURL) {
  return User.create({ email, password: hashedPassword, avatarURL });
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

export default {
  findUserByEmail,
  findUserById,
  createUser,
  updateToken,
  updateSubscription,
  updateAvatar,
};
