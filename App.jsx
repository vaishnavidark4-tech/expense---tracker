import { useState } from "react";
import AddExpense from "./AddExpense";
import Chart from "./Chart";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");

  // Add new expense
  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  // 🔹 Filter expenses by selected month safely
  const filteredExpenses = expenses.filter((e) => {
    if (!selectedMonth) return true;
    if (!e.date) return false; // skip if no date
    return e.date.slice(0, 7) === selectedMonth; // "YYYY-MM"
  });

  // 🔹 Total spending safely
  const total = filteredExpenses.reduce(
    (sum, e) => sum + (Number(e.amount) || 0),
    0
  );

  // 🔹 Top category calculation safely
  const categoryMap = {};
  filteredExpenses.forEach((e) => {
    const amount = Number(e.amount) || 0;
    if (!categoryMap[e.category]) categoryMap[e.category] = 0;
    categoryMap[e.category] += amount;
  });

  let topCategory = "";
  let maxAmount = 0;
  for (let cat in categoryMap) {
    if (categoryMap[cat] > maxAmount) {
      maxAmount = categoryMap[cat];
      topCategory = cat;
    }
  }

  // 🔹 Smart insight safely
  let insight = "";
  if (filteredExpenses.length > 0 && topCategory) {
    insight = `You are spending most on ${topCategory}`;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Expense Tracker</h1>

      {/* Add Expense Form */}
      <AddExpense addExpense={addExpense} />

      {/* Month Filter */}
      <div style={{ margin: "20px" }}>
        <label>Select Month: </label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>

      {/* Total Spending */}
      <h2>Total Spending: ₹{total}</h2>

      {/* Top Category */}
      {topCategory && (
        <h3>
          Top Category: {topCategory} (₹{maxAmount})
        </h3>
      )}

      {/* Smart Insight */}
      {insight && <p>{insight}</p>}

      {/* Pie Chart */}
      <Chart expenses={filteredExpenses} />
    </div>
  );
}

export default App;