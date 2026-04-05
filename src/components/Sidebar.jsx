export default function Sidebar({ active, setActive }) {
  const items = [
    { key: "dashboard", label: "Dashboard", icon: "📊" },
    { key: "transactions", label: "Transactions", icon: "💳" },
    { key: "insights", label: "Insights", icon: "💡" },
  ];

  return (
    <div
      className="w-64 min-h-screen p-6 border-r"
      style={{
        background: "var(--card)",
        color: "var(--text)",
        borderColor: "rgba(148,163,184,0.2)",
      }}
    >
      <div className="flex items-center gap-2 mb-8">
        <span className="text-2xl">📈</span>
        <h1 className="text-2xl font-bold">Finance</h1>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const isActive = active === item.key;

          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300"
              style={{
                background: isActive ? "rgba(59,130,246,0.12)" : "transparent",
                color: isActive ? "#2563eb" : "var(--text)",
                fontWeight: isActive ? 600 : 500,
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}