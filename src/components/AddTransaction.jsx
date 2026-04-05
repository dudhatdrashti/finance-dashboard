import { useState } from "react";

export default function AddTransaction({ onClose, onAdd }) {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.amount || !form.category) return;

    onAdd({
      date: form.date,
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className="w-95 p-6 rounded-2xl shadow-xl"
        style={{ background: "var(--card)", color: "var(--text)" }}
      >
        <h2 className="text-xl font-semibold mb-5">Add Transaction</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            className="w-full p-3 rounded-xl border"
          />

          <input
            type="number"
            placeholder="Amount"
            required
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
            className="w-full p-3 rounded-xl border"
          />

          <input
            type="text"
            placeholder="Category"
            required
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="w-full p-3 rounded-xl border"
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="w-full p-3 rounded-xl border"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white"
            style={{ background: "#3b82f6" }}
          >
            Add Transaction
          </button>
        </form>

        <button onClick={onClose} className="mt-4 text-sm opacity-70">
          Cancel
        </button>
      </div>
    </div>
  );
}