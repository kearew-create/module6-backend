const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
app.use(express.json());
const users = [
  {
    id: 1,
    email: "teacher@example.com",
    password: "password123",
    role: "teacher"
  },
  {
    id: 2,
    email: "student@example.com",
    password: "password123",
    role: "student"
  }
];
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    role: user.role
  });
});
// Temporary in-memory courses list
let courses = [];

// CREATE (teachers only)
app.post("/courses", (req, res) => {
  if (req.body.role !== "teacher") {
    return res.status(403).json({ error: "Not authorized" });
  }

  const course = {
    id: Date.now(),
    name: req.body.name
  };

  courses.push(course);
  res.json(course);
});

// UPDATE (teachers only)
app.put("/courses/:id", (req, res) => {
  if (req.body.role !== "teacher") {
    return res.status(403).json({ error: "Not authorized" });
  }

  const id = Number(req.params.id);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  course.name = req.body.name;
  res.json(course);
});

// DELETE (teachers only)
app.delete("/courses/:id", (req, res) => {
  if (req.body.role !== "teacher") {
    return res.status(403).json({ error: "Not authorized" });
  }

  const id = Number(req.params.id);
  courses = courses.filter((c) => c.id !== id);

  res.json({ message: "Course deleted" });
});



  res.json({
    message: "Login successful",
    role: user.role
  });
});
