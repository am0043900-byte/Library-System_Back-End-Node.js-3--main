const mongoose = require("mongoose");


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "please enter book title"],
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: true,
    },
    created_At: {
        type: Date,
        default: Date.now,
    }
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;