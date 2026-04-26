const express = require("express");
const app = express();

app.use(express.json());

// TEMP USERS (assignment requirement)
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

// LOGIN ROUTE (assignment requirement)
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

// TEMP COURSES LIST (assignment requirement)
let courses = [];

// CREATE COURSE (teachers only)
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

// UPDATE COURSE (teachers only)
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

// DELETE COURSE (teachers only)
app.delete("/courses/:id", (req, res) => {
  if (req.body.role !== "teacher") {
    return res.status(403).json({ error: "Not authorized" });
  }

  const id = Number(req.params.id);
  courses = courses.filter((c) => c.id !== id);

  res.json({ message: "Course deleted" });
});

// BASIC HOME ROUTE
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// START SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});