const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

function generateToken(id){
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req,res)=>{
  try{
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User exists' });
    const user = await User.create({ name, email, password });
    res.json({ user: { id: user._id, name: user.name, email: user.email }, token: generateToken(user._id) });
  }catch(err){ res.status(500).json({ message: err.message }); }
});

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && await user.matchPassword(password)) {
      return res.json({ user: { id: user._id, name: user.name, email: user.email }, token: generateToken(user._id) });
    }
    res.status(401).json({ message: 'Invalid credentials' });
  }catch(err){ res.status(500).json({ message: err.message }); }
});

module.exports = router;
