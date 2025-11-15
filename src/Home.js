import React, { useState } from "react";
import "./App.css";

export default function Home() {
  const [tweetId, setTweetId] = useState("");
  const [greenFlags, setGreenFlags] = useState([]);
  const [redFlags, setRedFlags] = useState([]);
  const [toast, setToast] = useState(null);
  const [inputError, setInputError] = useState("");

  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validateTweetId = (id) => {
    const val = String(id || "").trim();
    if (!val) {
      setInputError("Tweet ID is required");
      return false;
    }
    // allow letters, numbers, dash and underscore, between 3 and 50 chars
    const re = /^[A-Za-z0-9_-]{3,50}$/;
    if (!re.test(val)) {
      setInputError("Invalid Tweet ID (3-50 chars, letters, numbers, - or _)");
      return false;
    }
    setInputError("");
    return true;
  };

  const fetchComments = async () => {
    // If empty, set inline validation only (no toast) so user sees the message clearly.
    if (!String(tweetId || "").trim()) {
      setInputError("Tweet ID is required");
      return;
    }

    // Run validation which sets an inline message when invalid. Do not show a toast here.
    if (!validateTweetId(tweetId)) {
      return;
    }

    try {
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/comments/${tweetId}`);
      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();

      if (!Array.isArray(data)) {
        showToast("Invalid API response format", "error");
        return;
      }

      const validItems = data.filter((item) => item && typeof item.text === "string" && (item._id || item.id));
      if (validItems.length === 0) {
        showToast("No valid comments returned", "info");
        setGreenFlags([]);
        setRedFlags([]);
        return;
      }

      if (validItems.length !== data.length) {
        showToast("Some items ignored due to invalid format", "info");
      }

      const green = validItems.filter((c) => c.text.length <= 10);
      const red = validItems.filter((c) => c.text.length > 10);

      setGreenFlags(green);
      setRedFlags(red);
    } catch (err) {
      showToast(err.message || "Failed to fetch comments", "error");
      setGreenFlags([]);
      setRedFlags([]);
    }
  };

  const hideAllRedFlags = async () => {
    if (!redFlags || redFlags.length === 0) {
      showToast("No red comments to hide", "info");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 800));
    showToast("All red flag comments hidden (Dummy API)", "success");
    setRedFlags([]);
  };

  const hideAllGreenFlags = () => {
    if (!greenFlags || greenFlags.length === 0) {
      showToast("No green comments to hide", "info");
      return;
    }

    showToast("All green flag comments hidden", "success");
    setGreenFlags([]);
  };

  return (
    <div className="app-wrapper">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
      <div className="card">
        <h2 className="title">Tweet Comment Fetch App</h2>

        <label className="label">Tweet ID:</label>

        <input
          className={`input ${inputError ? "invalid" : ""}`}
          value={tweetId}
          onChange={(e) => {
            const v = e.target.value;
            setTweetId(v);
            validateTweetId(v);
          }}
          placeholder="Enter Tweet ID…"
        />

        {inputError && <div className="validation-message">{inputError}</div>}

        <button className="fetch-btn" onClick={fetchComments}>
          Fetch Comments
        </button>

        {/* GREEN FLAGS */}
        <div className="section green-flags">
          <div className="section-header">
            <h3>Green Flags ✅</h3>
            <button className="hide-btn" onClick={hideAllGreenFlags}>
              Hide All
            </button>
          </div>

          <div className="list-box">
            {greenFlags.map((c) => (
              <p key={c._id} className="comment-item">
                {c.text}
              </p>
            ))}
            {greenFlags.length === 0 && (
              <p className="empty">No green comments</p>
            )}
          </div>
        </div>

        {/* RED FLAGS */}
        <div className="section red-flags">
          <div className="section-header">
            <h3>Red Flags 🚩</h3>
            <button className="hide-btn" onClick={hideAllRedFlags}>
              Hide All
            </button>
          </div>

          <div className="list-box">
            {redFlags.map((c) => (
              <p key={c._id} className="comment-item">
                {c.text}
              </p>
            ))}
            {redFlags.length === 0 && <p className="empty">No red comments</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

