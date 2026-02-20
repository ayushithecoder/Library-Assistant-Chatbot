// server.js
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const cors = require("cors");

const Book = require("./models/Books");
require("./connection"); // connect to DB

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Add a new book (admin functionality)
app.post("/addBook", async (req, res) => {
    try {
        const { title, author, copies } = req.body;
        const newBook = new Book({ title, author, copies });
        await newBook.save();
        res.send("Book added successfully ✅");
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding book ❌");
    }
});

// Chatbot query: ask about a book
app.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;
        const lowerCaseQuestion = question.toLowerCase();

        // Check for book title keywords
        const books = await Book.find();
        let response = "Sorry, I couldn't find that book ❌";

        for (let book of books) {
            if (lowerCaseQuestion.includes(book.title.toLowerCase())) {
                response = `📖 "${book.title}" by ${book.author} - Copies Available: ${book.copies}`;
                break;
            }
        }

        res.send(response);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error processing query ❌");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Library Assistant running at http://localhost:${PORT}`);
});
