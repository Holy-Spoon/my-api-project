const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 4000;

app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/employeesDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("DB connection error:", err));

// Define schema
const employeeSchema = new mongoose.Schema({
  name: String,
  role: String
});

const Employee = mongoose.model("Employee", employeeSchema);

// Routes
app.get("/employees", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

app.post("/employees", async (req, res) => {
  const employee = new Employee(req.body);
  await employee.save();
  res.status(201).json(employee);
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
