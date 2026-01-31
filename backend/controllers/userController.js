const User = require('../models/users');
const bcrypt = require('bcrypt');
const SALT_ROUND = 10;
const jwt = require('jsonwebtoken')
const SECRET_KEY = '9f8c3a7b2e4d5f6a8b9c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2';

exports.getUsers = async (req, res) => {
    try{
       const user = await User.find();
       res.json(user)
    }catch(err){
       res.status(500).json({error: err.message})
    }
};

exports.addUsers = async (req, res) => {
    // update hased password
    req.body.password = await bcrypt.hash(req.body.password, SALT_ROUND)
    try{
        const useradd = await User(req.body);
        await useradd.save();
        res.status(201).json(useradd);
    }catch(err){
        res.status(500).json({error: err.message})
    }
}

exports.deleteUser = async (req, res) => {
    
    try{
        const deleteuser = await User.findOneAndDelete(req.params.userid);
        if(!deleteuser){
             res.status(404).json({error: 'User not found'})
        }
        res.status(201).json({message: 'User deleted successfully!!'})
    }catch(err){
        res.status(500).json({error: err.message})
    }
}

exports.updateUser = async(req, res) => {
  try{
       const updateuser = await User.findOneAndUpdate({userid: req.params.userid},  req.body, {new: true})
       if(!updateuser){
             res.status(404).json({error: 'User not found'})
        }
        res.status(201).json({message: 'User updated successfully!!'})
  }catch(err){
    res.status(500).json({error: err.message})
  }
}

exports.loginValidate = async(req, res) => {
    
     try{
       const userdata = await User.findOne({email: req.body.email})
        // user not found
        if(!userdata){
          return  res.status(404).json({error: 'User not found'})
        } 
        // password validate
        let isvalid = await bcrypt.compare(req.body.password, userdata.password)

        if(!isvalid){
          return res.status(401).json({error: 'Invalid password'})
        }

        // created a token with secret key and expire in 1h
        let token = jwt.sign({userid: userdata.userid, email: userdata.email}, SECRET_KEY, {expiresIn: '1h'})
        // Send JWT in HttpOnly cookie
        res.cookie("token", token, {
            httpOnly: true,   // cannot be accessed via JS
            secure: false,     // only over HTTP
            sameSite: "lax", // CSRF protection
            maxAge: 60 * 60 * 1000 // 1 hour
        });
        res.status(201).json({message: 'Login success'});
        // res.status(201).json({message: 'Login success', jwttoken: token});
  }catch(err){
    res.status(500).json({error: err.message})
  }
}
