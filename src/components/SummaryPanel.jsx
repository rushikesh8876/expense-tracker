function SummaryPanel({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  return (
    <div>
      <h2>📊 Total: ₹{total}</h2>

      <h3>Category Breakdown</h3>

      {Object.keys(categoryTotals).map((cat) => (
        <p key={cat}>
          {cat}: ₹{categoryTotals[cat]}
        </p>
      ))}
    </div>
  );
}

export default SummaryPanel;