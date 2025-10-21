const express = require('express');
const cors = require('cors');   

const app = express();
app.use(cors());
app.use(express.json());

// In-memory contact list
let contacts = [
  { id: 1, name: "Jenny Smith", number: "867-5309", address: "123 ABC Street" },
  { id: 2, name: "Ruth Bader Ginsburg", number: "999-903-5768", address: "456 DEF Street" }
];


// Get all contacts
app.get("/contacts", (req, res) => res.json(contacts));


// Post- add new contact
app.post("/contacts" , (req, res) => {
const newContact = {
  id: Date.now(),
  name: req.body.name,
  number: req.body.number,
  address: req.body.address
};
contacts.push(newContact);
res.status(201).json(newContact);
});


// Delete
app.delete("/contacts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    contacts = contacts.filter(contact => contact.id !== id);
    res.status(204).end();
});

app.listen(5000, () => console.log("Server is running on http://localhost:5000"));

