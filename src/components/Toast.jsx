export default function Toast({ message, type = "success", onClose }) {
  const bgColor =
    type === "success"
      ? "#22c55e"
      : type === "error"
      ? "#ef4444"
      : "#3b82f6";

  return (
    <div
      className="fixed top-6 right-6 z-200 px-5 py-3 rounded-2xl shadow-xl text-white flex items-center gap-3"
      style={{ background: bgColor }}
    >
      <span className="text-lg">
        {type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}
      </span>

      <p className="text-sm font-medium">{message}</p>

      <button
        onClick={onClose}
        className="ml-2 text-white/90 hover:text-white text-sm"
      >
        ✕
      </button>
    </div>
  );
}