import React, { useEffect, useState } from "react";
import SCPGrid from "../components/SCPGrid";
import { supabase } from "../services/supabase";

export default function Home() {
  const [scpItems, setScpItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchSCPs();
  }, []);

  async function fetchSCPs() {
    const { data, error } = await supabase
      .from("scp_subjects")
      .select("*")
      .order("id");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      console.error(error);
    } else {
      const formatted = data.map((scp) => ({
        id: scp.item,
        class: scp.class,
        title: scp.description,
        desc: scp.containment,
      }));

      setScpItems(formatted);
    }

    setLoading(false);
  }

  const filteredItems = scpItems.filter((item) => {
    const matchSearch = item.id
      .toLowerCase()
      .includes(search.toLowerCase());

   const matchFilter =
  filter === "All" ||
  item.class.toLowerCase() === filter.toLowerCase();

    return matchSearch && matchFilter;
  });

  if (loading) {
    return <h2>Loading SCP Database...</h2>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>SCP DATABASE</h1>
        <p>Records loaded from Supabase</p>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search SCP..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-buttons">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Safe")}>Safe</button>
        <button onClick={() => setFilter("Euclid")}>Euclid</button>
        <button onClick={() => setFilter("Keter")}>Keter</button>
      </div>

      <SCPGrid items={filteredItems} />
    </div>
  );
}