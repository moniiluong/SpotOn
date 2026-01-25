import React, { useState } from "react";
import "./barChart.css";


export default function PopularTimesChart({ data }) {
  const [hovered, setHovered] = useState(null);
  const maxValue = Math.max(...data.map(d => d.value));

  // Show label only every 3 bars
  const legendIndexes = data.map((_, idx) => (idx % 3 === 0 ? idx : null)).filter(i => i !== null);

  return (
    <div className="popular-container">
      <div className="bars">
        {data.map((item, index) => (
          <div
            key={index}
            className={`bar ${hovered === index ? "active" : ""}`}
            style={{ height: `${(item.value / maxValue) * 100}%` }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
      </div>

      {/* Permanent legend */}
      <div className="legend">
        {data.map((item, index) => (
          <span
            key={index}
            className={`legend-label ${legendIndexes.includes(index) ? "show" : ""}`}
          >
            {legendIndexes.includes(index) ? item.label : ""}
          </span>
        ))}
      </div>

      {hovered !== null}
    </div>
  );
}