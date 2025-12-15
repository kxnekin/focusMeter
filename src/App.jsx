import { useEffect, useState } from "react";

export default function App() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(
    Number(localStorage.getItem("sessions")) || 0
  );
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const isDark = theme === "dark";

  useEffect(() => {
    localStorage.setItem("sessions", sessions);
    localStorage.setItem("theme", theme);
  }, [sessions, theme]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSessions((s) => s + 1);
          return minutes * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, minutes]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const resetTimer = () => {
    setRunning(false);
    setSeconds(minutes * 60);
  };

  return (
    <div style={pageStyle(isDark)}>
      <div style={cardStyle(isDark)}>
        <h1 style={{ marginBottom: "5px" }}>FocusMeter</h1>
        <p style={{ marginBottom: "20px", opacity: 0.8 }}>Custom Focus Timer</p>

        <div style={timerStyle(isDark)}>{formatTime()}</div>

        <div style={inputBoxStyle}>
          <label>Minutes</label>
          <input
            type="number"
            min="1"
            value={minutes}
            onChange={(e) => {
              const val = Number(e.target.value);
              setMinutes(val);
              setSeconds(val * 60);
            }}
            style={inputStyle(isDark)}
          />
        </div>

        <div style={buttonRow}>
          <button
            style={primaryBtn(isDark)}
            onClick={() => setRunning(!running)}
          >
            {running ? "Pause" : "Start"}
          </button>
          <button style={secondaryBtn(isDark)} onClick={resetTimer}>
            Reset
          </button>
        </div>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Sessions completed: <strong>{sessions}</strong>
        </p>

        <button
          style={themeBtn(isDark)}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = (dark) => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: dark ? "#0f172a" : "#f1f5f9",
  transition: "0.3s",
});

const cardStyle = (dark) => ({
  backgroundColor: dark ? "#020617" : "#ffffff",
  color: dark ? "#e5e7eb" : "#020617",
  padding: "32px",
  borderRadius: "14px",
  width: "100%",
  maxWidth: "360px",
  boxShadow: dark
    ? "0 10px 30px rgba(0,0,0,0.6)"
    : "0 10px 25px rgba(0,0,0,0.15)",
  textAlign: "center",
  transition: "0.3s",
});

const timerStyle = (dark) => ({
  fontSize: "64px",
  fontWeight: "bold",
  margin: "20px 0",
  color: dark ? "#38bdf8" : "#2563eb",
});

const inputBoxStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  marginBottom: "15px",
};

const inputStyle = (dark) => ({
  padding: "8px",
  borderRadius: "6px",
  border: dark ? "1px solid #334155" : "1px solid #cbd5f5",
  backgroundColor: dark ? "#020617" : "#ffffff",
  color: dark ? "#e5e7eb" : "#020617",
  outline: "none",
});

const buttonRow = {
  display: "flex",
  gap: "10px",
  justifyContent: "center",
};

const primaryBtn = (dark) => ({
  padding: "8px 16px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  backgroundColor: dark ? "#38bdf8" : "#2563eb",
  color: "#fff",
});

const secondaryBtn = (dark) => ({
  padding: "8px 16px",
  borderRadius: "6px",
  border: dark ? "1px solid #475569" : "1px solid #cbd5f5",
  backgroundColor: "transparent",
  color: dark ? "#e5e7eb" : "#020617",
  cursor: "pointer",
});

const themeBtn = (dark) => ({
  marginTop: "18px",
  padding: "6px 12px",
  borderRadius: "20px",
  border: dark ? "1px solid #334155" : "1px solid #cbd5f5",
  backgroundColor: "transparent",
  color: dark ? "#e5e7eb" : "#020617",
  cursor: "pointer",
});
