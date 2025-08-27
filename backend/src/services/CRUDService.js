import bcrypt from 'bcryptjs';
import db from '../models/index.js';
import { resolve } from 'path';
import { where } from 'sequelize';

const salt = bcrypt.genSaltSync(10);
const specialCharRegex = /[!@#$%^&*(),.?":{}|<>_\-\\[\];'`~]/;
const numberRegex = /[0-9]/;

let createNewUser = async (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashedPassword = await hashUserPassword(data.password, data.confirmPassword);
      await db.User.create({
        email: data.email,
        password: hashedPassword,
        fullName: data.fullName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender,
        roleId: data.roleId,
      });
      resolve('User created successfully!');
    } catch (error) {
      reject(error);
    }
  });
};

let hashUserPassword = (password, confirmPassword) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (password !== confirmPassword) {
        return reject(new Error('Passwords do not match'));
      }
      if (password.length < 8 || !password || !confirmPassword) {
        return reject(new Error('Password must be at least 8 characters long'));
      }
      if (!specialCharRegex.test(password) || !numberRegex.test(password)) {
        return reject(new Error('Password must contain at least one special character and one number'));
      }
      let hash = await bcrypt.hash(password, salt);
      resolve(hash);
    } catch (error) {
      reject(error);
    }
  });
};

let getAllUsers = () => {
  return new Promise(async (resolve, reject) => {
    try {
      let users = await db.User.findAll({ raw: true });
      resolve(users);
    } catch (error) {
      reject(error);
    }
  });
};

let getUserInfoById = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: userId },
        raw: true,
      });
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    } catch (e) {
      reject(e);
    }
  });
};

let updateUserData = (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: data.id },
      });
      if (user) {
        user.fullName = data.fullName;
        user.address = data.address;
        user.phoneNumber = data.phoneNumber;
        await user.save();
        resolve();
      } else {
        return reject(new Error('User not found'));
      }
    } catch (error) {
      console.log(error);
    }
  });
};

let deleteUserById = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: userId },
      });
      if (user) {
        await user.destroy();
        resolve();
      } else {
        reject(new Error('User not found'));
      }
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = {
  createNewUser: createNewUser,
  getAllUsers: getAllUsers,
  getUserInfoById: getUserInfoById,
  updateUserData: updateUserData,
  deleteUserById: deleteUserById,
};
