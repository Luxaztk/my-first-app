import express from 'express';
import homeController from '../controllers/homeController';

let route = express.Router();

let initWebRoutes = (app) => {
  route.get('/', homeController.getHomePage);
  route.get('/about', homeController.getAboutPage);
  route.get('/crud', homeController.getCRUD);

  route.post('/create-user', homeController.createUser);
  route.get('/get-crud', homeController.displayGetCRUD);
  route.get('/edit-crud', homeController.getEditCRUD);

  route.post('/put-crud', homeController.putCRUD);
  route.post('/delete-crud', homeController.deleteCRUD);

  return app.use('/', route);
};

export default initWebRoutes;
