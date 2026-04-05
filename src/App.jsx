import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import AddTransaction from "./components/AddTransaction";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

const initialData = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", amount: 1000, category: "Shopping", type: "expense" },
];

function App() {
  const [active, setActive] = useState("dashboard");
  const [showModal, setShowModal] = useState(false);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [role, setRole] = useState("admin");

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("finance-transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
  };

  useEffect(() => {
    localStorage.setItem("finance-transactions", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (!toast.show) return;

    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast.show]);

  const addTransaction = (newTx) => {
    setData((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: newTx.date,
        amount: Number(newTx.amount),
        category: newTx.category,
        type: newTx.type,
      },
    ]);

    showToast("Transaction added successfully", "success");
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    setData((prev) => prev.filter((item) => item.id !== deleteId));
    setDeleteId(null);
    showToast("Transaction deleted", "error");
  };

  const filteredData = data.filter(
    (item) =>
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase()) ||
      item.date.includes(search)
  );

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen flex" style={{ background: "var(--bg)" }}>
        <Sidebar active={active} setActive={setActive} />

        <div className="flex-1 p-8 max-w-7xl mx-auto">
          <Header
            dark={dark}
            setDark={setDark}
            search={search}
            setSearch={setSearch}
            showToast={showToast}
            role={role}
            setRole={setRole}
          />

          {active === "dashboard" && <Dashboard data={filteredData} />}

          {active === "transactions" && (
            <Transactions
              data={filteredData}
              openModal={() => setShowModal(true)}
              onDelete={handleDeleteClick}
              role={role}
            />
          )}

          {active === "insights" && <Insights data={filteredData} />}

          <Footer />
        </div>

        {showModal && role === "admin" && (
          <AddTransaction
            onClose={() => setShowModal(false)}
            onAdd={addTransaction}
          />
        )}

        {deleteId && role === "admin" && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div
              className="p-6 rounded-2xl shadow-xl w-[320px]"
              style={{ background: "var(--card)", color: "var(--text)" }}
            >
              <h2 className="text-lg font-semibold mb-3">Delete Transaction?</h2>
              <p className="text-sm opacity-70 mb-5">
                This action cannot be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  className="px-4 py-2 rounded-xl"
                  style={{ background: "rgba(148,163,184,0.15)" }}
                >
                  Cancel
                </button>

                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 rounded-xl text-white"
                  style={{ background: "#ef4444" }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {toast.show && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() =>
              setToast((prev) => ({ ...prev, show: false }))
            }
          />
        )}
      </div>
    </div>
  );
}

export default App;