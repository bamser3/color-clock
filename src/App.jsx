import React from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const now = new Date();
  return (
    <div className="clockContainer">
      <div className="mainTime">
        <p className="hour">{format(now, "HH")}</p>
        <p className="colon">:</p>
        <div className="divider">
          <p className="minute">{format(now, "mm")}</p>
          <div className="subTime">
            <p className="period">{format(now, "aa")}</p>
            <p className="seconds">{format(now, "s")}</p>
          </div>
        </div>
      </div>
      <p className="date">{format(now, "MMM, EEEE dd")}</p>
    </div>
  );
}

export default App;
