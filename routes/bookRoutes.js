const express = require('express');

const router = express.Router();

const Book = require("../models/Book");


// Post Create Book
router.post("/", async (req,res) => {
    try {
        const book = await Book.create(req.body);
        res.status(200).json({
            success: true,
            data: book,
        });
    }catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to create book" + error.message,
        })
    }
}) ;


//Get All Books
router.get("/", async (req,res) => {
    try {
        const books = await Book.find().populate("author", "name email");;
        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        })
    }catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to get books" + error.message,
        })
    }
})



//Delete Book
router.delete("/:id", async (req,res) => {
    
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id);
         if (!deleted) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, message: "Book deleted successfully" });
    }catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to delete book" + error.message,

        })
    }
})









module.exports = router;