import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [letter, setLetter] = useState("");
  const [openDate, setOpenDate] = useState("");
  const [savedLetters, setSavedLetters] = useState([]);
  const [view, setView] = useState("write");

  const [expandedLetterId, setExpandedLetterId] = useState(null);

  const fetchLetters = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/letters");
      if (response.ok) {
        const data = await response.json();
        setSavedLetters(data);
      }
    } catch (error) {
      console.error("Error fetching letters from server:", error);
    }
  };

  useEffect(() => {
    fetchLetters();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const letterData = {
      title: title,
      content: letter,
      open_date: openDate,
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/letters", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(letterData),
      });

      if (response.ok) {
        alert("Letter saved successfully!");
        setTitle("");
        setLetter("");
        setOpenDate("");
        fetchLetters();
        setView("view");
      } else {
        alert("Something went wrong on the server!");
      }
    } catch (error) {
      console.error(error);
      alert("Network error: Could not connect to the backend server!");
    }
  };

  return (
    <div className="app-container">
      <nav className="navigation-tabs">
        <button
          type="button"
          className={view === "write" ? "tab-btn active" : "tab-btn"}
          onClick={() => setView("write")}
        >
          ✍️ Write Letter
        </button>
        <button
          type="button"
          className={view === "view" ? "tab-btn active" : "tab-btn"}
          onClick={() => setView("view")}
        >
          📂 View Capsules ({savedLetters.length})
        </button>
      </nav>

      {view === "write" ? (
        <div className="page-content">
          <h1>Future Me</h1>
          <div>
            <img src="image.png" alt="banner" />
          </div>
          <p>Write a letter to your future self!</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Letter Content</label>
              <textarea
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Open Date</label>
              <input
                type="date"
                value={openDate}
                onChange={(e) => setOpenDate(e.target.value)}
                required
              />
            </div>

            <button type="submit">Send to the Future</button>
          </form>
        </div>
      ) : (
        <div className="page-content letters-list">
          <div className="list-header-row">
            <h2>Your Time Capsules</h2>
          </div>

          {savedLetters.length === 0 ? (
            <p className="no-letters">
              No letters written yet. Start your first one above!
            </p>
          ) : (
            savedLetters.map((item) => {
              const now = new Date();
              const year = now.getFullYear();
              const month = String(now.getMonth() + 1).padStart(2, "0");
              const day = String(now.getDate()).padStart(2, "0");
              const todayStr = `${year}-${month}-${day}`;

              const isLocked = item.open_date > todayStr;
              const isExpanded = expandedLetterId === item.id;

              return (
                <div
                  key={item.id}
                  className={`letter-card ${isLocked ? "locked" : "unlocked"} ${isExpanded ? "expanded" : "collapsed"}`}
                  onClick={() => {
                    if (isLocked) {
                      alert(
                        "This capsule is securely sealed! You cannot open it yet.",
                      );
                    } else {
                      setExpandedLetterId(isExpanded ? null : item.id);
                    }
                  }}
                  style={{ cursor: "pointer", marginBottom: "1rem" }}
                >
                  <h3>
                    {isLocked ? "🔒 " : isExpanded ? "📖 " : "🔓 "}
                    {item.title}
                  </h3>

                  <p className="letter-body">
                    {isLocked
                      ? "This letter is sealed in the time capsule until its unlock date arrives!"
                      : isExpanded
                        ? item.content
                        : "✨ Click to open and read this letter!"}
                  </p>

                  <span className="letter-date">
                    {isLocked ? "Target Unlock: " : "Opened on: "}{" "}
                    {item.open_date}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default App;
