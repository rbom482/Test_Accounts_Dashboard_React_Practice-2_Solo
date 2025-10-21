
import React, { useState, useEffect } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [address, setAddress] = useState("");

  // Fetch contacts on load
  useEffect(() => {
    fetch("http://localhost:5000/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error("Error fetching contacts:", err));
  }, []);

  // Add new contact
  const addContact = (e) => {
    e.preventDefault();
    if (!name.trim() || !number.trim() || !address.trim()) return;

    const newContact = { name, number, address };

    fetch("http://localhost:5000/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newContact),
    })
      .then((res) => res.json())
      .then((contact) => {
        setContacts([...contacts, contact]);
        setName("");
        setNumber("");
        setAddress("");
      })
      .catch((err) => console.error("Error adding contact:", err));
  };

  // Delete contact
  const deleteContact = (id) => {
    fetch(`http://localhost:5000/contacts/${id}`, { method: "DELETE" })
      .then(() => setContacts(contacts.filter((c) => c.id !== id)))
      .catch((err) => console.error("Error deleting contact:", err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📇 Contact Manager</h1>

      <form onSubmit={addContact} style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", width: "200px", marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          style={{ padding: "8px", width: "150px", marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: "8px", width: "200px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          Add Contact
        </button>
      </form>

      <ul style={{ listStyleType: "none", padding: 0 }}>
        {contacts.map((c) => (
          <li
            key={c.id}
            style={{
              marginBottom: "10px",
              background: "#f5f5f5",
              padding: "10px 12px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{c.name}</strong> <br />
              📞 {c.number} <br />
              🏠 {c.address}
            </div>
            <button
              onClick={() => deleteContact(c.id)}
              style={{
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                padding: "5px 8px",
                cursor: "pointer",
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
