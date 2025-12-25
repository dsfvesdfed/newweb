const express = require("express");
const User = require("../models/Users");
const router = express();
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config();


// Inscription de l'utilisateur  
router.post('/register', async (req, res) => {  
  const { username, password } = req.body;  
    
  try {  
    let user = await User.findOne({ username });  
    if (user) {  
      return res.status(400).json({ success: false, message: 'User already exists' });  
    }  
    
    user = new User({ username, password });  
    console.log(user); 
    await user.save();  
      
    // Générer un token JWT  
    const payload = { user: { id: user.id } };  
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });  
      
    res.status(201).json({ success: true, token });  
  } catch (error) {  
    console.error(error);  
    res.status(500).json({ success: false, message: 'Server error' });  
  }  
});  
// Connexion de l'utilisateur  
router.post('/login', async (req, res) => {  
  const { username, password } = req.body;  
  
  try {  
    let user = await User.findOne({ username });  
    if (!user) {  
      return res.status(400).json({ success: false, message: 'Invalid credentials' });  
    }  
  
    const isMatch = await user.comparePassword(password);  
 
    if (!isMatch) {  
      return res.status(400).json({ success: false, message: 'Invalid credentials' });  
    }  
     
    const payload = { user: { id: user.id } };  
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });  
    res.json({ success: true, token });  
  } catch (error) {  
    console.error(error);  
    res.status(500).json({ success: false, message: 'Server error' });  
  }  
});  
// Info user connecté 
router.use('/me', async (req, res) => { 
  const authHeader = req.header('Authorization'); 
 
  if (!authHeader || !authHeader.startsWith('Bearer ')) { 
    return res 
      .status(401) 
      .json({ success: false, message: 'No token, authorization denied' }); 
  } 
 
  try { 
    const token = authHeader.split(' ')[1]; 
    const decoded = jwt.verify(token, process.env.JWT_SECRET); 
 
    return res.status(200).json({ 
      success: true, 
      user: { 
        id: decoded.id, 
      }, 
    }); 
 
  } catch (error) { 
    return res 
      .status(401) 
      .json({ success: false, message: 'Token is not valid' }); 
  } 
}); 
 
module.exports = router;