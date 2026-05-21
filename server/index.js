import express from "express";
import cors from "cors";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

let reviews = [
  { id: 1, author_name: "Андреев Андрей", desc: "1" },
  { id: 2, author_name: "Павлов Павел", desc: "2" },
  { id: 3, author_name: "Сергеева Анна", desc: "3" },
];

app.get("/api/reviews", (req, res) => res.json(reviews));
app.post("/api/reviews", (req, res) => {
  const { author_name, desc } = req.body;
  if (!author_name) return res.status(400).json({ error: "Имя обязательно" });
  const newReview = { id: Date.now(), author_name, desc: desc || "" };
  reviews.push(newReview);
  res.status(201).json(newReview);
});

let users = [];

const generateId = () => Date.now().toString();
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

app.post("/api/register", (req, res) => {
  const { firstName, lastName, phone, email, password, role } = req.body;

  if (!firstName || !lastName || !phone || !email || !password) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Некорректный email" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Пароль должен содержать минимум 6 символов" });
  }
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ error: "Пользователь с таким email уже существует" });
  }
  if (role && !["admin", "user"].includes(role)) {
    return res.status(400).json({ error: "Роль должна быть admin или user" });
  }

  const newUser = {
    id: generateId(),
    firstName,
    lastName,
    phone,
    email,
    password,
    role: role || "user",
  };
  users.push(newUser);

  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ message: "Регистрация успешна", user: userWithoutPassword });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email и пароль обязательны" });
  }

  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "Неверный email или пароль" });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ message: "Вход выполнен", user: userWithoutPassword });
});

// Запуск
app.listen(port, () => {
  console.log(`Сервер: http://localhost:${port}`);
});