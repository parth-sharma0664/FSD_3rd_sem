import Transaction from "../models/Transaction.js";

export const getTransactions = async (req, res, next) => {
  try {
    const { search, type, category, startDate, endDate, page = 1, limit = 20 } = req.query;
    const query = { user: req.user._id };
    if (type && type !== "all") query.type = type;
    if (category && category !== "all") query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { notes: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));
    const total = await Transaction.countDocuments(query);
    const transactions = await Transaction.find(query)
      .sort({ date: -1, createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);
    res.json({ transactions, page: pageNum, pages: Math.ceil(total / limitNum) || 1, total });
  } catch (err) { next(err); }
};

export const getTransactionById = async (req, res, next) => {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: "Transaction not found" });
    res.json(tx);
  } catch (err) { next(err); }
};

export const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, notes } = req.body;
    const tx = await Transaction.create({
      user: req.user._id,
      title,
      amount: Number(amount),
      type,
      category,
      date: date || Date.now(),
      notes,
    });
    res.status(201).json(tx);
  } catch (err) { next(err); }
};

export const updateTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: "Transaction not found" });
    const { title, amount, type, category, date, notes } = req.body;
    if (title !== undefined) tx.title = title;
    if (amount !== undefined) tx.amount = Number(amount);
    if (type !== undefined) tx.type = type;
    if (category !== undefined) tx.category = category;
    if (date !== undefined) tx.date = date;
    if (notes !== undefined) tx.notes = notes;
    const updated = await tx.save();
    res.json(updated);
  } catch (err) { next(err); }
};

export const deleteTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: "Transaction not found" });
    await tx.deleteOne();
    res.json({ message: "Transaction deleted" });
  } catch (err) { next(err); }
};
