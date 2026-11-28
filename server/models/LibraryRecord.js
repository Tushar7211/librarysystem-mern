const mongoose = require("mongoose");

const libraryRecordSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 150 },
    author: { type: String, required: [true, "Author is required"], trim: true, maxlength: 100 },
    isbn: { type: String, trim: true, match: [/^[0-9-]{10,17}$/, "ISBN must be 10-13 digits"] },
    category: { type: String, trim: true, default: "General" },
    copies: { type: Number, required: true, min: [1, "At least 1 copy"], default: 1 },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "library_data" } // explicit collection name
);

module.exports = mongoose.model("LibraryRecord", libraryRecordSchema);
