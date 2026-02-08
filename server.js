const express = require("express");
const path = require("path");
const connectDB = require("./connection");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

connectDB();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
});

const Book = mongoose.model("Book", bookSchema);

app.post("/add-book", async (req, res) => {
  const { title, author } = req.body;

  try {
    const newBook = new Book({ title, author });
    await newBook.save();
    res.status(201).json({ message: "Book added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to add book" });
  }
});

app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
