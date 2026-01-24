
const express = require('express')
const { 
    registerController,
     loginController ,
     currentUserController,
    } = require('../controller/authController');
//const router = require('./testRoutes')

const authMiddelware = require("../middlewares/authMiddelware");

//error one
//const { currentUserController } = require('../controller/currentUserController');


const router = express.Router()

//routes
//REGITER || POST
router.post('/register', registerController);

//LOGIN || POST
router.post('/login',loginController);

//GET CURRENT USER || GET 
router.get('/current-user',authMiddelware,currentUserController);

module.exports = router;
