import Log from "./utils/logger";
import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchNotifications() {
      Log(
          "frontend",
          "info",
          "App",
          "Fetching notifications started"
        );

      try {

        const response = await fetch(
          "http://4.224.186.213/evaluation-service/notifications",
          {
            method: "GET",

            headers: {
              "Content-Type": "application/json",

              Authorization:
                "Bearer eyJhbGcioiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiZXhwIjoxNZQzNTcOMZQOLCJpYXQi0jE3NDM1NZQwNDQsImlzcyI6IkFmZm9yZG11ZCIsImp0aSI6ImQ5Y2JiNjk5LTZhMjctNDRhNS04ZDU5LThiMWJ1ZmE4MTZkYSIsInN1YiI6InJhbWtyaXNobmFAYWJjLmVkdSJ9LCJ1bWFpbCI6InJhbwtyaXNobmFAYWJjLmVkdSIsIm5hbwuioiJyYW0ga3Jpc2huYSIsInJvbGxObyI6ImFhMWJiIiwiYwNjZXNzQ29kZSI6InhnQXNOQyIsImNsaWVudElEIjoiZD1jYmI2OTktNmEyNy00NGE1LThkNTktOGIxYmVmYTgxNmRhIiwiY2xpZW50U2VjcmV0IjoidFZKYWFhUkJTZVhjulh1TSJ9.YApD98gq@IN_OWw7JMfmuUfK1m4hLTm7AICLDcLAzVg"
            }
          }
        );

        // check authorization
        if (!response.ok) {
          throw new Error(
            `HTTP Error: ${response.status}`
          );
        }

        const data = await response.json();
        Log(
          "frontend",
          "success",
          "App",
          "Notifications fetched successfully"
        );

        console.log(data);

        // safer fallback
        setNotifications(
          data.notifications || []
        );

      } catch (err) {
        Log(
            "frontend",
            "error",
            "App",
            `Notification fetch failed:
            ${err.message}`
          );

        console.log(err);

        setError(err.message);
      }
    }

    fetchNotifications();

  }, []);

  const weights = {
    placement: 120,
    result: 80,
    event: 50
  };

  function calculatePriority(item) {

    const weight =
      weights[item.type?.toLowerCase()] || 0;

    const currentTime = new Date();

    const notificationTime =
      new Date(item.timestamp);

    const minutesOld =
      (currentTime - notificationTime) /
      (1000 * 60);

    return weight + Math.max(0, 60 - minutesOld);
  }

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter(
          (item) =>
            item.type?.toLowerCase() ===
            filter.toLowerCase()
        );

  const topNotifications =
    [...filteredNotifications]
      .sort(
        (a, b) =>
          calculatePriority(b) -
          calculatePriority(a)
      )
      .slice(0, 10);

  return (

    <div className="container">

      <h1>Campus Notifications</h1>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <div className="filters">

        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button
          onClick={() => setFilter("placement")}
        >
          Placement
        </button>

        <button
          onClick={() => setFilter("result")}
        >
          Result
        </button>

        <button
          onClick={() => setFilter("event")}
        >
          Event
        </button>

      </div>

      <h2>Priority Inbox</h2>

      <div className="notification-grid">

        {topNotifications.map((item, index) => (

          <div className="card" key={index}>

            <h3>{item.type}</h3>

            <p>{item.message}</p>

            <small>{item.timestamp}</small>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;