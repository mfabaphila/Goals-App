import "./App.css";
import { useState, useEffect } from "react";
import Login from "./login"

export default function App() {
  const [week, setWeek] = useState("Week 2");
  const [month, setMonth] = useState("February");
  const [goal, setGoal] = useState("");
  const [weather, setWeather] = useState("loading weather...");
  const [goals, setGoals] = useState(
    JSON.parse(localStorage.getItem("goals")) || []
  );
  const[isLoggedIn, setIsLoggedIn] = useState(false)

  const addGoal = () => {
    if (goal.trim() === "") {
      return;
    }
    const newGoal = {
      month: month,
      week: week,
      goal: goal,
      achieved: false,
    };
    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    setGoal("");
    localStorage.setItem("goals", JSON.stringify(updatedGoals));
  };

  const checkGoal = (index) => {
    const updatedGoals = goals.map((item, i) =>
      i === index ? { ...item, achieved: !item.achieved } : item
    );
    setGoals(updatedGoals);
    localStorage.setItem("goals", JSON.stringify(updatedGoals));
  };

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-33.9258&longitude=18.4232&current=temperature_2m,weather_code,wind_speed_10m"
    )
      .then((response) => response.json())
      .then((data) => {
        setWeather(data.current.temperature_2m + "°C");
      });
  }, []);

  if(!isLoggedIn){
    return <Login setIsLoggedIn={setIsLoggedIn}/>
  }

  return (
    <div className="app-container">
      {/* Top Controls */}
      <div className="header-section">
        <div className="month-selector">
          <p>{weather}</p>
          <h3>Select a month</h3>
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="February">February</option>
            <option value="January">January</option>
            <option value="March">March</option>
            <option value="April">April</option>
            <option value="May">May</option>
            <option value="June">June</option>
            <option value="July">July</option>
            <option value="August">August</option>
            <option value="September">September</option>
            <option value="October">October</option>
            <option value="November">November</option>
            <option value="December">December</option>
          </select>
        </div>

        <div className="input-row">
          <span className="label-week">Week</span>
          <select value={week} onChange={(e) => setWeek(e.target.value)}>
            <option value="Week 1">Week 1</option>
            <option value="Week 2">Week 2</option>
            <option value="Week 3">Week 3</option>
            <option value="Week 4">Week 4</option>
          </select>

          <span className="label-goals">Goals</span>
          <input
            type="text"
            placeholder="Enter a goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />

          <button className="add-btn" onClick={addGoal}>
            Add Goal
          </button>
        </div>
      </div>

      {/* Goals Table */}
      <table className="goals-table">
        <thead>
          <tr>
            <th>WEEK</th>
            <th>Month</th>
            <th>GOAL</th>
            <th>RESULTS</th>
          </tr>
        </thead>
        <tbody>
          {goals.map((item, index) => (
            <tr key={index}>
              <td>{item.week}</td>
              <td>{item.month}</td>
              <td>{item.goal}</td>
              <td>
                <button
                  className={`status-btn ${
                    item.achieved ? "achieved" : "not-achieved"
                  }`}
                  onClick={() => checkGoal(index)}
                >
                  {item.achieved ? "Achieved" : "Not Achieved"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
