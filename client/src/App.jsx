import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [error, setError] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  // 🆕 Date filter states
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // 🧠 Duration formatter
  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    let result = "";

    if (hrs > 0) result += `${hrs} hr `;
    if (mins > 0) result += `${mins} min `;
    if (secs > 0 && hrs === 0) result += `${secs} sec`;

    return result.trim();
  };

  const getAttendance = async () => {
    setError("");
    setData([]);
    setFilteredData([]);
    setShowFilter(false);

    try {
      // 🆕 Build URL with date filter
      const BASE_URL = "https://attendancedashboard-production.up.railway.app"; // your backend URL

let url = `${BASE_URL}/attendance/${username}`;

      if (fromDate && toDate) {
        url += `?from=${fromDate}&to=${toDate}`;
      }

      const res = await fetch(url);
      const result = await res.json();

      if (!res.ok) {
        setError(result.message);
        return;
      }

      setData(result);
      setFilteredData(result);

      // show filter only for admin
      if (username === "aryandevtyagi3@gmail.com") {
        setShowFilter(true);
      }

    } catch (err) {
      setError("Error fetching data");
    }
  };

  const handleFilter = (value) => {
    setSearch(value);

    const filtered = data.filter(item =>
      item.username.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredData(filtered);
  };

  return (
    <div className="container">

      {/* 🔝 Header */}
      <div className="header">
        <h1 className="title">📊 Attendance Dashboard</h1>
      </div>

      {/* 🎛️ Controls */}
      <div className="controls">
        <input
          className="input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />

        {/* 🆕 Date filters */}
        <input
          type="date"
          className="input"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <input
          type="date"
          className="input"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        <button className="button" onClick={getAttendance}>
          Get Attendance
        </button>

        {showFilter && (
          <input
            className="input"
            value={search}
            onChange={(e) => handleFilter(e.target.value)}
            placeholder="🔍 Filter users..."
          />
        )}
      </div>

      {/* Error */}
      {error && <p className="error">{error}</p>}

      {/* Table */}
      {filteredData.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Date</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index}>
                <td>{item.username}</td>
                <td>{item.date}</td>
                <td>{formatDuration(item.duration)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;