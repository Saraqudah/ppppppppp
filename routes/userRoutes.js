const express = require('express')
const {register,login} = 
require('../controllers/userController')


// ---------------- AUTH ROUTES ----------------
// Register
const router = express.Router()

router.post("/register",register); 

// Login
router.post("/login",login)
module.exports = router 
