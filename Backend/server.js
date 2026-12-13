const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const upload = multer({ dest: "uploads/" });
const DATA_FILE = path.join(__dirname, "data.json");

// Safeguard: file must exist
if (!fs.existsSync(DATA_FILE)) {
  console.error("❌ data.json missing!");
  process.exit(1);
}

const ALLOWED_COLLECTIONS = ["galleryImages", "machines", "seedsData", "reviews", "grindServices", "contactInfo"];

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

const checkCollection = (req, res, next) => {
  if (!ALLOWED_COLLECTIONS.includes(req.params.collection)) {
    return res.status(400).json({ error: "Invalid collection" });
  }
  next();
};

// ---------- AUTH ----------
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};

app.post("/api/login", async (req, res) => {
  const { password } = req.body;
  // const hash = process.env.ADMIN_HASH_PASSWORD || "$2a$10$7Q1J8Z5F6G9H0J1K2L3M4O5P6Q7R8S9T0U1V2W3X4Y5Z6A7B8C9D0E"; // Example hash for "admin123"
  // console.log("Admin login attempt with password:", password);
  // console.log("Expected hash:", hash);
  // console.log("Password matches hash:", await bcrypt.compare(password, hash));
  if (!password) return res.status(500).json({ error: "ADMIN_HASH_PASSWORD not set" });
  // const valid = await bcrypt.compare(password, hash);
  const valid = password === (process.env.ADMIN_PASSWORD || "admin123"); // For testing, replace with bcrypt in production
  if (!valid) return res.status(401).json({ error: "Wrong password" });
  res.json({ token: jwt.sign({ role: "admin" }, SECRET, { expiresIn: "8h" }) });
});

// ---------- READ (public) ----------
app.get("/api/data/:collection", checkCollection, (req, res) => {
  const data = readData();
  res.json(data[req.params.collection] || []);
});


// Replace the single POST route with a conditional one:
app.post("/api/data/:collection", checkCollection, (req, res, next) => {
  // Reviews are public; everything else requires auth
  if (req.params.collection === "reviews") return next();
  return auth(req, res, next);
}, (req, res) => {
  const { collection } = req.params;
  const data = readData();
  const newItem = {
    ...req.body,
    id: Date.now(),
    verified: false, // never trust client
  };
  data[collection].push(newItem);
  writeData(data);
  res.json(newItem);
});

app.put("/api/data/:collection/:id", auth, checkCollection, (req, res) => {
  const { collection, id } = req.params;
  const data = readData();
  const list = data[collection];
  const idx = list.findIndex((i) => i.id === Number(id));
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  list[idx] = { ...list[idx], ...req.body };
  writeData(data);
  res.json(list[idx]);
});

app.delete("/api/data/:collection/:id", auth, checkCollection, (req, res) => {
  const { collection, id } = req.params;
  const data = readData();
  data[collection] = data[collection].filter((i) => i.id !== Number(id));
  writeData(data);
  res.json({ success: true });
});

// ---------- UPLOAD ----------
app.post("/api/upload", auth, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file" });
  res.json({ url: `/uploads/${req.file.filename}` });
});

app.listen(5000, () => console.log("🚀 Server on http://localhost:5000"));