import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";

export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    const monthStart = new Date(year, month - 1, 1);
    const monthEnd = new Date(year, month, 0, 23, 59, 59, 999);
    const sixMonthsAgo = new Date(year, month - 6, 1);

    const [totalsAgg, categoryAgg, trendAgg, recentTransactions, budgets, monthSpentAgg] = await Promise.all([
      Transaction.aggregate([
        { $match: { user: userId } },
        { $group: { _id: "$type", total: { $sum: "$amount" }, count: { $sum: 1 } } },
      ]),
      Transaction.aggregate([
        { $match: { user: userId, type: "expense" } },
        { $group: { _id: "$category", amount: { $sum: "$amount" } } },
        { $sort: { amount: -1 } },
      ]),
      Transaction.aggregate([
        { $match: { user: userId, date: { $gte: sixMonthsAgo } } },
        { $group: { _id: { year: { $year: "$date" }, month: { $month: "$date" }, type: "$type" }, total: { $sum: "$amount" } } },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
      Transaction.find({ user: userId }).sort({ date: -1, createdAt: -1 }).limit(5),
      Budget.find({ user: userId, month, year }).sort({ category: 1 }),
      Transaction.aggregate([
        { $match: { user: userId, type: "expense", date: { $gte: monthStart, $lte: monthEnd } } },
        { $group: { _id: "$category", total: { $sum: "$amount" } } },
      ]),
    ]);

    const totalIncome = totalsAgg.find((t) => t._id === "income")?.total || 0;
    const totalExpenses = totalsAgg.find((t) => t._id === "expense")?.total || 0;
    const transactionCount = totalsAgg.reduce((acc, t) => acc + t.count, 0);
    const balance = totalIncome - totalExpenses;
    const savings = balance;
    const savingsRate = totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0;

    const categoryBreakdown = categoryAgg.map((c) => ({
      category: c._id,
      amount: c.amount,
      percentage: totalExpenses > 0 ? Math.round((c.amount / totalExpenses) * 100) : 0,
    }));

    const trendMap = {};
    for (const item of trendAgg) {
      const key = `${item._id.year}-${String(item._id.month).padStart(2, "0")}`;
      if (!trendMap[key]) trendMap[key] = { month: key, income: 0, expenses: 0 };
      if (item._id.type === "income") trendMap[key].income = item.total;
      if (item._id.type === "expense") trendMap[key].expenses = item.total;
    }
    const monthlyTrend = Object.values(trendMap);

    const spentMap = Object.fromEntries(monthSpentAgg.map((s) => [s._id, s.total]));
    const budgetSummary = budgets.map((b) => {
      const spent = spentMap[b.category] || 0;
      const percentage = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;
      return {
        category: b.category,
        limit: b.limit,
        spent,
        remaining: Math.max(0, b.limit - spent),
        percentage,
        status: spent > b.limit ? "exceeded" : percentage >= 80 ? "warning" : "on_track",
      };
    });

    res.json({
      balance,
      totalIncome,
      totalExpenses,
      savings,
      savingsRate,
      transactionCount,
      monthlyTrend,
      categoryBreakdown,
      recentTransactions,
      budgetSummary,
    });
  } catch (err) { next(err); }
};
