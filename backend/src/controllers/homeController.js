import db from '../models/index.js';
import CRUDService from '../services/CRUDService.js';

let getHomePage = async (req, res) => {
  let data = await db.User.findAll();
  try {
    return res.render('homepage.ejs', {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.log(error);
  }
};

let getAboutPage = (req, res) => {
  return res.render('about.ejs');
};

let getCRUD = (req, res) => {
  return res.render('crud.ejs');
};

let createUser = async (req, res) => {
  await CRUDService.createNewUser(req.body);
  return res.redirect('/get-crud');
};

let displayGetCRUD = async (req, res) => {
  let data = await CRUDService.getAllUsers();
  return res.render('displayCRUD.ejs', {
    dataTable: data,
  });
};

let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    let userData = await CRUDService.getUserInfoById(userId);
    return res.render('editCRUD.ejs', {
      user: userData,
    });
  } else {
    return res.send('User not found');
  }
};

let putCRUD = async (req, res) => {
  let data = req.body;
  await CRUDService.updateUserData(data);
  return res.redirect('/get-crud');
};

let deleteCRUD = async (req, res) => {
  let id = req.query.id;
  if (!id) {
    return res.send('User not found');
  }
  await CRUDService.deleteUserById(id);
  return res.redirect('/get-crud');
};

module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  createUser: createUser,
  displayGetCRUD: displayGetCRUD,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
