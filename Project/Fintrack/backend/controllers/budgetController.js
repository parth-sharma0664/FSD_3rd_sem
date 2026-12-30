import Budget from "../models/Budget.js";
import Transaction from "../models/Transaction.js";

export const getBudgets = async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month) || now.getMonth() + 1;
    const year = Number(req.query.year) || now.getFullYear();
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59, 999);
    const [budgets, spentAgg] = await Promise.all([
      Budget.find({ user: req.user._id, month, year }).sort({ category: 1 }),
      Transaction.aggregate([
        { $match: { user: req.user._id, type: "expense", date: { $gte: start, $lte: end } } },
        { $group: { _id: "$category", total: { $sum: "$amount" } } },
      ]),
    ]);
    const spentMap = Object.fromEntries(spentAgg.map((s) => [s._id, s.total]));
    const enriched = budgets.map((b) => {
      const spent = spentMap[b.category] || 0;
      const remaining = Math.max(0, b.limit - spent);
      const overspent = Math.max(0, spent - b.limit);
      const percentage = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;
      const status = spent > b.limit ? "exceeded" : percentage >= 80 ? "warning" : "on_track";
      return { ...b.toObject(), spent, remaining, overspent, percentage, status };
    });
    res.json({ budgets: enriched, month, year });
  } catch (err) { next(err); }
};

export const upsertBudget = async (req, res, next) => {
  try {
    const now = new Date();
    const { category, limit, month, year } = req.body;
    const m = Number(month) || now.getMonth() + 1;
    const y = Number(year) || now.getFullYear();
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month: m, year: y },
      { $set: { limit: Number(limit) } },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(budget);
  } catch (err) { next(err); }
};

export const deleteBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, user: req.user._id });
    if (!budget) return res.status(404).json({ message: "Budget not found" });
    await budget.deleteOne();
    res.json({ message: "Budget deleted" });
  } catch (err) { next(err); }
};
