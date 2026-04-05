export default function Insights({ data = [] }) {
  if (!data.length) {
    return (
      <div
        className="p-6 rounded-2xl shadow-md text-center"
        style={{ background: "var(--card)", color: "var(--text)" }}
      >
        No insights available
      </div>
    );
  }

  const total = data.reduce((sum, t) => sum + (t.amount || 0), 0);

  const highest = data.reduce(
    (max, t) => (t.amount > (max?.amount || 0) ? t : max),
    null
  );

  const highestExpense = data
    .filter((t) => t.type === "expense")
    .reduce((max, t) => (t.amount > (max?.amount || 0) ? t : max), null);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div
        className="p-6 rounded-2xl shadow-md"
        style={{ background: "var(--card)", color: "var(--text)" }}
      >
        <h3 className="text-base font-semibold opacity-80">Total Transactions</h3>
        <p className="text-2xl font-bold mt-3">{data.length}</p>
      </div>

      <div
        className="p-6 rounded-2xl shadow-md"
        style={{ background: "var(--card)", color: "var(--text)" }}
      >
        <h3 className="text-base font-semibold opacity-80">Total Amount</h3>
        <p className="text-2xl font-bold mt-3">₹{total}</p>
      </div>

      <div
        className="p-6 rounded-2xl shadow-md"
        style={{ background: "var(--card)", color: "var(--text)" }}
      >
        <h3 className="text-base font-semibold opacity-80">Highest Transaction</h3>
        <p className="text-lg font-semibold mt-3">
          ₹{highest.amount} ({highest.category})
        </p>
      </div>

      {highestExpense && (
        <div
          className="p-6 rounded-2xl shadow-md md:col-span-3"
          style={{ background: "var(--card)", color: "var(--text)" }}
        >
          <h3 className="text-base font-semibold opacity-80">Top Expense Insight</h3>
          <p className="text-lg mt-3">
            Highest expense was <span className="font-semibold">₹{highestExpense.amount}</span> in{" "}
            <span className="font-semibold">{highestExpense.category}</span>.
          </p>
        </div>
      )}
    </div>
  );
}