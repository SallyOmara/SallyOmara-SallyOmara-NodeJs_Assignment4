/*============= Assignment 4 =============*/
/*============= Part1:Simple CRUD Operations Using Express.js =============*/

const fs = require("fs");
const path = require("path");
const PORT = 3000;
const express = require("express");
const app = express();
app.use(express.json());

const filePath = path.join(__dirname, "users.json");

function parseData() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

const data = parseData();

// 1. Add User

app.post("/add-user", (req, res) => {
  let { name, age, email } = req.body;
  let emailExists = data.find((user) => user.email === email);
  if (emailExists) {
    return res.status(400).send("Email already exists");
  }
  const newUser = { id: data.length + 1, name, age, email };
  data.push(newUser);
  writeData(data);
  res.status(201).send("User added successfully");
});

// 2. Update User

app.patch("/update-user/:id", (req, res) => {
  let { id } = req.params;
  let { name, age, email } = req.body;
  let userIndex = data.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    return res.status(404).send("User not found");
  }
  let emailExists = data.find((user) => user.email === email);
  if (emailExists) {
    return res.status(400).send("Email already exists");
  }
  data[userIndex].name = name || data[userIndex].name;
  data[userIndex].age = age || data[userIndex].age;
  data[userIndex].email = email || data[userIndex].email;
  writeData(data);
  res.send("User updated successfully");
});

// 3. Delete User

app.delete("/delete-user/:id", (req, res) => {
  let { id } = req.params;
  let userIndex = data.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    return res.status(404).send("User not found");
  }
  data.splice(userIndex, 1);
  writeData(data);
  res.send("User deleted successfully");
});

// 4. Get Users by Name

app.get("/get-user-by-name", (req, res) => {
  let { name } = req.query;
  if (!name) {
    return res
      .status(400)
      .json({ message: "Name query parameter is required." });
  }
  let users = data.filter(
    (user) => user.name.toLowerCase() == name.toLowerCase()
  );
  if (users.length == 0) {
    return res.status(404).json({ message: "User name not found." });
  }
  res.json(users);
});

// 5. Get All Users

app.get("/get-all-users", (req, res) => {
  res.json(data);
});

// 6. Get Users by Minimum Age

app.get("/get-users-by-minAge", (req, res) => {
  let { minAge } = req.query;
  let ageNum = Number(minAge);
  if (!ageNum || isNaN(ageNum)) {
    return res
      .status(400)
      .json({ message: "minAge query parameter is required." });
  }
  let users = data.filter((user) => user.age > ageNum);
  if (users.length == 0) {
    return res.status(404).json({ message: "User not found." });
  }
  res.json(users);
});

// 7. Get User by ID

app.get("/get-user-by-id/:id", (req, res) => {
  let { id } = req.params;
  let user = data.find((user) => user.id == id);
  if (!user) {
    return res.status(404).send("User not found");
  }
  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

/*=======================================*/
