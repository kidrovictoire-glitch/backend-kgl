const Procurement = require('../models/procurement');

const isAlpha = (s) => /^[A-Za-z ]+$/.test(s);
const isAlphaNum = (s) => /^[A-Za-z0-9 ]+$/.test(s);
const isPhone = (s) => /^\+?\d{9,15}$/.test(s);

const createProcurement = async (req, res) => {
    const { produceName, produceType, date, time, tonnage, cost, dealerName, branch, contact, sellingPrice } = req.body;
    if (!produceName || !produceType || !date || !time || !tonnage || !cost || !dealerName || !branch || !contact || !sellingPrice) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    if (!isAlphaNum(produceName)) return res.status(400).json({ message: 'Produce name must be alpha-numeric' });
    if (!isAlpha(produceType) || produceType.length < 2) return res.status(400).json({ message: 'Produce type must be alphabetic and at least 2 characters' });
    if (Number(tonnage) < 100) return res.status(400).json({ message: 'Tonnage must be at least 100kg' });
    if (Number(cost) < 10000) return res.status(400).json({ message: 'Cost must be at least 10000 UgX' });
    if (!isAlphaNum(dealerName) || dealerName.length < 2) return res.status(400).json({ message: 'Dealer name invalid' });
    if (!['Maganjo', 'Matugga'].includes(branch)) return res.status(400).json({ message: 'Invalid branch' });
    if (!isPhone(contact)) return res.status(400).json({ message: 'Invalid contact phone' });
    try {
        const p = new Procurement({
            produceName,
            produceType,
            date: new Date(date),
            time,
            tonnage,
            cost,
            dealerName,
            branch,
            contact,
            sellingPrice
        });
        await p.save();
        return res.status(201).json({ message: 'Procurement recorded', procurement: p });
    } catch (err) {
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
};

module.exports = { createProcurement };
