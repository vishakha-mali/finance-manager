const express = require('express')
//router object
const router = express.Router()
const {loginController,registerController} = require('../controllers/userController')
//POST method for Login 
router.post('/login',loginController)

//POST method for register 
router.post('/register',registerController)
module.exports = router