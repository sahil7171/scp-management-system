import React, { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

export default function Records() {
  const [records, setRecords] = useState([]);
  const [item, setItem] = useState("");
  const [scpClass, setScpClass] = useState("");
  const [description, setDescription] = useState("");
  const [containment, setContainment] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadRecords();
  }, []);

  async function loadRecords() {
    const { data, error } = await supabase
      .from("scp_subjects")
      .select("*")
      .order("id");

    if (error) {
      console.error(error);
    } else {
      setRecords(data || []);
    }
  }

  async function addOrUpdateRecord() {
    if (!item || !scpClass || !description || !containment) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      const { error } = await supabase
        .from("scp_subjects")
        .update({
          item,
          class: scpClass,
          description,
          containment,
        })
        .eq("id", editId);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Record Updated Successfully");
    } else {
      const { error } = await supabase
        .from("scp_subjects")
        .insert([
          {
            item,
            class: scpClass,
            description,
            containment,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Record Added Successfully");
    }

    clearForm();
    loadRecords();
  }

  async function deleteRecord(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this SCP record?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("scp_subjects")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      alert("Record Deleted Successfully");
      loadRecords();
    }
  }

  function editRecord(record) {
    setEditId(record.id);
    setItem(record.item);
    setScpClass(record.class);
    setDescription(record.description);
    setContainment(record.containment);
  }

  function clearForm() {
    setEditId(null);
    setItem("");
    setScpClass("");
    setDescription("");
    setContainment("");
  }

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.item?.toLowerCase().includes(search.toLowerCase()) ||
      record.description?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      record.class?.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: "25px" }}>
      <h1>SCP Records Management</h1>

      <p>
        Manage SCP records using Create, Read, Update and Delete operations.
      </p>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h3>{editId ? "Update SCP Record" : "Add New SCP Record"}</h3>

        <input
          type="text"
          placeholder="SCP Item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          style={{ padding: "10px", margin: "5px", width: "220px" }}
        />

        <select
          value={scpClass}
          onChange={(e) => setScpClass(e.target.value)}
          style={{ padding: "10px", margin: "5px", width: "220px" }}
        >
          <option value="">Select Class</option>
          <option value="Safe">Safe</option>
          <option value="Euclid">Euclid</option>
          <option value="Keter">Keter</option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "10px", margin: "5px", width: "300px" }}
        />

        <input
          type="text"
          placeholder="Containment"
          value={containment}
          onChange={(e) => setContainment(e.target.value)}
          style={{ padding: "10px", margin: "5px", width: "300px" }}
        />

        <br />
        <br />

        <button onClick={addOrUpdateRecord}>
          {editId ? "Update SCP" : "Add SCP"}
        </button>

        <button
          onClick={clearForm}
          style={{ marginLeft: "10px" }}
        >
          Clear
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search SCP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />

        <button onClick={() => setFilter("All")} style={{ marginLeft: "10px" }}>
          All
        </button>

        <button onClick={() => setFilter("Safe")} style={{ marginLeft: "10px" }}>
          Safe
        </button>

        <button
          onClick={() => setFilter("Euclid")}
          style={{ marginLeft: "10px" }}
        >
          Euclid
        </button>

        <button
          onClick={() => setFilter("Keter")}
          style={{ marginLeft: "10px" }}
        >
          Keter
        </button>
      </div>

      <h3>Total Records: {filteredRecords.length}</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white",
        }}
      >
        <thead>
          <tr>
            <th style={thStyle}>Item</th>
            <th style={thStyle}>Class</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Containment</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredRecords.map((record) => (
            <tr key={record.id}>
              <td style={tdStyle}>{record.item}</td>
              <td style={tdStyle}>{record.class}</td>
              <td style={tdStyle}>{record.description}</td>
              <td style={tdStyle}>{record.containment}</td>

              <td style={tdStyle}>
                <button
                  onClick={() => editRecord(record)}
                  style={{ marginRight: "10px" }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteRecord(record.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  border: "1px solid #ccc",
  padding: "12px",
  backgroundColor: "#f0f0f0",
};

const tdStyle = {
  border: "1px solid #ccc",
  padding: "10px",
};