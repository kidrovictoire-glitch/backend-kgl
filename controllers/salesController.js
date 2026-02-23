const Sale = require('../models/sales');

const isAlphaNum = (s) => /^[A-Za-z0-9 ]+$/.test(s);
const isPhone = (s) => /^\+?\d{9,15}$/.test(s);
const isNIN = (s) => /^[A-Z0-9]{6,20}$/i.test(s);

const createCashSale = async (req, res) => {
    const { produceName, tonnage, amountPaid, buyerName, salesAgentName, date, time } = req.body;
    if (!produceName || !tonnage || !amountPaid || !buyerName || !salesAgentName || !date || !time) return res.status(400).json({ message: 'Missing required fields' });
    if (!isAlphaNum(produceName)) return res.status(400).json({ message: 'Produce name invalid' });
    if (Number(tonnage) < 100) return res.status(400).json({ message: 'Tonnage must be at least 100kg' });
    if (Number(amountPaid) < 10000) return res.status(400).json({ message: 'Amount paid must be at least 10000 UgX' });
    if (!isAlphaNum(buyerName) || buyerName.length < 2) return res.status(400).json({ message: 'Buyer name invalid' });
    if (!isAlphaNum(salesAgentName) || salesAgentName.length < 2) return res.status(400).json({ message: 'Sales agent name invalid' });
    try {
        const sale = new Sale({ saleType: 'cash', produceName, tonnage, amountPaid, buyerName, salesAgentName, date: new Date(date) });
        await sale.save();
        return res.status(201).json({ message: 'Cash sale recorded', sale });
    } catch (err) {
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
};

const createCreditSale = async (req, res) => {
    const { buyerName, nationalID, location, contacts, amountDue, salesAgentName, dueDate, produceName, produceType, tonnage, dispatchDate } = req.body;
    if (!buyerName || !nationalID || !location || !contacts || !amountDue || !salesAgentName || !dueDate || !produceName || !produceType || !tonnage || !dispatchDate) return res.status(400).json({ message: 'Missing required fields' });
    if (!isAlphaNum(buyerName) || buyerName.length < 2) return res.status(400).json({ message: 'Buyer name invalid' });
    if (!isNIN(nationalID)) return res.status(400).json({ message: 'Invalid NIN format' });
    if (!isAlphaNum(location) || location.length < 2) return res.status(400).json({ message: 'Location invalid' });
    if (!isPhone(contacts)) return res.status(400).json({ message: 'Invalid contact phone' });
    if (Number(amountDue) < 10000) return res.status(400).json({ message: 'Amount due must be at least 10000 UgX' });
    if (!isAlphaNum(salesAgentName) || salesAgentName.length < 2) return res.status(400).json({ message: 'Sales agent name invalid' });
    try {
        const sale = new Sale({
            saleType: 'credit',
            buyerName,
            nationalID,
            location,
            contacts,
            amountDue,
            salesAgentName,
            dueDate: new Date(dueDate),
            produceName,
            produceType,
            tonnage,
            dispatchDate: new Date(dispatchDate)
        });
        await sale.save();
        return res.status(201).json({ message: 'Credit sale recorded', sale });
    } catch (err) {
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
};

module.exports = { createCashSale, createCreditSale };
