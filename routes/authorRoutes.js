const express = require('express');
const router = express.Router();
const Author = require("../models/Author");


// Post Create Author

router.post("/", async (req,res) => {
    try {
        const author = await Author.create(req.body);
        res.status(201).json({
            success: true,
            data: author,

        })

    }catch (error){
        if(error.code === 11000) {
           return res.status(400).json({
                success: false,
                message: "Author with this email already exists" + error.message,
            })
        }
        res.status(400).json({
            success: false,
                message: "Failed to create author" + error.message,
            })}
})

// Delete Author
router.delete("/:id", async (req,res) => {
    try {
        const deleted = await Author.findByIdAndDelete(req.params.id);
       if (!deleted) return res.status(404).json({ success: false, message: "Author not found" });
       res.json({ success: true, message: "Author deleted successfully" });
    }catch (error) {
        res.status(400).json({
            success: false,
            message: "Server Error: " + error.message,

        })
    }
}) 

module.exports = router;

        


