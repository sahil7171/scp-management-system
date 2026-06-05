import React from "react";

export default function SCPCard({ item }) {
  return (
    <div className="scp-card">
      <div className="scp-header">
        <h3>{item.id}</h3>
        <span className={`scp-badge ${item.class.toLowerCase()}`}>{item.class}</span>
      </div>

      <h4 className="scp-title">{item.title}</h4>
      <p className="scp-desc">{item.desc}</p>

      <div className="scp-actions">
        <button
  className="btn"
  onClick={() =>
    alert(
      `SCP: ${item.id}\n\nTitle: ${item.title}\n\nContainment: ${item.desc}`
    )
  }
>
  Read more
</button>
      </div>
    </div>
  );
}
