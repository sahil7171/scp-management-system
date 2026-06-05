import React from "react";
import SCPCard from "./SCPCard";

export default function SCPGrid({ items }) {
  return (
    <div className="scp-grid">
      {items.map((it) => (
        <SCPCard key={it.id} item={it} />
      ))}
    </div>
  );
}
