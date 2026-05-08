const express = require('express');
const Router = express.Router();
const userController = require('../controllers/userController');

Router.post('/createuser',userController.create);
Router.post('/login',userController.login);


module.exports = Router;
