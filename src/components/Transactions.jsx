export default function Transactions({ data = [], openModal, onDelete, role }) {
  return (
    <div
      className="p-6 rounded-2xl shadow-md transition-all duration-300"
      style={{ background: "var(--card)", color: "var(--text)" }}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Transactions</h2>

        {role === "admin" && (
          <button
            onClick={openModal}
            className="px-4 py-2 rounded-xl text-white font-medium transition-all duration-300 hover:scale-[1.02]"
            style={{ background: "#3b82f6" }}
          >
            + Add
          </button>
        )}
      </div>

      {data.length === 0 ? (
        <p className="text-center opacity-60">No transactions found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: "rgba(107,114,128,1)" }}>
                <th className="text-left py-3">Date</th>
                <th className="text-left py-3">Amount</th>
                <th className="text-left py-3">Category</th>
                <th className="text-left py-3">Type</th>
                {role === "admin" && <th className="text-left py-3">Action</th>}
              </tr>
            </thead>

            <tbody>
              {data.map((t) => (
                <tr
                  key={t.id}
                  className="border-t transition-all duration-300"
                  style={{ borderColor: "rgba(148,163,184,0.15)" }}
                >
                  <td className="py-3">{t.date}</td>
                  <td className="py-3 font-medium">₹{t.amount}</td>
                  <td className="py-3">{t.category}</td>
                  <td
                    className="py-3 font-medium"
                    style={{
                      color: t.type === "income" ? "#22c55e" : "#ef4444",
                    }}
                  >
                    {t.type}
                  </td>
                  {role === "admin" && (
                    <td className="py-3">
                      <button
                        onClick={() => onDelete(t.id)}
                        className="px-3 py-1 rounded-lg text-white text-xs hover:opacity-90"
                        style={{ background: "#ef4444" }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}