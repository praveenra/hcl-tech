const express = require('express');
const router = express.Router();
const {getUsers, addUsers, deleteUser, updateUser, loginValidate} =  require('../controllers/userController');
const  verifyToken  =  require('../middlewares/loginvalidate');

router.get('/getusers', verifyToken , getUsers);
router.post('/addusers', addUsers);
router.delete('/removeuser/:userid', deleteUser);
router.put('/updateuser/:userid', updateUser);
router.post('/loginvalidate', loginValidate);

module.exports = router