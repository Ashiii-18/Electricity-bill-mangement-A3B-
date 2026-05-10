const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5500;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "abhi",
  database: "ElectricityDB",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL connected.");
});

app.post("/create", (req, res) => {
  const { name, email, address, units_consumed } = req.body;
  const bill_amount = units_consumed * 7.5;
  const query = `INSERT INTO customers (name, email, address, units_consumed, bill_amount) VALUES (?, ?, ?, ?, ?)`;
  db.query(query, [name, email, address, units_consumed, bill_amount], (err, result) => {
    if (err) throw err;
    res.send("Customer added.");
  });
});

app.get("/customers", (req, res) => {
  db.query("SELECT * FROM customers", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

app.put("/update/:id", (req, res) => {
  const { name, email, address, units_consumed } = req.body;
  const bill_amount = units_consumed * 7.5;
  db.query(
    "UPDATE customers SET name=?, email=?, address=?, units_consumed=?, bill_amount=? WHERE id=?",
    [name, email, address, units_consumed, bill_amount, req.params.id],
    (err) => {
      if (err) throw err;
      res.send("Customer updated.");
    }
  );
});

app.delete("/delete/:id", (req, res) => {
  db.query("DELETE FROM customers WHERE id=?", [req.params.id], (err) => {
    if (err) throw err;
    res.send("Customer deleted.");
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});