export default function Cards({ income, expense }) {
  return (
    <div className="p-5 rounded-xl shadow" style={{ background: "var(--card)" }}>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-500 text-sm">Total Balance</p>
        <h2 className="text-[22px] font-semibold mt-1">₹{income - expense}</h2>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-500 text-sm">Total Income</p>
        <h2 className="text-[22px] font-semibold text-green-500 mt-1">₹{income}</h2>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <p className="text-gray-500 text-sm">Total Expenses</p>
        <h2 className="text-[22px] font-semibold text-red-500 mt-1">₹{expense}</h2>
      </div>

    </div>
  );
}