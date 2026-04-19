import express from "express";
import cors from "cors";

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

const users = {
  users_list: [
    { id: "xyz789", name: "Charlie", job: "Janitor" },
    { id: "abc123", name: "Mac", job: "Bouncer" },
    { id: "ppp222", name: "Mac", job: "Professor" },
    { id: "yat999", name: "Dee", job: "Aspring actress" },
    { id: "zap555", name: "Dennis", job: "Bartender" },
  ],
};

// Helpers
const findUserByName = (name) =>
  users.users_list.filter((user) => user.name === name);

const findUserById = (id) => users.users_list.find((user) => user.id === id);

const findUsersByNameAndJob = (name, job) =>
  users.users_list.filter((user) => user.name === name && user.job === job);

const generateId = () => {
  return Math.random().toString(36).substring(2, 8);
};

const addUser = (user) => {
  const newUser = {
    id: generateId(),
    name: user.name,
    job: user.job,
  };

  users.users_list.push(newUser);
  return newUser;
};

const deleteUserById = (id) => {
  const index = users.users_list.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.users_list.splice(index, 1);
  return true;
};

// Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/users", (req, res) => {
  const { name, job } = req.query;

  if (name && job) {
    return res.send({ users_list: findUsersByNameAndJob(name, job) });
  } else if (name) {
    return res.send({ users_list: findUserByName(name) });
  }

  res.send(users);
});

app.get("/users/:id", (req, res) => {
  const user = findUserById(req.params.id);
  if (!user) return res.status(404).send("Resource not found.");
  res.send(user);
});

app.post("/users", (req, res) => {
  const userToAdd = req.body;
  const newUser = addUser(userToAdd);
  res.status(201).send(newUser);
});

app.delete("/users/:id", (req, res) => {
  const success = deleteUserById(req.params.id);
  if (!success) return res.status(404).send("Resource not found.");
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});