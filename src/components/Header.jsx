import { useEffect, useRef, useState } from "react";

export default function Header({
  dark,
  setDark,
  search,
  setSearch,
  showToast,
  role,
  setRole,
}) {
  const today = new Date().toDateString();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const notifications = [
    "Income updated successfully",
    "New expense added",
    "Monthly summary is ready",
  ];

  const closeAllPopups = () => {
    setShowSettingsModal(false);
    setShowProfileCard(false);
    setShowLogoutConfirm(false);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    setShowProfileMenu(false);
    showToast("Logged out successfully", "success");
  };

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            Dashboard
          </h1>
          <p className="text-sm opacity-60 mt-1" style={{ color: "var(--text)" }}>
            {today}
          </p>
        </div>

        <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-3 rounded-xl outline-none shadow-sm w-60"
            style={{
              background: "var(--card)",
              color: "var(--text)",
              border: "1px solid rgba(148,163,184,0.15)",
            }}
          />

          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              showToast(`Role changed to ${e.target.value}`, "info");
            }}
            className="px-3 py-3 rounded-xl text-sm outline-none shadow-sm"
            style={{
              background: "var(--card)",
              color: "var(--text)",
              border: "1px solid rgba(148,163,184,0.15)",
            }}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>

          <div className="relative" ref={notifRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative px-4 py-3 rounded-xl shadow-sm transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "var(--card)", color: "var(--text)" }}
            >
              🔔
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                2
              </span>
            </button>

            {showNotifications && (
              <div
                className="absolute right-0 mt-3 w-72 rounded-2xl shadow-xl p-3 z-50"
                style={{
                  background: "var(--card)",
                  color: "var(--text)",
                  border: "1px solid rgba(148,163,184,0.15)",
                }}
              >
                <h3 className="text-sm font-semibold mb-2">Notifications</h3>

                <div className="space-y-2">
                  {notifications.map((item, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-xl text-sm"
                      style={{ background: "rgba(148,163,184,0.08)" }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-3 rounded-full shadow-md flex items-center gap-2 transition-all duration-300 hover:scale-[1.02]"
            style={{ background: "var(--card)", color: "var(--text)" }}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>

          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-3 px-3 py-2 rounded-2xl shadow-sm transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "var(--card)", color: "var(--text)" }}
            >
              <img
                src="https://api.dicebear.com/7.x/adventurer/png?seed=Drashti&backgroundColor=b6e3f4"
                alt="Avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <p className="text-sm font-semibold">Drashti</p>
            </button>

            {showProfileMenu && (
              <div
                className="absolute right-0 mt-3 w-52 rounded-2xl shadow-xl p-2 z-50"
                style={{
                  background: "var(--card)",
                  color: "var(--text)",
                  border: "1px solid rgba(148,163,184,0.15)",
                }}
              >
                <button
                  className="w-full text-left px-4 py-3 rounded-xl text-sm transition"
                  onClick={() => {
                    setShowSettingsModal(true);
                    setShowProfileMenu(false);
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(148,163,184,0.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  ⚙️ Settings
                </button>

                <button
                  className="w-full text-left px-4 py-3 rounded-xl text-sm transition"
                  onClick={() => {
                    setShowProfileCard(true);
                    setShowProfileMenu(false);
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(148,163,184,0.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  👤 Profile
                </button>

                <button
                  className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-500 transition"
                  onClick={() => {
                    setShowLogoutConfirm(true);
                    setShowProfileMenu(false);
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(239,68,68,0.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100]">
          <div
            className="w-90 rounded-2xl shadow-2xl p-6"
            style={{ background: "var(--card)", color: "var(--text)" }}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Settings</h2>
              <button onClick={closeAllPopups}>✕</button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Dark Mode</span>

                <button
                  onClick={() => {
                    setDark(!dark);
                    showToast("Theme updated", "info");
                  }}
                  className="px-3 py-1 rounded-lg text-white text-sm"
                  style={{ background: "#3b82f6" }}
                >
                  Toggle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showProfileCard && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100]">
          <div
            className="w-[320px] rounded-2xl shadow-2xl p-6 text-center"
            style={{ background: "var(--card)", color: "var(--text)" }}
          >
            <button
              onClick={closeAllPopups}
              className="ml-auto block text-sm opacity-70 hover:opacity-100"
            >
              ✕
            </button>

            <img
              src="https://api.dicebear.com/7.x/adventurer/png?seed=Drashti&backgroundColor=b6e3f4"
              alt="Avatar"
              className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
            />

            <h2 className="text-lg font-semibold">Drashti</h2>
            <p className="text-sm opacity-60">Frontend Developer</p>

            <button
              onClick={closeAllPopups}
              className="mt-5 px-4 py-2 rounded-xl text-white"
              style={{ background: "#3b82f6" }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100]">
          <div
            className="w-[360px] rounded-2xl shadow-2xl p-6"
            style={{ background: "var(--card)", color: "var(--text)" }}
          >
            <h2 className="text-xl font-semibold mb-3">Confirm Logout</h2>
            <p className="text-sm opacity-70 mb-5">
              Are you sure you want to logout from the dashboard?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={closeAllPopups}
                className="px-4 py-2 rounded-xl"
                style={{ background: "rgba(148,163,184,0.12)" }}
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-white"
                style={{ background: "#ef4444" }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}