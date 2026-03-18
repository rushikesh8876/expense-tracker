function ExpenseList({ expenses, onDelete }) {
  return (
    <div>
      <h2>📋 All Expenses</h2>

      {expenses.length === 0 && (
        <p style={{ textAlign: "center", color: "#888" }}>
          No expenses added yet 🚀
        </p>
      )}

      {expenses.map((exp) => (
        <div key={exp.id} className="expense-item">
          <div>
            <strong>{exp.name}</strong>
            <p style={{ fontSize: "12px", color: "#6b7280" }}>
              {exp.category}
            </p>
          </div>

          <div>
            ₹{exp.amount}
            <button
              className="delete-btn"
              onClick={() => onDelete(exp.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;