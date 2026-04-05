import { Line, Pie } from "react-chartjs-2";
import "chart.js/auto";

export default function Dashboard({ data = [] }) {
  const income = data
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const lineData = {
    labels: data.map((t) => t.date),
    datasets: [
      {
        label: "Amount",
        data: data.map((t) => t.amount),
        borderColor: "#3b82f6",
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const pieData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#22c55e", "#ef4444"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div
          className="p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <p className="text-base opacity-70">Total Balance</p>
          <h2 className="text-2xl font-bold mt-2">₹{balance}</h2>
        </div>

        <div
          className="p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <p className="text-base opacity-70">Total Income</p>
          <h2 className="text-2xl font-bold text-green-500 mt-2">₹{income}</h2>
        </div>

        <div
          className="p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <p className="text-base opacity-70">Total Expenses</p>
          <h2 className="text-2xl font-bold text-red-500 mt-2">₹{expense}</h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div
          className="p-6 rounded-2xl shadow-md h-90"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <h3 className="mb-3 font-semibold text-lg">Balance Trend</h3>
          <div className="h-70">
            <Line data={lineData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div
          className="p-6 rounded-2xl shadow-md flex flex-col items-center h-90"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <h3 className="mb-3 font-semibold text-lg">Spending Breakdown</h3>
          <div className="w-55 h-55">
            <Pie data={pieData} />
          </div>
        </div>
      </div>
    </div>
  );
}