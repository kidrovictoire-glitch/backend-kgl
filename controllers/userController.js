const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    const { username, password, role } = req.body;
    if (!username || !password || !role) return res.status(400).json({ message: 'Missing fields' });
    if (!['Manager', 'Sales Agent'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    try {
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ message: 'User already exists' });
        const hash = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hash, role });
        await user.save();
        return res.status(201).json({ message: 'User created' });
    } catch (err) {
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const login = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Missing credentials' });
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
        const payload = { id: user._id, username: user.username, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
        return res.status(200).json({ token, user: payload });
    } catch (err) {
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { register, login };
