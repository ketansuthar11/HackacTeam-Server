const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signup = async(req, res) => {
    const {fullname, email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists', success: false });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({fullname, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', success: true });
    } catch (error) {
        res.status(500).json({ message: 'Server error', success: false });
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials', success: false });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials', success: false });
        }
        const token = jwt.sign({
            id:user._id,
            role:user.role
        },process.env.JWT_SECRET,{expiresIn:'7d'});
        const {password:_,...userData} = user._doc;
        res.status(200).json({ message: 'Login successful',data:{user:userData,token}});
    } catch (error) {
        res.status(500).json({ message: 'Server error', success: false });
    }
}

module.exports = {
    signup,
    login
};